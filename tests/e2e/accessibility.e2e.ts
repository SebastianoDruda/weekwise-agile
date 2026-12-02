import { test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';

const pages = [
  { name: 'Overview', path: '/' },
  { name: 'My Work', path: '/work' },
  { name: 'Planner', path: '/planner' },
  { name: 'Connect', path: '/connect' },
  { name: 'New invitation', path: '/connect/invitations/new' },
  { name: 'Not found', path: '/does-not-exist' }
];

test.describe('Automated accessibility scan (WCAG 2.2 A/AA)', () => {
  for (const { name, path } of pages) {
    test(`${name} has no detectable violations`, async ({ page }) => {
      await page.goto(path);
      await expectNoAccessibilityViolations(page);
    });
  }
});
