import type { HandleServerError, ServerInit } from '@sveltejs/kit/hooks';
import path from 'node:path';
import { building } from '$app/env';
import { writeAutoBackup } from '#lib/server/backup/auto-backup.ts';
import { databasePathFromEnv, getDatabase } from '#lib/server/shared/database.ts';
import { errorLogLine, toAppError } from '#lib/server/shared/errors.ts';

/**
 * Prepares local storage before the first request: creates the database file on first
 * launch and applies pending schema migrations. Existing data is never replaced. If the
 * database cannot be opened, the server still starts and every page explains how to recover
 * (#40); each request tries to open it again.
 */
export const init: ServerInit = () => {
  if (building) return;
  try {
    const db = getDatabase();
    const dbPath = databasePathFromEnv();
    console.log(`Weekwise data is stored locally in ${dbPath}`);
    // A copy at every start (NFR-1); a failure here never stops Weekwise from starting.
    try {
      writeAutoBackup(db, path.join(path.dirname(dbPath), 'backups'));
    } catch (error) {
      console.error(errorLogLine(error, 'auto-backup'));
    }
  } catch (error) {
    console.error(errorLogLine(error, 'startup'));
  }
};

/**
 * Unexpected errors get a friendly, actionable message; nothing personal is logged. Errors
 * thrown on purpose (error(404, …)) and SvelteKit's own errors keep their status and message.
 */
export const handleError: HandleServerError = ({ kind, error, event }) => {
  if (kind !== 'unknown') return;
  console.error(errorLogLine(error, event.route.id));
  return toAppError(error);
};
