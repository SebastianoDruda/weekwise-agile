import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';

/** The switch sits at the bottom of the sidebar; on small screens that is inside the menu. */
async function themeSwitch(page: Page) {
  const toggle = page.getByRole('switch', { name: 'Dark mode' });
  if (!(await toggle.isVisible())) await page.getByRole('button', { name: 'Menu' }).click();
  await expect(toggle).toBeVisible();
  return toggle;
}

test.describe('Dark mode', () => {
  test('the switch turns dark mode on and off, and the choice is remembered', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    let toggle = await themeSwitch(page);
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await expect(html).not.toHaveAttribute('data-theme', /.*/);

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-checked', 'true');

    // Applied before the first paint on the next load, and the switch shows it.
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    toggle = await themeSwitch(page);
    await expect(toggle).toHaveAttribute('aria-checked', 'true');

    await toggle.click();
    await expect(html).not.toHaveAttribute('data-theme', /.*/);
    await page.reload();
    await expect(html).not.toHaveAttribute('data-theme', /.*/);
  });

  for (const path of ['/', '/work', '/planner', '/connect', '/backup']) {
    test(`${path} has no detectable accessibility violations in dark mode`, async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => localStorage.setItem('weekwise-theme', 'dark'));
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expectNoAccessibilityViolations(page);
    });
  }
});
