# Allure reporting

Playwright Test is configured with its built-in HTML reporter and `allure-playwright`. Both reports are generated from the same test run.

## Local use

```powershell
npm ci
npx playwright install chromium
npm test
npx allure generate allure-results --clean -o allure-report
npm run report:allure
```

`npm run report:allure` serves the existing `allure-results` directory. Generated `allure-results/` and `allure-report/` directories are ignored by Git.

## GitHub Actions

`.github/workflows/playwright.yml` runs type-checking and tests, generates the Allure report when results exist, and uploads test artifacts even when tests fail. Publishing to GitHub Pages runs only after a successful push to `main`; failed tests cannot be hidden by report generation.

To run authenticated demo flows in CI, configure repository secrets named `PLAYWRIGHT_TEST_USER`, `PLAYWRIGHT_TEST_PASSWORD`, `PLAYWRIGHT_BASIC_USER`, and `PLAYWRIGHT_BASIC_PASSWORD`. The deploy job requires Pages to be enabled and the workflow's `GITHUB_TOKEN` to have contents write permission.

The Allure history is not currently restored between reports. If historical trend charts are required, add an explicit history artifact/branch transfer and test the behavior before enabling it.
