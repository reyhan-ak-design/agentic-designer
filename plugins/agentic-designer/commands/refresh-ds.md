---
description: Refresh a stored design system after it changed in Figma (only the parts that changed)
argument-hint: <slug> [variables|brand|semantic|styles|components <name>|all]
---
Refresh only: $ARGUMENTS (ask with the choice popup if no part is given: "Bagian DS mana yang berubah?" multiSelect —
Variables · Brand Settings · Semantic · Styles · Components). Run the export scripts in
`skills/design-system/references/ds-knowledge/scripts/` READ-ONLY against that DS file, check counts (truncated output = error),
rewrite only the matching parts of `agentic-designer-work/_ds/<slug>/` (`ds-resolved.json`, `manifest.json`, `DESIGN.md`),
note the date, and report in chat what changed (added / removed / renamed) in ≤ 8 bullets. No DS stored yet → `/add-ds`.
