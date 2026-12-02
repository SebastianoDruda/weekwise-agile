import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addAssignment, addCourse, uniqueName } from './support/data.ts';

test.describe('US-13 Draft a study invitation', () => {
  test('an invitation starts from an assignment, is edited and stays saved', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Invite course', testInfo);
    const title = uniqueName('Group project', testInfo);
    await addCourse(page, course);
    const assignmentUrl = await addAssignment(page, { title, course, dueDate: '2026-12-16' });

    await page.goto(assignmentUrl);
    await page.getByRole('link', { name: 'Invite classmates' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'New study invitation' })
    ).toBeVisible();
    // The assignment is preselected and its title and an editable message are suggested.
    await expect(page.getByLabel('Assignment')).toHaveValue(/\d+/);
    await expect(page.getByLabel('Topic')).toHaveValue(title);
    await expect(page.getByLabel(/^Message/)).toHaveValue(new RegExp(`working on “${title}”`));
    await expectNoAccessibilityViolations(page);

    await page.getByLabel(/^Date/).fill('2026-12-10');
    await page.getByLabel(/^Time/).fill('14:30');
    await page.getByLabel(/^Place/).fill('Library, room 2');
    await page.getByRole('button', { name: 'Save draft' }).click();

    await expect(page.getByRole('status')).toContainText('Nothing has been sent.');
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
    const preview = page.locator('.preview__text');
    await expect(preview).toContainText(`Study session: ${title}`);
    await expect(preview).toContainText(`For: ${title} (${course})`);
    await expect(preview).toContainText('When: Thursday, 10 December 2026 at 14:30');
    await expect(preview).toContainText('Where: Library, room 2');
    await expectNoAccessibilityViolations(page);

    await page.getByRole('link', { name: 'Edit invitation' }).click();
    await page.getByLabel(/^Place/).fill('Online');
    await page.getByLabel(/^Message/).fill('Bring your notes.');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('status')).toContainText('Invitation saved.');
    await expect(preview).toContainText('Where: Online');

    // Drafts are stored locally: they are still there after a reload and listed in Connect.
    await page.reload();
    await expect(preview).toContainText('Bring your notes.');
    await page.goto('/connect');
    await expect(page.getByRole('list', { name: /Study invitations/ })).toContainText(title);
  });

  test('a topic-only invitation reports problems, and can be deleted after confirming', async ({
    page
  }, testInfo) => {
    const topic = uniqueName('Exam revision', testInfo);
    await page.goto('/connect');
    await page.getByRole('link', { name: 'New invitation' }).click();

    await page.getByLabel(/^Time/).fill('10:00');
    await page.getByRole('button', { name: 'Save draft' }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary).toContainText('Enter what you want to study together.');
    await expect(summary).toContainText('Add a date as well, or leave the time empty.');

    await page.getByLabel('Topic').fill(topic);
    await page.getByLabel(/^Time/).fill('');
    await page.getByRole('button', { name: 'Save draft' }).click();
    await expect(page.getByRole('status')).toContainText('Invitation saved as a draft');
    await expect(page.locator('.preview__text')).toHaveText(`Study session: ${topic}`);

    await page.getByRole('link', { name: 'Delete invitation…' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Delete this invitation?' })
    ).toBeVisible();
    await page.getByRole('button', { name: 'Delete invitation' }).click();
    await expect(page).toHaveURL(/\/connect\?notice=invitation-removed/);
    await expect(page.getByRole('status')).toContainText('Invitation deleted.');
    await expect(page.getByRole('main')).not.toContainText(topic);
  });
});
