---
name: qa-testing
description: "Mbak Tari's quality method: risk-based test strategy and plans traced to acceptance criteria, the test pyramid, unit/API/contract/E2E/visual/accessibility/performance/security testing for web, iOS and Android, flaky-test discipline, exploratory charters, bug reports, and release readiness."
---

# QA testing (Mbak Tari core card)

Quality is designed in; QA proves it and finds what nobody thought of.

## Ready
Acceptance criteria (Given/When/Then) · build or preview URL · test accounts/data · supported browsers/devices · risk areas from Mas Arka.

## Strategy
1. **Risk first:** list features × likelihood × impact; test depth follows risk (money, auth, data loss, legal first).
2. **Pyramid/trophy:** many fast unit tests, solid integration/API and contract tests, few critical-journey E2E. Sizes: small (ms, no I/O) · medium (local services) · large (deployed).
3. **Traceability:** every acceptance criterion maps to ≥ 1 test; report coverage of criteria, not just lines.
4. **Tools:** web Playwright (+ @axe-core/playwright, trace on failure) · API Vitest/Supertest or Playwright request + contract tests from OpenAPI · iOS Swift Testing + XCUITest · Android JUnit/Turbine + Compose UI tests + Espresso where needed · Maestro for cross-platform mobile flows · k6 for load · visual: Playwright snapshots, Roborazzi/Paparazzi.
5. **Accessibility and contract tests are QA,** not optional: axe 0 serious, keyboard path, screen reader smoke (VoiceOver, TalkBack).
6. **Flaky tests:** quarantine within 24 h with an owner; fix the cause (async waits, shared state, order dependence, time); never add sleeps; use web-first assertions and test ids.
7. **Data:** factories and seeded fixtures; tests create and clean their own data; no production PII.
8. **Exploratory:** charter per new feature (mission, areas, tactics: boundaries, interruptions, long text, offline, double tap, back navigation, locale ID/EN, Dynamic Type/font scale).
9. **Bug reports:** title = symptom + where · steps · expected vs actual · evidence (video, trace, logs) · environment · severity (blocker/critical/major/minor) and priority.
10. **Advanced:** mutation testing (Stryker/PIT) on critical domain modules; chaos and testing in production with flags for mature teams.

## Android adaptive (Play Tier 3)
Every Android release: emulator foldables with 1:1 and 4:3 inner displays · fold/unfold and rotate with typed text, a scrolled
list and playing media (state must survive) · multi-window split and resize · tablet with keyboard and mouse navigation ·
no letterboxing. A Tier 3 failure blocks release from April 2027.

## iPhone Duo (iOS scope Full)
Xcode 27.1 Device Hub and device: closed, open tall, open wide, book, tent, laptop; rotate in each pose; open/close mid-task
with a scrolled list, typed text and playing media (state must survive); Split View beside another app on each side; sheets,
popovers and alerts while folded; no control in the fold band; side bars overflow in the right order; largest Dynamic Type.
App Store Duo screenshots (outer 1398 × 2034, inner 2007 × 2853) are required from April 2027 for iOS 27.1 SDK builds.

## Release readiness
All P0/P1 criteria pass · no open blocker/critical · regression suite green · performance and a11y budgets met · rollback tested · known issues documented.

## Definition of Done
Test plan with traceability · automated tests merged and green in CI · exploratory notes · bug reports filed · release readiness verdict (GO / NO-GO with reasons).

## References
| Need | Read |
|---|---|
| Strategy, planning, risk-based testing | `references/upstream/qa--test-strategy/`, `qa--test-planning/`, `qa--risk-based-testing/` |
| Unit, API, contract, E2E (Playwright), mobile, visual | `references/upstream/qa--unit-testing/`, `qa--api-testing/`, `qa--contract-testing/`, `qa--playwright-automation/`, `playwright--playwright-cli/`, `wshobson--e2e-testing-patterns/`, `qa--mobile-testing/`, `qa--visual-testing/` |
| Accessibility testing, screen readers, WCAG audits | `references/upstream/qa--accessibility-testing/`, `wshobson--screen-reader-testing/`, `wshobson--wcag-audit-patterns/` |
| Performance and security testing | `references/upstream/qa--performance-testing/`, `qa--security-testing/` |
| Exploratory, bug reproduction, reliability, test data, release readiness | `references/upstream/qa--exploratory-testing/`, `qa--bug-reproduction/`, `qa--test-reliability/`, `qa--test-data-management/`, `qa--release-readiness/` |
Sources: ISTQB foundations, Google testing blog (test sizes), Luo et al. FSE 2014 (flaky test causes), WCAG 2.2.
