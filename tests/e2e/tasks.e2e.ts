import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addAssignment, addCourse, addTask, taskTitles, uniqueName } from './support/data.ts';
import { isoDateFromToday } from './support/dates.ts';

test.describe('US-06 Break down an assignment', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    const course = uniqueName('Software Engineering', testInfo);
    await addCourse(page, course);
    await addAssignment(page, {
      title: uniqueName('Project report', testInfo),
      course,
      dueDate: isoDateFromToday(7)
    });
  });

  test('tasks can be added, changed and are kept after a reload', async ({ page }) => {
    await expect(page.getByText('No tasks yet. Add the first step below.')).toBeVisible();
    await addTask(page, 'Outline the chapters', '1,5');
    await addTask(page, 'Write the introduction');
    await expect(taskTitles(page)).toHaveText(['Outline the chapters', 'Write the introduction']);
    const list = page.getByRole('list', { name: 'Tasks' });
    await expect(list.getByRole('listitem').first()).toContainText('1 h 30 min');
    await expect(list.getByRole('listitem').nth(1)).toContainText('Not estimated');
    await expectNoAccessibilityViolations(page);

    const item = list.getByRole('listitem').nth(1);
    await item.locator('summary').click();
    await item.getByLabel('Task', { exact: true }).fill('Write the introduction and goals');
    await item.getByLabel(/Estimated effort/).fill('2');
    await item.getByRole('button', { name: 'Save task' }).click();
    await expect(page.getByRole('status')).toContainText('Task saved.');

    await page.reload();
    await expect(taskTitles(page)).toHaveText([
      'Outline the chapters',
      'Write the introduction and goals'
    ]);
    await expect(list.getByRole('listitem').nth(1)).toContainText('2 h');
  });

  test('an empty task is explained next to the field and keeps the effort typed', async ({
    page
  }) => {
    const form = page.getByRole('form', { name: 'Add a task' });
    await form.getByLabel(/Estimated effort/).fill('3');
    await form.getByRole('button', { name: 'Add task' }).click();
    const title = form.getByLabel('Task', { exact: true });
    await expect(title).toBeFocused();
    await expect(title).toHaveAccessibleDescription(/Enter a task\./);
    await expect(form.getByLabel(/Estimated effort/)).toHaveValue('3');
  });

  test('tasks can be reordered with the keyboard, focus stays on the moved task', async ({
    page
  }) => {
    await addTask(page, 'A first');
    await addTask(page, 'B second');
    await addTask(page, 'C third');

    const up = page.getByRole('button', { name: 'Move “C third” up' });
    await up.focus();
    await page.keyboard.press('Enter');
    await expect(taskTitles(page)).toHaveText(['A first', 'C third', 'B second']);
    await expect(page.getByRole('status')).toContainText('It is now task 2 of 3.');
    await expect(up).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(taskTitles(page)).toHaveText(['C third', 'A first', 'B second']);
    // At the top the up button is disabled, so focus moves to the down button of the same task.
    await expect(up).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Move “C third” down' })).toBeFocused();

    await page.reload();
    await expect(taskTitles(page)).toHaveText(['C third', 'A first', 'B second']);
  });

  test('removing a task asks for confirmation first', async ({ page }) => {
    await addTask(page, 'Keep me');
    await addTask(page, 'Remove me', '1');

    await page.getByRole('link', { name: 'Remove “Remove me”' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Remove this task?' })).toBeVisible();
    await expect(page.getByText('This permanently removes the task “Remove me”')).toBeVisible();
    await expectNoAccessibilityViolations(page);
    await page.getByRole('link', { name: 'Cancel' }).click();
    await expect(taskTitles(page)).toHaveText(['Keep me', 'Remove me']);

    await page.getByRole('link', { name: 'Remove “Remove me”' }).click();
    await page.getByRole('button', { name: 'Remove task' }).click();
    await expect(page.getByRole('status')).toContainText('Task removed.');
    await expect(taskTitles(page)).toHaveText(['Keep me']);
  });
});
