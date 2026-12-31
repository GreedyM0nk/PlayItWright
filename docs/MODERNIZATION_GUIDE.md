# Playwright feature inventory

The project is pinned to Playwright Test 1.66.1. Re-check the [official release notes](https://playwright.dev/docs/release-notes) and [system requirements](https://playwright.dev/docs/intro) before changing that pin. The current supported Node.js lines are 22, 24, and 26.

## Features used by this framework

| Capability | Project use |
|---|---|
| Test runner, TypeScript, isolated browser contexts, fixtures | `utils/fixtures.ts` provides typed test data, page objects, and a per-test authenticated page. |
| Projects and device emulation | Configured Chromium, Firefox, WebKit, Pixel 5, and iPhone 12 projects. `npm test` selects Chromium; the full matrix is available with `npm run test:all-browsers`. |
| Parallel execution and shared-resource locks | Tests run with two workers. Named Playwright locks serialize tests that use the shared demo account across files and browser projects. |
| Retries and flake detection | CI retries failures and marks flaky outcomes as failures; local runs do not retry. Retries are diagnostic, not a substitute for fixing flakes. |
| Web-first assertions and accessible locators | Prefer `getByRole`, `getByLabel`, and `getByTestId` when the external page exposes suitable semantics; otherwise use a scoped locator. |
| API testing and network control | `APIRequestContext` helpers validate status and response shape. Page routing can fulfill/modify/abort requests, and `APIPage` can replay HAR files. |
| Visual checks and accessibility inspection | `toHaveScreenshot` is used with a local deterministic fixture. ARIA snapshots and `toMatchAriaSnapshot` are available for stable, intentional accessibility checks. |
| Diagnostics | HTML and Allure reports, failure screenshots/videos, retained traces, UI mode, Inspector, Codegen, and Trace Viewer. |
| CI and scale | CI runs Chromium for push/PR feedback and the full project matrix on schedule or an opt-in manual run. Playwright sharding/blob reports can be introduced if the test count justifies parallel shards. |

## Current release highlights to evaluate when useful

Playwright 1.66 adds conditional retry rules and deferred retries, project-specific web servers, and `locateOnlyVisible`. This repository currently uses a fixed retry budget and tests an external demo site, so conditional retry rules and project-local servers are not needed by default. `locateOnlyVisible` changes locator matching and should only be enabled after checking each affected locator's intended semantics.

Named test locks are enabled for the shared remote demo account. Prefer per-test backend data and independent accounts over locks whenever the service supports them.

## Optional, experimental, or not applicable

- **Playwright Test Agents and Playwright MCP:** optional authoring/agent workflows; they are not required at test runtime.
- **WebMCP:** experimental browser API; use only if an application under test exposes it.
- **Browser profile / extension connections:** useful for interactive debugging, not deterministic CI.
- **MP4 screencasts:** Chromium-specific and redundant with the configured failure videos for this suite.
- **Bun:** optional test-runner runtime; Node.js is the documented and CI-tested runtime here.
- **Component testing:** not applicable because this repository contains no application components.
- **Project-specific `webServer`:** add only if the application-under-test becomes part of this repository.

## Configuration and CI

`playwright.config.ts` is the configuration source of truth. `PLAYWRIGHT_BASE_URL` can override the default remote demo site. GitHub Actions uses shallow checkout, installs only Chromium for normal runs, and installs the full browser set for scheduled/manual full-matrix runs. Reports are uploaded even for failures; the Pages report is published only after a successful `main` push.

The source history was reset to a fresh root commit, and the published `gh-pages` tree was retained with its history collapsed to one commit. That branch contains generated Allure reports and is not needed for development; use `git clone --depth 1 --single-branch --branch main ...` to fetch only the framework source and avoid report artifacts.
