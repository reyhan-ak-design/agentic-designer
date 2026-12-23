# iPhone / iPad rules (Apple) — used for the iOS half of /responsivemobile

Apple does not use Android dp breakpoints. iOS layout is decided by **size classes**: horizontal (H) and vertical (V),
each `compact` or `regular`. Verify current device sizes on the web at task time — models change.

| Situation | H × V | Layout |
|---|---|---|
| iPhone portrait (all models) | compact × regular | 1 column, tab bar (≤ 5 items), large title, full-width bottom CTA above home indicator |
| iPhone landscape (standard / Pro) | compact × compact | keep 1 column; shrink large title to inline; tab bar stays (short); hide tall heroes; sheets go full height |
| iPhone Plus / Pro Max landscape | **regular** × compact | may show 2 columns (list + detail / split view) when content benefits; otherwise same as landscape |
| iPad full screen (portrait or landscape) | regular × regular | sidebar or tab bar → sidebar, split view (list-detail), text max ≈ 680 pt, popovers instead of full sheets |
| iPad Split View 1/3, Slide Over | compact × regular | identical to iPhone portrait |
| iPad Split View 1/2 | compact or regular depending on model | design both: compact = iPhone layout, regular = split view |

Always:
- **Safe areas:** status bar / Dynamic Island on top, home indicator at bottom (≈ 34 pt in portrait), side insets in
  landscape around the Dynamic Island. Nothing interactive in the unsafe area.
- **Components are iOS ones:** tab bar (not navigation rail), navigation bar with back chevron + title, SF Symbols,
  sheets with grabber and detents (medium / large), action sheets, segmented controls, swipe actions, iOS switches.
- **Type:** Dynamic Type sizes (Large Title 34, Title 1 28, Body 17, Footnote 13 at default) unless the DS defines its own;
  layouts must survive larger accessibility sizes.
- **Touch targets** ≥ 44 × 44 pt. Back = left-edge swipe, never a bottom back button.
- **Rotation keeps state:** same item, scroll, and form input when rotating or entering Split View.

Dev handoff (iOS): `traitCollection.horizontalSizeClass / verticalSizeClass` (UIKit, update in
`traitCollectionDidChange` / `registerForTraitChanges`), SwiftUI `@Environment(\.horizontalSizeClass)`,
`NavigationSplitView` for list-detail on regular width, `ViewThatFits` for small reflows.

## 2026 device table (verified 2026-10-27 — re-verify on the web before using any row older than 6 months)
| Device | Screen | Pixels (verified) | Design frame (pt/dp) | Class / notes | Verified |
|---|---|---|---|---|---|
| **iPhone Duo** (Apple, on sale 2026-10-23) | outer 5.4" | 1398 × 2034 px @460 ppi | **466 × 678 pt** (@3x) | Compact; behaves like a normal iPhone | 2026-10-27 |
| iPhone Duo | inner 7.6" (book fold, wide 4:3-ish) | 2670 × 1878 px @430 ppi | ≈ 951 × 669 pt with a ~40 pt fold band (screenshot spec 2007 × 2853 px = 669 × 951 pt; fold band ~40 pt is a simulator reading — confirm in Xcode 27.1 Device Hub simulator) | Regular width; inner screen ignores `supportedInterfaceOrientations` (team-reported); Split View supported | 2026-10-27 |
| **Galaxy Z Fold8** (Samsung, 2026) | cover 5.5" (10:16, wide passport) | 1248 × 1972 px @428 ppi | ≈ 475 × 751 dp (estimate at 2.625×; confirm in Remote Test Lab/emulator) | Compact width but wider than older Folds | 2026-10-27 |
| Galaxy Z Fold8 | inner 7.6" (4:3) | 1848 × 2448 px @403 ppi | ≈ 704 × 933 dp portrait / 933 × 704 landscape (estimate) | Medium/Expanded; landscape 4:3 reads like a small tablet | 2026-10-27 |
| Galaxy Z Fold8 Ultra | inner near-square (~1.11:1), taller cover | verify per task | verify per task | successor shape of Fold7 | — |
Rules: never trust a device row without a date; web-check the exact model before building frames; name frames with the device segment
(`.fold-cover`, `.fold-inner`, `.duo`) only when the Manager chose it (`rename-screens`).
