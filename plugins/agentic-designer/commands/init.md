---
description: Set up this folder as a design workspace (folders, lessons, taste, project file with canvas/budget settings) — safe to re-run
argument-hint: "[project name]"
---
Create only what is missing (never overwrite): run `AGENTIC_FORCE_INIT=1 sh "${CLAUDE_PLUGIN_ROOT}/hooks/preflight.sh"`, then
`agentic-designer-work/projects/<slug>/` when a project name is given ($ARGUMENTS) with:
- `PROJECT.md`: product · platforms · DS + brand · Figma file + work page + team folder · `canvas_notes: none | handover | demo` ·
  `token_budget: <e.g. 400k output>` · `shells:` (file → page → shell node IDs that build reliably) ·
  `ledger:` (money projects: prices, rates, balances, fees used on every screen) · `glossary:` (wrong → right terms, checked by
  lint, e.g. acct → account) · canvas conventions file if the project has one · Naming vocabulary (flows, contexts) · PM-locked sources · links.
- `STATE.md`: task · plan file · frames done (ids) · next step · open decisions. Add the project to `_team/state.md` (index).
If `_taste/TASTE.md` is still the empty template and `knowledge/taste/manager-seed.md` exists, copy the seed in.
Create `projects/<slug>/taste.md` (project taste) and `copy_rules:` in PROJECT.md (number/date format, language, delta style,
terms — start from the template in `skills/ux-writing/references/copy-craft.md`, the Manager edits per project).
Ask the Manager with one popup for anything missing (canvas_notes default `none`, budget optional).
If `.claude/settings.json` is missing, copy the plugin's `workspace-template/.claude/settings.json`. Then run `/doctor`; reply ≤ 6 lines.
