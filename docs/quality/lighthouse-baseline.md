# Lighthouse baseline v1.0.0

**Captured:** 2027-01-02

**Status:** Local baseline captured; GitHub Actions validation pending.

## Method

- Built the static Astro site with `npm run build`.
- Ran Lighthouse CI against `/` on LHCI's temporary local server.
- Configuration: three runs; mobile form factor with simulated throttling.
- Toolchain: `@lhci/cli@0.18.0`, Lighthouse 13.9.0, Node.js v26.15.1,
  Headless Chrome 159.0.0.0.
- Assertions use warning-level thresholds of 0.90 for performance, accessibility,
  best practices, and SEO.

The baseline values below are medians across the three runs. Category scores are
expressed as percentages.

| Measure                  |  Run 1 |  Run 2 |  Run 3 | Median |
| ------------------------ | -----: | -----: | -----: | -----: |
| Performance              |    100 |     99 |    100 |    100 |
| Accessibility            |     94 |     94 |     94 |     94 |
| Best practices           |    100 |    100 |    100 |    100 |
| SEO                      |     90 |     90 |     90 |     90 |
| First Contentful Paint   | 697 ms | 606 ms | 603 ms | 606 ms |
| Largest Contentful Paint | 697 ms | 606 ms | 603 ms | 606 ms |
| Total Blocking Time      |  42 ms | 104 ms |   6 ms |  42 ms |
| Cumulative Layout Shift  |      0 |      0 |      0 |      0 |

All four configured assertions passed. SEO is at the configured warning threshold.
Lighthouse output is lab data; this local run does not provide field INP data or
represent every user's device/network conditions.

## Local revalidation

A subsequent three-run mobile audit in the supplied project snapshot returned
100 performance, 94 accessibility, 100 best practices, 90 SEO, a median LCP of
612 ms, and a median CLS of 0. All four assertions passed. The original baseline
above remains the reference for regression comparison.

## Reproduction

```sh
npm run build
npm run lighthouse
```

Standalone stages are also available as `npm run lighthouse:collect`,
`npm run lighthouse:assert`, and `npm run lighthouse:upload`. Generated HTML/JSON
reports are written to `test/reports/lighthouse/` and are intentionally not committed.
Re-capture a baseline after material page or dependency changes; compare multiple runs
under the same configuration rather than treating one measurement as a guarantee.
