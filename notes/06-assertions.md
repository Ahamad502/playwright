# Assertions

An assertion compares the actual result with the expected result.

```ts
await expect(page.locator('#heading')).toHaveText('Basic Details Form');
```

## Common matchers

| Matcher | Checks |
| --- | --- |
| `toBeVisible()` | Element is visible |
| `toBeHidden()` | Element is hidden |
| `toHaveText()` | Element has specific text |
| `toContainText()` | Element contains text |
| `toHaveValue()` | Input has a specific value |
| `toBeChecked()` | Checkbox or radio button is checked |
| `toBeEnabled()` | Element is enabled |
| `toBeDisabled()` | Element is disabled |
| `toHaveAttribute()` | Element has an attribute |
| `toHaveURL()` | Page has the expected URL |
| `toHaveTitle()` | Page has the expected title |

## Auto-retrying assertions

Locator assertions keep checking until the condition is satisfied or the
assertion timeout is reached. This is useful when content appears after API
calls, animations, or page loading.

```ts
await expect(page.locator('#message')).toBeVisible();
await expect(page.locator('#message')).toHaveText('Hello');
```

## Non-retrying assertions

Assertions on values that have already been retrieved check immediately:

```ts
const text = await page.locator('#description').textContent();
expect(text).toContain('Abdul');
```

There is no locator for Playwright to retry because `text` is already a
JavaScript value.

## Negating matchers

Use `.not` when the expected condition must not be true:

```ts
await expect(page.locator('#description')).not.toBeHidden();
```

## Hard and soft assertions

Normal `expect()` calls are hard assertions. A failure stops normal execution
of the current test at that point.

`expect.soft()` records the failure and allows the test to continue:

```ts
await expect.soft(page.locator('#name')).toBeVisible();
await expect.soft(page.locator('#email')).toHaveValue('wrong@email.com');
await expect.soft(page.locator('#phone')).toBeVisible();
```

