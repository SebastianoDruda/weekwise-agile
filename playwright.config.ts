import { defineConfig, devices } from '@playwright/test';

const port = 4173;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'e2e',
  testMatch: '**/*.e2e.ts',
  // Tests share one running app; keep them in a predictable order.
  fullyParallel: false,
  workers: 1,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure'
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // Narrow touch screen (412 px wide) to check the responsive layout.
    { name: 'mobile', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    // Test the production build, served the same way as `npm start`.
    command: 'npm run build && node scripts/start.js',
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !isCI,
    timeout: 120_000,
    env: { HOST: '127.0.0.1', PORT: String(port) }
  }
});
