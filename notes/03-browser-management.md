# Browser Management

## Automatic browser management

The Playwright test runner automatically manages the browser and provides the
`page` fixture. This is the preferred approach for normal Playwright tests.

## Manual browser launch

Manual browser management is useful with Jest, Mocha, Cucumber, or another
custom test framework.

The usual sequence is:

1. Import `chromium`, `firefox`, or `webkit`.
2. Launch the browser.
3. Create an isolated browser context.
4. Create a page.
5. Navigate and interact with the page.
6. Close the browser.

```ts
import { chromium, expect, test } from '@playwright/test';

test('launching Microsoft Edge manually', async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');

  await browser.close();
});
```

Each browser context isolates cookies, local storage, and permissions.

## Persistent browser context

Use `launchPersistentContext` when a persistent user-data directory is needed.
It returns a browser context, not a browser object.

```ts
const context = await chromium.launchPersistentContext('', {
  channel: 'msedge',
});
const page = context.pages()[0] ?? await context.newPage();

await page.goto('https://www.google.com/');
await context.close();
```

Use a dedicated user-data directory. Do not use a profile directory that is
already open in another browser process.

## Browser size

Playwright does not provide a browser `maximize()` method. Set an explicit
viewport to simulate a maximized window:

```ts
test.use({ viewport: { width: 1536, height: 864 } });
```

To use the available browser window dimensions:

```ts
use: {
  viewport: null,
}
```

Fixed viewport sizes are generally more predictable in CI.

