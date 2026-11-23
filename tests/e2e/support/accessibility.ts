import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/**
 * Runs an automated WCAG 2.2 A/AA scan (including the 2.0 and 2.1 rules) of the current page and
 * fails on any violation.
 * Automated checks find only part of all accessibility problems; they complement,
 * but do not replace, manual keyboard and screen-reader checks.
 */
export async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
    .analyze();
  const summary = results.violations.map(
    (violation) =>
      `${violation.id} (${violation.impact}): ${violation.help} — ${violation.nodes
        .map((node) => node.target.join(' '))
        .join(', ')}`
  );
  expect(summary).toEqual([]);
}

/**
 * Fails if the page is wider than the viewport, i.e. the user would have to scroll sideways.
 * The app scrolls inside its card (`.content`), so that container is checked as well.
 */
export async function expectNoHorizontalScroll(page: Page): Promise<void> {
  const overflow = await page.evaluate(() =>
    [document.documentElement, document.querySelector('.content')]
      .filter((element): element is Element => element !== null)
      .map((element) => element.scrollWidth - element.clientWidth)
  );
  for (const value of overflow) expect(value).toBeLessThanOrEqual(0);
}
