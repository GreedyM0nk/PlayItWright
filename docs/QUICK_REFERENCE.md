# Quick reference

## Setup

```powershell
npm ci
npx playwright install chromium
npm run typecheck
```

Set credentials only in the local shell or CI secret store:

```powershell
$env:PLAYWRIGHT_TEST_USER = '<e-commerce demo account>'
$env:PLAYWRIGHT_TEST_PASSWORD = '<password>'
$env:PLAYWRIGHT_BASIC_USER = '<basic-form demo account>'
$env:PLAYWRIGHT_BASIC_PASSWORD = '<password>'
```

`PLAYWRIGHT_BASE_URL` optionally overrides the external demo host.

## Common commands

| Command | Purpose |
|---|---|
| `npm test` | Run Chromium tests |
| `npm run test:modern` | Run the main page-object purchase example |
| `npm run test:desktop` | Run Chromium, Firefox, and WebKit |
| `npm run test:mobile` | Run mobile Chrome and mobile Safari emulation |
| `npm run test:all-browsers` | Run all configured projects |
| `npm run test:api` | Run tests tagged `@API` |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Open Playwright Inspector |
| `npm run test:ci` | Chromium CI settings, including `--forbid-only` |
| `npm run typecheck` | TypeScript check without emitting files |
| `npm run report` | Open the last HTML report |
| `npm run report:allure` | Serve the last Allure report |

Allure results, Playwright reports, and traces are generated output and are ignored by Git.

## Useful Playwright patterns

```typescript
import { test, expect } from '../utils/fixtures';

test('describes an observable outcome', async ({ page }) => {
  await test.step('open the page', async () => {
    await page.goto('/client');
  });
  await expect(page.getByRole('heading').first()).toBeVisible();
});
```

- Prefer role/label/test-id locators, then narrow CSS locators when the external app lacks accessible semantics.
- Use web-first `expect(locator)` assertions; do not add fixed sleeps.
- Register `waitForResponse` before the action that triggers the request.
- Use `test.info().outputPath(name)` for test-owned files.
- Use `page.routeFromHAR(path, { notFound: 'abort' })` for deterministic HAR replay.
- Use `await expect(page).toHaveScreenshot('name.png')` for screenshot assertions; review intentional baseline changes.
