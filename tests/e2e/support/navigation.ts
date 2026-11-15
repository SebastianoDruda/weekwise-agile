import { expect, type Page } from '@playwright/test';

/** The main navigation landmark (the sidebar on large screens, the drawer on small ones). */
export function mainNavigation(page: Page) {
  return page.getByRole('navigation', { name: 'Main' });
}

/**
 * Makes the main navigation usable: on small screens it lives in a drawer behind the Menu
 * button; on large screens the sidebar is always visible and nothing needs to be done.
 */
export async function openNavigation(page: Page): Promise<void> {
  const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
  if (await menuButton.isVisible()) {
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  }
  await expect(mainNavigation(page).getByRole('link').first()).toBeVisible();
}
