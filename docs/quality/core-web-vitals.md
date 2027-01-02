# Core Web Vitals

Core Web Vitals describe real user experience. The current Lighthouse CI setup runs
local lab audits against a static build; it does not collect field measurements from
real users. The local Largest Contentful Paint and Cumulative Layout Shift values in
the [baseline](./lighthouse-baseline.md) are useful for regression comparison, but are
not field-data certification.

The current Lighthouse configuration does not establish an Interaction to Next Paint
(INP) field value. Use field data, such as CrUX/PageSpeed Insights where available, to
assess real-user INP and validate Core Web Vitals in production.

For field assessment, the commonly used “good” thresholds are:

- Largest Contentful Paint (LCP): at most 2.5 seconds.
- Interaction to Next Paint (INP): at most 200 milliseconds.
- Cumulative Layout Shift (CLS): at most 0.1.

Evaluate these thresholds at the 75th percentile of real-user page visits, segmented
by mobile and desktop where the data supports it. Keep local Lighthouse results as
regression signals, not substitutes for field measurements.
