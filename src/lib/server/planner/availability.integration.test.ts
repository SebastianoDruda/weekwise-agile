import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { getAvailability, saveAvailability } from './availability.ts';
import { openDatabase, type Database } from '#lib/server/shared/database.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

const week = ['2026-11-30', '2026-12-01', '2026-12-02'];

describe('US-08 set available study time', () => {
  let db: Database;
  beforeEach(() => (db = openDatabase(':memory:')));
  afterEach(() => db.close());

  it('starts with every day not set', () => {
    expect([...getAvailability(db, week).values()]).toEqual([null, null, null]);
  });

  it('saves hours per day and keeps zero different from not set', () => {
    expect(
      saveAvailability(
        db,
        new Map([
          ['2026-11-30', '3'],
          ['2026-12-01', '0'],
          ['2026-12-02', '']
        ])
      )
    ).toEqual({ status: 'saved' });
    expect(Object.fromEntries(getAvailability(db, week))).toEqual({
      '2026-11-30': 180,
      '2026-12-01': 0,
      '2026-12-02': null
    });
  });

  it('changes and clears saved days', () => {
    saveAvailability(db, new Map([['2026-11-30', '3']]));
    saveAvailability(db, new Map([['2026-11-30', '1,5']]));
    expect(getAvailability(db, ['2026-11-30']).get('2026-11-30')).toBe(90);
    saveAvailability(db, new Map([['2026-11-30', '']]));
    expect(getAvailability(db, ['2026-11-30']).get('2026-11-30')).toBeNull();
  });

  it('saves nothing if one day is invalid, and reports every invalid day', () => {
    const change = saveAvailability(
      db,
      new Map([
        ['2026-11-30', '4'],
        ['2026-12-01', '-1'],
        ['2026-12-02', '30']
      ])
    );
    expect(change).toEqual({
      status: 'invalid',
      values: { '2026-11-30': '4', '2026-12-01': '-1', '2026-12-02': '30' },
      errors: {
        '2026-12-01': 'Hours cannot be negative. Enter 0 if you have no time.',
        '2026-12-02': 'A day has at most 24 hours.'
      }
    });
    expect(getAvailability(db, ['2026-11-30']).get('2026-11-30')).toBeNull();
  });

  it('rejects impossible values at the database level too', () => {
    expect(() =>
      db.prepare("INSERT INTO availability (date, minutes) VALUES ('2026-11-30', -5)").run()
    ).toThrow(/CHECK/);
    expect(() =>
      db.prepare("INSERT INTO availability (date, minutes) VALUES ('2026-02-30', 60)").run()
    ).toThrow(/CHECK/);
  });

  it('keeps availability after a restart', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      let file = openDatabase(filePath);
      saveAvailability(file, new Map([['2026-12-01', '0']]));
      file.close();
      file = openDatabase(filePath);
      expect(getAvailability(file, ['2026-12-01']).get('2026-12-01')).toBe(0);
      file.close();
    } finally {
      cleanup();
    }
  });
});
