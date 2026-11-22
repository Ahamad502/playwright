# Locator Actions and Values

Locator actions automatically wait for the element to be ready when the
action supports waiting.

## Actions

| Method | Use |
| --- | --- |
| `click()` | Click buttons, links, checkboxes, radio buttons, menus, or images |
| `fill(value)` | Replace the value of an input or multiline text area |
| `clear()` | Clear an input or multiline text area |
| `check()` | Check a checkbox or radio button |
| `uncheck()` | Uncheck a checkbox |

`fill()` waits for the element to be visible and editable, and replaces its
existing value. It can also enter multiline text. The older
`locator.type()` method does not replace existing text and should not be used
when replacement is required.

## Reading values and content

| Method | Use |
| --- | --- |
| `inputValue()` | Read the current value of an input or text area |
| `getAttribute(name)` | Read an attribute such as `href`, `src`, `type`, `placeholder`, or `id` |
| `textContent()` | Read visible and hidden text content |
| `innerText()` | Read rendered visible text |
| `innerHTML()` | Read the element's HTML |

Use `fill()` to set an input value and `inputValue()` to read it.

```ts
await page.getByLabel('Name').fill('Abdul');
await expect(page.getByLabel('Name')).toHaveValue('Abdul');
```

