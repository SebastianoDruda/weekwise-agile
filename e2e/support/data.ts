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
