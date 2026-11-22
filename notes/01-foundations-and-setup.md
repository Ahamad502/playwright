# Foundations and Setup

## What is Playwright?

Playwright is a free, open-source browser automation framework created by
Microsoft. It supports both headless and headed execution.

It supports:

- Chromium, Firefox, and WebKit
- JavaScript, TypeScript, Python, Java, and C#
- Windows, macOS, and Linux
- Web applications, mobile web applications, and API testing
- CI/CD pipelines and Docker

## Important features

- Cross-browser and cross-platform testing
- Automatic waiting for elements and page actions
- Built-in HTML reports and custom reporters
- Recording and debugging tools
- Trace Viewer for following a test flow
- Parallel test execution
- Built-in assertions
- Retries, screenshots, videos, and traces
- `storageState` for reusing an authenticated login state
- Reduced test flakiness compared with tests that rely on fixed waits

## Limitations

- Internet Explorer is not supported.
- Playwright does not automate native Android/iOS applications or native
  desktop applications.
- Mobile testing uses browser/device emulation and is not the same as testing
  every physical device.

## Prerequisites

- Node.js and npm
- VS Code or another IDE

## Install from the terminal

1. Create a project folder and open it in VS Code.
2. Run:

   ```bash
   npm init playwright@latest
   ```

3. Choose the language, test folder, and browsers when prompted.
4. Verify the installation:

   ```bash
   npx playwright --version
   ```

## Install through the VS Code extension

1. Install **Playwright Test for VS Code** from Microsoft.
2. Open **View > Command Palette**.
3. Run **Test: Install Playwright**.
4. Select the browsers to install.

