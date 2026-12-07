import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { addAssignment, addCourse, addTask } from './support/data.ts';
import { isoDateFromToday } from './support/dates.ts';

/** Runs on its own server (project "backup"): restoring replaces all data of the app. */
test.describe('US-12 Protect my saved work', () => {
  test('a backup is exported, and restoring it needs confirmation and replaces the data', async ({
    page
  }, testInfo) => {
    await addCourse(page, 'Backup course');
    await addAssignment(page, {
      title: 'Backup assignment',
      course: 'Backup course',
      dueDate: isoDateFromToday(4)
    });
    await addTask(page, 'Backup task', '2');

    await page.goto('/backup');
    await expect(page.getByRole('heading', { level: 1, name: 'Backup and restore' })).toBeVisible();
    await expect(page.getByText('You have 1 course, 1 assignment, 1 task')).toBeVisible();
    await expectNoAccessibilityViolations(page);
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download backup' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^weekwise-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const file = testInfo.outputPath('backup.json');
    await download.saveAs(file);
    expect(JSON.parse(readFileSync(file, 'utf8'))).toMatchObject({
      format: 'weekwise-backup',
      version: 3
    });

    await addCourse(page, 'Added after the backup');

    // Check the file, then cancel: nothing changes.
    await page.goto('/backup');
    await page.getByLabel('Backup file').setInputFiles(file);
    await page.getByRole('button', { name: 'Check file' }).click();
    const confirm = page.getByRole('region', { name: 'Replace your data with this backup?' });
    await expect(confirm).toContainText('It contains 1 course, 1 assignment, 1 task');
    await expect(confirm).toContainText('Restoring replaces everything you have now — 2 courses');
    await expectNoAccessibilityViolations(page);
    await confirm.getByRole('link', { name: 'Cancel' }).click();
    await page.goto('/work');
    await expect(page.locator('.course-name', { hasText: 'Added after the backup' })).toBeVisible();

    // Check again and confirm.
    await page.goto('/backup');
    await page.getByLabel('Backup file').setInputFiles(file);
    await page.getByRole('button', { name: 'Check file' }).click();
    await page.getByRole('button', { name: 'Replace my data' }).click();
    await expect(page.getByRole('status')).toContainText('Backup restored.');
    await page.goto('/work');
    await expect(page.locator('.course-name', { hasText: 'Added after the backup' })).toHaveCount(
      0
    );
    await page.getByRole('link', { name: 'Backup assignment' }).click();
    await expect(page.getByRole('list', { name: 'Tasks' })).toContainText('Backup task');
  });

  test('an invalid or foreign file is rejected and never changes anything', async ({ page }) => {
    await page.goto('/backup');
    const before = await page.locator('.section-hint').first().textContent();

    await page.getByLabel('Backup file').setInputFiles({
      name: 'notes.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"hello": "world"}')
    });
    await page.getByRole('button', { name: 'Check file' }).click();
    await expect(page.getByRole('alert')).toHaveText(
      /This is not a Weekwise backup file\. Nothing was changed\./
    );
    await expect(page.getByLabel('Backup file')).toHaveAttribute('aria-invalid', 'true');

    await page.getByLabel('Backup file').setInputFiles({
      name: 'broken.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{ broken')
    });
    await page.getByRole('button', { name: 'Check file' }).click();
    await expect(page.getByRole('alert')).toContainText('not a valid backup (JSON) file');

    await page.goto('/backup');
    await expect(page.locator('.section-hint').first()).toHaveText(before!);
  });

  test('the sidebar links to Backup and restore', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Backup and restore' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Backup and restore' })).toBeVisible();
  });
});
