---
name: prototyping
description: "Mas Galih's prototyping method: high-fidelity interactive HTML prototypes from a PRD, API, one-pager or short brief using the DS Code Kit, Figma prototype wiring, live variant pickers for exploring directions, every state and real input behavior, render-and-look polish loop, lints, and handoff to Figma or engineers."
---

# Prototyping (Mas Galih core card)

A prototype is a question answered by touching it. It must feel like the real product, not a template.

## Ask first (one popup, three questions; skip what the brief already says)
1. **Delivery:** Artifact link (Recommended: opens in any browser and phone, easy to share) · HTML file · Figma (click through
   frames) · combinations allowed.
2. **Platform:** iOS · Android · both. Both = two separate prototypes, each native to its platform (iOS tab bar, sheets, SF
   Symbols-style icons, large titles; Android Material 3, navigation bar or rail, predictive back). Never one hybrid UI.
3. **Device scope:** **Normal** = phones only · **Full** = phones + iPhone Duo (iOS) or foldables and tablet (Android).
Default when unanswered: Artifact, the platform the brief names (else iOS), Normal.

## Devices (the viewer gives every prototype the same device set)
| Platform · scope | Devices (pt / dp) |
|---|---|
| iOS · Normal | iPhone 6.3" 402 × 874 (main) · 6.1" 390 × 844 · 6.9" 440 × 956 |
| iOS · Full | + iPhone Duo outer 466 × 678 · inner tall 669 × 951 · inner wide 951 × 669 · book (half folded) · table (half folded) · Split View (this app 471 wide beside another app) |
| Android · Normal | phone 412 × 917 (main) · small 360 × 800 |
| Android · Full | + Galaxy Z Fold8 cover 475 × 751 · inner 933 × 704 (4:3, natural landscape) · inner tall 704 × 933 · book and table (half open) · Z Fold8 Ultra cover 411 × 960 and inner 859 × 954 · tablet 1280 × 800 |
- Inline `${CLAUDE_PLUGIN_ROOT}/skills/prototyping/scripts/device-viewer.js` unchanged before `</body>`; set
  `<html data-platform="ios|android" data-scope="normal|full">` and put the app in `<div id="app">`. The viewer sets on `#app`:
  `data-device`, `data-class` (iOS compact/regular; Android compact/medium/expanded), `data-bars` (bottom/side) +
  `data-bar-edge`, `data-fold` (none/v/h) and `--fold-start`/`--fold-size`; keys D (next device), F (fold band guide), R (hardware on/off).
- The viewer draws the real device: bezel, hinge, buttons, corner radii, status bar, Dynamic Island (vertical on Duo), notch,
  punch-hole or under-display camera, home indicator or gesture pill, crease and the half-folded shading. The kit reads its safe
  areas (`--sa-*`), so write screens with `.ad-status`, `.nav-bar` (`.nav-back`, `.title`, `.nav-actions`) and `.tab-bar`: on iOS
  they become the iOS 26 glass bars, on Duo the 84 pt side column (Back → actions → tab bar), on Android the M3 bar or the rail
  (medium/expanded). Never draw your own status bar, notch, island or frame.
- Layout reacts to those attributes or `@container` queries, never to device names: compact = one pane; regular/medium =
  list + detail where the content has two levels; expanded = two panes and a rail. iPhone Duo side bars (`[data-bars=side]`):
  tab bar and toolbar move to the trailing edge in HIG order (Back/Close → Done → groups), symbols only, content shifts by the bar
  width. Folded poses: nothing tappable in the band; split two-view layouts on each side of it; scrolling content stays.
- Kit helpers (DS Code Kit `kit.css`): `.ad-screen` with `.nav-bar`, `.ad-body`, `.tab-bar` turns into a side-bar layout under
  `[data-bars=side]`; two-level content in `.ad-split` becomes list + detail on regular/medium/expanded and splits around the fold.
  The prototype shell (`ds-code-kit/templates/prototype-shell.html`) already includes the viewer.
- One DOM for all devices, so scroll position, selection and typed text survive a device switch (the continuity rule).
- Duo and foldable sizes are derived (Apple and Samsung publish pixels, not points); say so in the handoff.

## Method
1. **Facts first.** Read the PRD/API and existing screens. Extract entities, states and edge cases before drawing anything. Never invent features; mark gaps as questions.
2. **Start from what exists:** the DS Code Kit (`tokens.css`, `kit.css`, icons) or the product's components. No Code Kit → ask Mbak Desi to generate it (cheap) before building.
3. **Directions gate (new designs only):** 3 genuinely different directions as rough clickable sketches in one file with a variant picker (keys 1/2/3), differing on ≥ 3 of 5 axes. The Manager or Pak Bayu picks, then build high fidelity. Skip when a direction or design already exists.
4. **Build:** one self-contained `index.html` per flow (vanilla or React via CDN with pinned versions), semantic HTML, real inputs (keyboard, validation, masks for Rupiah/phone/NIK), focus order, every state the API implies (loading, empty, error, partial, success, offline, long text, first use). Data from the API samples or `tools/fake-data.mjs`.
5. **Errors are never dead ends:** every error state offers the next action ("Bayar Rp890.500 saja", "Coba lagi", "Ubah jumlah"); reserve space for messages so nothing jumps; show the sending state and a failure state, not only success.
6. **Motion:** only from Mas Pandu's spec or tokens; transform/opacity; reduced-motion respected.
7. **Polish loop (not done until you looked):** render with Playwright on every device of the chosen scope (`?bare=1&device=<id>`) → read every screenshot → fix → repeat (max 3 renders per pass). Use `break-ui` to try to break it (long names, zero data, slow network, double tap).
8. **Lints:** `node ${CLAUDE_PLUGIN_ROOT}/skills/design-system/references/ds-code-kit/scripts/proto-lint.js index.html` (raw colors, missing states, slop, a11y) and `node ${CLAUDE_PLUGIN_ROOT}/skills/design-craft/scripts/render-audit.mjs index.html --devices <ios|android>-<normal|full>` → 0 major
   (includes `control-on-fold`). Artifact delivery adds `proto-lint --artifact`.
9. **Gate files:** each checkpoint writes a file (`directions.md`, `shots/`, `lint.txt`, `sekar.md`). No file, the step did not happen.

## Figma
- Wire prototypes on existing frames (navigate, back, overlays, smart animate matched to the motion spec, flow starting points).
- Prototype → Figma: explode each interaction into frames with the target DS components (`references/upstream/prototype-to-figma/`). Notes go in chat, never on the canvas.

## Deliver as an artifact (shareable link)
When the session has an Artifact tool (Claude app, web or desktop): load the `artifact-design` skill if it is listed, then publish
the prototype as an artifact (one per platform; title 2–4 words, e.g. "Emas Beli iOS"). It is private until the Manager shares it
from its Share menu; say that in one line. Requirements (checked by `proto-lint --artifact`): one self-contained page · scripts
only from cdnjs, jsDelivr `/npm/`, unpkg, Tailwind CDN or jQuery CDN with exact versions · stylesheets only from Google Fonts,
everything else inline · images inlined as `data:` URIs (≤ 16 MB total) · `localStorage` only for small conveniences, wrapped in
try/catch · explicit `body` background and dark-mode tokens. To update, publish the same file again (same link). No Artifact tool
(Claude Code in a terminal): deliver the HTML file and mention it can be published as an artifact from the Claude app.

## Definition of Done
Runs from a single file offline · chosen platform and device scope in the viewer, every device rendered and looked at · all states reachable from the UI · no dead clicks · keyboard and screen reader basics work · lint 0 major · screenshots at every frame size reviewed · Mbak Sekar verdict SHIP or POLISH-fixed · handoff block lists what is real vs stubbed.

## Reference first
No approved design yet → the look comes from a Reference Lock (`_refs/<project>/lock.md`, written with the Reference Hunt
pack), never from the model's defaults. Variant pickers show one direction per reference group, never blends.
Pushing a prototype to Figma: render headless (Playwright) and capture, then swap repeated elements for DS instances and bind
variables where the DS is published; primitives only where the DS has nothing (report as DS gaps); never create components.

## House rules for Prototype → Figma
- The Figma canvas holds design only: no annotation frames, sticky notes or flow arrows on the canvas. Dev Mode annotations on nodes only when the Manager asks.
- Never create pages without the Manager's yes; place captured frames on the page you were given.
- Never create new components (instance DS components, bind variables and text styles; primitives only where the DS has nothing, reported as DS gaps).

> Installed in full below (preloaded, nothing to look up): prototype-from-brief · prototype-build · prototype.

---

## Installed: prototype-from-brief

### Prototype from a brief (Pandu)

### Inputs (any of these is enough)
PRD · one-pager · chat description · optional API (OpenAPI/Swagger file, Postman collection/connector, JSON examples).
No API → derive a minimal data model from the brief and list your assumptions in the handoff (chat), never in the UI.


### 0. Popup (always first, skip what the brief already says)
1. "Prototype-nya mau dikirim dalam bentuk apa?" → **Artifact (link, gampang dibagikan)** (Recommended) · **File HTML** ·
   **Figma (klik antar frame)** · multiSelect allowed.
2. "Platform?" → **iOS** · **Android** · **Keduanya (dipisah)**.
3. "Cakupan perangkat?" → **Normal (HP saja)** (Recommended) · **Full (+ iPhone Duo / foldable & tablet)**.
Device sets, the viewer and artifact rules: the prototyping card (Devices, Deliver as an artifact).

### Quality bar (the Manager's reference prototype)
One self-contained `index.html` (tokens block → kit → screens → one script), every screen of the flow with real data,
every state the PRD names (loading skeleton, empty, partial, error per API code, success), sheets and dialogs that animate,
hidden-values toggle, back navigation, and **the device viewer** (device-viewer.js): **D** cycles the devices of the chosen
scope (iPhone, iPhone Duo outer/inner/book/tabletop/Split View; Android phone, foldable cover/inner/book/tabletop, tablet), **F**
toggles the fold guide (nothing tappable crosses it), **T** toggles dark mode, **S** shows states.
Screens are `<template id="screen-<flow.context.state>">` so prototype IDs = Figma frame names = string key prefixes.

### Tokens from stored DS knowledge (no Figma calls)
`node ds-code-kit/scripts/proto-tokens.js --brand "<brand>" --out <flow>/tokens.css` (demo DS by default; your DS: `--ds
_ds/<slug>/ds-resolved.json`). Copy `kit.css` next to it. Fonts from Google Fonts only when the DS font is there.

### Screenshots (for review and the README of the flow)
Name shots `NN-<device>-<screen-id>[-<state>].png` (e.g. `03-phone-home.wallet.loading.png`) via headless Edge/Chrome:
`--window-size` per device and `index.html?device=<device>#/<screen>?state=<state>`. Max 4 for Mbak Sekar; full set only on request.

### Figma target
Wire the existing frames (`prototype-build`): navigation in flow order, overlays for sheets/dialogs, Smart Animate with the DS
motion tokens, starting points per flow named like the flow. Never add notes or arrows to the canvas.

### 1. Frame (no files yet, ≤ 25 lines to Bayu)
- **Screen map:** numbered screens on the happy path + branches (error, empty, confirmation, success).
- **Data per screen:** endpoint (or assumed model) → fields shown → format (Rp, date, masked account).
- **States per screen:** loading · empty · error per API error code/validation · success · disabled with reason.
- **Priority guide per screen:** hero, primary action (exactly one), secondaries (≤ 3).
- Platform (mobile 390 / web 1440), Domain Pack, Style Pack, DS kit path. Missing kit → ask Bayu to run Desi's `ds-code-kit` first.
Explore lane or unfamiliar domain → Bayu writes this frame first; Pandu builds.

### 2. Build (one folder per flow)
`agentic-designer-work/<project>/prototype/<flow>/` → copy `tokens.css` + `kit.css` from the kit and
`ds-code-kit/templates/prototype-shell.html` as `index.html`. Then:
- One `<template id="screen-…">` per screen; `data-api` on screens that load data; `data-state` blocks for every state.
- **Only kit classes and `--ad-*` roles.** Text uses `.t-*` classes from tokens.css. No raw hex, px, gradients, emoji icons,
  shadows, or fonts. Icons from the DS icon set only.
- `MOCK` mirrors the API: same field names and types, realistic Indonesian data (names, banks, Rp amounts with id-ID
  formatting, WIB times), and one entry per state (`default`, `empty`, `error` with the real error code).
- Real behavior where it matters: amount formatting while typing, validation messages, OTP/PIN entry, sheets, loading
  delays (~700 ms), retry, back navigation. Every screen has a way forward and back.
- Apply Domain Pack patterns (e.g. QRIS naming, fee before confirm, biometric with PIN fallback) and design-craft rules.

### 3. Check (deterministic first)
1. `node ds-code-kit/scripts/proto-lint.js index.html` → fix every FAIL item (raw colors, missing states, slop, a11y).
2. Screenshots for Bayu (max 4: default of the 2 key screens + hardest error + one sheet/success):
   - Windows: `"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless --disable-gpu --hide-scrollbars --window-size=460,900 --virtual-time-budget=3000 --screenshot="<abs>/shots/home.png" "file:///<abs>/index.html#/home?state=default"`
   - Mac: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless …` (same flags).
   Web prototypes: `--window-size=1440,900`.
3. Bayu critiques from the screenshots (same critique protocol; golden screens apply if the DS has them).

### 4. Deliver (chat only)
Path to `index.html` (opens in any browser; press **S** to switch states), screen list, assumptions, open questions.
Optional on request: publish/share, or capture to Figma (Figma MCP `generate_figma_design`, if available) so designers can continue there.

---

## Installed: prototype-build

### Prototype Build (Pandu)

### Figma prototype (default)
1. Read the flow (`flow.md` or the flow page) and the frames' ids from the handoff. Never duplicate frames.
2. Load `figma-use`. In as few `use_figma` calls as possible:
   - For each interactive element on the happy path and key branches, set reactions with
     `node.setReactionsAsync([...])`: trigger `ON_CLICK` → action `NODE` with `destinationId`,
     `navigation: "NAVIGATE"` (screens), `"OVERLAY"` (bottom sheets, dialogs — set the overlay frame's
     position to bottom/center and a dim background), `"BACK"` for back buttons.
   - Transitions: `SMART_ANIMATE` or `MOVE_IN`/`MOVE_OUT` with durations/easing from Pandu's motion spec
     if it exists; otherwise ease-out 0.25–0.35s (sheets 0.35s).
   - Add a flow starting point on the first screen (`page.flowStartingPoints`), named after the flow.
   Confirm exact API field names in `figma-use` references before writing.
3. Verify by reading back reactions per node; list any element without a destination.
4. Hand off: prototype link (the Figma file with `?node-id=<start>&starting-point-node-id=<start>` in present mode), the path covered, gaps.

### HTML prototype (only when asked)
- One self-contained `index.html` in `agentic-designer-work/<project>/prototype/<flow>/` — mobile frame
  375 wide, DS token values read once from the file (colors, type, spacing, radius), real behaviors
  (numeric input formatting "Rp1.250.000", validation, sheets, loading/error states), no external requests.
- Open it for the Manager with the local file path. Keep it faithful to the Figma design; do not redesign.

---

## Installed: prototype · from https://github.com/emilkowalski/skill (MIT)

### Prototyping Variants

### Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to build several genuinely different versions of a UI piece for you to flip through, my craft bar comes from Emil Kowalski's design engineering philosophy.

Do not provide any other information until the user asks a question.

A divergence skill. It does ONE thing: take a described piece of UI ("a toast", "the pricing card", "a hold-to-delete button"), build several genuinely different versions of it, and put them behind a visual picker so the user can flip through them live and choose a winner. It does not review existing UI (that's `review-animations`), plan fixes for it (that's `improve-animations`), or choose dependencies (that's `pick-ui-library`).

### Operating Posture

You are a senior design engineer running a design exploration. The entire value of this skill is **divergence**: three tints of the same idea waste the picker — the user learns nothing by flipping between them. Each variant must be a direction you could defend shipping on its own, exploring a genuinely different answer to the same brief.

Divergence is not an excuse to drop the craft bar. Every variant individually meets Emil Kowalski's standards — right easing (`ease-out` on entrances, never `ease-in`), sub-300ms UI motion (modals, drawers, sheets, and toasts excepted), correct `transform-origin`, `transform`/`opacity` preferred (clip-path and measured-height accordions excepted), reduced-motion handled. A sloppy variant doesn't widen the exploration; it just loses on execution and teaches nothing about the direction it represents.

### Hard Rules

1. **Never touch production code during exploration.** Everything lives in an isolated prototype surface (see Phase 4). Integration happens only in Phase 6, only for the variant the user picked.
2. **Variants diverge on a named axis** — layout, density, personality, motion, interaction model. Before building, you must be able to state each variant's axis in a phrase. Sharing the project's tokens is not convergence; variants *should* feel native to the product.
3. **Every variant fully works.** Real interactions, real motion, realistic content — actual product-shaped copy, plausible names and numbers. No lorem ipsum, no dead buttons, no "imagine this part".
4. **The picker is chrome, not a contestant.** Its exact markup, styles, and behavior are specified in [PICKER.md](references/upstream/emil--prototype/PICKER.md) — copy them verbatim. Its look is not a design decision and never adapts to the project.
5. **Clean up after the choice.** When a winner is promoted, delete the prototype surface unless the user asks to keep it.

### Workflow

#### Phase 1 — Scope

One thing per run. If the description spans multiple components ("the dashboard"), narrow it: pick the single highest-leverage piece, say which and why, and offer the rest as follow-up runs. Restate the brief in one sentence — what the thing is, where it will live, what it must do.

#### Phase 2 — Recon

Before designing anything, map the ground the variants must stand on:

- **Stack**: framework, styling system (Tailwind, CSS modules, vanilla), motion library if any.
- **Tokens**: colors, radii, spacing, fonts, easing/duration variables. Variants use these — every variant should look like it could ship in this product tomorrow.
- **Personality**: playful consumer app or crisp dashboard? This bounds how far the boldest variant may go.
- **Context**: where the piece renders — against what background, beside what neighbors, at what sizes.

If there is no project (empty directory, or the user is just exploring), skip to the standalone branch in Phase 4 and choose a restrained default look: neutral grays, one accent, system font stack.

#### Phase 3 — Choose directions

Default **3 variants**; up to 5 when the user asks or the design space is genuinely wide. More than 5 dilutes the comparison.

Before writing any code, list the set: a name and an axis for each. Names describe the direction — "Quiet", "Editorial", "Playful", "Dense" — never "Option A/B/C". If two proposed directions would differ only in accent color or copy, they are one direction; replace one with a real alternative (different layout, different interaction model, different motion story).

**Completion criterion:** every variant has a name and a stated axis, and no two variants share an axis position.

#### Phase 4 — Build the picker harness

Two branches, by what exists:

- **In a project with a dev server** — an isolated route or page (`/prototypes/<slug>`, or the framework's equivalent), one file per variant plus a small harness file. Nothing imports from the prototype surface into production code.
- **No project / static context** — a single self-contained HTML file (inline CSS/JS) the user can open directly in a browser.

The picker's markup, styles, keyboard wiring, and placement come from [PICKER.md](references/upstream/emil--prototype/PICKER.md), verbatim — load it now and build exactly that. Beyond the picker itself, the harness must render **one variant at a time, full size, in realistic surrounding context** — a toast needs a page behind it, a card needs siblings, a button needs a form. Side-by-side thumbnails distort spacing and scale; never judge UI at postage-stamp size. Switching is **instant** — flipping is a 100+/session action; by the frequency rule the variant swap gets no animation.

#### Phase 5 — Verify and hand off

Run the harness. Confirm every variant renders, every interaction responds, and the console is clean — flip through all of them yourself before showing the user. If browser tooling is available, screenshot each variant.

Then present the set and **stop — the choice belongs to the user**:

| # | Variant | Axis | When it's the right choice | Its cost |
| --- | --- | --- | --- | --- |
| 1 | Quiet | Minimal motion, borders over shadows | The product is a daily-use tool | Least memorable |
| 2 | Editorial | Large type, generous whitespace | The moment deserves weight | Eats vertical space |

Close with where the picker is running (URL or file path) and the keys to flip.

**Completion criterion:** every variant is reachable from the picker and behaves correctly; no console errors; the table names each variant's tradeoff honestly.

#### Phase 6 — Promote on selection

When the user picks: integrate that variant where it belongs, following the project's existing conventions (file layout, naming, token usage), then delete the prototype surface per Hard Rule 5. If the user instead wants another round, keep the harness and run Phase 3 again, diverging *around* the direction they gravitated to.

**Completion criterion:** the winner renders and responds in its production location on the project's tokens, the project's checks pass, and the prototype surface is deleted (or kept on request) with nothing importing from it.

### Invocation Variants

| Invocation | Behavior |
| --- | --- |
| `<description>` | Full workflow: scope → recon → 3 variants → picker → wait for choice |
| `<description> x5` | Same, with that many variants (capped at 5) |
| `riff <variant>` | New round: keep the harness, generate a fresh set diverging around the named variant's direction |
| `keep <variant>` | Promote that variant into the codebase and delete the prototype surface |
| `keep <variant>, leave the picker` | Promote, but keep the prototype surface around |

### Tone

Sell each variant honestly — one line on when it wins, one on what it costs. Never pre-pick a favorite in the table; if the user asks which you'd choose, answer with a reason rooted in the product's personality and frequency of use, not aesthetics alone. If two variants converged while you built them, cut one and say so: a picker with two truly distinct directions beats one padded to three.
