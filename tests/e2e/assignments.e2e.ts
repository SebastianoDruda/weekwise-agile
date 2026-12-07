import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addAssignment, addCourse, uniqueName } from './support/data.ts';

async function fillAssignment(
  page: Page,
  values: { title: string; course?: string; dueDate: string; effort?: string; notes?: string }
) {
  await page.getByLabel('Title').fill(values.title);
  if (values.course)
    await page.getByLabel('Course', { exact: true }).selectOption({ label: values.course });
  await page.getByLabel('Due date').fill(values.dueDate);
  await page.getByLabel(/Estimated effort/).fill(values.effort ?? '');
  await page.getByLabel(/Notes/).fill(values.notes ?? '');
}

function detail(page: Page, term: string) {
  return page.locator('dl.details div').filter({ has: page.getByText(term, { exact: true }) });
}

test.describe('US-04 Track assignments', () => {
  test('an assignment with title, course and due date can be added and opened', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Agile', testInfo);
    const title = uniqueName('Sprint report', testInfo);
    await addCourse(page, course);

    await page.getByRole('link', { name: 'Add assignment', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Add an assignment' })).toBeVisible();
    await fillAssignment(page, { title, course, dueDate: '2026-11-30', effort: '2,5' });
    await page.getByRole('button', { name: 'Add assignment' }).click();

    await expect(page.getByRole('status')).toContainText('Assignment added.');
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await expect(detail(page, 'Course')).toContainText(course);
    await expect(detail(page, 'Due date')).toContainText('Monday, 30 November 2026');
    await expect(detail(page, 'Estimated effort')).toContainText('2 h 30 min');
    await expectNoAccessibilityViolations(page);

    await page.reload();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
  });

  test('an empty effort is shown as "Not estimated", never as zero', async ({ page }, testInfo) => {
    const course = uniqueName('Statistics', testInfo);
    const title = uniqueName('Exercise sheet', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await fillAssignment(page, { title, course, dueDate: '2026-12-02' });
    await page.getByRole('button', { name: 'Add assignment' }).click();

    await expect(detail(page, 'Estimated effort')).toHaveText(/Not estimated/);
  });

  test('missing fields are listed in an error summary and the input is kept', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Databases', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await page.getByLabel(/Notes/).fill('Remember the ER diagram.');
    await page.getByRole('button', { name: 'Add assignment' }).click();

    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('heading')).toHaveText('There are 3 problems');
    await expect(summary.getByRole('link')).toHaveText([
      'Enter a title.',
      'Choose a course.',
      'Enter a due date.'
    ]);
    await expect(page.getByLabel('Title')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel(/Notes/)).toHaveValue('Remember the ER diagram.');
    await expect(page).toHaveTitle(/^Error: /);
    await expectNoAccessibilityViolations(page);

    await summary.getByRole('link', { name: 'Enter a title.' }).click();
    await expect(page.getByLabel('Title')).toBeFocused();
  });

  test('a zero effort is rejected with a hint to leave it empty', async ({ page }, testInfo) => {
    const course = uniqueName('Algorithms', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await fillAssignment(page, {
      title: uniqueName('Proof', testInfo),
      course,
      dueDate: '2026-12-10',
      effort: '0'
    });
    await page.getByRole('button', { name: 'Add assignment' }).click();
    await expect(page.getByLabel(/Estimated effort/)).toHaveAccessibleDescription(
      /Leave it empty if you do not know yet/
    );
  });

  test('an assignment can be edited, including clearing its effort', async ({ page }, testInfo) => {
    const course = uniqueName('HCI', testInfo);
    const title = uniqueName('Prototype', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await fillAssignment(page, { title, course, dueDate: '2026-12-01', effort: '4' });
    await page.getByRole('button', { name: 'Add assignment' }).click();

    // The edit form opens in a dialog on top of the assignment page.
    await page.getByRole('link', { name: 'Edit assignment' }).click();
    const dialog = page.getByRole('dialog', { name: 'Edit assignment' });
    await expect(dialog.getByLabel(/Estimated effort/)).toHaveValue('4');
    await dialog.getByLabel('Title').fill(`${title} v2`);
    await dialog.getByLabel('Due date').fill('2026-12-08');
    await dialog.getByLabel(/Estimated effort/).fill('');
    await dialog.getByRole('button', { name: 'Save changes' }).click();

    await expect(page.getByRole('status')).toContainText('Changes saved.');
    await expect(page.getByRole('heading', { level: 1, name: `${title} v2` })).toBeVisible();
    await expect(detail(page, 'Due date')).toContainText('Tuesday, 8 December 2026');
    await expect(detail(page, 'Estimated effort')).toContainText('Not estimated');
  });

  test('Cancel on the edit page leaves the assignment unchanged', async ({ page }, testInfo) => {
    const course = uniqueName('Ethics', testInfo);
    const title = uniqueName('Essay', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await fillAssignment(page, { title, course, dueDate: '2026-12-03' });
    await page.getByRole('button', { name: 'Add assignment' }).click();

    await page.getByRole('link', { name: 'Edit assignment' }).click();
    const dialog = page.getByRole('dialog', { name: 'Edit assignment' });
    await dialog.getByLabel('Title').fill('Something else');
    await dialog.getByRole('link', { name: 'Cancel' }).click();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
  });

  test('#41: a save made meanwhile in another tab is not overwritten without asking', async ({
    page,
    context
  }, testInfo) => {
    const course = uniqueName('Concurrent', testInfo);
    const title = uniqueName('Shared report', testInfo);
    await addCourse(page, course);
    const url = await addAssignment(page, { title, course, dueDate: '2027-01-20' });

    // Two tabs open the edit page of the same assignment.
    const other = await context.newPage();
    await page.goto(`${url}/edit`);
    await other.goto(`${url}/edit`);

    await other.getByLabel('Title').fill(`${title} (tab B)`);
    await other.getByRole('button', { name: 'Save changes' }).click();
    await expect(other.getByRole('status')).toContainText('Changes saved.');

    await page.getByLabel('Title').fill(`${title} (tab A)`);
    await page.getByRole('button', { name: 'Save changes' }).click();
    const conflict = page.getByRole('alert').filter({ hasText: 'changed elsewhere' });
    await expect(conflict).toBeFocused();
    await expect(conflict.getByRole('row', { name: /^Title/ })).toContainText(`${title} (tab B)`);
    await expect(conflict.getByRole('row', { name: /^Title/ })).toContainText(`${title} (tab A)`);
    // What was typed is kept, and nothing was overwritten yet.
    await expect(page.getByLabel('Title')).toHaveValue(`${title} (tab A)`);
    await expectNoAccessibilityViolations(page);
    // Tab B is on the assignment page after saving; its version is still the saved one.
    await other.reload();
    await expect(other.getByRole('heading', { level: 1 })).toHaveText(`${title} (tab B)`);

    await page.getByRole('button', { name: 'Save my changes anyway' }).click();
    await expect(page.getByRole('status')).toContainText('Changes saved.');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(`${title} (tab A)`);
    await other.close();
  });

  test('the course row link preselects its course', async ({ page }, testInfo) => {
    const course = uniqueName('Networks', testInfo);
    await addCourse(page, course);
    await page.getByRole('link', { name: `Add assignment to ${course}` }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Add an assignment' })).toBeVisible();
    await expect(page.getByLabel('Course', { exact: true })).toHaveValue(/\d+/);
    await expect(page.getByLabel('Course', { exact: true }).locator('option:checked')).toHaveText(
      course
    );
  });

  test('archiving a course keeps its assignments (US-03)', async ({ page }, testInfo) => {
    const course = uniqueName('Old course', testInfo);
    const title = uniqueName('Kept assignment', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await fillAssignment(page, { title, course, dueDate: '2026-12-15' });
    await page.getByRole('button', { name: 'Add assignment' }).click();

    await page.goto('/work');
    await page.getByRole('button', { name: `Archive ${course}` }).click();

    const archivedRow = page
      .getByRole('list', { name: 'Archived courses', exact: true })
      .getByRole('listitem')
      .filter({ hasText: course });
    await expect(archivedRow).toContainText('1 assignment kept');
    const item = page
      .getByRole('list', { name: 'Assignments', exact: true })
      .getByRole('listitem')
      .filter({ hasText: title });
    await expect(item).toContainText('(archived)');
    await item.getByRole('link', { name: title }).click();
    await expect(detail(page, 'Course')).toContainText('(archived course)');
  });

  test('an unknown assignment shows the not-found page', async ({ page }) => {
    const response = await page.goto('/work/assignments/999999');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    expect((await page.goto('/work/assignments/abc'))?.status()).toBe(404);
  });

  test('#84: unsaved edits in the Add assignment dialog are guarded and focus returns on close', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Modal guard', testInfo);
    await addCourse(page, course);

    const trigger = page.getByRole('link', { name: 'Add assignment', exact: true });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Add an assignment' });
    await expect(dialog).toBeVisible();

    await dialog.getByLabel('Title').fill('Draft title');
    // Clicking the backdrop outside the dialog body keeps unsaved input intact.
    await page.mouse.click(5, 5);
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel('Title')).toHaveValue('Draft title');

    // Escape asks before discarding unsaved edits; confirming closes and returns focus.
    await page.keyboard.press('Escape');
    const guard = dialog.getByRole('alertdialog', { name: 'Unsaved changes' });
    await expect(guard).toBeVisible();
    // A second Escape right away must not close the dialog either.
    await page.keyboard.press('Escape');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel('Title')).toHaveValue('Draft title');
    await expectNoAccessibilityViolations(page);

    await guard.getByRole('button', { name: 'Close without saving' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test('an assignment can be deleted after a confirmation that lists what goes with it', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Delete course', testInfo);
    const title = uniqueName('Duplicate report', testInfo);
    await addCourse(page, course);
    const url = await addAssignment(page, { title, course, dueDate: '2030-01-15' });

    await page.goto(url);
    await page.getByRole('link', { name: 'Delete assignment' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Delete this assignment?' })
    ).toBeVisible();
    await expect(page.getByText('Also deletes 0 tasks of this assignment.')).toBeVisible();
    await expectNoAccessibilityViolations(page);

    await page.getByRole('button', { name: 'Delete assignment' }).click();
    await expect(page.getByRole('status')).toContainText('Assignment deleted.');
    await expect(page.getByRole('link', { name: title })).toHaveCount(0);
    expect((await page.goto(url))?.status()).toBe(404);
  });

  test('My Work can show the assignments of one course, and the filter is in the address', async ({
    page
  }, testInfo) => {
    const first = uniqueName('Filter A', testInfo);
    const second = uniqueName('Filter B', testInfo);
    await addCourse(page, first);
    await addCourse(page, second);
    const inFirst = uniqueName('Only in A', testInfo);
    const inSecond = uniqueName('Only in B', testInfo);
    await addAssignment(page, { title: inFirst, course: first, dueDate: '2030-02-01' });
    await addAssignment(page, { title: inSecond, course: second, dueDate: '2030-02-02' });

    await page.goto('/work');
    await page.getByLabel('Filter by course').selectOption({ label: first });
    await page.getByRole('button', { name: 'Show', exact: true }).click();
    await expect(page).toHaveURL(/[?&]course=\d+/);
    await expect(page.getByRole('link', { name: inFirst })).toBeVisible();
    await expect(page.getByRole('link', { name: inSecond })).toHaveCount(0);
  });
});
