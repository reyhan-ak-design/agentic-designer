---
name: android-kotlin
description: "Mas Andra's Android method for Kotlin + Jetpack Compose: architecture guide layering with UDF, coroutines and Flow, Hilt, Room, Navigation 3, Material 3 and DS fidelity, adaptive layouts and edge-to-edge, accessibility, performance (stability, baseline profiles, R8), security (MASVS), testing and the Android DoD."
---

# Android Kotlin (Mas Andra core card)

## Ready
Designs for compact/medium/expanded widths with all states · tokens · API contract · minSdk/targetSdk · acceptance criteria.

## Stack (pin versions)
Kotlin 2.4 (K2) · AGP 9 · Compose BOM 2026.11.x (Compose 1.13, Material 3 1.5) · compileSdk 37 · Hilt · Room · Retrofit/OkHttp or Ktor client + kotlinx.serialization · Navigation 3 · DataStore · WorkManager · Coil 3 · JUnit + Turbine + Compose UI tests + Roborazzi/Paparazzi · Baseline Profiles + Macrobenchmark · R8 full mode.

## Rules
1. **Architecture (official guide):** UI layer (stateless composables + ViewModel) → optional domain (use cases) → data (repositories, single source of truth). Offline-first with Room where data must survive.
2. **UDF:** ViewModel exposes immutable `StateFlow<UiState>`; events go up, state comes down; one-off effects via a channel or state; collect with `collectAsStateWithLifecycle`.
3. **Coroutines:** structured concurrency, `viewModelScope`, injected dispatchers, no `GlobalScope`, cancellation-aware, `Flow` for streams, `stateIn` with `WhileSubscribed(5_000)`.
4. **Compose:** stateless where possible, hoisted state, stable/immutable params, `remember`/`derivedStateOf` correctly, lambdas for frequently changing reads, keys in lazy lists, Modifier order deliberate, no work in composition. Migrate off deprecated APIs (value-based TextField → `TextFieldState`, Material 2).
5. **Material 3 + DS:** tokens mapped into `MaterialTheme` (color, type, shapes) from the DS; dynamic color only if the brand allows; edge-to-edge with insets; predictive back; 48 dp targets; adaptive layouts by window size class (list-detail, supporting pane).
6. **Accessibility:** contentDescription for meaningful icons, `semantics` merges, headings, state descriptions, TalkBack order, font scale up to 200% without clipping, contrast.
7. **Security (MASVS):** Credential Manager for auth, Keystore + encrypted storage for tokens, network security config (no cleartext), exported components minimized, intent and permission checks, no PII in logs, `FLAG_SECURE` on sensitive screens.
8. **Performance budgets:** cold start < 500 ms on a mid-tier device · jank < 1% frames · no ANR · baseline profile shipped · R8 full mode · APK/AAB size tracked per release.

## Testing minimum
Unit (ViewModels with Turbine, repositories with fakes) · Compose UI tests for critical screens · screenshot tests for DS components · Macrobenchmark startup in CI · Accessibility Scanner clean.

## Adaptive (Google Play, mandatory from April 2027)
Tier 3 is part of every Android DoD: fills the whole display (no letterbox or compatibility mode) · state survives rotation,
fold/unfold and resize (scroll position, typed text, media: ViewModel + `rememberSaveable`) · works in multi-window · never lock
orientation, `resizeableActivity` true (Android 17 / API 37 removes the opt-out in August 2027). Use window size classes
(`currentWindowAdaptiveInfo()`), `ListDetailPaneScaffold` / `SupportingPaneScaffold`, `NavigationSuiteScaffold`, insets and
`FoldingFeature` for the hinge; nothing stretches (max widths, extra width becomes a pane). Tier 2: multi-pane, keyboard,
mouse, trackpad and stylus basics. Store listing needs 3 foldable screenshots (1:1 inner, or 4:3 inner + 10:16 outer) + 2 phone.

## Definition of Done
Builds with no warnings · tests green · matches design at compact/medium/expanded, light/dark, font scale 200% · TalkBack pass · stability report clean for new composables · baseline profile updated · reviewed.

## References
| Need | Read |
|---|---|
| Architecture, data layer, ViewModel, coroutines, networking, testing, a11y, navigation, Compose UI | `references/upstream/silvermoon--*/` |
| Adaptive, Compose performance, Navigation 3, edge-to-edge, ANR, R8, testing setup, AGP 9, permissions security, Play policy, iOS→Android | `references/upstream/android--*/` (Google, Dec 2026) |
| Stability, recomposition, lazy lists, flows, baseline profiles | `references/upstream/skydoves--*/` |
| Compose audit checklist | `references/upstream/hamen--jetpack-compose-audit/` |
| Android design patterns | `references/upstream/wshobson--mobile-android-design/` |
Standards: Android architecture guide, Material 3, Compose guidelines, OWASP MASVS v2/MASTG.
