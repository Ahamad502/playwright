# CLI Commands and Debugging

## Run tests

```bash
# Run all tests
npx playwright test

# Run one file
npx playwright test tests/example.spec.ts

# Run tests matching a title
npx playwright test -g "test case name"

# Run tests in a folder
npx playwright test tests/
```

## Select a browser project

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Headed and debug modes

```bash
# Show the browser UI
npx playwright test --headed

# Open the Playwright Inspector
npx playwright test --debug
```

## Trace and reports

```bash
# Enable trace collection
npx playwright test --trace=on

# Open the HTML report
npx playwright show-report
```

Playwright also supports test retries, screenshots, videos, and trace files
for diagnosing failures.
