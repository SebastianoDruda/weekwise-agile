import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { migrate, NewerDatabaseError } from './migrations.ts';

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

/**
 * The local database could not be opened (#40). Carries the file path so the error page can
 * name it, and whether the file comes from a newer Weekwise. The original error is the cause.
 */
export class DatabaseUnavailableError extends Error {
  readonly filePath: string;
  readonly newerVersion: boolean;

  constructor(filePath: string, cause: unknown) {
    super(`The local database ${filePath} could not be opened`, { cause });
    this.name = 'DatabaseUnavailableError';
    this.filePath = filePath;
    this.newerVersion = cause instanceof NewerDatabaseError;
  }
}

/** Like openDatabase, but any failure becomes a DatabaseUnavailableError naming the file. */
export function openAppDatabase(filePath: string): Database {
  try {
    return openDatabase(filePath);
  } catch (error) {
    throw new DatabaseUnavailableError(filePath, error);
  }
}

let shared: Database | undefined;

/**
 * The application's database, opened on first use and kept open while the server runs. If
 * opening fails, the next request tries again, so a fixed problem only needs a page reload.
 */
export function getDatabase(): Database {
  shared ??= openAppDatabase(databasePathFromEnv());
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
