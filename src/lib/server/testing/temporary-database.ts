import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

/**
 * A database file path inside a fresh temporary folder, for integration tests that need a
 * real file (for example to simulate closing and restarting the app).
 */
export function temporaryDatabasePath(): { filePath: string; cleanup: () => void } {
  const folder = mkdtempSync(path.join(tmpdir(), 'weekwise-test-'));
  return {
    filePath: path.join(folder, 'nested', 'weekwise.db'),
    cleanup: () => rmSync(folder, { recursive: true, force: true })
  };
}
