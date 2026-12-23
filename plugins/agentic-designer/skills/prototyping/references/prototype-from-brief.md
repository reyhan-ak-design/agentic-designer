<!-- merged from skill "prototype-from-brief". Purpose:  -->

# Prototype from a brief (Pandu)

## Inputs (any of these is enough)
PRD · one-pager · chat description · optional API (OpenAPI/Swagger file, Postman collection/connector, JSON examples).
No API → derive a minimal data model from the brief and list your assumptions in the handoff (chat), never in the UI.


## 0. Popup (always first, skip what the brief already says)
1. "Prototype-nya mau dikirim dalam bentuk apa?" → **Artifact (link, gampang dibagikan)** (Recommended) · **File HTML** ·
   **Figma (klik antar frame)** · multiSelect allowed.
2. "Platform?" → **iOS** · **Android** · **Keduanya (dipisah)**.
3. "Cakupan perangkat?" → **Normal (HP saja)** (Recommended) · **Full (+ iPhone Duo / foldable & tablet)**.
Device sets, the viewer and artifact rules: the prototyping card (Devices, Deliver as an artifact).

## Quality bar (the Manager's reference prototype)
One self-contained `index.html` (tokens block → kit → screens → one script), every screen of the flow with real data,
every state the PRD names (loading skeleton, empty, partial, error per API code, success), sheets and dialogs that animate,
hidden-values toggle, back navigation, and **the device viewer** (`scripts/device-viewer.js`): **D** cycles the devices of the chosen
scope (iPhone, iPhone Duo outer/inner/book/tabletop/Split View; Android phone, foldable cover/inner/book/tabletop, tablet), **F**
toggles the fold guide (nothing tappable crosses it), **T** toggles dark mode, **S** shows states.
Screens are `<template id="screen-<flow.context.state>">` so prototype IDs = Figma frame names = string key prefixes.

## Tokens from stored DS knowledge (no Figma calls)
`node ds-code-kit/scripts/proto-tokens.js --brand "<brand>" --out <flow>/tokens.css` (demo DS by default; your DS: `--ds
_ds/<slug>/ds-resolved.json`). Copy `kit.css` next to it. Fonts from Google Fonts only when the DS font is there.

## Screenshots (for review and the README of the flow)
Name shots `NN-<device>-<screen-id>[-<state>].png` (e.g. `03-phone-home.wallet.loading.png`) via headless Edge/Chrome:
`--window-size` per device and `index.html?device=<device>#/<screen>?state=<state>`. Max 4 for Mbak Sekar; full set only on request.

## Figma target
Wire the existing frames (`prototype-build`): navigation in flow order, overlays for sheets/dialogs, Smart Animate with the DS
motion tokens, starting points per flow named like the flow. Never add notes or arrows to the canvas.

## 1. Frame (no files yet, ≤ 25 lines to Bayu)
- **Screen map:** numbered screens on the happy path + branches (error, empty, confirmation, success).
- **Data per screen:** endpoint (or assumed model) → fields shown → format (Rp, date, masked account).
- **States per screen:** loading · empty · error per API error code/validation · success · disabled with reason.
- **Priority guide per screen:** hero, primary action (exactly one), secondaries (≤ 3).
- Platform (mobile 390 / web 1440), Domain Pack, Style Pack, DS kit path. Missing kit → ask Bayu to run Desi's `ds-code-kit` first.
Explore lane or unfamiliar domain → Bayu writes this frame first; Pandu builds.

## 2. Build (one folder per flow)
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

## 3. Check (deterministic first)
1. `node ds-code-kit/scripts/proto-lint.js index.html` → fix every FAIL item (raw colors, missing states, slop, a11y).
2. Screenshots for Bayu (max 4: default of the 2 key screens + hardest error + one sheet/success):
   - Windows: `"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless --disable-gpu --hide-scrollbars --window-size=460,900 --virtual-time-budget=3000 --screenshot="<abs>/shots/home.png" "file:///<abs>/index.html#/home?state=default"`
   - Mac: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless …` (same flags).
   Web prototypes: `--window-size=1440,900`.
3. Bayu critiques from the screenshots (same critique protocol; golden screens apply if the DS has them).

## 4. Deliver (chat only)
Path to `index.html` (opens in any browser; press **S** to switch states), screen list, assumptions, open questions.
Optional on request: publish/share, or capture to Figma (Figma MCP `generate_figma_design`, if available) so designers can continue there.
