import { expect, test, type Page } from '@playwright/test';
import {
  expectNoAccessibilityViolations,
  expectNoHorizontalScroll
} from './support/accessibility.ts';

/** Each test uses its own week far in the future, so tests never share availability. */
function weekFor(testIndex: number, project: string): string {
  const offset = (project === 'mobile' ? 200 : 100) + testIndex * 2;
  const monday = new Date(Date.UTC(2027, 0, 4 + offset * 7));
  return monday.toISOString().slice(0, 10);
}

function dayField(page: Page, label: RegExp | string) {
  return page.getByRole('form', { name: 'Available study time' }).getByLabel(label);
}

test.describe('US-08 Set available study time', () => {
  test('hours can be entered per day; zero and not set stay different', async ({
    page
  }, testInfo) => {
    const week = weekFor(1, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    await expect(page.getByRole('heading', { level: 2, name: /^Week of/ })).toBeVisible();

    await dayField(page, /^Monday/).fill('3');
    await dayField(page, /^Tuesday/).fill('0');
    await dayField(page, /^Wednesday/).fill('1,5');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(page.getByRole('status')).toContainText('Available study time saved.');

    await page.reload();
    await expect(dayField(page, /^Monday/)).toHaveValue('3');
    await expect(dayField(page, /^Tuesday/)).toHaveValue('0');
    await expect(dayField(page, /^Tuesday/)).toHaveAccessibleDescription('Saved: No study time');
    await expect(dayField(page, /^Wednesday/)).toHaveAccessibleDescription('Saved: 1 h 30 min');
    await expect(dayField(page, /^Thursday/)).toHaveAccessibleDescription('Saved: Not set');
    await expectNoAccessibilityViolations(page);
    await expectNoHorizontalScroll(page);

    // Clearing a day makes it "not set" again.
    await dayField(page, /^Monday/).fill('');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(dayField(page, /^Monday/)).toHaveAccessibleDescription('Saved: Not set');
  });

  test('negative and impossible hours are rejected and nothing is saved', async ({
    page
  }, testInfo) => {
    const week = weekFor(2, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    await dayField(page, /^Monday/).fill('2');
    await dayField(page, /^Friday/).fill('-1');
    await dayField(page, /^Sunday/).fill('25');
    await page.getByRole('button', { name: 'Save available time' }).click();

    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('heading')).toHaveText('There are 2 problems');
    await expect(dayField(page, /^Friday/)).toHaveAccessibleDescription(/cannot be negative/);
    await expect(dayField(page, /^Monday/)).toHaveValue('2');
    await expect(page).toHaveTitle(/^Error: /);
    await expectNoAccessibilityViolations(page);

    await page.reload();
    await expect(dayField(page, /^Monday/)).toHaveAccessibleDescription('Saved: Not set');
  });

  test('weeks can be browsed and the current week is marked', async ({ page }) => {
    await page.goto('/planner');
    await expect(page.getByRole('heading', { level: 2, name: /This week/ })).toBeVisible();
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(1);
    await page.getByRole('link', { name: 'Next week' }).click();
    await expect(page).toHaveURL(/week=\d{4}-\d{2}-\d{2}/);
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(0);
    await page.getByRole('link', { name: 'This week' }).click();
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(1);
  });
});
