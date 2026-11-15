import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

/** Repository root: servers start there and reports are written there, as in CI. */
const root = path.resolve(import.meta.dirname, '../..');

/**
 * Two instances of the production build, each starting from an empty database:
 * - "shared": used by most tests; tests create uniquely named records so they do not
 *   depend on each other.
 * - "first-launch": used only by first-launch.e2e.ts, which needs a truly empty app
 *   (empty states, loading and removing sample data).
 * The app is built once by `npm run test:e2e` before the servers start.
 */
const servers = {
  shared: { port: 4173, database: 'data/e2e/shared.db' },
  firstLaunch: { port: 4174, database: 'data/e2e/first-launch.db' }
};

const baseURL = (port: number) => `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: '.',
  outputDir: path.join(root, 'test-results'),
  testMatch: '**/*.e2e.ts',
  // Tests share running apps and databases; keep them in a predictable order.
  fullyParallel: false,
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI
    ? [['list'], ['html', { open: 'never', outputFolder: path.join(root, 'playwright-report') }]]
    : 'list',
  use: { trace: 'retain-on-failure' },
  projects: [
    {
      name: 'first-launch',
      testMatch: 'first-launch.e2e.ts',
      use: { ...devices['Desktop Chrome'], baseURL: baseURL(servers.firstLaunch.port) }
    },
    {
      name: 'desktop',
      testIgnore: 'first-launch.e2e.ts',
      use: { ...devices['Desktop Chrome'], baseURL: baseURL(servers.shared.port) }
    },
    {
      // Narrow touch screen (412 px wide) to check the responsive layout.
      name: 'mobile',
      testIgnore: 'first-launch.e2e.ts',
      use: { ...devices['Pixel 7'], baseURL: baseURL(servers.shared.port) }
    }
  ],
  webServer: Object.values(servers).map(({ port, database }) => ({
    command: 'node scripts/e2e-server.js',
    cwd: root,
    url: baseURL(port),
    // Always start fresh servers so every run begins with empty databases.
    reuseExistingServer: false,
    timeout: 60_000,
    env: { HOST: '127.0.0.1', PORT: String(port), WEEKWISE_DB_PATH: database }
  }))
});
