# Locators

Locators identify and interact with elements on a web page. Prefer
user-facing locators because they are usually more resilient to implementation
changes.

## `getByText`

Finds an element by visible text. Use `{ exact: true }` for an exact match.

```ts
await page.getByText('Submit', { exact: true }).click();
```

## `getByLabel`

Finds a form control through its visible label or an accessible `aria-label`.

```html
<label for="password">Password</label>
<input id="password" type="password">
```

```ts
await page.getByLabel('Password').fill('secret');
```

## `getByPlaceholder`

Finds an input by its `placeholder` attribute.

```ts
await page.getByPlaceholder('Search for something').fill('Playwright');
```

## `getByAltText`

Finds an image or another element by its `alt` text.

```ts
await page.getByAltText('Mountain landscape during sunset').click();
```

## `getByTitle`

Finds an element by its `title` attribute.

```ts
await page.getByTitle('Submit the form').click();
```

## `getByTestId`

Finds an element by its `data-testid` attribute.

```html
<div data-testid="message">Success</div>
```

```ts
await expect(page.getByTestId('message')).toHaveText('Success');
```

## `getByRole`

Finds an element through its accessible ARIA role and name. Common roles
include `button`, `link`, `heading`, `textbox`, `checkbox`, and `dialog`.

```ts
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByRole('link', { name: 'Go to Example' }).click();
await page.getByRole('heading', { name: 'Page Title' }).click();
await page.getByRole('textbox', { name: 'Enter your name' }).fill('Abdul');
await page.getByRole('checkbox', { name: 'Agree' }).check();
```

