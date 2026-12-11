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
    // Hours and minutes are accepted as well as decimal hours (student feedback P2).
    await item.getByLabel(/Estimated effort/).fill('2:15');
    await item.getByRole('button', { name: 'Save task' }).click();
    await expect(page.getByRole('status')).toContainText('Task saved.');

    await page.reload();
    await expect(taskTitles(page)).toHaveText([
      'Outline the chapters',
      'Write the introduction and goals'
    ]);
    await expect(list.getByRole('listitem').nth(1)).toContainText('2 h 15 min');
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

  test('opening Change keeps Remove before the editor in keyboard order', async ({
    page,
    isMobile
  }) => {
    test.skip(isMobile, 'Keyboard order is checked on the desktop project.');
    await addTask(page, 'Draft the outline');
    const item = page.getByRole('list', { name: 'Tasks' }).getByRole('listitem');
    const change = item.getByRole('button', { name: 'Change “Draft the outline”' });
    const remove = item.getByRole('link', { name: 'Remove “Draft the outline”' });

    await change.focus();
    await page.keyboard.press('Tab');
    await expect(remove).toBeFocused();

    await change.focus();
    await page.keyboard.press('Enter');
    await expect(item.locator('details')).toHaveJSProperty('open', true);
    await page.keyboard.press('Tab');
    await expect(remove).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(item.getByLabel('Task', { exact: true })).toBeFocused();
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

  test('#85: removing a planned task warns about its planned sessions and clears them', async ({
    page
  }, testInfo) => {
    await addTask(page, 'Planned step', '2');
    const assignmentUrl = page.url();
    const isMobileProject = testInfo.project.name === 'mobile';
    const week = isMobileProject ? '2028-05-08' : '2028-05-01';
    const expectedDay = isMobileProject ? 'Mon 8 May' : 'Mon 1 May';

    // Plan the task on a dedicated future week (avoiding other tests' weeks).
    await page.goto(`/planner?week=${week}`);
    const dayLink = page
      .getByRole('list', { name: 'Days of the week' })
      .getByRole('link', { name: /^Monday/ });
    await dayLink.click();
    const dialog = page.getByRole('dialog', { name: /^Monday/ });
    const form = dialog.getByRole('form', { name: 'Plan a task' });
    const value = await form
      .getByLabel('Task')
      .locator('option', { hasText: 'Planned step' })
      .getAttribute('value');
    await form.getByLabel('Task').selectOption(value!);
    await form.getByLabel('Hours').fill('1');
    await form.getByRole('button', { name: 'Plan task' }).click();
    await expect(dialog.getByRole('status')).toContainText('Task planned.');

    await page.goto(assignmentUrl);
    await page.getByRole('link', { name: 'Remove “Planned step”' }).click();
    await expect(
      page.getByText(`Also removes 1 planned session (${expectedDay}, 1 h).`)
    ).toBeVisible();
    await page.getByRole('button', { name: 'Remove task' }).click();
    await expect(page.getByRole('status')).toContainText('Task removed.');

    await page.goto(`/planner?week=${week}`);
    await expect(dayLink).not.toContainText('Planned step');
    await dayLink.click();
    await expect(
      page.getByRole('dialog', { name: /^Monday/ }).getByText('Nothing planned on this day yet.')
    ).toBeVisible();
  });
});

test.describe('US-07 See task progress', () => {
  test('tasks can be completed and reopened; progress updates and persists', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Statistics', testInfo);
    const title = uniqueName('Exercise sheet', testInfo);
    await addCourse(page, course);
    const url = await addAssignment(page, { title, course, dueDate: isoDateFromToday(5) });
    await addTask(page, 'Exercise 1', '1');
    await addTask(page, 'Exercise 2');

    const progress = page.getByTestId('task-progress');
    await expect(progress).toContainText('0 of 2 tasks done');
    await expect(progress).toContainText('1 h estimated remaining, plus 1 task not estimated');

    const done = page.getByRole('button', { name: 'Done: Exercise 1' });
    await expect(done).toHaveAttribute('aria-pressed', 'false');
    await done.focus();
    await page.keyboard.press('Enter');
    await expect(done).toHaveAttribute('aria-pressed', 'true');
    await expect(done).toBeFocused();
    await expect(page.getByRole('status')).toContainText('Done: “Exercise 1”. 1 of 2 tasks done.');
    await expect(progress).toContainText('1 of 2 tasks done');
    await expect(
      page.getByRole('list', { name: 'Tasks' }).getByText('Done', { exact: true })
    ).toHaveCount(1);
    await expectNoAccessibilityViolations(page);

    await page.reload();
    await expect(progress).toContainText('1 of 2 tasks done');

    await page.goto('/work');
    const row = page.getByRole('listitem').filter({ hasText: title });
    await expect(row).toContainText('1 of 2 tasks done');

    await page.goto(url);
    await page.getByRole('button', { name: 'Done: Exercise 2' }).click();
    await expect(progress).toContainText('All 2 tasks done');
    await page.getByRole('button', { name: 'Done: Exercise 1' }).click();
    await expect(page.getByRole('status')).toContainText('Reopened: “Exercise 1”.');
    await expect(progress).toContainText('1 of 2 tasks done');
  });
});
