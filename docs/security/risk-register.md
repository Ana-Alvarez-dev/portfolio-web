# Dependency risk register

All entries remain **open**. Severity reflects npm's report, not a confirmed exploit in
the deployed site.

| ID      | Component   | Installed version / path            | Severity | Context and priority                                                                           | Status |
| ------- | ----------- | ----------------------------------- | -------- | ---------------------------------------------------------------------------------------------- | ------ |
| SEC-001 | `css-what`  | 7.0.0 via Astro → SVGO → css-select | Moderate | Selector parsing/serialization; build-time input exposure is not yet confirmed. Medium.        | Open   |
| SEC-002 | `domutils`  | 3.2.2 via Astro → SVGO → css-select | High     | Nested-document CPU and stack exhaustion; assess any untrusted SVG/document input. High.       | Open   |
| SEC-003 | `glob`      | 13.0.7 via Mocha                    | Moderate | Pattern processing in the test toolchain. Medium.                                              | Open   |
| SEC-004 | `minimatch` | 10.2.6 via Mocha/glob               | Moderate | Pattern processing in the test toolchain; other installed copies are patched versions. Medium. | Open   |

## Advisory references

IDs below are those listed in the local npm audit output; they do not represent a count
of unique packages or the total severity count.

- **SEC-001 — css-what:** GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942,
  GHSA-9j36-46c5-8qff.
- **SEC-002 — domutils:** GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w,
  GHSA-f3vc-4w2g-4762, GHSA-5pwf-qwq7-cwxj, GHSA-pvqx-4ghw-x6gp,
  GHSA-67qx-9g9r-35qr.
- **SEC-003 — glob:** GHSA-qxr8-q827-836c, GHSA-ph72-6qx5-m2gq,
  GHSA-w4g8-mp59-hhc3.
- **SEC-004 — minimatch:** GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4.

## Preventive controls and follow-up

1. Process SVG and document files only from trusted sources until reachability is
   assessed.
2. Avoid processing externally supplied documents in build or test jobs.
3. Track upstream compatible updates; do not force framework/test-runner downgrades or
   apply untested overrides.
4. Re-run the dependency audit and project validation after any remediation.
5. Reassess whether patched dependency versions are actually included in the resolved
   lockfile before closing an entry.

The Lighthouse CI audit is separate from this register. It does not resolve these
dependency findings, and the npm audit result alone does not clear concerns about any
previously executed unofficial package.
