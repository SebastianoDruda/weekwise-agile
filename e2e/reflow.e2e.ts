import { expect, test } from '@playwright/test';
import { expectNoHorizontalScroll } from './support/accessibility.ts';
import { addCourse, uniqueName } from './support/data.ts';

// WCAG 1.4.10 Reflow: content must be usable at 320 CSS pixels without scrolling sideways,
// also when pages contain long names and real data.
test.describe('Pages with data reflow at 320 px', () => {
  test.skip(({ isMobile }) => isMobile, 'The viewport is set explicitly; one project is enough.');

  test('My Work, the assignment form and the details page fit a 320 px screen', async ({
    page
  }, testInfo) => {
    const course = uniqueName('A rather long course name for testing reflow', testInfo);
    const title = uniqueName('An assignment title that is long enough to wrap twice', testInfo);
    await addCourse(page, course);
    await page.goto('/work/assignments/new');
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Course', { exact: true }).selectOption({ label: course });
    await page.getByLabel('Due date').fill('2026-12-01');
    await page.getByRole('button', { name: 'Add assignment' }).click();
    await expect(page.getByRole('status')).toContainText('Assignment added.');
    const detailsUrl = page.url();

    await page.setViewportSize({ width: 320, height: 640 });
    for (const path of ['/', '/work', '/work/assignments/new', detailsUrl, `${detailsUrl}/edit`]) {
      await page.goto(path);
      await expectNoHorizontalScroll(page);
    }

    // The error state of the form must reflow as well.
    await page.goto('/work/assignments/new');
    await page.getByRole('button', { name: 'Add assignment' }).click();
    await expect(page.locator('[data-error-summary]')).toBeVisible();
    await expectNoHorizontalScroll(page);
  });
});
