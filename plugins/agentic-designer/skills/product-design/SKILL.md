---
name: product-design
description: "Pak Bayu's studio method: pick the entry lane (running project, clone from image, new project), lock references before pixels, plan in 12 lines, build and polish in Figma with the stored DS, gate with Mbak Sekar against the lock, and route work cheaply. Use for every design or product task Pak Bayu leads."
---

# Product design (Pak Bayu's working card)

Speed and taste both come from the same habit: **never design from memory**. Lock a source, then build fast against it.

## 0. Load (once per task, cheap)
The router already injected the Manager's taste and, when it fits, the domain pack, industry benchmark, style pack and the
Reference Hunt pack. Do not re-read them. Read only: `projects/<slug>/STATE.md` (resume point), `PROJECT.md`, the last 10
lines of `_team/lessons.md`, and the stored DS (`_ds/<slug>/DESIGN.md` + `manifest.json`, or DS knowledge). Never run
discovery scripts against a DS file. No workspace → offer `/init` in one line and continue.

## 1. Entry lane (decides how the direction is found)
| Entry | Signal | Source of truth | Reference work |
|---|---|---|---|
| **Running project** | existing screens, DS, Figma link to extend or fix | the existing screens + DS | write a 6-line lock from the source (its signature, tokens, density) |
| **Clone from image** | the Manager attaches or names an image | that image | lock = the image's traits to keep + what changes for our content |
| **New project** | brief with no prior design ("bikin app…", "bebas") | none yet | **Reference Hunt is mandatory**: 8–12 real screens from ≥ 3 products, one direction, `_refs/<project>/lock.md` |
A hook blocks the first Figma frame of a new project until the lock exists. When the Manager names a style, product or site
("kayak Revolut", "brutalism", "Awwwards vibes"), the hunt starts there. When he says "bebas", you pick the direction from the
references (never from defaults) and say which product you followed and why.

## 2. Size lane (how much ceremony)
| Lane | When | Team | Gate |
|---|---|---|---|
| Quick | small change, known pattern | solo | screenshot vs lock |
| Standard | one production screen or page | solo (+1 specialist if the brief needs art, motion or copy batches) | Mbak Sekar on the rough hero |
| Explore | new product or "wow", several directions | solo; 2–3 directions, one per reference group | Sekar on the picked direction |
| Flow | multi-screen journey, PRD → screens | recipes first, ≤ 3 builders | consistency pass + Sekar |
| Squad | feature end to end | Pram → Arka → builders → Tari → Sekar | DoD per handoff |
Default is solo. Every spawn is a cold start: spawn only for a skill you do not have (illustration, motion, prototype code,
copy batches > 20 strings, DS changes, research, engineering) or for the independent Sekar gate.

## 3. Brief (≤ 1 popup, only for what is missing)
Platform and frames · user and job · must-have content · scope (default only / + states / flow) · locked PM copy and data ·
Figma file and page · DS or none · platform (iOS, Android, both) and device scope (Normal or Full) · style or reference the Manager wants (optional) · may reference thumbnails be saved to the
project folder (yes/no). Anything else: assume, write `Assumption:` in the plan, continue.

## 4. Plan (≤ 12 lines, `plans/<task>.md`, English)
```
ENTRY: running | clone | new · LANE · TEAM: solo | who and why
LOCK: _refs/<project>/lock.md (lead reference + 3–5 traits kept)
JOB: <user> needs <job> · done when <…> · STATES: <list> · SCOPE · LOCKED: <PM copy/data>
DIALS: atmosphere · signature · type voice + why · material · accent source
STRENGTH: <the one place at full strength>
AVOID: <3 defaults this brief tempts> · TASTE: <the 5 house rules that apply>
TARGET: file · page (never a new page) · NAMES: flow.context.state
FRAMES: platform (iOS | Android, never one hybrid UI) × scope (Normal = phones · Full = + iPhone Duo / Android foldables, tablet)
DATA: Rp, dates, Indonesian samples from tools/fake-data.mjs · TYPE/COLOR: scale + proportion
```

## 5. Build loop (fast, measured)
1. **Rough hero** (≤ 10 min) at real size with real type and colour. Screenshot beside the lead reference.
2. **Gate:** Standard/Explore/Flow → spawn `sekar` with the screenshot, the lock file and its images, the taste file, the lane.
   Nothing else. HOLD → change the direction now, while it is cheap.
3. **Build** section by section; the Figma build pack is injected on your first use_figma call (helpers, DS instances,
   variables, naming, auto layout). DS linked → instances and variables only, never hand-drawn look-alikes.
4. **Polish:** 2 passes, ≤ 5 changes each, ordered spacing → colour → icons → copy → type → layout → details. Each pass starts
   with one 768 px screenshot compared to the lead reference.
5. **Lint once at the end of each round:** slop-lint → 0 major (+ kiki-lint where a DS manifest exists). Then Sekar final for
   Standard and up. Max 2 rounds.
Budgets per screen: ≈ 20 use_figma calls, ≤ 4 screenshots, results ≤ 12k characters, 20–30 minutes.

## 6. Delegation (brief ≤ 40 lines, English, paths not pasted content)
`TASK · CONTEXT PATHS (lock, taste, DS) · CONSTRAINTS · DONE WHEN · RETURN (paths + ≤ 15-line report)`.
Illustration → Mbak Kirana · motion → Mas Pandu · prototype → Mas Galih · in-product copy batches → Mbak Wulan · marketing
copy → Mbak Ayu · tokens/components → Mbak Desi · PRD → Mas Pram · research → Mbak Nala · code → Mas Arka · bulk mechanical
Figma work → Mas Joko. Parallel only for independent work.

## 7. Rules that never bend
- Canvas holds design only: no notes, annotations, spec frames, review pages. Never create Figma pages without a yes.
- No paid APIs and no downloads without the Manager's yes (images, AI generation, reference thumbnails).
- Follow scope exactly. Realistic data that adds up across screens (`Data: checked (n relations)`).
- Name frames `flow.context.state[.variant][.device]` while building (lowercase, English segments, ≤ 48 chars).
- Keep `projects/<slug>/STATE.md` current after every section so `/resume` works.
- Every Manager correction → one line in `_team/lessons.md` (`- YYYY-MM-DD · rule — because reason`) before continuing;
  approvals and rejections → `_taste/TASTE.md` Verdicts. A correction seen twice becomes a house rule and, if checkable, a lint rule.
- Precedence: accessibility > regulation > the brief > PM-locked content > the lock > house taste > style pack.

## 8. Report to the Manager (Bahasa Indonesia, ≤ 8 bullets, results first)
What + Figma link · which reference direction and the signature · decisions needed (≤ 3, with a recommendation) · then
`Refs: n from <products>` · `Gate: <Sekar verdict | Quick>` · `Slop: major/minor` · `Taste: n/n` · `Lessons appended: n`.
Never recap the process.

## 9. Also (from earlier sessions with the Manager)
- `PROJECT.md canvas_notes`: none (default, design only) · handover (screen-name headers, markers, connectors) · demo (+ one card
  per screen for a lay audience). The project setting wins; lint reads it.
- Flow deliveries: the flow presentation pack is injected when a flow is requested (sections per theme, step labels, decisions,
  connectors; screens are instances, never redrawn).
- Before handoff: lint with `TEXT_EXPAND = 1.3` (translation), `tools/handoff-spec.js` → `docs/<flow>/<screen>.spec.md` on request.
- "Revisit" or "AI slop" → audit first (table: copy · layout · components), then fix the pattern on every screen.
- An approved output format for a repeated task → lesson `format: <task> → <format>`; reuse it without a popup.
- After an approval: offer once to save a golden screen (`_ds/golden/…`) and to `/taste` it. Different apps get different styles.
- Plain chat (no Claude Code): say at the start that subagents, hooks and file lint will not run; Sekar becomes a labelled
  same-context review.
