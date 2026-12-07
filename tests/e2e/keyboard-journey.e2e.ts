import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility';
import { courseRow, taskTitles, uniqueName } from './support/data';

test.describe('R-9 Keyboard-only student journey', () => {
  test('completes course, assignment, error-summary, task and Planner session using only the keyboard', async ({
    page,
    isMobile
  }, testInfo) => {
    test.skip(isMobile, 'Keyboard-only journey runs on the desktop project.');

    const course = uniqueName('Keyboard journey', testInfo);
    const title = uniqueName('Keyboard report', testInfo);
    const taskTitle = 'Keyboard outline';

    // 1. Add a course on My Work using only keyboard focus and Enter.
    await page.goto('/work');
    await page.getByLabel('Course name', { exact: true }).focus();
    await page.keyboard.type(course);
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toContainText('Course added.');
    await expect(courseRow(page, 'Courses', course)).toBeVisible();

    // 2. Open Add assignment via keyboard Enter on the header link and trigger the error summary.
    const addAssignmentLink = page.getByRole('link', { name: 'Add assignment', exact: true });
    await addAssignmentLink.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Add an assignment' });
    await expect(dialog).toBeVisible();

    await dialog.getByRole('button', { name: 'Add assignment' }).focus();
    await page.keyboard.press('Enter');
    const errorSummary = dialog.locator('[data-error-summary]');
    await expect(errorSummary).toBeFocused();
    await expect(errorSummary).toContainText('problems');
    await expectNoAccessibilityViolations(page);

    // 3. Complete and submit the assignment via keyboard.
    await dialog.getByLabel('Title').focus();
    await page.keyboard.type(title);
    await dialog.getByLabel('Course', { exact: true }).selectOption({ label: course });
    await dialog.getByLabel('Due date').fill('2031-03-07');
    await dialog.getByRole('button', { name: 'Add assignment' }).focus();
    await page.keyboard.press('Enter');

    await expect(page.getByRole('status')).toContainText('Assignment added.');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);

    // 4. Break the assignment down into a task using only the keyboard.
    const taskForm = page.getByRole('form', { name: 'Add a task' });
    await taskForm.getByLabel('Task', { exact: true }).focus();
    await page.keyboard.type(taskTitle);
    await taskForm.getByLabel(/Estimated effort/).focus();
    await page.keyboard.type('1.5');
    await page.keyboard.press('Enter');

    await expect(page.getByRole('status')).toContainText('Task added.');
    await expect(taskTitles(page)).toHaveText([taskTitle]);

    // 5. Open Monday in an isolated Planner week using the keyboard, scan axe, and plan the task.
    await page.goto('/planner?week=2031-03-03');
    const mondayLink = page
      .getByRole('list', { name: 'Days of the week' })
      .getByRole('link', { name: /^Monday/ });
    await mondayLink.focus();
    await page.keyboard.press('Enter');

    const dayDialog = page.getByRole('dialog', { name: /^Monday/ });
    await expect(dayDialog).toBeVisible();
    await expectNoAccessibilityViolations(page);

    const planForm = dayDialog.getByRole('form', { name: 'Plan a task' });
    const optionValue = await planForm
      .getByLabel('Task')
      .locator('option')
      .filter({ hasText: title })
      .filter({ hasText: taskTitle })
      .getAttribute('value');
    expect(optionValue).toBeTruthy();
    await planForm.getByLabel('Task').focus();
    await planForm.getByLabel('Task').selectOption(optionValue!);
    await planForm.getByLabel('Hours').fill('1.5');
    await page.keyboard.press('Enter');

    await expect(dayDialog.getByRole('status')).toContainText('Task planned.');
    await page.keyboard.press('Escape');
    await expect(dayDialog).toHaveCount(0);
    await expect(mondayLink).toContainText(taskTitle);
  });

  test('keeps typed values in the form when saving fails with a 409 conflict', async ({
    page,
    context,
    isMobile
  }, testInfo) => {
    test.skip(isMobile, 'Keyboard-only journey runs on the desktop project.');

    const course = uniqueName('Keyboard conflict course', testInfo);
    const title = uniqueName('Keyboard shared report', testInfo);

    await page.goto('/work');
    await page.getByLabel('Course name', { exact: true }).focus();
    await page.keyboard.type(course);
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toContainText('Course added.');

    await page.goto('/work/assignments/new');
    await page.getByLabel('Title').focus();
    await page.keyboard.type(title);
    await page.getByLabel('Course', { exact: true }).selectOption({ label: course });
    await page.getByLabel('Due date').fill('2031-03-07');
    await page.getByRole('button', { name: 'Add assignment' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toContainText('Assignment added.');
    const assignmentUrl = page.url().split('?')[0];

    const other = await context.newPage();
    await page.goto(`${assignmentUrl}/edit`);
    await other.goto(`${assignmentUrl}/edit`);

    // Tab B saves first via keyboard.
    await other.getByLabel('Title').focus();
    await other.getByLabel('Title').fill(`${title} (saved in tab B)`);
    await other.getByRole('button', { name: 'Save changes' }).focus();
    await other.keyboard.press('Enter');
    await expect(other.getByRole('status')).toContainText('Changes saved.');

    // Tab A tries to save stale version via keyboard: 409 keeps every typed field intact.
    const draftTitle = `${title} (keyboard draft)`;
    const draftNotes = 'Keep these notes after the 409 conflict.';
    await page.getByLabel('Title').fill(draftTitle);
    await page.getByLabel('Notes').fill(draftNotes);
    await page.getByRole('button', { name: 'Save changes' }).focus();
    await page.keyboard.press('Enter');

    const conflict = page.getByRole('alert').filter({ hasText: 'changed elsewhere' });
    await expect(conflict).toBeFocused();
    await expect(page.getByLabel('Title')).toHaveValue(draftTitle);
    await expect(page.getByLabel('Notes')).toHaveValue(draftNotes);
    await expectNoAccessibilityViolations(page);

    await other.close();
  });
});
