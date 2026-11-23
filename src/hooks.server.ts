import type { ServerInit } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { databasePathFromEnv, getDatabase } from '#lib/server/shared/database.ts';

/**
 * Prepares local storage before the first request: creates the database file on first
 * launch and applies pending schema migrations. Existing data is never replaced.
 */
export const init: ServerInit = () => {
  if (building) return;
  getDatabase();
  console.log(`Weekwise data is stored locally in ${databasePathFromEnv()}`);
};
