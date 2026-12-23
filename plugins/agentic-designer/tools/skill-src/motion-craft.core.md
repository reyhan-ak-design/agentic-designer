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

## References
| Need | Read |
|---|---|
| Studio motion method, splash rules, handoff package | `references/motion-design/` |
| Building an animation, vocabulary, performance, gestures, choreography, review | `references/upstream/emil--animate/`, `emil--animation-vocabulary/`, `emil--animation-performance/`, `emil--gestures/`, `emil--choreograph/`, `emil--review-animations/`, `emil--improve-animations/`, `emil--find-animation-opportunities/`, `emil--fix-layout-shift/` |
| Apple-quality and native mobile motion | `references/upstream/emil--apple-design/`, `emil--mobile-native/` |
| Disney principles for UI, emotion, personality, timing tables, patterns | `references/upstream/lottiefiles--motion-design/` |
| GSAP (core, timeline, ScrollTrigger, plugins, React, performance) | `references/upstream/gsap--*/` |
| Figma Motion builds | `references/motion-build-figma.md` |
| Lottie JSON | `references/lottie-motion/` |
| Video/frames to scroll/pointer-driven web animation | `references/oil-motion/` |
| Polishing against the transitions.dev token scale (company only) | `references/transitions-polish/` |
| Golden example: payment-received Lottie spec + JSON | `${CLAUDE_PLUGIN_ROOT}/knowledge/golden/` |
