import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addCourse, uniqueName } from './support/data.ts';
import { isoDateFromToday } from './support/dates.ts';

async function addAssignment(page: Page, course: string, title: string, dueInDays: number) {
  await page.goto('/work/assignments/new');
  await page.getByLabel('Title').fill(title);
  await page.getByLabel('Course', { exact: true }).selectOption({ label: course });
  await page.getByLabel('Due date').fill(isoDateFromToday(dueInDays));
  await page.getByRole('button', { name: 'Add assignment' }).click();
  await expect(page.getByRole('status')).toContainText('Assignment added.');
}

function list(page: Page, name: 'Overdue' | 'Upcoming') {
  return page.getByRole('list', { name: new RegExp(`^${name} \\(\\d+\\)$`) });
}

test.describe('US-05 See approaching deadlines', () => {
  test('upcoming and overdue assignments appear in date order with words for their status', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Deadline course', testInfo);
    const prefix = uniqueName('D', testInfo);
    await addCourse(page, course);
    await addAssignment(page, course, `${prefix} later`, 9);
    await addAssignment(page, course, `${prefix} overdue old`, -5);
    await addAssignment(page, course, `${prefix} today`, 0);
    await addAssignment(page, course, `${prefix} overdue recent`, -1);
    await addAssignment(page, course, `${prefix} tomorrow`, 1);

    await page.goto('/');
    const mine = (name: 'Overdue' | 'Upcoming') =>
      list(page, name).getByRole('listitem').filter({ hasText: prefix });

    await expect(mine('Overdue')).toHaveCount(2);
    await expect(mine('Overdue').nth(0)).toContainText(`${prefix} overdue old`);
    await expect(mine('Overdue').nth(0)).toContainText('5 days overdue');
    await expect(mine('Overdue').nth(1)).toContainText('1 day overdue');

    await expect(mine('Upcoming')).toHaveCount(3);
    await expect(mine('Upcoming').nth(0)).toContainText('Due today');
    await expect(mine('Upcoming').nth(1)).toContainText('Due tomorrow');
    await expect(mine('Upcoming').nth(2)).toContainText('Due in 9 days');
    await expect(mine('Upcoming').nth(2)).toContainText('Effort: Not estimated');

    await expectNoAccessibilityViolations(page);
  });

  test('selecting an item opens its details', async ({ page }, testInfo) => {
    const course = uniqueName('Details course', testInfo);
    const title = uniqueName('Open me', testInfo);
    await addCourse(page, course);
    await addAssignment(page, course, title, 3);

    await page.goto('/');
    await page.getByRole('link', { name: title }).click();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(page.locator('dl.details')).toContainText('Due in 3 days');
  });

  test('assignments of archived courses are kept but not listed as deadlines', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Archived deadlines', testInfo);
    const title = uniqueName('Hidden when archived', testInfo);
    await addCourse(page, course);
    await addAssignment(page, course, title, 2);

    await page.goto('/work');
    await page.getByRole('button', { name: `Archive ${course}` }).click();
    await page.goto('/');
    await expect(page.getByRole('link', { name: title })).toHaveCount(0);
    await expect(page.locator('main')).toContainText(/archived course/);
  });

  test('an overdue assignment marked as done leaves the deadlines and can be reopened', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Done course', testInfo);
    const title = uniqueName('Finished essay', testInfo);
    await addCourse(page, course);
    await addAssignment(page, course, title, -2);
    const assignmentUrl = page.url().split('?')[0];

    await page.goto('/');
    await expect(
      list(page, 'Overdue').getByRole('listitem').filter({ hasText: title })
    ).toHaveCount(1);

    await page.goto(assignmentUrl);
    await page.getByRole('button', { name: 'Mark as done' }).click();
    await expect(page.getByRole('status')).toContainText('Assignment marked as done.');
    await expect(page.getByText('Done', { exact: true })).toBeVisible();

    await page.goto('/');
    await expect(page.getByText(title)).toHaveCount(0);

    await page.goto('/work');
    const completed = page.getByRole('list', { name: 'Completed' });
    await expect(completed.getByRole('link', { name: title })).toBeVisible();
    await expectNoAccessibilityViolations(page);

    await page.goto(assignmentUrl);
    await page.getByRole('button', { name: 'Reopen assignment' }).click();
    await expect(page.getByRole('status')).toContainText('Assignment reopened.');
    await page.goto('/');
    await expect(
      list(page, 'Overdue').getByRole('listitem').filter({ hasText: title })
    ).toHaveCount(1);
  });
});
