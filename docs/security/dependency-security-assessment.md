# Dependency security assessment

**Status:** Open

**Assessment date:** 2027-01-02

**Source:** `npm audit`, `npm audit --omit=dev`, `npm list`, `npm explain`, and `npm audit fix --dry-run`

## Summary

The full dependency tree reports **9 vulnerabilities (7 moderate, 2 high)**. The
production dependency tree reports **6 (4 moderate, 2 high)**. These are dependency
advisories, not evidence that the application is exploitable; this assessment has not
established whether vulnerable code paths are reachable with attacker-controlled input.

| Package     | Installed version | Dependency path                                   | Reported severity |
| ----------- | ----------------- | ------------------------------------------------- | ----------------- |
| `css-what`  | 7.0.0             | `astro@7.5.8` → `svgo@4.1.0` → `css-select@6.0.0` | Moderate          |
| `domutils`  | 3.2.2             | `astro@7.5.8` → `svgo@4.1.0` → `css-select@6.0.0` | High              |
| `glob`      | 13.0.7            | `mocha@12.0.3`                                    | Moderate          |
| `minimatch` | 10.2.6            | `mocha@12.0.3` / `glob@13.0.7`                    | Moderate          |

Other installed `minimatch` copies at 11.0.33 are outside the vulnerable range reported
by npm; the vulnerable copy in the Mocha tree remains.

The reported advisories describe CSS selector injection/stack exhaustion, CPU or stack
exhaustion while processing nested documents, problematic glob patterns, and
`minimatch` denial-of-service or matching behavior. The GHSA identifiers shown by npm
are recorded in the [risk register](./risk-register.md).

## Exposure assessment

`npm audit --omit=dev` still reports the `css-what`/`domutils` issues. They are reachable
through Astro's production dependency tree and may be present in the build environment.
This is a static Astro site: the audit does not show that these packages are shipped to
or executed by a visitor's browser. The concrete risk depends on whether vulnerable
processing is invoked and whether untrusted SVG or document input can reach it.

The `glob` and vulnerable `minimatch` paths are under Mocha, which is a development
dependency used for testing. The dependency trace did not attribute these reported paths
to Lighthouse CI. Lighthouse CI is installed as `@lhci/cli@0.18.0`; this audit does not
establish the safety of any previously executed, unofficial package or command.

## Decision and remediation

- Do not run `npm audit fix --force`: the dry run proposes downgrading Astro from
  7.5.8 to 5.15.9 and Mocha from 12.0.3 to 11.4.0.
- Do not apply transitive overrides without compatibility and regression tests.
- Keep the current framework/test-runner versions while investigating compatible
  upstream dependency updates and targeted mitigations.
- Keep the findings open; no vulnerability is considered fixed by this assessment.
- Restrict SVG and document inputs to trusted project sources, and review any workflow
  that processes externally supplied files.
- Repeat `npm audit` after dependency updates and periodically as part of maintenance.

The latest versions queried during this assessment do not, by themselves, prove that a
transitive update is compatible with Astro/SVGO's declared dependency ranges. TypeScript
7.1.2 was shown by `npm outdated`; it was not adopted. The installed
`typescript-eslint@8.79.0` peer range requires TypeScript `<6.1.0`.

## Compatible-version investigation

The registry queries found no newer releases within the currently resolved major lines:

| Package      | Resolved line | Latest queried in that line | Newer release queried |
| ------------ | ------------- | --------------------------- | --------------------- |
| `css-what`   | 7.0.0         | 7.0.0                       | 8.1.0                 |
| `domutils`   | 3.2.2         | 3.2.2                       | 4.2.0                 |
| `css-select` | 6.0.0         | 6.0.0                       | 7.0.0                 |
| `glob`       | 13.0.7        | 13.0.7                      | 15.0.21               |
| `minimatch`  | 10.2.6        | 10.2.6                      | 11.0.33               |

The resolved SVGO 4.1.0 dependency ranges use `css-select@^6` and `css-what@^7`.
`css-select@7.0.0` instead depends on `css-what@^8` and `domutils@^4.0.2`, so forcing
those majors through overrides would cross the current dependency ranges. Mocha 12.0.3
uses `glob@^13` and `minimatch@^10.2.2`; the queried latest releases on those lines
remain in the vulnerable ranges npm reported. No compatible fix has been validated.

## Validation evidence

| Command                                        | Result                                                                 |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| `npm audit`                                    | 9 vulnerabilities: 7 moderate, 2 high                                  |
| `npm audit --omit=dev`                         | 6 vulnerabilities: 4 moderate, 2 high                                  |
| `npm audit fix --dry-run`                      | No safe non-forced fix identified; force suggests the downgrades above |
| `npm explain css-what domutils glob minimatch` | Astro/SVGO and Mocha dependency paths confirmed                        |
| `npm list @lhci/cli --depth=0`                 | `@lhci/cli@0.18.0` installed                                           |
