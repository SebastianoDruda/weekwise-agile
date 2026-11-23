import { todayIso } from '#lib/domain/shared/dates.ts';
import { exportBackup } from '#lib/server/backup/backup.ts';
import { getDatabase } from '#lib/server/shared/database.ts';
import type { RequestHandler } from './$types';

/** Downloads a complete backup as a JSON file named after today's date. */
export const GET: RequestHandler = () => {
  const body = JSON.stringify(exportBackup(getDatabase()), null, 2);
  return new Response(body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'content-disposition': `attachment; filename="weekwise-backup-${todayIso()}.json"`,
      'cache-control': 'no-store'
    }
  });
};
