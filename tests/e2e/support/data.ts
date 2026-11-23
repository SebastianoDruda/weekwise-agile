import { expect, type Page, type TestInfo } from '@playwright/test';

/** A name that is unique per test run and project, so tests never depend on each other. */
export function uniqueName(prefix: string, testInfo: TestInfo): string {
  const random = Math.random().toString(36).slice(2, 7);
  return `${prefix} ${testInfo.project.name} ${random}`;
}

/** Adds a course through the UI and waits for the confirmation. */
export async function addCourse(page: Page, name: string): Promise<void> {
  await page.goto('/work');
  await page.getByLabel('Course name', { exact: true }).fill(name);
  await page.getByRole('button', { name: 'Add course' }).click();
  await expect(page.getByRole('status')).toContainText('Course added.');
}

/** The list item of a course in one of the course lists on My Work. */
export function courseRow(page: Page, listName: 'Courses' | 'Archived courses', name: string) {
  return page
    .getByRole('list', { name: listName, exact: true })
    .getByRole('listitem')
    .filter({ hasText: name });
}

/** Adds an assignment through the UI and returns the URL of its details page. */
export async function addAssignment(
  page: Page,
  values: { title: string; course: string; dueDate: string; effort?: string }
): Promise<string> {
  await page.goto('/work/assignments/new');
  await page.getByLabel('Title').fill(values.title);
  await page.getByLabel('Course', { exact: true }).selectOption({ label: values.course });
  await page.getByLabel('Due date').fill(values.dueDate);
  if (values.effort) await page.getByLabel(/Estimated effort/).fill(values.effort);
  await page.getByRole('button', { name: 'Add assignment' }).click();
  await expect(page.getByRole('status')).toContainText('Assignment added.');
  return page.url().split('?')[0];
}

/** Adds a task on the current assignment page and waits for the confirmation. */
export async function addTask(page: Page, title: string, effort = ''): Promise<void> {
  const form = page.getByRole('form', { name: 'Add a task' });
  await form.getByLabel('Task', { exact: true }).fill(title);
  await form.getByLabel(/Estimated effort/).fill(effort);
  await form.getByRole('button', { name: 'Add task' }).click();
  // Wait until the task is listed and the form is empty again, so the next entry cannot be
  // cleared by this submission finishing late.
  await expect(taskTitles(page).filter({ hasText: title })).toHaveCount(1);
  await expect(form.getByLabel('Task', { exact: true })).toHaveValue('');
  await expect(page.getByRole('status')).toContainText('Task added.');
}

/** The task titles of the current assignment page, in their order. */
export function taskTitles(page: Page) {
  return page.getByRole('list', { name: 'Tasks' }).locator('.task__title');
}
