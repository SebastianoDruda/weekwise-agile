import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';

// Runs against its own server whose database is empty at the start of every test run.
// The steps build on each other, so they run in order.
test.describe.configure({ mode: 'serial' });

const sampleCourses = ['Databases', 'Human-Computer Interaction', 'Software Engineering'];

test.describe('First launch', () => {
  test('US-01: every section explains its empty state', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Nothing to show yet' })).toBeVisible();
    await expect(page.locator('main').getByRole('link', { name: 'My Work' })).toBeVisible();

    await page.goto('/work');
    await expect(page.getByRole('heading', { name: 'No courses yet' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Load sample data' })).toBeVisible();

    await page.goto('/planner');
    await expect(page.getByRole('heading', { name: 'No open tasks to plan' })).toBeVisible();
    await page.getByRole('link', { name: 'Set hours for the week' }).click();
    const hours = page.getByRole('dialog', { name: 'Available study time' });
    await expect(hours.getByText('Saved: Not set')).toHaveCount(7);
  });

  test('US-02: sample data is only loaded on request and is labeled as such', async ({ page }) => {
    await page.goto('/work');
    await page.getByRole('button', { name: 'Load sample data' }).click();

    await expect(page.getByRole('status')).toContainText('Sample data loaded');
    await expect(page.getByRole('complementary', { name: 'Sample data' })).toBeVisible();
    const items = page.getByRole('list', { name: 'Courses' }).getByRole('listitem');
    await expect(items).toHaveCount(sampleCourses.length);
    for (const [index, name] of sampleCourses.entries()) {
      await expect(items.nth(index)).toContainText(name);
      await expect(items.nth(index)).toContainText('Sample');
    }
    await expectNoAccessibilityViolations(page);

    // US-15: the sample opportunities in Connect are labeled as fictional too.
    await page.goto('/connect');
    const opportunities = page
      .getByRole('list', { name: /^Saved opportunities/ })
      // Direct rows only: each row also holds a nested list of its tags (US-16).
      .locator(':scope > li');
    await expect(opportunities).toHaveCount(3);
    for (const item of await opportunities.all()) await expect(item).toContainText('Sample');
  });

  test('US-05: the Overview lists the sample deadlines with overdue work first', async ({
    page
  }) => {
    await page.goto('/');
    const overdue = page.getByRole('list', { name: /^Overdue \(\d+\)$/ }).getByRole('listitem');
    const upcoming = page.getByRole('list', { name: /^Upcoming \(\d+\)$/ }).getByRole('listitem');
    await expect(overdue).toHaveCount(1);
    await expect(overdue.first()).toContainText('2 days overdue');
    await expect(upcoming).toHaveCount(4);
    await expect(upcoming.nth(0)).toContainText('Due today');
    await expect(upcoming.nth(1)).toContainText('Due tomorrow');
    await expect(page.locator('main')).toContainText('Sample');
    await expectNoAccessibilityViolations(page);
  });

  test('US-02: saved records are still there after reopening the app', async ({ browser }) => {
    // A brand-new browser context has no cookies, cache or client state: like reopening.
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('/work');
    await expect(page.getByRole('list', { name: 'Courses' }).getByRole('listitem')).toHaveCount(
      sampleCourses.length
    );
    await expect(page.getByRole('status')).toBeEmpty();
    await context.close();
  });

  test('US-02: removing sample data asks for confirmation; Cancel keeps it', async ({ page }) => {
    await page.goto('/work');
    await page.getByRole('link', { name: 'Remove sample data…' }).click();

    await expect(
      page.getByRole('heading', { level: 1, name: 'Remove sample data?' })
    ).toBeVisible();
    await expect(page.locator('main')).toContainText('3 sample courses');
    await expect(page.locator('main')).toContainText('5 assignments');
    await expect(page.locator('main')).toContainText('3 sample opportunities in Connect');
    await expectNoAccessibilityViolations(page);

    await page.getByRole('link', { name: 'Cancel' }).click();
    await expect(page).toHaveURL('/work');
    await expect(page.getByRole('list', { name: 'Courses' }).getByRole('listitem')).toHaveCount(
      sampleCourses.length
    );
  });

  test('US-02: confirming removes the sample data', async ({ page }) => {
    await page.goto('/work/sample-data');
    await page.getByRole('button', { name: 'Remove sample data' }).click();

    await expect(page).toHaveURL('/work?notice=sample-removed');
    await expect(page.getByRole('status')).toContainText('Sample data removed');
    await expect(page.getByRole('heading', { name: 'No courses yet' })).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Sample data' })).toHaveCount(0);

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Nothing to show yet' })).toBeVisible();
    await page.goto('/connect');
    await expect(page.getByRole('heading', { name: 'No saved opportunities yet' })).toBeVisible();
  });

  test('US-02: the confirmation page explains when there is nothing to remove', async ({
    page
  }) => {
    await page.goto('/work/sample-data');
    await expect(page.getByText('There is no sample data to remove.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove sample data' })).toHaveCount(0);
  });
});
