# Flow and DS Maintenance lane rules

### Flow lane rules
State and screenshot budgets count per flow, not per screen. Connectors and Screen Name labels are allowed in the flow
presentation (`flow-presentation`). After builders finish: **consistency pass** — same components/props for the same job,
same header, table column styles, spacing, labels across screens (script: compare instance props per screen; fix drift).

### DS Maintenance lane rules (`base-designer/references/ds-ops.js`)
1. Restate the request as a scope: which set(s), which variants, which property. **Dry run** (`D.dryRun`) → show the count
   and sample. More targets than asked → ask before touching anything. A preference for one component applies only to it.
2. Behavior/layout changes: build ONE test instance per option (2–3 options), screenshot, let the Manager pick — then apply.
3. Build with `D.cloneVariant` (never plain `clone()`), `D.bindPaint`, `D.byRef` (never name lookups), `D.gridPlace` (never
   left-pack into gutters), chunks of ~60 variants, `D.checkpoint` per chunk (idempotent: re-running skips finished work).
4. After every edit: `D.audit(set)` must be `ok` (no duplicates, ref/slot drift, overlaps). Toggle every exposed prop on a
   test instance and screenshot it. Log the change in `_ds/CHANGELOG.md` with the Manager's words.

