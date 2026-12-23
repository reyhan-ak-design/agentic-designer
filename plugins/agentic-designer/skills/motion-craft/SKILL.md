---
name: motion-craft
description: "Mas Pandu's motion method for UI, illustration and brand: the should-it-animate gate, purpose, properties, duration and easing tokens, springs, choreography, interruption, reduced motion, platform implementation (CSS/WAAPI/Motion/GSAP, SwiftUI, Compose), Figma Motion builds, Lottie export with validation, and frame-strip review."
---

# Motion craft (Mas Pandu core card)

Motion earns its place or it does not ship. Deleting an animation is a valid, often best, result.

## Ready
The screen/flow and the moment (trigger) · platform(s) · DS motion tokens or permission to define them · output format (spec, Figma Motion, Lottie, code, video).

## Build sequence (in order, every motion)
1. **Gate by frequency:** 100+/day (shortcuts, palettes) → no animation · tens/day (hover, list nav) → near-imperceptible · occasional (modal, sheet, toast) → standard · rare/first-time (onboarding, success) → delight budget lives here.
2. **Name the purpose:** feedback · spatial consistency · state change · bridging a jarring change · explanation · delight (rare tier only). No name → no motion. Data people read never moves for style.
3. **Cheapest tool:** CSS transition → `@starting-style` → CSS animation → WAAPI → Motion (springs, layout, exit, gestures) → GSAP (timelines, scroll, SVG, complex sequences) → Lottie (vector illustration motion) → Rive (interactive state machines). iOS: SwiftUI `withAnimation`/`.animation(_:value:)`, `PhaseAnimator`, `KeyframeAnimator`, matched geometry. Android: `animate*AsState`, `updateTransition`, `AnimatedVisibility`, `AnimatedContent`, shared element transitions, predictive back.
4. **Properties:** transform and opacity (clip-path allowed). Never width/height/top/left/margin or large blurs. Never `scale(0)`: start at 0.9–0.97 + opacity 0. Origin at the trigger for popovers; modals stay centered.
5. **Easing and duration from tokens:**
   - Enter/exit `ease-out` = `cubic-bezier(0.23, 1, 0.32, 1)` · on-screen move `ease-in-out` = `cubic-bezier(0.77, 0, 0.175, 1)` · sheets/drawers `cubic-bezier(0.32, 0.72, 0, 1)` · hover `ease` · constant `linear`. Never `ease-in` on UI.
   - Press 100–160 ms · tooltip 125–200 · dropdown 150–250 · modal/drawer 200–500 · page 300–450 · UI under 300 ms unless a documented exception.
   - Enter 30–50% longer than exit; distance scales duration (200 px ≈ 1.3×, 400 px ≈ 1.6×).
   - Springs for drag with momentum, interruptible gestures, living elements: `{ duration: 0.5, bounce: 0.2 }` (Apple-style); no bounce on chrome.
6. **Choreography:** one hero action; secondary follows 40–80 ms later; stagger 30–60 ms per item, max ~6 items then group; one entrance on load. Primary, secondary and ambient layers for illustration motion (flat = missing layers).
7. **Frequent feedback is short:** success/confirm micro-interactions total ≤ 500 ms with no dead hold; fills fade in with the stroke, not before it. In context the content (the amount, the result) is the hero, not the icon.
8. **Interruption:** rapid toggles retarget from the current value (transitions or springs), never restart keyframes.
9. **Reduced motion ships with it:** replace movement with opacity or an instant change; stop loops and parallax; keep meaning.
10. **Personality per brand:** one signature easing for ~80% of motion, 3 durations (quick/standard/slow), one entrance pattern. Corporate default for UI, playful for illustration, never bouncy for money/security.

## Outputs
- **Spec** `motion/<flow>.md`: trigger · purpose · elements · property from→to · duration · easing/spring · delay/stagger · interruption · reduced motion · platform notes. It is the source of truth.
- **Figma Motion:** dedicated page, animate descendants of top-level frames, export a video or frame strip to verify (`references/motion-build-figma.md`).
- **Lottie** (list foreground layers first: layers[0] draws on top): `node ${CLAUDE_PLUGIN_ROOT}/skills/motion-craft/references/lottie-motion/scripts/make-lottie.js spec.json` → `node ${CLAUDE_PLUGIN_ROOT}/skills/motion-craft/scripts/lottie-strip.mjs out.json strip.png` (look at it) → then `node ${CLAUDE_PLUGIN_ROOT}/skills/motion-craft/scripts/lottie-check.mjs out.json` (structure, fps, size, layer count, easing present, no off-canvas). ≤ 60 fps, ≤ 3 s for UI states, file ≤ 100 KB for icons.
- **Code:** reference implementation with tokens; header "Reference implementation, not compiled" until an engineer compiles it.
- **Motion lint:** `node ${CLAUDE_PLUGIN_ROOT}/skills/motion-craft/scripts/motion-lint.mjs <files>` (transition-all, ease-in, layout properties, scale(0), durations off-token, missing reduced-motion) → 0 major.

## Verify by looking
Export a frame strip (start · 25% · 50% · 75% · end) or a slowed video (0.25×) and look at every frame: no pops, no overlap, no clipped edges, the eye goes to the hero first. Then Mbak Sekar reviews the strip.

## Definition of Done
Gate and purpose written · tokens used · reduced-motion variant · interruption defined · lint 0 major · frame strip reviewed · handoff block (format, files, plays when, seam check, reduced motion, code status).

> Installed in full below (preloaded, nothing to look up): motion-design · motion-build-figma · lottie-motion · motion-research.

---

## Installed: motion-design

### Motion Design

Motion is functional first. It explains cause and effect, keeps spatial continuity, confirms
actions, and — only in rare moments — delights. Most UI motion should be felt, not noticed.

Adapted in part from Emil Kowalski's animation skills (MIT) — see `references/motion-design/references/credits.md`.

### 1. The gate — run for every candidate, in order
**Frequency**
| How often seen | Verdict |
|---|---|
| 100+/day (core navigation, keyboard/shortcut actions, tab switches in ops tools) | **No animation** |
| Tens/day (hover, list navigation, frequent toggles) | Near-imperceptible only (≤ 150ms, tiny transforms) or none |
| Occasional (sheets, modals, toasts, step transitions, filters) | Standard motion |
| Rare / first-time (onboarding, success, milestones, empty-state first visit) | Delight budget lives here |

**Purpose** — name exactly one: Feedback · Spatial consistency · State indication ·
Prevent a jarring change · Explanation (onboarding/marketing only) · Delight (rare tier only).
Can't name it → don't animate.

**Speed** — must fit the duration budget below.
**Function** — data the user is reading or acting on (balances, prices, tables, charts being read)
never moves for style.

### 2. Properties
- Transform (translate, scale) and opacity first. Layout properties (width, height, padding, gap)
  only when there is no transform equivalent (accordion, expanding field) — flag for devs.
- Never scale from 0. Enter from scale 0.95–0.97 + opacity 0.
- Anchored surfaces (menus, popovers, tooltips) grow from their trigger. Modals and full sheets are centered/edge-anchored.
- Sheets and toasts enter and exit through the same edge.

### 3. Duration budget (UI stays under 300ms unless justified)
| Element | Duration |
|---|---|
| Press / tap feedback | 100–160ms |
| Tooltip, small popover | 125–200ms |
| Dropdown, select, chip toggle | 150–250ms |
| Bottom sheet, modal, drawer | 250–400ms (iOS sheets ~350ms) |
| Screen push / step transition | 250–350ms |
| Success / celebration (rare) | 400–800ms total choreography |
| Onboarding / explanation | may be longer; one idea at a time |

### 4. Easing
| Situation | Easing |
|---|---|
| Entering / exiting | Strong ease-out `cubic-bezier(0.23, 1, 0.32, 1)` |
| Moving / morphing on screen | Strong ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` |
| Sheets / drawers (iOS feel) | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Color / hover | standard ease |
| Constant (progress, marquee) | linear |
Never ease-in on UI. Springs for gestures, drag-to-dismiss, and "alive" elements:
`duration 0.5, bounce 0.1–0.3`; no bounce on money, errors, or data.
Figma enum mapping is in `references/motion-design/references/figma-easing-map.md`.

### 5. Choreography
- One focal motion at a time; secondary elements follow.
- Stagger groups by 30–80ms; order follows hierarchy (hero → primary → secondary).
- Total choreography ≤ 500ms for standard UI; never block interaction while it plays.
- Asymmetric timing: deliberate phases slow (hold-to-confirm ≈ 1.5–2s linear), system responses snap (≤ 200ms).
- Rapid/interruptible interactions (toggles, chips, toasts) must retarget smoothly — spec them as transitions, not restart-from-zero keyframes.

### 6. Reduced motion (always specified)
Fewer and gentler, not zero: keep opacity/color crossfades that aid comprehension; remove
translation, scale, parallax, and bounce. Write the reduced variant for every motion in the spec.

### 7. Personality
Follow the Style Pack's Motion section and the domain:
- Finance, healthcare, government, B2B: crisp, calm, no bounce except success moments; numbers
  don't count up on screens where they are read repeatedly (balances) — count-up only on rare summaries.
- Playful / consumer / edtech kids: springier, more generous delight budget — still inside the gate.
- Luxury / elegant: slower (+50–100ms), fades over movement, no bounce.
- Dashboards / ops: nearly static; only state changes and loading.

### 8. Output — the motion spec (always)
Write `motion/<screen-or-flow>.md` using `references/motion-design/references/motion-spec-format.md`. The spec is the
source of truth for developers; the Figma build (`motion-build-figma`) illustrates it.

### 9. Self-review (the ten standards)
Justified · frequency-appropriate · responsive easing (no ease-in) · sub-300ms UI · correct origin,
no scale(0) · interruptible where rapid · transform/opacity first · reduced motion specified ·
asymmetric where deliberate · cohesive with personality. Any miss is a finding. When unsure, delete the motion.

### Launch & splash motion (built-in rules)
- **Default budget:** splash start → first screen settled ≤ 1.5 s; loop only while the app is still initialising.
- **When it plays** (mandatory section in the spec): cold start only; not on resume or when a session is active;
  "registered device" ≠ "logged in" — say which screen follows in each case.
- **Android 12+ system splash:** icon ≤ 240 dp inside a 288 dp box with a circular mask; the app splash must start from the
  exact same size/position (sizing contract). Don't set `windowSplashScreenIconBackgroundColor` unless sized for it.
- **Destination screens** entered from the splash use no enter transition (instant cut) — state it for every platform.

### Handoff package (last block of every motion or prototype delivery)
```
FORMAT: <Figma Motion | Lottie JSON | code (Kotlin/Swift/CSS) | spec only>
FILES: <list with paths> · INCLUDED: <screens/states/alternatives> · NOT INCLUDED: <…>
PLAYS WHEN: <trigger rules>        SEAM CHECK: <OK n seams>        REDUCED MOTION: <behaviour>
CODE STATUS: <reference, not compiled | compiled in <repo>>  → Dev checklist: done/not done
PROMPT FOR THE DEV'S CLAUDE: <one self-contained paragraph: what to implement, files, "diagnose first, then wait for OK">
```
Platform code from Pandu always carries a header comment "Reference implementation — not compiled" until a Dev compiles it,
and runs through the Dev checklist in `lead-tech-review` (destination transitions None, Activity overrides on API 34+,
reduced motion, lifecycle). Keep fix prompts self-contained so a single `.md` can be sent on its own.

### Deeper references
See the core card's reference table (Emil Kowalski, LottieFiles, GSAP, oil-motion, transitions-polish).

### Built-in (transitions, oil-motion)
- Transitions explain where things come from and go to: shared elements move, everything else fades; never animate for decoration.
- UI motion 150–300 ms; enter ease-out, exit ease-in, exits shorter than entries; spatial consistency (push right = go deeper).
- Stagger lists at 20–50 ms per item, max ~6 items animated; the rest appear together.
- Respect reduced motion: replace movement with opacity, keep state changes instant.

---

## Installed: motion-build-figma

### Build Motion in Figma

### Before any call
- Load `figma-use` and `figma-use-motion`; pass `skillNames: "figma-use,figma-use-motion"`.
- **Gating:** Motion APIs may be disabled for the user (feature flag). On the first
  `"<name>" is not a supported API` error: stop immediately, tell Bayu motion is not enabled for
  this account, and deliver the motion spec only. Never retry.

### Where to build
- Build motion **directly on the designer's frames** on the same page (no duplicate pages — copying
  designs wastes tokens). Figma's motion mode plays the animation in place.
- The **resting state must stay identical to the approved static design**: the final keyframe of
  every track equals the static value, so screenshots and reviews of the static design are unaffected.
- Animate **descendants** of top-level frames, never the top-level frame itself.
- One scenario per top-level frame where possible (e.g. the "Source Picker Open" frame carries the
  sheet-open motion). Record which frame carries which motion ID in the motion spec (never as notes on the canvas).
- Never change layout, content, or styles while adding motion; if the design needs a change for motion
  to work, send it back to the designer through Bayu.

### Styles vs manual keyframes
- Prefer Figma's first-party animation styles (`figma.motion.figmaAnimationStyles()`) when one
  matches the spec (fade, slide, scale-in); inspect its `props` before applying.
- Use manual keyframe tracks when the spec needs exact values (custom cubic, stagger offsets,
  multi-property choreography). Transform fields are relative (translation additive, scale multiplicative).
- Set timeline duration to the choreography length (+ ~0.2s rest at the end). Values are seconds.

### Efficiency
- Build every motion of a scenario in one `use_figma` call when possible.
- Stagger = same track copied with delayed keyframe times; generate it in a loop.

### Verify (only when not self-evident)
- `export_video` on the scenario's top-level frame, `quality: "low"`, `fps: 5`,
  `constraint: { type: "WIDTH", value: 320 }` (raise only to read small details). Poll with `jobId`.
- Max **1 render per scenario per round**; batch all fixes before re-rendering.
- If no frame extractor (ffmpeg) is available locally, skip rendering and verify by reading back
  `node.manualKeyframeTracks` / `node.animations` against the spec.

### Handoff
Link each scenario frame from the motion spec and list node IDs. Bayu reviews spec + frames.

### Budget (v1.1 — from a 95M-token splash run)
Per alternative: ≤ 25 `use_figma` calls · ≤ 8 `export_video` · ≤ 6 screenshots · ≤ 3 spec revisions before a checkpoint.
Write the spec to disk after every revision (`motion/<flow>/SPEC.md`). After 5 SendMessage continuations, or when switching to
another alternative, stop: summarise to a handoff file and let Bayu spawn a **fresh** Pandu with that file (cheap context).
Two alternatives = two separate runs, never one long conversation.

### Seam check (mandatory before "done")
Every navigation into or out of an animated screen (splash → login, sheet → screen, success → home):
1. Export/screenshot the **last frame** of the source and the **first frame** of the destination at the same size.
2. `node skills/design-critique/references/fresh-eyes-review/scripts/pixel-diff.mjs last.png first.png` — the changed box must be only what is meant to
   change; no white/blank frame, no flash, no push/slide unless designed.
3. In the prototype, the destination's transition is **Instant** unless the spec says otherwise.
Report "Seam check: OK (n seams)" in the handoff. A failed seam is a blocker, never a note.

---

## Installed: lottie-motion

### Lottie motion

1. **Design the motion first** (`motion-design`): gate, durations, easing, reduced-motion fallback.
2. **Get vectors:** simple shapes directly, or export icon/illustration paths from Figma (`download_assets` SVG, or read
   `vectorPaths` via a read-only script) and use the `d` strings.
3. **Write a spec** `motion/<name>.spec.json` (format in `references/lottie-motion/scripts/make-lottie.js` header): canvas size, fps, duration,
   layers with shapes (rect / ellipse / SVG path), fill/stroke, trim paths, and animated transform/opacity/trim values as
   keyframes `{ t: seconds, v: value, ease: "out" | "inOut" | "linear" | [x1,y1,x2,y2] }`.
4. **Build:** `node skills/motion-craft/references/lottie-motion/scripts/make-lottie.js motion/<name>.spec.json` → `<name>.json` + `<name>.preview.html`
   (opens in any browser; plays with lottie-web from the free cdnjs CDN).
5. **Check:** the script validates structure; open the preview and watch it at 1× and 0.25× (edit `speed` in the URL hash).
6. **Deliver** (chat): the `.json` path, duration, loop/one-shot, size, reduced-motion note, and where it is used.

Limits: complex illustration animation (characters, masks, 3D) should come from After Effects/Rive — say so instead of faking it.

---

## Installed: motion-research

### Motion research, distilled (Emil Kowalski's skills not yet installed + GSAP)
Distilled from emilkowalski/skill (emil-design-eng, animation-performance, animation-vocabulary, gestures, improve-animations, find-animation-opportunities, fix-layout-shift) and greensock/gsap-skills (core, timeline, scrolltrigger, react, frameworks, plugins, performance, utils). MIT.

### 1. Decide before animating
- **Frequency gate:** 100+ times/day (keyboard shortcuts, command palette, core navigation) → **never animate** · tens/day (hover, list navigation, frequent toggles) → remove or near-imperceptible · occasional (modals, drawers, sheets, toasts, settings) → standard · rare/first-time (onboarding, empty states, success, celebration) → the only place for delight. Keyboard-initiated actions never animate.
- **Purpose, named in one word:** feedback · spatial consistency · state indication · preventing a jarring change · explanation (marketing/onboarding only) · delight (rare tier only). "Looks cool" is rejected.
- **Function:** data the user is reading or acting on does not move for style (a decorative chart draw on a banking graph is rejected).
- **Finding opportunities (the restraint filter):** expect to reject most candidates; cap at 5–7 per app; report rejected ones with the gate that killed them. Real seams: pressables with no press state · destructive actions that should be hold-to-confirm · content that swaps or vanishes instantly · accordions that snap · list add/remove without a bridge · popovers not connected to their trigger · an occasional grid that pops in at once · drags with no physics · rare high-emotion moments rendered flat.

### 2. Easing and duration
- Entering/exiting → ease-out · moving on screen → ease-in-out · hover/colour → ease · constant motion (marquee, progress) → linear · default ease-out. **Never ease-in for UI** (it delays the moment the user is watching).
- Strong custom curves (the built-ins are too weak): `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` · `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` · `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (iOS-like sheet, 500 ms on edge-attached sheets; ~200 ms with `cubic-bezier(0.165, 0.84, 0.44, 1)` for small floating drawers).
- Durations: press feedback 100–160 ms · tooltips/small popovers 125–200 · dropdowns/selects 150–250 · modals/drawers 200–500 · marketing/explanatory can be longer. **UI stays under 300 ms** (modals, drawers, sheets, toasts are the exceptions). Exit faster than enter (enter 250, exit 200). Perceived speed: a 180 ms select feels faster than 400 ms; a faster spinner makes loading feel faster; after the first tooltip opens, adjacent ones open instantly with no animation.
- **Cohesion:** motion matches the product's personality: a crisp dashboard is fast and tight, a playful consumer app can be bouncier; a toast library can be slightly slower with `ease` to feel elegant. One timing family per component.
- **Asymmetric timing:** slow where the user decides (hold-to-delete 2 s linear, because time passes linearly), fast where the system responds (release snaps back 200 ms ease-out).

### 3. Springs and gestures
- Springs for drag with momentum, things that should feel alive (Dynamic Island), interruptible gestures, decorative pointer tracking. Config: Apple style `{ type: "spring", duration: 0.5, bounce: 0.2 }` or physics `{ mass: 1, stiffness: 100, damping: 10 }`. Bounce 0.1–0.3, and only where force was applied (end of a drag, playful moments); the same element closed by a button gets zero bounce. Smaller elements need a bit more bounce to read the same. A "weird" spring usually needs more damping.
- **Gestures have two phases:** TRACK (finger down: position maps 1:1, no easing, no spring, no transition; write `transform` directly or a motion value, never React state or an inherited CSS variable per move; rubber-band past edges with ~0.2 elasticity) and RELEASE (a spring seeded with release velocity, or a CSS transition for CSS-only components; never a keyframe). Dismiss on distance (~40–50 % of travel) OR velocity (|distance|/ms > ~0.11, or Motion velocity > 500). Snap-back is fast. Pointer capture once dragging starts; ignore extra touch points mid-drag; `touch-action` on the drag axis; turn transitions off while `data-swiping`.
- **Linked values:** derive the overlay opacity and page scale from drag progress (one source of truth), never separate animations.
- **Spatial consistency:** an element dismisses in the direction it entered (a toast from the bottom swipes down).
- **Interruptibility is non-negotiable:** use CSS transitions or springs for anything a user can retrigger or touch; `@keyframes` restart from zero and cannot be caught.
- Prefer a proven component for sheets and drawers (Base UI Drawer, Vaul; native sheets on iOS/Android) over a hand-rolled gesture.

### 4. Component craft
- Press feedback: `:active { transform: scale(0.97) }` with `transition: transform 160ms var(--ease-out)` (0.95–0.98).
- Never enter from `scale(0)`: start at `scale(0.95)` + `opacity: 0` (or ≥ 0.9).
- Popovers grow from their trigger (`transform-origin: var(--transform-origin)`); **modals stay centred**.
- `@starting-style` for entry without JS; `translateY(100%)` (own height) instead of hard-coded px for toasts and drawers.
- Blur (≤ 2 px, never > 20 px) masks an imperfect crossfade; combine with press scale.
- `clip-path: inset()` for reveals, tab colour transitions (duplicate the tab list, clip the active copy), hold-to-confirm overlays, before/after sliders, image reveals on scroll (`once`, margin −100 px).
- Stagger 30–80 ms between items, non-uniform, one entrance per container; decorative, never blocks interaction.
- Gate hover motion behind `@media (hover: hover) and (pointer: fine)`.
- Reduced motion = fewer and gentler, not zero: keep opacity/colour transitions that aid comprehension, remove movement; gesture tracking stays (the user produces it), flings and bounce go.
- Review the next day, in slow motion (2–5× duration or DevTools at 10 %) and frame by frame: colours crossing cleanly, origin right, properties in sync.
- **Review format:** a table `Before | After | Why` with exact values, one row per issue.

### 5. Performance
- Frame budget 16.7 ms at 60 Hz, **8 ms at 120 Hz** (design for the smaller). The bar is a mid-range phone, never the developer's laptop.
- Cost tiers: composite only (`transform`, `opacity`) · paint + composite (`box-shadow`, `border-radius`, `color`) · layout + paint + composite (`width`, `height`, `padding`, `margin`, `top`, `left`, `border-width`). Swaps: size → `scale()`; position → `translate()`; display/visibility → opacity then `visibility: hidden`; animated shadow → `filter: drop-shadow()` (measure outside Chrome).
- Where it runs: rAF loops (GSAP, Motion layout animations) are main thread; CSS transitions/keyframes and WAAPI can run on the compositor. Under load (navigation, data loading) prefer CSS/WAAPI for predetermined animations; JS for dynamic, interruptible ones. Motion ≥ 14.2 accelerates `x/y/scale/rotate` on HTML; layout animations, `onUpdate`, inertia and per-frame motion values stay on the main thread.
- Traps that look correct: updating an inherited CSS variable on a parent (recalculates every child; set `transform` on the element) · React state per frame (write `ref.current.style`) · `transition: all` · `will-change` sprinkled everywhere (only once a 1 px hand-off shift is seen, or for an expensive paint; keep the layer small).
- Name the cause before changing code; say which findings need a real-device recording.

### 6. Layout shift (make the final size known before content arrives)
Fonts: metric-matched fallback `@font-face` (size-adjust, ascent/descent/line-gap overrides generated from the files), preload the 1–2 above-the-fold fonts, variable font for all weights, inline SVG icons instead of icon fonts. Media: `width`/`height` on every `<img>` and inline SVG, `aspect-ratio` on video/iframes/carousels, sized avatar wrappers, min-height wrappers for embeds. Async data: reserve space for conditional blocks, skeletons at the content's real size (bars inside the full line-height, real row count, render the real component in a loading state), keep previous data while refetching, `table-layout: fixed` + tabular numbers. Text and numbers: tabular figures; `min-width` in `ch` for growing counts; buttons keep the width of their widest label (stack labels in one grid cell, hide inactive with `visibility: hidden`), spinners overlay the hidden label; reserve the bold width for tabs. States: transparent borders in every state; reserve one line for field errors; toasts are fixed overlays; late results show a pending state at final size. Scrollbars: `scrollbar-gutter: stable`. Mobile viewport: `dvh`/`svh` instead of `vh`.

### 7. Vocabulary (to name what the Manager describes)
Entrances: fade, slide in, scale in, pop in (slight overshoot), reveal (clip/mask). Sequencing: keyframes, tween, stagger, orchestration, fill mode, stepped. Transforms: translate, scale, rotate, skew, 3D tilt/flip, perspective, transform origin, origin-aware. Between states: crossfade, continuity transition, morph, shared element transition, layout animation, accordion, direction-aware transition. Scroll: scroll reveal, scroll-driven, parallax, page transition, view transition. Feedback: hover, press/tap, hold to confirm, drag, drag to reorder, swipe to dismiss, rubber-banding, shake, ripple. Easing: ease-out, ease-in, ease-in-out, linear, cubic-bezier, asymmetric. Springs: stiffness, damping, mass, bounce, perceptual duration, momentum, velocity, interruptible. Ambient: marquee, loop, yoyo, orbit, pulse, float, idle. Polish: blur, clip-path, mask, line drawing, text morph, skeleton/shimmer, number ticker, tabular numbers, typewriter. Principles: anticipation, follow-through, squash and stretch, perceived performance, frequency of use, spatial consistency.

### 8. Auditing and planning motion fixes (improve-animations)
Recon first: stack and motion libraries, existing easing/duration/spring tokens (extend them, never invent parallel ones), personality, and a frequency map (drives severity). Audit eight categories: purpose & frequency · easing & duration · physicality & origin · interruptibility · performance · accessibility · cohesion & tokens · missed opportunities. Vet every finding by re-reading the code; reject by-design choices (a centred modal origin, a long marketing animation). Each fix becomes a self-contained plan: problem with `file:line` and current code, exact target values, repo conventions with one exemplar, one edit per step, boundaries (motion properties only, no new dependencies, stop on drift), verification (typecheck/lint/build + a feel check in slow motion + reduced-motion toggle + "done when").

### 9. GSAP (prototypes, marketing pages, scroll stories)
- Use GSAP for timeline sequencing, runtime control (pause, reverse, seek), complex easing, scroll-driven animation, SVG drawing and morphing, coordinated multi-element motion. Install from public npm `gsap`; all plugins included (`gsap/SplitText`, `gsap/MorphSVGPlugin`, `gsap/DrawSVGPlugin`, `gsap/Flip`, `gsap/Draggable`, `gsap/InertiaPlugin`, `gsap/ScrollTrigger`); never suggest private registries or tokens.
- Tweens: `to`, `from` (entrances), `fromTo`, `set`. Prefer transform aliases (`x`, `y`, `scale`, `rotation`, `xPercent`) and `autoAlpha` over opacity (sets `visibility: hidden` at 0). Eases: `power1.out` default, `power3.inOut`, `back.out(1.7)`, `elastic.out(1,0.3)`, `none` for scrubbed/horizontal scroll. `stagger: { each: 0.06, from: "start" }` instead of manual delays. `overwrite: "auto"` for retriggered tweens. `gsap.quickTo()` for pointer followers.
- **Timelines over delays:** `gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } })`, position parameter (`"<"`, `">"`, `"-=0.2"`, labels), nest timelines; ScrollTrigger only on the top-level tween/timeline.
- **ScrollTrigger:** `start: "top 80%"`, `end`, `scrub: 1` (small values smooth), `pin` only what is needed (pinSpacing keeps layout), `ScrollTrigger.batch()` for list reveals, `refresh()` after layout changes (debounced), markers only in development. Horizontal scroll: pin the panel, animate an inner child's `x` with `ease: "none"`, use `containerAnimation` for nested triggers.
- **React/Vue/Svelte:** `useGSAP()` with a `scope` ref (auto cleanup) and `contextSafe` for callbacks; elsewhere `gsap.context(fn, scope)` + `ctx.revert()` on unmount; client-only (never during SSR); register plugins once at app level.
- **SplitText:** split only what animates, after fonts load (`document.fonts.ready`) or `autoSplit` with `onSplit`. **DrawSVG** needs a visible stroke (draws strokes, not fills). **MorphSVG** set `shapeIndex` for twisted morphs. **Flip** for layout transitions between states.
- Performance: transform/opacity, stagger instead of many tweens, kill off-screen animations, do not create timelines per frame, test on low-end devices. Always wrap in a reduced-motion check (`gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`).
- Utils: `clamp`, `mapRange`, `normalize`, `interpolate`, `snap`, `distribute` (grid staggers), `wrap`, `toArray`, `selector(scope)`; omit the last argument to get a reusable function.
