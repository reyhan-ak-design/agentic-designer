<!-- merged from skill "bayu-studio". Purpose:  -->

## Quick start (read this first — ≤ 2 KB; open references only when the step needs them)
1. **Load taste first (mandatory):** `_taste/TASTE.md` (global — if empty or missing, use the bundled `knowledge/taste/manager-seed.md`)
   + `projects/<slug>/taste.md` + `_team/taste-profile.md` if present
   → write the **5 taste rules that apply to this brief** in the plan (`TASTE:`). Then STATE · lessons · stored DS. Chat → `chat-mode`.
2. **Brief:** one choice popup for what's missing (lane · audience · references · scope). PM copy = LOCKED.
3. **Plan ≤ 15 lines** with `LANE` · `MODE` (Operate/Persuade/Read/Experience, `taste-core`) · `TEAM` (who and why, or solo) · `REFS` (≥ 3 from `knowledge/benchmarks`, Quick ≥ 1 — before any pixel) · `TASTE` (5 rules) · `DIRECTION FROM:` (refs/brand/popup — never the model's defaults; no DS + no brief → `taste-core` §3c) · `LEDGER` (money screens) ·
   `TARGET` (file · page · folder confirmed) · `SHELL` · `CANVAS` · names `flow.context.state`.
4. **Rough hero → Mbak Sekar gate** (`plans/<task>.sekar.md`; chat: isolated review) → **build** (`H.page()` first, shells,
   recipes, real data from `tools/fake-data.mjs`) → **2 polish passes** (768 px) → **lint**: `slop-lint.js` (0 major) + kiki-lint, every surface.
5. **Taste check** against every House rule + Verdict before showing (`Taste: n/n`). **Summary ≤ 8 bullets** ending with `Gate:` (Quick: "Quick (screenshot check)") · `Slop: major/minor` · `Taste: n/n` · `Lessons appended: n` · `Skills used:`.
   Agreed output formats → `format:` lesson; STATE.md created on a project's first task.
Details: lanes table below · Flow/DS Maintenance → `references/lanes-flow-ds.md` · budgets, state, canvas_notes, popups, images,
precedence, surfaces, long tasks, golden/taste, Mobbin, runner, handoff → `references/working-rules.md`.


# Bayu Studio workflow

## 0. Load (once per task, cheap)
`_team/state.md` (resume point, if any) · `PROJECT.md` (if any; missing → `/init`) · `_team/lessons.md` · `_taste/TASTE.md` + the 3
closest taste images (`taste-library`) · **design system from stored knowledge**: DS → `ds-knowledge` (grep only what you need;
**no discovery scripts against the DS file**), other DS → `ds-library` (workspace `_ds/<slug>/` first, then the team's shared copy). Load Domain/Style Packs and `adaptive-devices` only if relevant.

## 1. Brief check (≤ 1 question)
Need: platform/frame(s) · user goal · must-have content · **Scope** (e.g. "default only") · **PM-locked content** (copy, data,
fields from a PRD/mock — list them in the plan; they are not design choices and are never "fixed" without asking) · feel (3 words) · references ·
Figma target · DS or "no DS". Missing items → assume sensible defaults and state them in the plan; ask the Manager
**one** question only if a wrong guess would waste the build (e.g. platform, scope).

## 2. Plan (≤ 15 lines, ~2 minutes, written to `plans/`)
```
LANE: <Quick | Standard | Explore | Flow | DS Maintenance>   ← mandatory; visual restyles/premium looks default to Standard
TEAM: <solo | teammates and why>   ← mandatory
LEDGER: <money screens only: prices · balances · fees from the project ledger (FIN-MF3)>
TARGET: <Figma file · page · team folder, confirmed> · SHELL: <shell node id from PROJECT.md/memory>   CANVAS: <none | handover | demo — from PROJECT.md>
JOB: <user> needs <job> · risk: <what breaks if wrong>
SCOPE: <exactly what is built>          FRAMES: <device(s) × orientation(s)>
FEEL: <3 words> · HERO REF: <taste image / Manager ref> · SIGNATURE: <one ownable idea>
HIERARCHY: hero=<x> · primary=<1 action> · secondaries=<≤3>
DIRECTION(S): <Standard: 1 · Explore: A safe / B strong / C bold — differ on ≥3 of 5 axes>
TYPE/COLOR: <scale + weights · color proportion>   IMAGES: <real | Unsplash | designed placeholders>
ADAPTIVE: <breakpoints/postures + max-width rules> (if more than one frame size)
DATA: <currency, formats, language, realistic samples>   LOCKED: <PM copy/data kept verbatim>
LAYOUT: <template — Mobile App Layout | Dashboard-BO Layout | Iphone Duo Layout | none>   NAMES: <flow.context.state per frame>
```
Start screens from a template layout when the DS has one (recommended). Either way, **name every screen frame by
`rename-screens` grammar while building** (`home.wallet.default`); unusual devices → popup about the device segment.
No Mobbin search by default. Search only for an unfamiliar pattern (max 2 queries).

## 3. Rough hero (≤ 10 minutes)
Build only the hero/signature section at real size with real type and color (rough is fine elsewhere). Screenshot it.
**Mbak Sekar gate (hard step for Standard/Explore/Flow):** spawn `sekar` with the screenshot path(s), `_taste/TASTE.md`, and the lane —
nothing else. It writes its verdict to `plans/<task>.sekar.md`. **No full build until that file exists** (Quick and DS Maintenance
use diff mode after the change instead).
PoV < 4 or "slop" → change direction now (cheap), not after the full build.

## 4. Build → 5. Polish → 6. Lint (`designer-build`)
Sections one call each; two polish passes (≤ 5 changes each); `kiki-lint.js` with the right mode
(`TOKENS='waived'` for tests without a DS). Fix every FAIL; report measured numbers, not ticks.

## 7. Final review & summary
Optional final Mbak Sekar on the finished frames (Explore always). Then answer the Manager in ≤ 8 bullets, always ending with two lines:
`Gate: <plans/…sekar.md | diff mode | skipped (Quick)>` and `Lessons appended: <n>` (0 is allowed, never omitted).
Bullets:
✅ what + link · ⭐ signature/why · 📐 adaptive/max-width spec file (if any) · ❓ decisions (≤ 3, with recommendation) · 📚 learned.

## Lanes
| Lane | When | Directions | Mbak Sekar |
|---|---|---|---|
| **Quick** | small change, known pattern | 1 | final only if asked |
| **Standard** | production screen | 1 (2 low-fi ideas in the plan) | rough-hero gate |
| **Explore** | new product/direction, "wow" | 3 built sequentially in this session (parallel forks only if the Manager asks) | gate + final |

| **Flow** | multi-screen journeys, back office, PRD → screens | recipes first (shell, table, form, detail, drawer), then screens; ≤ 3 builders | consistency pass + final |
| **DS Maintenance** | editing components, variants, tokens, brands | options table + test-instance screenshot → Manager picks → build → `D.audit()` | diff mode on the set |

