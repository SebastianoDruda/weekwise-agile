import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { openDatabase } from './database.ts';
import { migrate, migrations, schemaVersion } from './migrations.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

/**
 * Migration regression tests: a database created by an older Weekwise (here: only the first
 * migration, as in the US-02 increment) must open with the current version without losing data.
 */
describe('upgrading an existing database', () => {
  let filePath: string;
  let cleanup: () => void;

  beforeEach(() => {
    ({ filePath, cleanup } = temporaryDatabasePath());
  });

  afterEach(() => cleanup());

  it('keeps every course, including archived and sample ones, when upgrading from version 1', () => {
    const old = openDatabaseAtVersion(filePath, 1);
    old.exec(`
      INSERT INTO courses (name, archived_at, is_sample) VALUES
        ('Agile Practices', NULL, 0),
        ('Old course', '2026-10-01T09:00:00.000Z', 0),
        ('Databases', NULL, 1);
    `);
    old.close();

    const db = openDatabase(filePath);
    expect(schemaVersion(db)).toBe(migrations.at(-1)!.version);
    expect(
      db.prepare('SELECT name, archived_at, is_sample FROM courses ORDER BY id').all()
    ).toEqual([
      { name: 'Agile Practices', archived_at: null, is_sample: 0 },
      { name: 'Old course', archived_at: '2026-10-01T09:00:00.000Z', is_sample: 0 },
      { name: 'Databases', archived_at: null, is_sample: 1 }
    ]);
    db.close();
  });

  it('stops without changes if old data breaks a new rule, so nothing is lost', () => {
    const old = openDatabaseAtVersion(filePath, 1);
    old.exec(`INSERT INTO courses (name) VALUES ('Statistics'), ('statistics');`);
    old.close();

    expect(() => openDatabase(filePath)).toThrow(/Migration 2/);
    const check = new DatabaseSync(filePath);
    expect(schemaVersion(check)).toBe(1);
    expect(check.prepare('SELECT COUNT(*) AS n FROM courses').get()).toEqual({ n: 2 });
    check.close();
  });
});

describe('database-level rules', () => {
  it('rejects a second active course with the same name, but allows it once archived', () => {
    const db = openDatabase(':memory:');
    db.prepare(`INSERT INTO courses (name) VALUES ('Algorithms')`).run();
    expect(() => db.prepare(`INSERT INTO courses (name) VALUES (' algorithms ')`).run()).toThrow(
      /UNIQUE/
    );
    db.prepare(`UPDATE courses SET archived_at = '2026-11-01T00:00:00Z'`).run();
    expect(() =>
      db.prepare(`INSERT INTO courses (name) VALUES ('Algorithms')`).run()
    ).not.toThrow();
    db.close();
  });

  it('protects assignment data: course link, real dates, whole positive minutes, lengths', () => {
    const db = openDatabase(':memory:');
    db.prepare(`INSERT INTO courses (name) VALUES ('Agile')`).run();
    const insert = db.prepare(
      'INSERT INTO assignments (course_id, title, due_date, effort_minutes, notes) VALUES (?, ?, ?, ?, ?)'
    );

    expect(() => insert.run(1, 'Report', '2026-11-30', 90, '')).not.toThrow();
    expect(() => insert.run(1, 'Report', '2026-11-30', null, '')).not.toThrow();

    expect(() => insert.run(99, 'Report', '2026-11-30', null, '')).toThrow(/FOREIGN KEY/);
    expect(() => insert.run(1, '  ', '2026-11-30', null, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'x'.repeat(121), '2026-11-30', null, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-02-30', null, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-13-01', null, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '30/11/2026', null, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-11-30', 0, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-11-30', 1.5, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-11-30', 30001, '')).toThrow(/CHECK/);
    expect(() => insert.run(1, 'Report', '2026-11-30', null, 'n'.repeat(1001))).toThrow(/CHECK/);
    db.close();
  });

  it('never deletes a course that still has assignments', () => {
    const db = openDatabase(':memory:');
    db.prepare(`INSERT INTO courses (name) VALUES ('Agile')`).run();
    db.prepare(
      `INSERT INTO assignments (course_id, title, due_date) VALUES (1, 'Report', '2026-11-30')`
    ).run();
    expect(() => db.prepare('DELETE FROM courses WHERE id = 1').run()).toThrow(/FOREIGN KEY/);
    db.close();
  });
});

/** Creates a database file with only the first `version` migrations applied. */
function openDatabaseAtVersion(filePath: string, version: number): DatabaseSync {
  mkdirSync(path.dirname(filePath), { recursive: true });
  const db = new DatabaseSync(filePath);
  db.exec('PRAGMA foreign_keys = ON');
  migrate(db, migrations.slice(0, version));
  return db;
}

describe('upgrading a v0.1.0 database (schema version 3)', () => {
  it('keeps courses and assignments and adds the Sprint 2 tables empty', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const old = openDatabaseAtVersion(filePath, 3);
      old.exec(`
        INSERT INTO courses (name) VALUES ('Agile Practices');
        INSERT INTO assignments (course_id, title, due_date, effort_minutes)
          VALUES (1, 'Sprint report', '2026-11-30', 150);
      `);
      old.close();

      const db = openDatabase(filePath);
      expect(schemaVersion(db)).toBe(migrations.at(-1)!.version);
      expect(db.prepare('SELECT title, due_date, effort_minutes FROM assignments').all()).toEqual([
        { title: 'Sprint report', due_date: '2026-11-30', effort_minutes: 150 }
      ]);
      expect(db.prepare('SELECT COUNT(*) AS n FROM tasks').get()).toEqual({ n: 0 });
      db.close();
    } finally {
      cleanup();
    }
  });
});

describe('upgrading a v0.2.2 database (schema version 7)', () => {
  it('keeps the planning data and adds the Sprint 3 tables empty', () => {
    const { filePath, cleanup } = temporaryDatabasePath();
    try {
      const old = openDatabaseAtVersion(filePath, 7);
      old.exec(`
        INSERT INTO courses (name) VALUES ('Agile Processes and Practices');
        INSERT INTO assignments (course_id, title, due_date) VALUES (1, 'Sprint 3 report', '2026-12-16');
        INSERT INTO tasks (assignment_id, title, position, effort_minutes) VALUES (1, 'Write', 1, 90);
        INSERT INTO availability (date, minutes) VALUES ('2026-12-03', 180);
        INSERT INTO planned_sessions (task_id, date, minutes) VALUES (1, '2026-12-03', 90);
      `);
      old.close();

      const db = openDatabase(filePath);
      expect(schemaVersion(db)).toBe(migrations.at(-1)!.version);
      expect(db.prepare('SELECT title, effort_minutes FROM tasks').all()).toEqual([
        { title: 'Write', effort_minutes: 90 }
      ]);
      expect(db.prepare('SELECT date, minutes FROM planned_sessions').all()).toEqual([
        { date: '2026-12-03', minutes: 90 }
      ]);
      expect(db.prepare('SELECT COUNT(*) AS n FROM invitations').get()).toEqual({ n: 0 });
      db.close();
    } finally {
      cleanup();
    }
  });
});
