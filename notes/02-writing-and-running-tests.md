# Writing and Running Tests

## First test

Playwright tests normally use the `page` fixture provided by the Playwright
test runner.

```ts
import { expect, test } from '@playwright/test';

test('opening the application', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});
```

`await` waits for an asynchronous Playwright operation to complete.

## Test file steps

1. Open the `tests` directory.
2. Create a file ending in `.spec.ts` or `.test.ts`.
3. Import `test` and `expect` from `@playwright/test`.
4. Define a test.
5. Use the `page` fixture to navigate and interact with the application.

## Test execution behavior

- Tests run headlessly by default unless configuration or command-line options
  change the behavior.
- Tests run once for each configured project. For example, Chromium and
  Firefox projects run the test in both browsers.
- The test runner creates and cleans up the `page` fixture.

## Resolving “No tests found”

Check the following:

1. The file name uses a supported pattern such as `.spec.ts` or `.test.ts`.
2. The file is inside the configured test directory.
3. The command includes the correct relative path and file name.
4. The test imports `test` from `@playwright/test`.
5. The test is not excluded by configuration or a command-line filter.

