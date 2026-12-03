import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { uniqueName } from './support/data.ts';

test.describe('US-15 Save useful opportunities', () => {
  test('title and category are required; deadline, link and tags are optional and kept', async ({
    page
  }, testInfo) => {
    const title = uniqueName('Data internship', testInfo);
    await page.goto('/connect');
    await page.getByRole('link', { name: 'Save an opportunity' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Save an opportunity' })
    ).toBeVisible();
    await expectNoAccessibilityViolations(page);

    await page.getByLabel(/^Link/).fill('javascript:alert(1)');
    await page.getByRole('button', { name: 'Save opportunity' }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary).toContainText('Enter a title.');
    await expect(summary).toContainText('Choose a category.');
    await expect(summary).toContainText('starts with https:// or http://');
    // What was typed is kept.
    await expect(page.getByLabel(/^Link/)).toHaveValue('javascript:alert(1)');

    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Category').selectOption({ label: 'Internship' });
    await page.getByLabel(/^Deadline/).fill('2027-01-15');
    await page.getByLabel(/^Link/).fill('example.org/jobs');
    await page.getByLabel(/^Tags/).fill('AI, Career');
    await page.getByRole('button', { name: 'Save opportunity' }).click();

    await expect(page.getByRole('status')).toContainText('Opportunity saved.');
    const row = page
      .getByRole('list', { name: /^Saved opportunities/ })
      .getByRole('listitem')
      .filter({ hasText: title });
    await expect(row).toContainText('Internship');
    await expect(row).not.toContainText('Sample');

    // The record persists and can be edited.
    await page.reload();
    await row.getByRole('link', { name: title, exact: true }).click();
    await expect(page.getByLabel(/^Link/)).toHaveValue('https://example.org/jobs');
    await expect(page.getByLabel(/^Tags/)).toHaveValue('ai, career');
    await page.getByLabel(/^Deadline/).fill('');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('status')).toContainText('Changes saved.');
    await expect(row).toContainText('No deadline');
  });

  test('an opportunity is deleted only after confirming', async ({ page }, testInfo) => {
    const title = uniqueName('Workshop to delete', testInfo);
    await page.goto('/connect/opportunities/new');
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Category').selectOption({ label: 'Workshop' });
    await page.getByRole('button', { name: 'Save opportunity' }).click();
    await expect(page.getByRole('status')).toContainText('Opportunity saved.');

    await page.getByRole('link', { name: title, exact: true }).click();
    await page.getByRole('link', { name: 'Delete opportunity…' }).click();
    await page.getByRole('link', { name: 'Cancel' }).click();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();

    await page.getByRole('link', { name: 'Delete opportunity…' }).click();
    await page.getByRole('button', { name: 'Delete opportunity' }).click();
    await expect(page.getByRole('status')).toContainText('Opportunity deleted.');
    await expect(page.getByRole('main')).not.toContainText(title);
  });

  test('US-19: an opportunity date can be saved to a calendar file, without reminders', async ({
    page
  }, testInfo) => {
    const title = uniqueName('Hackathon', testInfo);
    await page.goto('/connect/opportunities/new');
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Category').selectOption({ label: 'Competition' });
    await page.getByLabel(/^Deadline/).fill('2027-03-10');
    await page.getByRole('button', { name: 'Save opportunity' }).click();
    await page
      .getByRole('list', { name: /^Saved opportunities/ })
      .getByRole('link', { name: title, exact: true })
      .click();

    const calendar = page.getByRole('region', { name: 'Add to your calendar' });
    await expect(calendar).toContainText('no online account is needed');
    await expect(calendar).toContainText('Weekwise does not send reminders');
    const date = calendar.getByLabel('Date of the calendar entry');
    await expect(date).toHaveValue('2027-03-10');

    // The student picks another date, for example the event day.
    await date.fill('2027-03-12');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      calendar.getByRole('button', { name: 'Download calendar file' }).click()
    ]);
    expect(download.suggestedFilename()).toMatch(/^hackathon-.*-2027-03-12\.ics$/);
    const ics = (await readFile((await download.path())!, 'utf8')).replace(/\r\n /g, '');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270312');
    expect(ics).toContain(`SUMMARY:${title}`);
    expect(ics).not.toContain('VALARM');
    await expectNoAccessibilityViolations(page);
  });
});
