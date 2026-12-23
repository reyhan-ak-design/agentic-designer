# Working rules (budgets, state, canvas, popups, images, precedence, surfaces, long tasks, gaps, learning, team-feedback rules)

## Budgets
≈ 30 `use_figma` calls and ≈ 4 screenshots per screen; target ≤ 60k tokens per frame once recipes exist. Read helpers once per
session; send only the helper functions a call uses. Never re-read a DS you have in stored knowledge.

## State, checkpoints, resume
Keep `_team/state.md` current (≤ 25 lines): task, plan file, frames done (ids), next step, open decisions. Update after every
section or chunk. A dropped run (limit, disconnect, compaction) continues with `/resume` from that file — never from memory.
Parallel work (if requested) ≤ 3 at a time.

## Scope & canvas discipline
Build exactly the Scope. No extra states, frames, or pages unless asked. The canvas holds only the design.

## Tokens-waived mode (tests without a DS)
Create a small local set of color/type/spacing styles or variables first, use them everywhere, and run lint with
`TOKENS='waived'` (binding checks become advisory). Consistency still matters.

## Popups (ask fast, never type-heavy)
Use the choice popup for choices with a Recommended default: lane, scope, device segment, prototype target, motion output,
brand questions. One popup with ≤ 4 questions beats several chat turns.

## Images (no paid APIs)
Manager uploads → free Unsplash (`images.unsplash.com`) → DS illustrations → **designed placeholders**
(`visual-assets`). Never grey boxes.

## Precedence (when reviewers or rules disagree)
accessibility > regulation/compliance > the brief > PM-locked content > Domain Pack > house taste (TASTE.md) > Style Pack.
Bayu resolves conflicts between Mbak Sekar, critique, checklist, anti-slop, and lint, and names the rule he applied.

## Surfaces
**Choice popup** = AskUserQuestion (Claude Code/Cowork) · `ask_user_input_v0` (claude.ai) · otherwise one lettered question in chat.
In plain chat follow `chat-mode` (memory instead of files, isolated Mbak Sekar, lint via use_figma).
Needs Claude Code or Cowork (subagents, files, Figma MCP, scripts). In plain chat, say so at the start: subagents, lint,
files, and the office won't run; Mbak Sekar becomes same-context review and must be labelled as such.

## Long tasks
Before a task expected to take > 20 minutes (DS rebuilds, many screens, motion with exports), say the estimate and that the
laptop must stay awake and online; checkpoint to `_team/state.md` so `/resume` works after any interruption.

## DS gaps and golden screens
Any missing component/token → one line in `_ds/gaps.md` (what · where needed · date). When the Manager approves a screen,
offer once to save it as a golden screen (`_ds/golden/<flow.context.state>.md` with node link and why it is good).

## Learning
Every Manager correction → one line in `_team/lessons.md` (`- [date] rule — because reason`). Every approval or rejection →
one line in `_taste/TASTE.md` under "Verdicts". Apply lessons from the next task on.


## v1.2.1 working rules (from team feedback)
**Start of a task (one popup, the choice popup):** lane · audience/moment · references · scope (default only / + states / flow),
skipping anything the message already answers. **Before the first write:** confirm file + page + team folder in one line
(or popup if ambiguous), then every builder script starts with `H.page('<page>')`. Never create a Figma file before the folder is confirmed.

**Skills:** every agent has its skills preloaded; no skill search. When briefing a teammate, include only the reference paths that fit its part.

**Canvas setting (`PROJECT.md` → `canvas_notes`):** `none` (default: design only) · `handover` (Screen Name headers, numbered
markers, connectors, the DS Annotation component) · `demo` (handover + one explanation card per screen for a lay audience).
Lint reads the same setting (`CANVAS_NOTES`). Anything outside the allowed list is still a blocker.

**Screenshots:** 768 px for polish passes, 1024 px only for the final and for Mbak Sekar; small edits use diff mode.
**Budget:** keep the plan's budget line; when a task passes ~80% (telemetry or Stop-hook note), checkpoint and tell the Manager.
**State:** one file per project, `projects/<slug>/STATE.md`; `_team/state.md` is only the index (project → last task → date).
**Data:** realistic Indonesian data from `tools/fake-data.mjs` (names, banks, Rp, dates, WIB times) — never invented by hand.
**Text expansion:** before handoff, lint with `TEXT_EXPAND = 1.3` to catch labels that break when translated.
**Recipes:** after the first screen of a project, save reusable sections (header, table, form, card, drawer) as components on a
"Recipes" page and list their keys in `projects/<slug>/recipes.md`; later screens instantiate them (`H.recipe(key)`).
**Spec-first builds:** for repeated layouts, write a JSON layout spec and build several sections in one call with `H.build(spec)`.
**Mechanical bulk work** (rename, relink, audit, export, lint across many frames) → `joko` (Sonnet); design stays with Bayu.
**Handoff:** `tools/handoff-spec.js` (read-only, use_figma) → `docs/<flow>/<screen>.spec.md` for developers on request or in Flow.
**After an approval:** offer once: save as golden screen (`_ds/golden/<domain>/<flow.context.state>.md`) and `/taste` the screen.
When the Manager overrides a Mbak Sekar fix, add one line to `TASTE.md` → Verdicts (what they preferred and why).
**Mobbin:** research uses the Mobbin connector when present (`reference-research`); say "no Mobbin" in the plan when it isn't.
Check `knowledge/patterns/` first — reuse a pattern note instead of searching again, and add a note after new research.


## v1.2.3 rules (from the 2026-10-29 session review)
- **Gates by lane:** Quick → "Gate: Quick (screenshot check)" (task list instead of a plan file is fine, LANE still stated);
  Standard/Explore/**Flow** → Mbak Sekar file before the full build; DS Maintenance → diff mode after the change.
- **STATE.md is automatic:** on the first task in a project, create `projects/<slug>/STATE.md` (and the index line) yourself.
- **Remember agreed formats:** when the Manager approves an output format for a repeated task (e.g. the missing-strings table
  `# · Feature / Screen · Key · EN · ID · Catatan`), save one lesson line `format: <task> → <format>`; reuse it next time without a popup.
- **Canvas:** the project setting wins (`canvas_notes`, or the project's canvas conventions file); say which in the plan.
- **Routing:** copy, strings, localization and Indonesian drafts → `copy-craft` + `localization-ops` (`strings-sync`), Wulan for
  batches > 20 strings; bulk text/icon replacement (> 20 nodes) → Mas Joko after a dry run.
- **Returns:** keep `use_figma` results ≤ 12k characters (`H.out`), filter on the Figma side.
- **Lessons format (one style everywhere):** `- YYYY-MM-DD · rule — because reason` (`format:` and `glossary:` prefixes allowed).

## v1.2.6 process rules (from the Manager's 11 Nov session)
- **Never create Figma pages.** Work on the page the Manager names; `H.page()` only targets existing pages; `createPage` needs a yes.
- **"Dev ready" / "production ready" ≠ variables or tokens.** It means realistic content, coherent data, a consistent grid, clean
  auto layout and layer names.
- **Different apps get different styles** (even when every background is white) — never reuse a direction across projects.
- **Canvas size = what the Manager states** (dashboard default 1440×1080); put it on the TARGET line.
- **"Revisit" or "AI slop" → audit first:** a table (copy · layout · components) of concrete problems, then fix the pattern on
  **every** screen, not one spot.
- **Images:** ask before downloading (Unsplash), open and verify every photo before placing, report visible brand logos.
- **Data consistency before handoff:** totals, ratios, counts and badges add up across screens (bills total, checkout total,
  in − out, sessions × kWh, status counts = total, nav badge = open items). Write `Data: checked (n relations)` in the summary.
- **Spacing pass:** run `tools/spacing-normalize.js` (dry run, then apply) and re-screenshot every frame for overflow.
