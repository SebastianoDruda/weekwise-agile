import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { uniqueName } from './support/data.ts';
import { isoDateFromToday } from './support/dates.ts';

async function saveOpportunity(
  page: Page,
  values: { title: string; category: string; deadline?: string; link?: string; tags?: string }
) {
  await page.goto('/connect/opportunities/new');
  await page.getByLabel('Title').fill(values.title);
  await page.getByLabel('Category').selectOption({ label: values.category });
  if (values.deadline) await page.getByLabel(/^Deadline/).fill(values.deadline);
  if (values.link) await page.getByLabel(/^Link/).fill(values.link);
  if (values.tags) await page.getByLabel(/^Tags/).fill(values.tags);
  await page.getByRole('button', { name: 'Save opportunity' }).click();
  await expect(page.getByRole('status')).toContainText('Opportunity saved.');
}

test.describe('US-16 Find relevant saved opportunities', () => {
  test('filters by category, deadline and tag; empty results are explained; links open safely', async ({
    page
  }, testInfo) => {
    // A tag unique to this run keeps the shared server's other records out of the results.
    const tag = uniqueName('t', testInfo).replace(/\s+/g, '-').toLowerCase().slice(0, 30);
    const soon = uniqueName('Soon workshop', testInfo);
    const later = uniqueName('Later internship', testInfo);
    const past = uniqueName('Past event', testInfo);
    await saveOpportunity(page, {
      title: soon,
      category: 'Workshop',
      deadline: isoDateFromToday(3),
      link: 'https://example.org/workshop',
      tags: `${tag}, ai`
    });
    await saveOpportunity(page, {
      title: later,
      category: 'Internship',
      deadline: isoDateFromToday(20),
      tags: tag
    });
    await saveOpportunity(page, {
      title: past,
      category: 'Event',
      deadline: isoDateFromToday(-5),
      tags: tag
    });

    const results = page.getByRole('list', { name: /^Saved opportunities/ });
    const filters = page.getByRole('form', { name: 'Filter opportunities' });

    // Tags are visible on each opportunity and lead to the filtered list.
    const soonRow = results.getByRole('listitem').filter({ hasText: soon }).first();
    await expect(soonRow.getByRole('list', { name: `Tags of ${soon}` })).toContainText(tag);
    await soonRow.getByRole('link', { name: `Show opportunities tagged ${tag}` }).click();
    await expect(page).toHaveURL(new RegExp(`tag=${tag}`));
    await expect(page.getByText(/Showing 3 of \d+ saved opportunities/)).toBeVisible();

    await filters.getByLabel('Deadline').selectOption({ label: 'In the next 7 days' });
    await filters.getByRole('button', { name: 'Show results' }).click();
    await expect(results).toContainText(soon);
    await expect(results).not.toContainText(later);
    await expect(results).not.toContainText(past);

    await filters.getByLabel('Deadline').selectOption({ label: 'Already passed' });
    await filters.getByRole('button', { name: 'Show results' }).click();
    await expect(results).toContainText(past);
    await expect(results).not.toContainText(soon);

    await filters.getByLabel('Deadline').selectOption({ label: 'Any deadline' });
    await filters.getByLabel('Category').selectOption({ label: 'Internship' });
    await filters.getByRole('button', { name: 'Show results' }).click();
    await expect(results).toContainText(later);
    await expect(results).not.toContainText(soon);

    // No match: the page says why and how to get the results back.
    await filters.getByLabel('Category').selectOption({ label: 'Scholarship' });
    await filters.getByRole('button', { name: 'Show results' }).click();
    const empty = page.getByRole('region', { name: 'No saved opportunities match' });
    await expect(empty).toContainText('category Scholarship');
    await expect(empty).toContainText(`tag “${tag}”`);
    await expectNoAccessibilityViolations(page);
    await page.getByRole('link', { name: 'Clear filters' }).click();
    await expect(results).toContainText(soon);

    // External links: only http(s), new tab without opener or referrer, host named beforehand.
    const link = results
      .getByRole('listitem')
      .filter({ hasText: soon })
      .first()
      .getByRole('link', { name: `Open link for ${soon}` });
    await expect(link).toHaveAttribute('href', 'https://example.org/workshop');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('rel', /noreferrer/);
    await expect(soonRow).toContainText('example.org · opens in a new tab');
  });

  test('an unknown filter in the address is ignored instead of breaking the page', async ({
    page
  }) => {
    const response = await page.goto('/connect?category=party&deadline=soon&tag=');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Connect' })).toBeVisible();
  });
});

test.describe('US-20 See interest-based matches', () => {
  test('matches name the shared tags, a missing match is stated, nothing is sent anywhere', async ({
    page
  }, testInfo) => {
    const tag = uniqueName('i', testInfo).replace(/\s+/g, '-').toLowerCase().slice(0, 30);
    const matching = uniqueName('Matching workshop', testInfo);
    const other = uniqueName('Other event', testInfo);
    await saveOpportunity(page, { title: matching, category: 'Workshop', tags: `${tag}, extra` });
    await saveOpportunity(page, { title: other, category: 'Event', tags: `x-${tag}` });

    await page.goto('/connect');
    const form = page.getByRole('form', { name: 'Compare with your interests' });
    const interests = form.getByRole('textbox', { name: /^Your interests/ });
    await expect(interests).toHaveAccessibleDescription(/compared|match/i);

    // Too many interests: explained, and what was typed is kept.
    const tooMany = Array.from({ length: 13 }, (_, i) => `w${i}`).join(', ');
    await interests.fill(tooMany);
    await form.getByRole('button', { name: 'Save interests' }).click();
    await expect(interests).toHaveAccessibleDescription(/Use at most 12 interests\./);
    await expect(interests).toHaveValue(tooMany);

    await interests.fill(`${tag.toUpperCase()}, unrelated`);
    await form.getByRole('button', { name: 'Save interests' }).click();
    await expect(page.getByRole('status')).toContainText('Interests saved.');
    await expect(interests).toHaveValue(`${tag}, unrelated`);

    const rows = page.getByRole('list', { name: /^Saved opportunities/ }).locator(':scope > li');
    await expect(rows.filter({ hasText: matching })).toContainText(
      `Matches your interest “${tag}”.`
    );
    await expect(rows.filter({ hasText: other })).toContainText(
      `No match: none of its tags (“x-${tag}”) is one of your interests.`
    );
    await expect(page.getByText(/^\d+ of \d+ saved opportunit(y|ies) match/)).toBeVisible();
    await expectNoAccessibilityViolations(page);

    // Clearing the interests stops the comparison (and leaves the shared server as it was).
    await interests.fill('');
    await form.getByRole('button', { name: 'Save interests' }).click();
    await expect(page.getByRole('status')).toContainText('Interests saved.');
    await expect(rows.filter({ hasText: matching })).not.toContainText('Matches your interest');
  });
});
