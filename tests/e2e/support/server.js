// Starts the production build for end-to-end tests with a fresh, empty database.
// Only for tests: it deletes the database file named in WEEKWISE_DB_PATH first.
import { rmSync } from 'node:fs';
import path from 'node:path';

const databasePath = process.env.WEEKWISE_DB_PATH;
const testDataFolder = path.resolve('data', 'e2e');

if (!databasePath || !path.resolve(databasePath).startsWith(testDataFolder + path.sep)) {
  console.error(`WEEKWISE_DB_PATH must point inside ${testDataFolder} for end-to-end tests.`);
  process.exit(1);
}

for (const suffix of ['', '-wal', '-shm']) {
  rmSync(`${databasePath}${suffix}`, { force: true });
}

await import('../../../scripts/start.js');
