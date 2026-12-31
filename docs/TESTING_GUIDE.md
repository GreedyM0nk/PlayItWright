# Testing guide

## Test structure and fixtures

Import the shared fixtures from `utils/fixtures.ts`. Playwright creates a fresh `BrowserContext` and `Page` per test; the `authenticatedPage` fixture logs into that same page so `pages` and `poManager` remain attached to the authenticated session.

```typescript
import { test, expect } from '../utils/fixtures';

test('purchase flow', async ({ authenticatedPage, pages, testData }) => {
  await pages.dashboardPage.searchProductAddCart(testData.productName);
  await expect(authenticatedPage).toHaveURL(/client/);
});
```

Tests using `testData` require `PLAYWRIGHT_TEST_USER` and `PLAYWRIGHT_TEST_PASSWORD`. The basic form login test separately requires `PLAYWRIGHT_BASIC_USER` and `PLAYWRIGHT_BASIC_PASSWORD`. Missing values fail explicitly; credentials should be supplied through the environment and never added to fixtures, JSON, or source.

The external demo account is shared. Tests using it declare the `shared-ecom-demo-account` lock so those tests do not mutate the same account concurrently across workers/projects. Prefer unique test data and independent accounts when the service allows them.

## Locators and assertions

Prefer accessible semantics and stable user-facing behavior:

```typescript
await page.getByRole('button', { name: /continue/i }).click();
await expect(page.getByRole('status')).toContainText('Saved');
```

When the external app has no usable accessible name, scope a CSS locator to a meaningful container. Use web-first assertions such as `toBeVisible`, `toHaveText`, and `toHaveCount`; avoid checking a boolean and asserting it separately.

## API and network tests

Use Playwright's `APIRequestContext` for API setup and assert response status and required fields. Register route handlers before navigation or before the triggering action. `APIPage.mockRoute` fulfills the requested JSON body/status; `mockFromHAR` uses Playwright HAR replay. Keep route patterns narrow and never log authentication tokens or sensitive request bodies.

## Visual and accessibility tests

Keep snapshot examples deterministic and independent of a live third-party page. Review and update snapshots intentionally with Playwright's snapshot update workflow. ARIA snapshots (`ariaSnapshot` / `toMatchAriaSnapshot`) are useful when the accessible structure is part of the requirement; avoid snapshots of unstable or irrelevant nodes.

## Debugging and reports

- `npm run test:ui` opens UI mode with test filtering and trace inspection.
- `npm run test:debug` launches Playwright Inspector.
- Failure screenshots, videos, and traces are stored in `test-results/`.
- `npm run report` opens the HTML report; `npm run report:allure` serves Allure results.
- In GitHub Actions, download the `playwright-reports-*` artifact even when the test job fails.

Use `test.step()` for meaningful user actions and assertions, not for every line. Keep each test independent and avoid shared mutable globals.
