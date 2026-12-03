import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DatabaseUnavailableError, openAppDatabase } from './database.ts';
import { errorLogLine, toAppError } from './errors.ts';
import { migrations } from './migrations.ts';
import { temporaryDatabasePath } from '#lib/server/shared/testing/temporary-database.ts';

/** Opens the file the way the app does and returns what the error page would receive. */
function failureFor(filePath: string) {
  try {
    openAppDatabase(filePath).close();
  } catch (error) {
    return { error, page: toAppError(error), log: errorLogLine(error, '/work') };
  }
  throw new Error('Expected opening the database to fail');
}

describe('#40 friendly recovery page for database failures', () => {
  let filePath: string;
  let cleanup: () => void;

  beforeEach(() => {
    ({ filePath, cleanup } = temporaryDatabasePath());
    mkdirSync(path.dirname(filePath), { recursive: true });
  });

  afterEach(() => cleanup());

  it('names the file and gives recovery steps when the file is not a database', () => {
    writeFileSync(filePath, 'this is not a SQLite database, but it holds data '.repeat(200));
    const { error, page, log } = failureFor(filePath);

    expect(error).toBeInstanceOf(DatabaseUnavailableError);
    expect(page).toEqual({
      recovery: 'database',
      databasePath: filePath,
      message: 'Weekwise could not open its local database.'
    });
    // The log names the cause for whoever runs the server, without request data.
    expect(log).toMatch(/^\[weekwise\] error on \/work: DatabaseUnavailableError: .* ← Error: /);
  });

  it('explains a database from a newer Weekwise and leaves it unchanged', () => {
    const newer = new DatabaseSync(filePath);
    newer.exec("CREATE TABLE kept (value TEXT); INSERT INTO kept VALUES ('mine');");
    newer.exec('PRAGMA user_version = 999');
    newer.close();

    const { page } = failureFor(filePath);
    expect(page).toMatchObject({ recovery: 'newer-database', databasePath: filePath });

    const check = new DatabaseSync(filePath, { readOnly: true });
    expect(check.prepare('PRAGMA user_version').get()).toEqual({ user_version: 999 });
    expect(check.prepare('SELECT value FROM kept').all()).toEqual([{ value: 'mine' }]);
    check.close();
  });

  it('opens normally once the problem is gone', () => {
    writeFileSync(filePath, 'broken');
    expect(() => openAppDatabase(filePath)).toThrow(DatabaseUnavailableError);
    cleanup();
    ({ filePath, cleanup } = temporaryDatabasePath());
    const db = openAppDatabase(filePath);
    expect(db.prepare('PRAGMA user_version').get()).toMatchObject({
      user_version: migrations.at(-1)!.version
    });
    db.close();
  });

  it('keeps other errors generic, without their internal details', () => {
    expect(toAppError(new Error('SELECT secret FROM somewhere'))).toEqual({
      message: 'An unexpected error occurred.'
    });
  });
});
