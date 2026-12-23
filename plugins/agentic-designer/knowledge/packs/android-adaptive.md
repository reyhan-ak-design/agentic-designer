# ANDROID ADAPTIVE PACK (Google Play adaptive app quality standards, announced 18 Nov 2026)

## What is now required
| Date | Requirement |
|---|---|
| Nov 2026 | Foldable screenshots can be uploaded. Apps meeting Tier 2 and Tier 1 can apply for the Google Play Large Screen Badge. |
| April 2027 | New apps and updates must meet **Tier 3 (Adaptive-ready)** for foldables and include **3 foldable + 2 phone screenshots**. Non-compliant apps cannot be published or updated and may lose visibility. |
| August 2027 | Target API 37 (Android 17); no opt-out from orientation and resizability restrictions on large screens. |

| Tier | Must have |
|---|---|
| 3 Adaptive-ready (baseline) | Fills the whole display, no letterboxing or compatibility mode · keeps state (scroll position, typed text, media playback) across rotation, fold/unfold and resize · works in multi-window |
| 2 Adaptively optimized | Responsive multi-pane layouts · no stretched UI elements · basic keyboard, mouse, trackpad and stylus support |
| 1 Adaptively differentiated | Tabletop and book posture · camera continuity · interactive picture-in-picture · multi-instance (media, reading, multitasking apps) |

Screenshot sets: 1:1 inner display foldables (e.g. Pixel Pro Fold) → at least one 1:1 inner screenshot · 4:3 inner display
foldables (e.g. Galaxy Z Fold) → one 4:3 inner + one 10:16 outer portrait (16:10 landscape optional) · phones keep 9:16 portrait
(16:9 landscape optional). Emulator screenshots are accepted.

## Design (Pak Bayu, /fold, /responsivemobile)
- Every Android flow gets frames for: phone portrait · outer display 10:16 · inner display 1:1 and 4:3 · tablet landscape.
  Name the section `android · <device>` (device segment in frame names only if the Manager chose that).
- Real devices (dp): Pixel 10 412 × 923 · Galaxy Z Fold8 cover 475 × 751, inner 933 × 704 (4:3, natural landscape: the fold is
  vertical in landscape) · Z Fold8 Ultra cover 411 × 960, inner 859 × 954 (≈1:1) · tablet 1280 × 800. Frames show the system:
  status bar (time left, icons right, punch-hole camera), gesture pill (24 dp inset), crease, edge-to-edge content behind bars.
- Use Material canonical layouts by window size class: compact (< 600 dp) single pane · medium (600–839) list-detail or
  supporting pane when content allows · expanded (≥ 840) two panes. The bottom navigation bar becomes a navigation rail at
  medium and expanded (NavigationSuiteScaffold does this; never a stretched bottom bar on a Fold inner or tablet).
- Nothing stretches: text measure ≤ 75 ch, buttons and cards keep a max width, images keep aspect ratio; extra width goes to a
  second pane, not to wider controls.
- Show continuity: the same scroll position, selection and typed input appear on the outer and inner frames of a state.
- Tabletop/book posture only when the product benefits (Google's list: media playback, video calls, camera, photo editing,
  audio mixing, cooking, slides): content on the upright top half, controls on the flat bottom half, nothing across the hinge.
- Edge-to-edge is the default (target SDK 35+): content draws behind the status and navigation bars, lists pad their last item
  above the gesture bar, FABs and bottom buttons sit inside the insets, fields stay above the keyboard.

## Build and test (Mas Andra, Mbak Tari)
- Compose: `currentWindowAdaptiveInfo()` / window size classes, `ListDetailPaneScaffold` / `SupportingPaneScaffold`,
  `NavigationSuiteScaffold`; state in ViewModel + `rememberSaveable`; never lock orientation; `resizeableActivity` true;
  handle `WindowInsets` (or `WindowInsetsRulers`; `enableEdgeToEdge()`, `adjustResize`) and the hinge via `FoldingFeature`.
  Official Google agent skills (bundled, Dec 2026): `skills/android-kotlin/references/upstream/android--adaptive/`, `--edge-to-edge/`,
  `--navigation-3/` (list-detail scenes), `--testing-setup/`, `--play-policy-insights/`.
- Tier 3 is part of the Android Definition of Done. Tests: emulator foldables with 1:1 and 4:3 inner displays, fold/unfold
  and rotate with typed text and a scrolled list, multi-window split, keyboard and mouse navigation on tablet.
