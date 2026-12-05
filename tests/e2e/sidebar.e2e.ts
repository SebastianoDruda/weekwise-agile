import { expect, test } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { courseRow } from './support/data.ts';
import { mainNavigation } from './support/navigation.ts';

test.describe('Sidebar on large screens', () => {
  test.skip(({ isMobile }) => isMobile, 'The persistent sidebar is a large-screen layout.');

  test('the navigation is always visible and no menu button is shown', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/work');
    await expect(mainNavigation(page).getByRole('link', { name: 'My Work' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();
    await expect(page.getByText('Saved on this device')).toBeVisible();
  });
});

test.describe('Navigation drawer on small screens', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 780 });
  });

  test('the menu button opens the drawer and moves focus into it', async ({ page }) => {
    await page.goto('/');
    const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(mainNavigation(page).getByRole('link', { name: 'My Work' })).toBeHidden();

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(mainNavigation(page).getByRole('link', { name: 'Overview' })).toBeFocused();
    await expect(page.locator('.content')).toHaveAttribute('inert', '');
    await expectNoAccessibilityViolations(page);
  });

  test('Escape closes the drawer and returns focus to the menu button', async ({ page }) => {
    await page.goto('/');
    const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
    await menuButton.click();
    await page.keyboard.press('Escape');
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toBeFocused();
    await expect(mainNavigation(page).getByRole('link', { name: 'My Work' })).toBeHidden();
  });

  test('the Close button closes the drawer', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  test('choosing a section navigates and closes the drawer', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await mainNavigation(page).getByRole('link', { name: 'Planner' }).click();

    await expect(page).toHaveURL('/planner');
    await expect(page.getByRole('heading', { level: 1, name: 'Planner' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    await expect(page.locator('.content')).not.toHaveAttribute('inert', '');
  });

  test('widening past the desktop breakpoint closes the drawer and clears inert', async ({
    page,
    isMobile
  }) => {
    test.skip(isMobile, 'Desktop resize check runs in the desktop viewport project.');
    await page.goto('/work');
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await expect(page.locator('.content')).toHaveAttribute('inert', '');

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator('.content')).not.toHaveAttribute('inert', '');
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();
    // Elements inside main are interactive again without pressing Escape.
    await page.getByRole('button', { name: 'Add course' }).click();
    await expect(page.getByLabel('Course name', { exact: true })).toBeFocused();
  });
});

test.describe('Without JavaScript', () => {
  test.skip(({ isMobile }) => isMobile, 'One project is enough; the viewport is set explicitly.');
  test.use({ javaScriptEnabled: false });

  test('small screens show the navigation inline and forms still work', async ({
    page
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 780 });
    await page.goto('/work');
    await expect(mainNavigation(page).getByRole('link', { name: 'Planner' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();

    const name = `No-JS course ${testInfo.project.name} ${Math.random().toString(36).slice(2, 7)}`;
    await page.getByLabel('Course name', { exact: true }).fill(name);
    await page.getByRole('button', { name: 'Add course' }).click();
    await expect(page.getByRole('status')).toContainText('Course added.');
    await expect(courseRow(page, 'Courses', name)).toBeVisible();
  });
});
