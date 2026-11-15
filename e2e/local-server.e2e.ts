import { expect, test } from '@playwright/test';

// Protections of the local server started by `npm start` (scripts/start.js).
// They do not depend on the viewport, so they run once.
test.describe('Local server protections', () => {
  test.skip(({ isMobile }) => isMobile, 'Server behavior does not depend on the viewport.');

  test('rejects requests addressed to a foreign host name (DNS rebinding)', async ({ request }) => {
    const response = await request.get('/', { headers: { Host: 'evil.example' } });
    expect(response.status()).toBe(421);
  });

  test('rejects form submissions from another website (CSRF)', async ({ request }) => {
    const response = await request.post('/work?/loadSample', {
      headers: { Origin: 'https://evil.example', Accept: 'text/html' },
      form: {}
    });
    expect(response.status()).toBe(403);
  });
});
