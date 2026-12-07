import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addCourse, courseRow, uniqueName } from './support/data.ts';

test.describe('US-03 Organize courses', () => {
  test('a course can be added and is still there after reloading', async ({ page }, testInfo) => {
    const name = uniqueName('Agile Practices', testInfo);
    await addCourse(page, name);

    await expect(courseRow(page, 'Courses', name)).toBeVisible();
    await expect(page.getByLabel('Course name', { exact: true })).toHaveValue('');

    await page.reload();
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
  });

  test('a blank course name shows an error next to the field', async ({ page }) => {
    await page.goto('/work');
    const field = page.getByLabel('Course name', { exact: true });
    await field.fill('   ');
    await page.getByRole('button', { name: 'Add course' }).click();

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(/Enter a course name\./);
    await expect(field).toBeFocused();
    await expectNoAccessibilityViolations(page);
  });

  test('a duplicate active course name is rejected and the input is kept', async ({
    page
  }, testInfo) => {
    const name = uniqueName('Databases', testInfo);
    await addCourse(page, name);

    const field = page.getByLabel('Course name', { exact: true });
    await field.fill(name.toUpperCase());
    await page.getByRole('button', { name: 'Add course' }).click();

    await expect(field).toHaveAccessibleDescription(/already have an active course/);
    await expect(field).toHaveValue(name.toUpperCase());
    await expect(courseRow(page, 'Courses', name)).toHaveCount(1);
  });

  test('a course can be renamed', async ({ page }, testInfo) => {
    const name = uniqueName('HCI', testInfo);
    const newName = `${name} renamed`;
    await addCourse(page, name);

    const row = courseRow(page, 'Courses', name);
    await row.getByText('Rename').click();
    const field = row.getByLabel(`New name for ${name}`);
    await field.fill(newName);
    await row.getByRole('button', { name: 'Save name' }).click();

    await expect(page.getByRole('status')).toContainText('Course renamed.');
    await expect(courseRow(page, 'Courses', newName)).toBeVisible();
  });

  test('renaming to a blank name keeps the old name and explains why', async ({
    page
  }, testInfo) => {
    const name = uniqueName('Statistics', testInfo);
    await addCourse(page, name);

    const row = courseRow(page, 'Courses', name);
    await row.getByText('Rename').click();
    await row.getByLabel(`New name for ${name}`).fill('');
    await row.getByRole('button', { name: 'Save name' }).click();

    const field = page.getByLabel(`New name for ${name}`);
    await expect(field).toHaveAccessibleDescription(/Enter a course name\./);
    await page.reload();
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
  });

  test('archiving keeps the course and it can be restored', async ({ page }, testInfo) => {
    const name = uniqueName('Algorithms', testInfo);
    await addCourse(page, name);

    await page.getByRole('button', { name: `Archive ${name}` }).click();
    await expect(page.getByRole('status')).toContainText('Nothing was deleted');
    await expect(courseRow(page, 'Courses', name)).toHaveCount(0);
    await expect(courseRow(page, 'Archived courses', name)).toBeVisible();

    await page.getByRole('button', { name: `Restore ${name}` }).click();
    await expect(page.getByRole('status')).toContainText('Course restored.');
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
  });

  test('#39: archiving can be undone straight from the confirmation', async ({
    page
  }, testInfo) => {
    const name = uniqueName('Undo course', testInfo);
    await addCourse(page, name);

    await page.getByRole('button', { name: `Archive ${name}` }).click();
    const status = page.getByRole('status');
    await expect(status).toContainText('Course archived.');
    await expect(courseRow(page, 'Archived courses', name)).toBeVisible();

    await status.getByRole('button', { name: `Undo archiving ${name}` }).click();
    await expect(status).toContainText('Course restored.');
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
    await expect(courseRow(page, 'Archived courses', name)).toHaveCount(0);
    // Undo is offered only right after archiving.
    await expect(page.getByRole('button', { name: /^Undo archiving/ })).toHaveCount(0);
  });

  test('an archived course without assignments can be deleted', async ({ page }, testInfo) => {
    const name = uniqueName('Typo course', testInfo);
    await addCourse(page, name);
    await page.getByRole('button', { name: `Archive ${name}` }).click();
    await expect(page.getByRole('status')).toContainText('Course archived.');

    await page.getByRole('link', { name: `Delete ${name}` }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Delete this course?' })
    ).toBeVisible();
    await expectNoAccessibilityViolations(page);
    await page.getByRole('button', { name: 'Delete course' }).click();
    await expect(page.getByRole('status')).toContainText('Course deleted.');
    await expect(courseRow(page, 'Archived courses', name)).toHaveCount(0);
  });

  test('courses can be added with the keyboard only', async ({ page, isMobile }, testInfo) => {
    test.skip(isMobile, 'Keyboard use is checked on the desktop project.');
    const name = uniqueName('Keyboard course', testInfo);
    await page.goto('/work');
    await page.getByLabel('Course name', { exact: true }).focus();
    await page.keyboard.type(name);
    await page.keyboard.press('Enter');
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
  });
});
