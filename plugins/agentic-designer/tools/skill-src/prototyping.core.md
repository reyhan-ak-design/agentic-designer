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

## References
| Need | Read |
|---|---|
| From PRD/API/brief to prototype, proto-lint, screenshots | `references/prototype-from-brief.md` |
| Figma prototype wiring | `references/prototype-build.md` |
| Directions gate, polish loop, gate files, app prototype paradigms, verification (Chinese) | `references/upstream/huashu/` (its `references/` has directions, polish-loop, app-prototype, verification) |
| Live variant picker for multiple versions | `references/upstream/emil--prototype/` |
| Trying to break the UI | `references/upstream/emil--break-ui/` |
| Prototype → Figma frames with DS components | `references/upstream/prototype-to-figma/` |
| DS Code Kit | `../design-system/references/ds-code-kit/` |
| Golden example: 7-state pay-a-supplier flow | `${CLAUDE_PLUGIN_ROOT}/knowledge/golden/` |
