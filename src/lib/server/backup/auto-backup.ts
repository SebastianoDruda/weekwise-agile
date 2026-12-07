import fs from 'node:fs';
import path from 'node:path';
import type { Database } from '#lib/server/shared/database.ts';
import { exportBackup } from './backup.ts';

/** How many automatic copies are kept; older ones are deleted. */
export const AUTO_BACKUPS_KEPT = 7;
const PREFIX = 'weekwise-auto-';

/**
 * Writes a backup file (the same format as Download backup) into `dir` and keeps only the
 * newest `keep` automatic copies. Called once at server start, so a damaged or deleted
 * database loses at most the work since the last start. Returns the written file's path.
 */
export function writeAutoBackup(
  db: Database,
  dir: string,
  now: Date = new Date(),
  keep: number = AUTO_BACKUPS_KEPT
): string {
  fs.mkdirSync(dir, { recursive: true });
  const stamp = now.toISOString().replace(/[:.]/g, '-');
  const file = path.join(dir, `${PREFIX}${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify(exportBackup(db, now), null, 2));
  const copies = fs
    .readdirSync(dir)
    .filter((name) => name.startsWith(PREFIX) && name.endsWith('.json'))
    .sort();
  for (const old of copies.slice(0, Math.max(0, copies.length - keep))) {
    fs.rmSync(path.join(dir, old), { force: true });
  }
  return file;
}
