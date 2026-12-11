
import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';

async function themeButton(
  page: Page,
  name: 'Dark mode' | 'Light mode'
) {
  const toggle = page.getByRole('button', {
    name,
    exact: true
  });

  if (!(await toggle.isVisible())) {
    await page.getByRole('button', { name: 'Menu' }).click();
  }

  await expect(toggle).toBeVisible();
  return toggle;
}

test.describe('Dark mode', () => {
  test('Sun/Moon button changes and remembers theme', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');
    let toggle = await themeButton(page, 'Dark mode');

    await expect(html).not.toHaveAttribute('data-theme', /.*/);

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(
      page.getByRole('button', { name: 'Light mode', exact: true })
    ).toBeVisible();

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    toggle = await themeButton(page, 'Light mode');
    await toggle.click();

    await expect(html).not.toHaveAttribute('data-theme', /.*/);

    await page.reload();
    await expect(html).not.toHaveAttribute('data-theme', /.*/);
  });

  for (const path of ['/', '/work', '/planner', '/connect', '/backup']) {
    test(`${path} has no accessibility violations in dark mode`, async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() =>
        localStorage.setItem('weekwise-theme', 'dark')
      );
      await page.goto(path);

      await expect(page.locator('html')).toHaveAttribute(
        'data-theme',
        'dark'
      );

      await expectNoAccessibilityViolations(page);
    });
  }
});
