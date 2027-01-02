# Testing strategy

## Local validation

Run these checks before accepting a change:

```sh
npm run format:check
npm run lint
npm run check
npm run test:types
npm run build
```

`npm run check` validates Astro diagnostics, `npm run test:types` checks test
TypeScript, and `npm run build` creates the static site consumed by Lighthouse CI.

## Selenium E2E

After building the site, start the preview server in one terminal:

```sh
npm run preview -- --host 127.0.0.1 --port 4321
```

In a second terminal, run `npm run test:e2e`. The initial smoke test verifies the
Astro homepage title. WebDriver uses the configurable `BASE_URL` (default
`http://127.0.0.1:4321`) and enables Chrome Headless when `HEADLESS=true`
or `CI=true`. The browser session is closed after each test.

## Lighthouse CI

The Lighthouse CI configuration is
[`.github/workflows/lighthouserc.json`](../../.github/workflows/lighthouserc.json).
The npm scripts pass this path explicitly because the config is not in the repository
root:

- `npm run lighthouse`: collect, assert, and write reports.
- `npm run lighthouse:collect`: build output must already exist; collect three local
  mobile Lighthouse runs.
- `npm run lighthouse:assert`: check the latest collected reports.
- `npm run lighthouse:upload`: export reports to `test/reports/lighthouse/`.

The collection uses LHCI's temporary static server; it does not require a manually
started preview server. Local reports and `.lighthouseci/` are generated artifacts and
are ignored by Git and the relevant linters/formatter.

## CI status

The local Lighthouse scripts and assertions are verified. The GitHub Actions
workflow runs the static checks, build, Selenium smoke test, and Lighthouse CI.
Lighthouse reports are configured for upload as the `lighthouse-reports` artifact,
with 14-day retention. Remote validation of the updated workflow is pending.

The four Lighthouse category thresholds are warning-level targets, not blocking
quality gates. A separate dependency-risk assessment tracks open security findings.
