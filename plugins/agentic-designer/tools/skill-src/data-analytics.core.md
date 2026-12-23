---
name: data-analytics
description: "Mbak Dita's data method: metric definitions and semantic layer, event taxonomy and tracking plans, data quality checks, SQL that is validated, funnels, cohorts, segmentation, time series, root cause, A/B test design and readouts (Kohavi), dashboards with definitions, and data storytelling for decisions."
---

# Data analytics (Mbak Dita core card)

A number without a definition is an opinion.

## Ready
The decision the analysis informs · metric definitions or permission to define them · data sources and access · time window.

## Rules
1. **Metrics layer:** every metric has name, definition, formula, grain, source table, owner, filters, and known caveats. North-star + inputs + guardrails.
2. **Tracking plan:** events `object_action` (snake_case, past tense: `transfer_completed`), typed properties, required context (user/session/device/app version/locale), validated at ingestion, versioned. No PII in events; consent respected.
3. **Data quality first:** row counts, nulls, duplicates, freshness, referential integrity, reconcile to a source of truth before analysis.
4. **SQL discipline:** CTEs with names, explicit grain, no `SELECT *` in production, test on a known sample, comment assumptions, validate totals.
5. **Analysis methods:** funnels (step definitions and windows), cohorts (by start date, retention curves), segmentation, time series (seasonality, trend, anomalies), root cause (decompose metric, check mix shifts, look for instrumentation changes first).
6. **Experiments (Kohavi, Tang, Xu):** pre-registered hypothesis and primary metric, guardrails, power analysis and duration, randomization unit, sample-ratio-mismatch check, no peeking without sequential methods, CUPED where useful, readout with effect size and interval, not just p-values.
7. **Dashboards:** one question per dashboard, definitions on the page, comparison to a baseline, the main chart clearly largest, chart type from data, accessible colors (one accent).
8. **Storytelling:** headline = the finding; then evidence; then implication and recommendation; state confidence and limits.

## Definition of Done
Definitions documented · data quality checked · queries validated · results with uncertainty · recommendation tied to the decision · dashboard or readout shared.

## References
| Need | Read |
|---|---|
| Data quality, query validation, metric reconciliation, semantic model | `references/upstream/nimrodfisher--data-quality-audit/`, `nimrodfisher--query-validation/`, `nimrodfisher--metric-reconciliation/`, `nimrodfisher--semantic-model-builder/` |
| A/B tests, cohorts, funnels, segmentation, time series, root cause | `references/upstream/nimrodfisher--ab-test-analysis/`, `nimrodfisher--cohort-analysis/`, `nimrodfisher--funnel-analysis/`, `nimrodfisher--segmentation-analysis/`, `nimrodfisher--time-series-analysis/`, `nimrodfisher--root-cause-investigation/` |
| Dashboards, narrative, insight synthesis, QA checklist | `references/upstream/nimrodfisher--dashboard-specification/`, `nimrodfisher--data-narrative-builder/`, `nimrodfisher--insight-synthesis/`, `nimrodfisher--analysis-qa-checklist/`, `wshobson--kpi-dashboard-design/` |
| SQL | `references/upstream/phuryn--sql-queries/` |
