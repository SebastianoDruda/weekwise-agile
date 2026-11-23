import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_DATABASE_PATH,
  databasePathFromEnv,
  openDatabase,
  type Database
} from './database.ts';
import { migrate, migrations, NewerDatabaseError, schemaVersion } from './migrations.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

const latestVersion = migrations.at(-1)!.version;

describe('US-02 local storage', () => {
  let filePath: string;
  let cleanup: () => void;
  const open: Database[] = [];

  function start(): Database {
    const db = openDatabase(filePath);
    open.push(db);
    return db;
  }

  function stop(db: Database): void {
    db.close();
    open.splice(open.indexOf(db), 1);
  }

  beforeEach(() => {
    ({ filePath, cleanup } = temporaryDatabasePath());
  });

  afterEach(() => {
    for (const db of open.splice(0)) db.close();
    cleanup();
  });

  it('prepares local storage on first launch, creating missing folders', () => {
    expect(existsSync(filePath)).toBe(false);
    const db = start();
    expect(existsSync(filePath)).toBe(true);
    expect(schemaVersion(db)).toBe(latestVersion);
    const tables = db
      .prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'courses'`)
      .all();
    expect(tables).toHaveLength(1);
  });

  it('keeps records after the app is closed and started again', () => {
    const first = start();
    first.prepare('INSERT INTO courses (name) VALUES (?)').run('Agile Practices');
    stop(first);

    const second = start();
    const names = second.prepare('SELECT name FROM courses').all();
    expect(names).toEqual([{ name: 'Agile Practices' }]);
  });

  it('does not replace saved data or re-apply migrations on a normal startup', () => {
    const first = start();
    first.prepare('INSERT INTO courses (name) VALUES (?)').run('Databases');
    stop(first);

    const second = start();
    expect(migrate(second)).toEqual({ from: latestVersion, to: latestVersion, applied: [] });
    expect(second.prepare('SELECT COUNT(*) AS n FROM courses').get()).toEqual({ n: 1 });
  });

  it('enforces foreign keys on every connection', () => {
    const db = start();
    expect(db.prepare('PRAGMA foreign_keys').get()).toEqual({ foreign_keys: 1 });
  });

  it('rejects blank course names at the database level', () => {
    const db = start();
    expect(() => db.prepare('INSERT INTO courses (name) VALUES (?)').run('   ')).toThrow();
  });

  it('refuses a database created by a newer version of Weekwise and leaves it unchanged', () => {
    stop(start());
    const raw = new DatabaseSync(filePath);
    raw.prepare('INSERT INTO courses (name) VALUES (?)').run('Keep me');
    raw.exec(`PRAGMA user_version = ${latestVersion + 1}`);
    raw.close();

    expect(() => openDatabase(filePath)).toThrow(NewerDatabaseError);

    const check = new DatabaseSync(filePath);
    expect(schemaVersion(check)).toBe(latestVersion + 1);
    expect(check.prepare('SELECT name FROM courses').all()).toEqual([{ name: 'Keep me' }]);
    check.close();
  });
});

describe('migrate', () => {
  it('rolls back a failing migration completely', () => {
    const db = new DatabaseSync(':memory:');
    const list = [
      { version: 1, description: 'ok', sql: 'CREATE TABLE a (id INTEGER)' },
      {
        version: 2,
        description: 'broken',
        sql: 'CREATE TABLE b (id INTEGER); INSERT INTO missing_table VALUES (1);'
      }
    ];

    expect(() => migrate(db, list)).toThrow(/Migration 2 \(broken\) failed/);
    expect(schemaVersion(db)).toBe(1);
    const tables = db.prepare(`SELECT name FROM sqlite_master WHERE type = 'table'`).all();
    expect(tables).toEqual([{ name: 'a' }]);
    db.close();
  });

  it('requires migrations numbered without gaps', () => {
    const db = new DatabaseSync(':memory:');
    expect(() => migrate(db, [{ version: 2, description: 'gap', sql: '' }])).toThrow(/numbered/);
    db.close();
  });
});

describe('databasePathFromEnv', () => {
  it('uses WEEKWISE_DB_PATH when it is set', () => {
    expect(databasePathFromEnv({ WEEKWISE_DB_PATH: '/tmp/x.db' })).toBe('/tmp/x.db');
  });

  it('falls back to the default path when the variable is missing or blank', () => {
    expect(databasePathFromEnv({})).toBe(DEFAULT_DATABASE_PATH);
    expect(databasePathFromEnv({ WEEKWISE_DB_PATH: '  ' })).toBe(DEFAULT_DATABASE_PATH);
  });
});
