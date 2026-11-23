import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { migrate } from './migrations.ts';

export type Database = DatabaseSync;

/** Default location, relative to the folder Weekwise is started from. Git-ignored. */
export const DEFAULT_DATABASE_PATH = path.join('data', 'weekwise.db');

/** The database file to use: `WEEKWISE_DB_PATH` if set, otherwise the default. */
export function databasePathFromEnv(env: NodeJS.ProcessEnv = process.env): string {
  const configured = env.WEEKWISE_DB_PATH?.trim();
  return configured ? configured : DEFAULT_DATABASE_PATH;
}

/**
 * Opens (and on first launch creates) the local database and applies pending schema
 * migrations. Opening never deletes, resets or re-seeds existing data.
 */
export function openDatabase(filePath: string): Database {
  if (filePath !== ':memory:') {
    mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  }
  const db = new DatabaseSync(filePath);
  try {
    db.exec('PRAGMA foreign_keys = ON');
    db.exec('PRAGMA busy_timeout = 5000');
    if (filePath !== ':memory:') db.exec('PRAGMA journal_mode = WAL');
    migrate(db);
  } catch (error) {
    db.close();
    throw error;
  }
  return db;
}

let shared: Database | undefined;

/** The application's database, opened on first use and kept open while the server runs. */
export function getDatabase(): Database {
  shared ??= openDatabase(databasePathFromEnv());
  return shared;
}

/** Runs `work` in a transaction; rolls back everything if it throws. */
export function transaction<T>(db: Database, work: () => T): T {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = work();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
