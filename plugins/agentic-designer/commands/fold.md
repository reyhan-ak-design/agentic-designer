---
description: "Make a screen adaptive for Android foldables, tablets and large screens (Google Play Tier 3 from April 2027), plus flip and web; iPhone Duo uses /duo"
argument-hint: <screen or Figma link> [devices/postures/orientations]
---
Adapt this screen: $ARGUMENTS

Apply the Android adaptive pack (injected by the router; if not in context read `${CLAUDE_PLUGIN_ROOT}/knowledge/packs/android-adaptive.md`):
- Frames by default for Android: phone portrait · outer display 10:16 · inner display 1:1 and 4:3 · tablet landscape (plus any
  device I name). Section names `android · <device>`.
- Window size classes: compact single pane · medium list-detail or supporting pane · expanded two panes with a navigation rail.
  Nothing stretches (measure ≤ 75 ch, max widths on buttons and cards); extra width becomes a second pane.
- Show continuity: the same scroll position, selection and typed text on outer and inner frames of a state. No content across
  the hinge; tabletop/book posture only when the product benefits.
- These frames double as the Play Store screenshot set (3 foldable + 2 phone).
- Write `specs/adaptive-<screen>.md` for developers (breakpoints, panes, max widths, state continuity, Tier 3 checklist).
Reply in Indonesian with the frame list and the key rules.
