# Troubleshooting

## Missing demo credentials

Tests using the authenticated e-commerce fixture need `PLAYWRIGHT_TEST_USER` and `PLAYWRIGHT_TEST_PASSWORD`. The basic-form login test needs `PLAYWRIGHT_BASIC_USER` and `PLAYWRIGHT_BASIC_PASSWORD`. Set these in the shell or CI secret store. The framework intentionally does not commit credentials or load a local `.env` file.

## Browser executable missing

Install the browser project you plan to run:

```powershell
npx playwright install chromium
npx playwright install
```

The second command installs all configured browsers. On Linux CI use `npx playwright install --with-deps`.

## Test reports and traces

- Open the HTML report with `npm run report`.
- Serve Allure with `npm run report:allure`.
- Open a trace with `npx playwright show-trace <trace-file>`.
- In CI, download the `playwright-reports-*` artifact. The upload step runs after failures.

## Visual snapshot mismatch

The visual sample uses local deterministic markup rather than a live site. Inspect the expected/actual difference before updating; update baselines only for intentional changes and use the same Playwright/browser version as CI.

## External demo site is unavailable

Most functional tests target an external demo application, so network outages, demo data changes, or account lockouts can fail tests independent of the framework. Check `PLAYWRIGHT_BASE_URL`, demo account access, and the trace/report before changing timeouts or adding retries.

## Clone time

The current working tree is small, but Git history accounts for about 1.2 GiB. `git clone --depth 1 ...` and CI `fetch-depth: 1` reduce history fetched by those clients. They do not remove history from the remote or reduce the size of a normal full clone.
