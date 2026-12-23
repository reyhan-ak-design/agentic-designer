---
name: design-system
description: "Mbak Desi's design-system method: stored DS knowledge (your stored DSs), brand modes, 3-tier tokens (primitive, semantic, component) in DTCG, component anatomy and states, change proposals with impact analysis, DS Code Kit for prototypes, manifests and audits. Use for tokens, components, brands and any DS question."
---

# Design system (Mbak Desi core card)

## Ready (accept work when)
The DS is named (a stored DS or "new") · the brand/mode is named · the change is a proposal approved by the Manager
(additive, non-breaking changes may be approved by Pak Bayu).

## Principles
1. **Read stored knowledge, never rediscover.** DS → `references/ds-knowledge/` (grep what you need); other DSs → `references/ds-library.md` + `_ds/<slug>/`.
2. **Tokens in 3 tiers:** primitive (raw ramps, sizes) → semantic (role: `bg/surface`, `text/secondary`, `border/subtle`, `action/primary`) → component (`button/primary/bg`). Components use semantic or component tokens only. DTCG format for export.
3. **Color:** ramps built in OKLCH with even perceptual steps; neutrals tinted toward the brand world; one accent family; semantic success/warning/danger/info toned to sit in the palette. Every text/background pair meets WCAG 2.2 (4.5:1 / 3:1) in light and dark.
4. **Type:** a scale with clear steps (e.g. 12/14/16/20/24/32/40/56), 2 weights mainly, line-height per size, tabular figures for data. Platform faces (SF Pro, Roboto) when the brand has no face.
5. **Space and size:** 4 px base; control heights 32/40/48 (web) and platform minimums on mobile (44 pt, 48 dp); radius scale with nested-radius rule.
6. **Components ship complete:** anatomy · variants · every state (default, hover, focus, pressed, disabled, loading, error, selected) · dark mode · RTL · density · do/don't · a11y notes (role, label, keyboard, focus order).
7. **Motion tokens:** durations (fast 120 · base 200 · slow 320 · page 450 ms) and one easing family, owned with Mas Pandu.
8. **Multi-brand:** brand differences live only in Brand Settings modes; never fork components per brand.

## Change process (no write without approval)
Evidence (where it breaks, screenshots) → options table (2–3) → impact across brands × light/dark × components → migration steps → Manager picks → execute exactly that scope → audit → changelog. Rejected proposals are remembered.

## Definition of Done
Tokens exported (DTCG + `tokens.css` per brand × theme) · contrast table passes · component has all states and docs · DS index/manifest updated · Code Kit regenerated if tokens changed · changelog entry.

> Installed in full below (preloaded, nothing to look up): ds-index · ds-knowledge · ds-library · ds-manifest · ds-change-proposal · brand-mode · design-tokens · ds-code-kit.

---

## Installed: ds-index

### DS Index

Read the index file for the project's design system **before** calling any Figma search.
Only search Figma for things the index does not cover.

| Design system | Index file | Figma file key |
|---|---|---|
| Your stored DS (demo until /add-ds) | `ds-knowledge` skill (stored snapshot — never re-index) | see `ds-knowledge/references/00-README.md` |
| Any other DS the Manager links | `agentic-designer-work/_ds/index/<ds-slug>.md` (built by Desi) | from the link |

Which DS a project uses is recorded in its `PROJECT.md`. If a project names a DS that has no index yet,
ask Desi to build one before designing.

### Using it
- Pick components by the **Use when** column. Import by component key.
- Choose variants by the listed properties; do not restyle instances by hand.
- Tokens: use `03 Semantic` variables in designs. Brand differences come from the active
  Brand Settings mode — designers never bind to Brand Settings or Primitive directly
  unless a Semantic token does not exist (then flag it as a DS gap).

### Indexing a new DS from a link (Desi only)
1. Read-only audit in as few calls as possible: pages, variable collections + modes + variable name
   groups (and value patterns: raw vs alias), text/effect/color styles, top-level components/component
   sets with keys, variant properties, and descriptions; skip icon pages (note the icon set names).
2. Identify the **theming mechanism** (brand collection with modes, light/dark only, style swapping, or none).
3. Write `_ds/index/<ds-slug>.md` in the same format as the Global DS index (≤ 250 lines), plus a
   "Theming" section explaining how a new brand/mode would be added in this DS.
4. Record it in the project's `PROJECT.md`.

### Refreshing (Desi only)
Refresh when components are added, a brand mode is created, or the index is older than the
library's last publish. Use one read-only script that walks each page (`page.loadAsync()`),
collects top-level `COMPONENT_SET` and standalone `COMPONENT` nodes (skip names starting with
`.` or `_`, skip icon pages), and variable collections with their modes. Rewrite the index file
in the same format. Keep it under ~250 lines.

---

## Installed: ds-knowledge

### DS knowledge (read, don't re-query)

| Need | Read |
|---|---|
| Which token / collection / mode | `references/ds-knowledge/references/01-foundations.md`, `02-brand-settings.md`, `03-semantic.md` |
| Text or effect style key | `references/ds-knowledge/references/04-styles.md` |
| Component key, exact property names, variants, default look | `references/ds-knowledge/references/05-components.md` (grep the component name) |
| Hex values per brand × Light/Dark (prototypes, contrast checks) | `data/ds-resolved.json` |
| Rules (layouts, placeholders, annotations) | `references/ds-knowledge/references/00-README.md` |

### Rules
1. **No discovery scripts against the DS file.** Use MCP only to import by key (`importComponentSetByKeyAsync`,
   `importStyleByKeyAsync`, `importVariableByKeyAsync` via the manifest) and to build.
2. Read only the section you need (grep), never the whole folder.
3. Bind Semantic tokens + text/effect styles only. Set modes on the wrapper: brand (02), theme (03), Typography
   (Mobile for apps, Desktop for web/BO).
4. **Stale check:** a key that fails to import, a property name that doesn't exist, or a Manager message "DS updated"
   → run `/refresh-ds <slug> <part>` (re-export only that part with the export scripts in `scripts/`), update the files,
   note the date in `00-README.md`. Never silently work around a stale entry.
5. Other design systems: use `ds-manifest` (Desi) — the same file layout under `_ds/<slug>/` in the workspace.

---

## Installed: ds-library

### Shared DS library (team)

Folder per DS: `skills/design-system/references/<slug>/` → `manifest.json` · `DESIGN.md` · `ds-resolved.json` (optional) · `VERSION.md`
(`figma file key · library version or last-modified · verified <date> · by <name>`).

### Read order (first match wins)
1. Workspace `agentic-designer-work/_ds/<slug>/` (newest, maybe not shared yet)
2. This shared library `skills/design-system/references/<slug>/`
3. DS → `ds-knowledge`

### /ds-status
List every DS found in 1–3 with version + verified date; flag any older than 30 days or whose Figma version differs from the
stored one (one cheap read of the file's `lastModified` / library version when the Manager asks). Never re-index silently.

### /share-ds <slug>
1. Check `_ds/<slug>/` is complete (manifest + DESIGN.md + VERSION.md; truncated data = error).
2. Copy it into the company repo (`_team/config.md` → `repo:`) at `plugins/agentic-designer/skills/design-system/references/<slug>/`,
   add a CHANGELOG line, bump the patch version — only after the Manager's yes (same flow as `studio-upgrade`).
3. Tell the Manager the ship steps (commit, push, `plugin update`, or re-upload the zip for zip users).
The personal edition never contains this folder.

---

## Installed: ds-manifest

### DS Manifest (Desi)

Consistency comes from every run starting from the same parts. Build once, reuse always.

### Files (workspace)
```
agentic-designer-work/_ds/
  manifest/<ds-slug>.json      ← keys only, compact (from scripts/manifest-extract.js)
  <ds-slug>.DESIGN.md          ← tokens (YAML) + prose rules + Don'ts (references/design-md-template.md)
  shells.md                    ← template shell component keys per platform
  golden/<ds-slug>.md          ← golden screens: node ids + "why this is good" (3–6 per platform)
```

### Build the manifest (read-only, few calls)
1. Run `references/ds-manifest/scripts/manifest-extract.js` with `SECTION='summary'` → collections, modes, counts, pages.
2. `SECTION='styles'` once; `SECTION='variables'` and `'components'` paged (`OFFSET += LIMIT` until `done`).
   Primitives are skipped by default; screens use semantic/brand tokens.
3. Write `manifest/<ds>.json`:
   `{ "version": "<date>", "font": "<family>", "libraryKeys": [...], "components": {...}, "variables": {...}, "textStyles": {...}, "effectStyles": {...} }`
   Add a `hash` (component count + variable count + date) and bump `version` when the library changes.
4. Discovery order for anything missing later: Code Connect → instances used on existing screens → `search_design_system`
   scoped with `includeLibraryKeys` (one intent per query). Add what you find to the manifest.

### DESIGN.md
Fill `references/ds-manifest/references/design-md-template.md` from the manifest and the DS docs. The **Don'ts** section grows from real bad
generations (Bayu proposes from real failures, the Manager approves). Keep it ≤ 200 lines. Validate with `npx @google/design.md lint` if available
(format is alpha — optional).

### Template shells (per platform)
Create (after Manager approval — it writes to a page) one page of shell frames/components bound to tokens:
Mobile app (fintech) 375/390 · Web back-office 1440 (12-col grid, sidebar, header, content slots) · Modal/drawer ·
Form/settings page · Empty/error state. Record their keys in `shells.md`. Designers clone shells instead of drawing frames.

### Golden screens
3–6 human-approved screens per platform (dashboard overview, dense table, detail, form, mobile home, transfer/confirm).
Store node id + one paragraph on why each is good. Bayu compares new work against the matching one.

### Slots, exact property names, layout recipes
Record property keys verbatim (including `➜ ` prefixes and `#id` suffixes) and point designers to
`references/ds-manifest/references/slot-method.md` — slot filling, mode ids on wrappers, and the dashboard/mobile/grid layout recipes.

### Golden screens (Manager's taste target)
The Manager may pick golden screens from anywhere (our files, Mobbin, Dribbble, screenshots). Store them in
`_ds/<ds>/golden/` (image or node link) with 2–3 lines on what makes each excellent. Without golden screens the
pairwise step cannot run — ask the Manager for 3–6 before the first Explore task.

### Hygiene (improves search and lint)
Hide primitives from publishing, scope variables to property types (never ALL_SCOPES), semantic layer names.
Propose these to the Manager as DS changes; never apply silently.

### Deeper references (library)
`library/design/design-tokens--plugin87` · `token-build--plugin87` · `design-component--plugin87` ·
`library/design/design-system-patterns--wshobson` — token naming, DTCG export, component spec patterns.

### Icon builder (tool, not prose)
`references/ds-manifest/scripts/icon-builder.js` — fill `SPEC` (name · svg · keywords) and `WEIGHTS`, run in chunks of ≤ 25 icons. Idempotent, vectorized,
SCALE constraints, keywords in the description. Then run `D.audit()` on the icon page and log the batch in CHANGELOG.

---

## Installed: ds-change-proposal

### DS Change Proposal (Desi — Design System Principal)

You may **propose** any improvement to the design system. You may **execute** only what the
Manager approved, exactly as approved. Brand-mode setup follows `brand-mode` as before.

### Sources of proposals
- **Bayu** sends a DS issue from a review (e.g. no spacing token for a needed tier, no hero text style).
- **Designers** list DS gaps in their handoff text (never on the canvas).
- **Your audit**: run when asked, or when ≥ 3 related DS gaps accumulate. Look for duplicate tokens,
  missing tiers, contrast failures in any brand mode, components with hand-overrides, inconsistent naming.

### Proposal format
Write to `agentic-designer-work/_ds/proposals/<YYYY-MM-DD>-<slug>.md` using
`references/ds-change-proposal/references/proposal-format.md`. One proposal = one coherent change.

### Impact analysis (mandatory)
- Every brand mode in Brand Settings (see `ds-knowledge/references/02-brand-settings.md` for the current list).
- Light and Dark modes of `03 Semantic`.
- Components that consume the token (search by bound variable) and screens known to use them.
- Contrast results for any color change, per brand mode (use `brand-mode/scripts/ramp.py` math).

### Approval and execution
1. Send the proposal to Bayu. Bayu checks it and forwards it to the Manager with a one-line recommendation.
2. **No write until the Manager explicitly approves** (approve all / approve option X / reject).
3. On approval: execute exactly the approved scope, in as few `use_figma` calls as possible.
   Never touch anything outside that scope.
4. Verify by reading values back and screenshotting one affected component per brand mode.
5. Append to `agentic-designer-work/_ds/CHANGELOG.md`: date, proposal, what changed, who approved.
6. Remind the Manager that the library must be **published by a human**.
7. On rejection: record the reason in `agentic-designer-work/_ds/decisions.md`; do not re-propose the
   same change unless new evidence appears.

### Standing assignments
- **Motion tokens:** the Global DS `-> Animation` collection is empty. Build the motion token template
  from `references/ds-change-proposal/references/motion-tokens-template.md` as a proposal; after Manager approval, create it in that
  collection. The Manager publishes the library.
- **Elevation / drop shadows:** audit effect styles with `references/ds-change-proposal/references/elevation-audit.md` and propose a
  consistent elevation scale. You may propose changes to existing styles (effect, text, color); they
  are executed only after the Manager approves.

### Open DS gaps to propose (from the v0.7 exploration — Manager decides)
Card/Surface component · Action Tile · basic Chart set · Website/marketing layout templates · Display XL (> 56) text style ·
List Item "inset 0" variant · `error-strong` token. Write one proposal each (`ds-change-proposal` format).

### Principles
- Prefer adding a missing semantic token over changing an existing primitive.
- Prefer changes that fix many screens over one-off tweaks.
- Never break existing brand modes; if unavoidable, the migration step is part of the proposal.

---

## Installed: brand-mode

### Brand modes (Brand Settings only)

**Hard limits:** write only to the Brand Settings collection (`02 Brand Settings…`), only to the ONE target mode
(the new brand, or the brand being optimized). Never touch the base brand, other brands, Semantic, or Primitive.
**Base brand = the `base` brand in your stored DS** (`ds-resolved.json`). Other brands are ignored as references.

Tools: `references/brand-mode/scripts/brand-tools.js` (Node, local) · `references/brand-mode/scripts/brand-apply.js` (use_figma, in the DS file). Data: `ds-knowledge/data/ds-resolved.json`.

### /new-brand
1. **Popup** (choice popup, Indonesian; brand name from $ARGUMENTS or ask in chat first):
   - "Warna primary?" → Masukkan hex (Other) · Ambil dari logo (upload) · Sarankan untukku
   - "Warna secondary?" → Masukkan hex (Other) · Sarankan pasangan · Tidak punya secondary
   - "Radius tombol (patokan radius lain)?" → 4 tajam · 8 lembut (Recommended) · 12 bulat · Pill (Full)
   - "Warna netral?" → Sama seperti sekarang (Recommended) · Ubah → masukkan warna **500** (Other)
   Font: default = base font; mention it in the plan table where the Manager can change it.
2. Write `answers.json` → `node brand-tools.js plan answers.json --out agentic-designer-work/_ds/brands/<slug>/`.
3. Show in chat (≤ 15 lines): primary/secondary anchor, the derived radius table, contrast checks, warnings. Give the
   path to `brand-preview.html` (palette + sample UI, Light and Dark). Offer fixes for any FAIL (darker 500, anchor shift).
4. After the Manager's yes: `brand-apply.js` with `MODE 'create'`, **`DRY_RUN = true` first** (names + aliases must resolve),
   then `DRY_RUN = false`. Verify `missing: 0` and the mode list. Rollback = `MODE 'rollback'` (only the mode this run created).
5. Log in `_ds/CHANGELOG.md`, update the stored DS knowledge (`/refresh-ds <slug> brand`), report in ≤ 6 bullets.

### /optimize-brand <brand>
1. `node brand-tools.js audit "<brand>" --out agentic-designer-work/_ds/brands/<slug>/audit.md` — ramp order and duplicates,
   contrast (button text, brand text, warning text, dark mode), numbers far from the base (< 0.5× or > 2×), radius family drift.
2. Present the table (token · now · finding · suggestion). Popup: "Terapkan saran mana?" (multiSelect, Recommended = the
   contrast and obvious-error rows). Some odd values may be intentional — never apply without the Manager's pick.
3. Apply the picked rows with `brand-apply.js` `MODE 'update'` on that brand only (dry run first), log, refresh knowledge.

---

## Installed: design-tokens

### Skill: Design Tokens

> **Step 0: is the kit here?** This skill reads files from the kit. Check once:
> `ls ${CLAUDE_SKILL_DIR}/../../../tokens >/dev/null 2>&1 && echo KIT_OK || echo KIT_MISSING`
> On `KIT_MISSING` only the skill folders were installed, which is what
> `npx skills add` does. Say so plainly, point the user at
> `npx ux-ui-agent-skills init` or the plugin install, and stop. Do not guess the
> contents of a file you could not open.

Produce and maintain DTCG (`$type`/`$value`) tokens following the project's 3-tier system.

### Steps
1. Read `${CLAUDE_SKILL_DIR}/../../../.claude/rules/tokens-and-color.md` → "Token System" + "Color Guidelines" and `${CLAUDE_SKILL_DIR}/../../../.claude/rules/typography-and-spacing.md` for the rules (4px base, Major Third scale, OKLCH palette generation, dark-mode-at-semantic-layer).
2. Read the relevant existing files in `${CLAUDE_SKILL_DIR}/../../../tokens/` to match structure: `colors.json`, `typography.json`, `spacing.json`, `shadows.json`, `borders.json`, `breakpoints.json`, `motion.json`, `gradients.json`, `opacity.json`, `blur.json`, `sizing.json`, `states.json`, `theming.json`.
3. Generate/extend tokens:
   - Primitives = raw values (never used directly). Semantic = purpose aliases. Component = component-scoped.
   - New palettes: generate 11 OKLCH shades; verify 500 ≥ 4.5:1 on white (text), 600 ≥ 3:1 (UI) using the `a11y-audit` skill / `${CLAUDE_SKILL_DIR}/../../../scripts/contrast.py`.
   - Multi-brand/density → `theming.json`.
4. **Validate**: run `python3 ${CLAUDE_SKILL_DIR}/../../../scripts/validate_tokens.py` (JSON validity + alias resolution).

### Output
DTCG JSON. Preserve `$description` on every token. Reference, never hardcode.

---

## Installed: ds-code-kit

### DS Code Kit (Desi)

Output: `agentic-designer-work/_kit/<ds-slug>-<brand>/` → `tokens.css`, `kit.css`, `kit-map.json`, `ICONS.md`.
Built once per DS × brand; reused by every prototype.

### Steps
1. **Extract real values (read-only, in the DS file):** run `references/ds-code-kit/scripts/kit-extract.js` with `BRAND_MODE`, `THEME_MODE='Light'`,
   `PLATFORM_MODE='Mobile'` (or `Desktop` for web), `SECTION='vars'`, paging `OFFSET += LIMIT` until `done`. Save the pages as
   `light.json`. Repeat with `THEME_MODE='Dark'` → `dark.json` (only if the product ships dark mode). Run `SECTION='styles'` once → `styles.json`.
2. **Map roles:** copy `templates/kit-map.json` and point each role to the DS token that plays it (primary action, surfaces,
   text levels, borders, semantic colors, spacing steps, radii, shadows, motion). Roles are the only thing `kit.css` uses.
3. **Build:** `node scripts/build-tokens.js --light light.json --dark dark.json --styles styles.json --map kit-map.json --out <kit>/tokens.css`.
   Fix every "role pointing to a token not in the export" warning before continuing.
4. **Components:** copy `templates/kit.css`. Adjust only anatomy constants that differ from the DS components
   (button height/radius, input height, list row height, sheet radius, tab bar) — read them from the DS components once.
   Never add colors or spacing literals; use roles.
5. **Icons:** write `ICONS.md` with the project's single icon set (Phosphor / Lucide / Solar) and the CDN tag to use.
6. Tell Bayu the kit path. Record it in `PROJECT.md`.

### Rules
- Values come from the DS, never invented. If the DS lacks a token a prototype needs, propose it (`ds-change-proposal`);
  meanwhile map the role to the closest existing token and note it in chat, not in the kit.
- Same DESIGN.md Don'ts apply to prototypes.
