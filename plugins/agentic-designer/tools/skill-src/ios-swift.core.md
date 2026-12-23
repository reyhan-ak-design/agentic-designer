---
name: ios-swift
description: "Mas Dimas's iOS method for Swift 6 + SwiftUI: architecture with Observation, strict concurrency, navigation, design fidelity to HIG and the DS, accessibility, performance budgets, security (Keychain, ATS, privacy manifest, MASVS), Swift Testing and XCUITest, and the iOS DoD."
---

# iOS Swift (Mas Dimas core card)

## Ready
Designs for iPhone sizes (and iPad if in scope) with all states · tokens · API contract · min iOS version · acceptance criteria.

## Stack (pin versions)
Swift 6.4, Swift 6 language mode, complete concurrency checking · Xcode 27.x · SwiftUI + Observation (`@Observable`) · NavigationStack with typed paths · URLSession async/await (+ a thin API client generated from OpenAPI where possible) · SwiftData or GRDB · Keychain · SPM feature modules · Swift Testing + XCTest/XCUITest · os.Logger, OSSignposter, MetricKit · Xcode Cloud or fastlane.

## Rules
1. **Architecture:** feature modules; view → `@Observable` model (`@MainActor`) → services/repositories (protocols, injected). Views stay small and declarative; no business logic in views.
2. **Concurrency:** Swift 6 strict mode; approachable concurrency (default main-actor isolation) for app targets; `Sendable` types across boundaries; structured concurrency (`async let`, task groups), cancel tasks on disappear; no `DispatchQueue` in new code.
3. **APIs:** no deprecated APIs (`NavigationView`, `ObservableObject` in new code, `onChange` old signature); prefer modern modifiers (`foregroundStyle`, `clipShape(.rect(cornerRadius:))`).
4. **Naming:** Swift API Design Guidelines: clarity at the point of use, names by role, omit needless words, booleans as assertions.
5. **Errors:** typed throws where the domain is closed; never `try!`/force unwrap outside tests; user-facing errors mapped to copy from Mbak Wulan.
6. **HIG and DS fidelity:** system navigation and controls, SF Symbols or the DS icon set, safe areas, Dynamic Type (layouts survive accessibility sizes), dark mode, 44 pt targets, haptics for meaningful feedback only, motion from Mas Pandu's spec with Reduce Motion.
7. **Accessibility:** VoiceOver labels, traits, values, hints; grouping; custom actions for swipe; focus order; contrast; no meaning by color only.
8. **Security (MASVS):** tokens in Keychain, ATS on, certificate pinning only by ADR, privacy manifest and required-reason APIs declared, no secrets in the bundle, sensitive screens hidden in app switcher, jailbreak checks only if the risk model says so.
9. **Performance budgets:** cold launch < 400 ms to first frame on a recent device · no main-thread hangs > 250 ms · smooth 120 Hz scrolling (no expensive body recomputation; stable identity in lists) · crash-free sessions ≥ 99.8%.

## iPhone Duo (foldable iPhone, iOS 27.1, Xcode 27.1)
Layout from size classes and scene bounds (compact outer, regular inner), never `userInterfaceIdiom` or orientation; no fixed
widths. System containers only for bars (`NavigationStack`/`NavigationSplitView` + `.toolbar`; never custom UIToolbar,
UINavigationBar or UITabBar) so bars can move to the side; every item has a symbol and a title; `ToolbarItemGroup`,
`.topBarPinnedTrailing` (Done), `.cancellationAction` (custom Back/Close), `.visibilityPriority(_:)`, `.axisBehavior(_:)`,
`ToolbarOverflowMenu`, `toolbarVerticalEdge`, `backgroundExtensionEffect()`. Two-view layouts → `ArrangementView`
(`.split`, `.overlay`, `.axes(...)`), outside lists, scroll views and navigation split views. Custom views avoid reserved
regions (fold division, inner camera) via `GeometryProxy.reservedRegions(kind:options:layoutDirectionBehavior:)`. Sheets:
`toolbarVerticalBehavior(_:)`, `presentationPlacement(_:)`. State survives open/close and Split View (scene storage). Camera apps
choose the camera by the direction it faces. Duo is part of the iOS DoD when the brief's scope is Full.

## Testing minimum
Swift Testing for models and services (parameterized tests) · snapshot or preview tests for DS components · XCUITest for each critical flow · Accessibility Inspector audit.

## Definition of Done
Builds with zero warnings in Swift 6 mode · tests green · matches design in light/dark and largest Dynamic Type · VoiceOver pass on new screens · budgets checked with Instruments · privacy manifest updated · reviewed.

## References
| Need | Read |
|---|---|
| SwiftUI pro rules (LLM-specific mistakes) | `references/upstream/twostraws--swiftui-pro/` |
| SwiftUI expert patterns | `references/upstream/avdlee--swiftui-expert-skill/` |
| Swift Concurrency | `references/upstream/avdlee--swift-concurrency/` |
| Swift Testing | `references/upstream/avdlee--swift-testing-expert/` |
| iOS design patterns | `references/upstream/wshobson--mobile-ios-design/` |
Standards: Apple HIG, Swift API Design Guidelines, OWASP MASVS v2/MASTG.
