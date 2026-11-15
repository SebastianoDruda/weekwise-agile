import { expect, test } from '@playwright/test';
import { expectNoHorizontalScroll } from './support/accessibility.ts';
import { mainNavigation, openNavigation } from './support/navigation.ts';

const sections = [
  { label: 'Overview', path: '/', heading: 'Overview' },
  { label: 'My Work', path: '/work', heading: 'My Work' },
  { label: 'Planner', path: '/planner', heading: 'Planner' }
];

test.describe('US-01 Find my way around', () => {
  test('Overview, My Work and Planner are visible in the main navigation', async ({ page }) => {
    await page.goto('/');
    await openNavigation(page);
    const nav = mainNavigation(page);
    for (const section of sections) {
      await expect(nav.getByRole('link', { name: section.label, exact: true })).toBeVisible();
    }
  });

  for (const section of sections) {
    test(`the ${section.label} link opens its section and marks it as current`, async ({
      page
    }) => {
      await page.goto('/planner');
      await openNavigation(page);
      const nav = mainNavigation(page);
      await nav.getByRole('link', { name: section.label, exact: true }).click();

      await expect(page).toHaveURL(section.path);
      await expect(page.getByRole('heading', { level: 1, name: section.heading })).toBeVisible();
      await expect(page).toHaveTitle(new RegExp(`^${section.heading} · Weekwise$`));
      await expect(nav.getByRole('link', { name: section.label, exact: true })).toHaveAttribute(
        'aria-current',
        'page'
      );
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
    });
  }

  test('layouts stay usable without sideways scrolling on narrow screens', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const section of sections) {
      await page.goto(section.path);
      await expectNoHorizontalScroll(page);
      await openNavigation(page);
      const nav = mainNavigation(page);
      for (const other of sections) {
        await expect(nav.getByRole('link', { name: other.label, exact: true })).toBeInViewport();
      }
      await page.keyboard.press('Escape');
    }
  });

  test('an unknown address shows a helpful page with a way back', async ({ page }) => {
    const response = await page.goto('/does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await page.getByRole('link', { name: 'Go to the Overview' }).click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('US-01 keyboard navigation', () => {
  // Keyboard use is checked on the desktop project; touch devices have no Tab key.
  test.skip(({ isMobile }) => isMobile, 'Keyboard navigation is a desktop scenario.');

  test('the skip link is the first stop and moves focus to the main content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();

    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });

  test('all sections can be reached with Tab and Enter', async ({ page }) => {
    await page.goto('/');
    for (const section of sections.slice(1)) {
      const link = mainNavigation(page).getByRole('link', { name: section.label, exact: true });

      // Tab forward until the link has focus (bounded, so a focus trap fails the test).
      for (
        let i = 0;
        i < 10 && !(await link.evaluate((el) => el === document.activeElement));
        i++
      ) {
        await page.keyboard.press('Tab');
      }
      await expect(link).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(section.path);
      await expect(page.getByRole('heading', { level: 1, name: section.heading })).toBeVisible();
    }
  });
});
