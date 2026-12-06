import { expect, test, type Page } from '@playwright/test';
import { expectNoAccessibilityViolations } from './support/accessibility.ts';
import { uniqueName } from './support/data.ts';

/** Creates a topic-only invitation through the UI and stays on its page. */
async function newInvitation(page: Page, topic: string): Promise<void> {
  await page.goto('/connect/invitations/new');
  await page.getByLabel('Topic').fill(topic);
  await page.getByLabel(/^Date/).fill('2026-12-11');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByRole('heading', { level: 1, name: topic })).toBeVisible();
}

const statusOf = (page: Page) =>
  page.getByRole('definition').filter({ has: page.locator('.chip') });

test.describe('US-14 Share an invitation', () => {
  test('the text can be copied and passed to the share menu; nothing claims delivery', async ({
    page,
    context
  }, testInfo) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    // A device with a share menu; the test keeps what the menu receives.
    await page.addInitScript(() => {
      const received: ShareData[] = [];
      Object.assign(window, { sharedData: received });
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async (data: ShareData) => {
          received.push(data);
        }
      });
    });
    const topic = uniqueName('Share test', testInfo);
    await newInvitation(page, topic);
    await expect(statusOf(page)).toContainText('Draft');
    await expect(statusOf(page)).toContainText('Not copied or shared yet.');

    await page.getByRole('button', { name: 'Copy text' }).click();
    const feedback = page.locator('.share-feedback');
    await expect(feedback).toContainText('Copied.');
    await expect(feedback).toContainText('Weekwise has not sent anything.');
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    // Windows Chromium's system clipboard normalizes LF line endings to CRLF.
    expect(clipboard.replaceAll('\r\n', '\n')).toBe(
      await page.locator('.preview__text').innerText()
    );
    await expect(statusOf(page)).toContainText('Copied');
    await expect(statusOf(page)).toContainText('Weekwise cannot know whether you sent it.');

    await page.getByRole('button', { name: 'Share…' }).click();
    await expect(feedback).toContainText('Passed to your share menu.');
    await expect(statusOf(page)).toContainText('Passed to your share menu');
    const shared = await page.evaluate(
      () => (window as unknown as { sharedData: ShareData[] }).sharedData
    );
    expect(shared).toHaveLength(1);
    expect(shared[0].text).toContain(`Study session: ${topic}`);

    // The e-mail link opens the student's own e-mail app with the text and no recipient.
    await expect(page.getByRole('link', { name: 'Open in e-mail app' })).toHaveAttribute(
      'href',
      /^mailto:\?subject=Study%20session/
    );
    await expect(page.getByRole('main')).not.toContainText(/delivered|received by/i);
    await expectNoAccessibilityViolations(page);

    // The recorded state survives a reload; a later change is pointed out.
    await page.reload();
    await expect(statusOf(page)).toContainText('Passed to your share menu');
    await page.getByRole('link', { name: 'Edit invitation' }).click();
    await page.getByLabel(/^Place/).fill('Room 4');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(statusOf(page)).toContainText('You changed it afterwards');
  });

  test('sharing is optional: a cancelled share records nothing, and without a share menu only copy and e-mail remain', async ({
    page
  }, testInfo) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async () => {
          throw new DOMException('Share canceled', 'AbortError');
        }
      });
    });
    const topic = uniqueName('Cancel share', testInfo);
    await newInvitation(page, topic);
    await page.getByRole('button', { name: 'Share…' }).click();
    await expect(page.locator('.share-feedback')).toContainText(
      'Sharing cancelled. Nothing was recorded.'
    );
    await page.reload();
    await expect(statusOf(page)).toContainText('Draft');

    const plain = await page.context().newPage();
    await plain.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    });
    await plain.goto(page.url());
    await expect(plain.getByRole('link', { name: 'Open in e-mail app' })).toBeVisible();
    await expect(plain.getByRole('button', { name: 'Share…' })).toHaveCount(0);
    await plain.close();
  });
});
