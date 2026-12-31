# PlayItWright

TypeScript end-to-end automation for the Rahul Shetty demo applications, built on Playwright Test. The repository contains browser, API, network-mocking, mobile-emulation, and visual-regression examples.

## Requirements

- Node.js 22.x, 24.x, or 26.x
- npm
- Playwright browser binaries for the projects you run

## Quick start

For the fastest source checkout, fetch only the latest `main` revision:

```powershell
git clone --depth 1 --single-branch --branch main https://github.com/GreedyM0nk/PlayItWright.git
cd PlayItWright
npm ci
npx playwright install chromium
```

The old source history has been replaced with a fresh root commit. The separate `gh-pages` branch keeps the current generated Allure report, so use the single-branch command above to avoid downloading it when you only need the test framework.

Several end-to-end tests use accounts on the external demo sites. Supply their credentials as environment variables; never commit them. In PowerShell:

```powershell
$env:PLAYWRIGHT_TEST_USER = '<e-commerce demo account>'
$env:PLAYWRIGHT_TEST_PASSWORD = '<password>'
$env:PLAYWRIGHT_BASIC_USER = '<basic-form demo account>'
$env:PLAYWRIGHT_BASIC_PASSWORD = '<password>'
```

The default base URL is `https://rahulshettyacademy.com`; set `PLAYWRIGHT_BASE_URL` to use another compatible environment. Tests that require credentials fail with an explicit missing-variable error. No `.env` file is loaded automatically.

## Run and debug

```powershell
npm test                              # Chromium project
npm run test:modern                   # Main purchase-flow example
npm run test:all-browsers             # All desktop and mobile projects
npm run test:desktop                  # Chromium, Firefox, WebKit
npm run test:mobile                   # Mobile Chrome and Mobile Safari emulation
npm run test:api                      # @API-tagged tests
npm run test:ui                       # Interactive UI mode
npm run test:debug                    # Inspector/debug mode
npm run typecheck                     # TypeScript check
npm run report                        # Playwright HTML report
npm run report:allure                 # Allure report
```

Install all configured browsers before running all projects:

```powershell
npx playwright install
```

## Framework capabilities

- Isolated Playwright Test fixtures, page objects, test annotations, test steps, and web-first assertions.
- Chromium, Firefox, WebKit, and Pixel/iPhone mobile emulation projects.
- Parallel runs, bounded CI workers, retries with flaky-test failure reporting, and named locks for the shared demo account.
- API request tests, route fulfill/modify/abort helpers, and HAR replay support.
- Screenshot assertions, retry/failure traces and videos, UI mode, Inspector, Codegen, and Trace Viewer.
- Built-in HTML reporting and Allure reporting; CI uploads reports even when tests fail and publishes Allure only after a successful push to `main`.
- Cross-platform download/file handling and environment-configurable test data.

See [MODERNIZATION_GUIDE.md](docs/MODERNIZATION_GUIDE.md) for the applicable feature inventory, [TESTING_GUIDE.md](docs/TESTING_GUIDE.md) for test patterns, [ALLURE_SETUP.md](docs/ALLURE_SETUP.md) for reporting, and [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) for common setup issues.

## Optional and experimental features

Playwright Test Agents and MCP workflows, experimental WebMCP, browser-profile attachment, Chromium MP4 screencasts, Bun, and component testing are not enabled in this E2E repository. Component testing is not applicable without application source code. Add these only when a specific project need justifies them.
