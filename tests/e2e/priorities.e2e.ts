import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addAssignment, addCourse, addTask, uniqueName } from './support/data.ts';

/**
 * The shared test server keeps the records of earlier tests. These tests use due dates long in
 * the past, so their tasks rank first; the mobile project runs after the desktop one and uses
 * even earlier dates.
 */
const dates = (project: string) =>
  project === 'mobile' ? ['2000-06-10', '2000-06-11'] : ['2001-06-10', '2001-06-11'];

test.describe('US-11 Understand basic priorities', () => {
  test('unfinished tasks are ranked by visible rules and completing one updates the list', async ({
    page
  }, testInfo) => {
    const [earlier, later] = dates(testInfo.project.name);
    const course = uniqueName('Priorities', testInfo);
    const tag = uniqueName('', testInfo).trim();
    await addCourse(page, course);

    await addAssignment(page, { title: `Report ${tag}`, course, dueDate: later });
    await addTask(page, `Report part 1 ${tag}`);
    await addTask(page, `Report part 2 ${tag}`);
    const quizUrl = await addAssignment(page, { title: `Quiz ${tag}`, course, dueDate: earlier });
    await addTask(page, `Quiz prep ${tag}`);

    await page.goto('/');
    const list = page.getByRole('list', { name: /^Next tasks/ });
    const items = list.getByRole('listitem');
    await expect(items.nth(0)).toContainText(`Quiz prep ${tag}`);
    // The position is explained by the due status and the task's place in its assignment.
    await expect(items.nth(0)).toContainText('days overdue');
    await expect(items.nth(0)).toContainText(`Quiz ${tag} · task 1`);
    await expect(items.nth(1)).toContainText(`Report part 1 ${tag}`);
    await expect(items.nth(2)).toContainText(`Report part 2 ${tag}`);
    await expect(items.nth(2)).toContainText(`Report ${tag} · task 2`);

    await page.getByText('How this order is made').click();
    await expect(page.getByText('Tasks of overdue assignments come first.')).toBeVisible();
    await expect(
      page.getByText('Weekwise never changes or completes a task on its own.')
    ).toBeVisible();
    await expectNoAccessibilityViolations(page);

    // Reloading does not change anything: the order is deterministic.
    await page.reload();
    await expect(items.nth(0)).toContainText(`Quiz prep ${tag}`);

    await page.goto(quizUrl);
    await page.getByRole('button', { name: `Done: Quiz prep ${tag}` }).click();
    await expect(page.getByRole('status')).toContainText('Done:');
    await page.goto('/');
    await expect(items.nth(0)).toContainText(`Report part 1 ${tag}`);
    await expect(list).not.toContainText(`Quiz prep ${tag}`);

    await items.nth(0).getByRole('link').click();
    await expect(page.getByRole('heading', { level: 1, name: `Report ${tag}` })).toBeVisible();
  });
});
