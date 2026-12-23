# IPHONE DUO PACK (Apple's foldable iPhone, released 23 Oct 2026, iOS 27)
Distilled from Apple HIG "Designing for iPhone Duo" (9 Sep 2026), "Preparing your app for iPhone Duo", App Store Connect
screenshot specifications and Apple tech talks. It is still iPhone: every iOS pattern still applies.

## The device
- **Outer display** 5.4", compact width (like other iPhones, but wider and shorter). Camera in a corner, always visible, can
  expand into the Dynamic Island.
- **Inner display** 7.6", regular width (room for a sidebar or two panes). Camera behind the display, visible only when active.
- A centre hinge; poses: closed, fully open (tall or wide), partially folded like a book, tent, laptop/table, standing on an edge.
- **Split View multitasking** on the inner display: two apps side by side, each with its controls on its outer edge.

## Frames for Figma and prototypes (points, from Apple's iOS 27 design resource)
| Frame | Size (pt) | Size class | Safe areas (top · bottom · leading · trailing) | Bars |
|---|---|---|---|---|
| `duo-outer` (closed) | 466 × 678 | compact | 0 · 0 · 0 · **84** | one 84 pt vertical bar on the trailing side |
| outer landscape | 678 × 466 | compact × compact | 0 · 0 · 0 · **84** on the camera edge | vertical |
| `duo-inner-land` (open, natural) / `duo-book` | 951 × 669 | regular | 0 · 0 · 0 · **84** | vertical |
| `duo-inner` (open, tall) / `duo-tabletop` | 669 × 951 | regular | **84** (36 status + 48 bar) · **95** (tab bar) · 0 · 0 | horizontal (the only pose with top/bottom bars) |
| `duo-split` | 471 per app (50/50) | compact | each app's bar on its outer edge | vertical |
Fold at **475.5 pt** (centre, both orientations); no division region when flat; when folded read `ReservedRegion.frame` (not
published). Mockup fold band 27 pt. Layout margin 20 pt; bar button 36 pt, prominent 48 pt. The **vertical Dynamic Island**
runs down the side column on both displays (with the status bar under it); the outer camera sits in the top-trailing corner;
the inner camera is under the display. Corner radius ≈ 8 (hinge side) / 59 outer, 55 inner (simulator). **Touch ID in the
side button, no Face ID**: biometric copy says Touch ID. Each half of the inner display ≈ one outer display.
App Store screenshots: outer 1398 × 2034, inner 2007 × 2853. Verify every value in Xcode 27.1 Device Hub; never hardcode in code.

## Design rules (HIG)
1. **Two layouts cover every pose:** compact width for the outer display, regular width for the inner. Let the existing layout
   expand; never design a custom layout per pose, never fixed widths or display-specific values.
2. **Same functionality and state on both displays.** Keep the hierarchy; the inner display may show one more level side by side
   (Mail: list or message when closed, both when open). Opening and closing keeps the place, the scroll and typed text.
3. **Vertical controls:** navigation bar, toolbar and tab bar move to the side (with the Dynamic Island and status bar) on the
   outer display and on the inner display in wide poses. Order from the top: Back/Close → the prominent action (Done) → the
   other groups; the system adds space between items from the former top and bottom bars. Controls keep their relative positions
   across poses; they stay on the same side in right-to-left languages.
4. **Every toolbar item has a symbol and a title.** Vertical bars show symbols only; text-only items, custom views, wide items
   and cart-style totals stay horizontal. Keep text buttons to a minimum. Group items (ToolbarItemGroup), never manual spacing.
5. **Prioritise:** items overflow bottom to top by default; give frequent actions (Compose, New Note) and badged items a higher
   visibility priority. Use the system overflow menu (ellipsis only for overflow). When space is short, navigation-led views keep
   the tab bar and send toolbar items to overflow; task-led views minimise the tab bar and keep the toolbar.
6. **Asymmetric content area:** bars on one edge shift the content; use safe areas so bars never cover content, including the
   other app's bar in Split View. Controls that belong to one pane stay above that pane (Mail list controls), not on the side.
7. **Full width** is allowed for immersive views that do not scroll (Calculator becomes 5 columns × 4 rows) as long as nothing
   meets the Dynamic Island or status bar; a background or header may run full width behind inset scrolling content.
8. **The fold:** when partially folded, nothing tappable or essential (buttons, key figures, faces, text you must read) sits in
   the fold band. Alerts, menus, popovers and sheets move away automatically; scrolling content (lists, feeds, articles) does not
   move. Prefer even column counts in grids. Make small adjustments, never a rearrangement.
9. **Arrangement views:** *split* (two views side by side when wide, stacked when tall, adjusting around the fold) for layouts that
   are already an HStack/VStack; *overlay* (primary over secondary; when partially folded they move to each side of the fold) for
   ZStack-like layouts. Navigation containers (tab view, navigation split view) sit outside arrangements, never inside; never put
   an arrangement inside a list or scroll view.
10. **Split views** collapse to one pane on the outer display and expand on the inner, with symmetric column widths when folded.
11. **Book pose:** alerts go to the trailing side. **Table pose:** media on top, touch controls on the bottom half, same controls
    and hierarchy as other poses.
12. **Games** may lock orientation but must fill the screen in every pose; prefer a new aspect ratio over letterboxing.

## For Figma (Pak Bayu)
When the DS has a Duo layout shell, use it as the frame (DS: component **Iphone Duo Layout**, variants Folded · Unfold - Portrait ·
Unfold - Landscape · Split View, with Content slots; Folded 459 × 670, split parts 463 × 659 each). Otherwise use the sizes above.
iOS scope "Full" adds frames: `duo-outer`, `duo-inner`, `duo-inner-land`, and `duo-book` or `duo-tabletop` for the screens where
folding matters (media, camera, reading, calls, long forms). Draw the fold band as a guide only (a layout grid or a hidden
"guide" frame excluded from export), never as a note on the canvas. Use standard iOS components so bars can move to the side;
draw side bars with the same items in the HIG order.

## For code (Mas Dimas)
Opt in by building with the iOS 27.1 SDK and container-provided bars (`NavigationStack`/`NavigationSplitView`/`TabView` +
`.toolbar`; hand-rolled UIToolbar/UINavigationBar/UITabBar are ignored). SwiftUI: `ToolbarItem(placement: .cancellationAction)`
for custom Back/Close, `.topBarPinnedTrailing` for the prominent action, `ToolbarItemGroup`, `ToolbarItemVisibilityPriority`,
`.axisBehavior(_:)` (`ToolbarItemAxisBehavior`), `ToolbarOverflowMenu`, `toolbarVerticalEdge` (a `HorizontalEdge?` = the
preferred edge, even when no bar shows), `toolbarVerticalBehavior` to opt out, `ArrangementView(primary:secondary:)` +
`.arrangementViewStyle(_:)`, `GeometryProxy.reservedRegions(kind:options:layoutDirectionBehavior:)` (27.1), `onHingeChange`
→ `DeviceHinge` (`angle`, `status`: a struct with `.closed/.partiallyOpen/.fullyOpen`, switch needs `default`).
UIKit: `leadingItemGroups`, `pinnedTrailingGroup`, `UIBarButtonItemVisibilityPriority`, `UIBarButtonItem.axisBehavior`,
`UITraitCollection.verticalBarEdge` (non-optional `UIVerticalBarEdge`; no `toolbarVerticalEdge` trait in UIKit),
`preferredVerticalBarBehavior`, `UIArrangementViewController` (`setViewController(_:for:animated:)`,
`updateArrangement(_:animated:)`), `UIView.reservedRegions(kind:options:)`, `UIHinge` (angle in radians, 4 statuses).
Never `UIScreen.main`, `userInterfaceIdiom` or orientation; the inner display ignores supported orientations. Front camera:
pick by facing direction (`AVCaptureDeviceDirectionMap`); the virtual front camera exposes only 1080p60, no depth. No Face ID.
Full API sheet: `skills/design-craft/references/upstream/mirzaaghazadeh--iphone-duo-skills/reference/api-index.md`.

## For QA (Mbak Tari)
Device Hub / simulator and device: closed, open tall, open wide, book, tent, laptop; rotate in each pose; open/close mid-task
with a scrolled list, typed text and playing media (state must survive); Split View with another app on each side; every sheet,
popover and alert while folded; no control in the fold band; bars overflow in the right order; Dynamic Type largest size.
