import { DatabaseUnavailableError } from './database.ts';

/** What handleError returns for an unexpected error; the status stays 500. */
export type ErrorPageData = Pick<App.Error, 'recovery' | 'databasePath'> & { message: string };

/**
 * Turns an unexpected server error into what the error page shows (#40). Only fixed texts and
 * the database file path are returned: no request data, no record contents, no stack trace.
 */
export function toAppError(error: unknown): ErrorPageData {
  if (error instanceof DatabaseUnavailableError) {
    return error.newerVersion
      ? {
          recovery: 'newer-database',
          databasePath: error.filePath,
          message: 'Your data was saved by a newer version of Weekwise.'
        }
      : {
          recovery: 'database',
          databasePath: error.filePath,
          message: 'Weekwise could not open its local database.'
        };
  }
  return { message: 'An unexpected error occurred.' };
}

/**
 * One line for the server log: the route pattern (never the address with its
 * query) and the error type and message with its causes. Record contents are never logged.
 */
export function errorLogLine(error: unknown, routeId: string | null): string {
  const parts: string[] = [];
  let current: unknown = error;
  for (let depth = 0; current instanceof Error && depth < 3; depth += 1) {
    parts.push(`${current.name}: ${current.message}`);
    current = current.cause;
  }
  if (parts.length === 0) parts.push(String(error));
  return `[weekwise] error on ${routeId ?? 'unknown route'}: ${parts.join(' ← ')}`;
}
