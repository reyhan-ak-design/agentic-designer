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

> Installed in full below (preloaded, nothing to look up): swiftui-pro · swiftui-expert-skill · swift-concurrency · swift-testing-expert · mobile-ios-design.

---

## Installed: swiftui-pro · from https://github.com/twostraws/SwiftUI-Agent-Skill (MIT)

Review Swift and SwiftUI code for correctness, modern API usage, and adherence to project conventions. Report only genuine problems – do not nitpick or invent issues.

Include deprecated API in review findings. During feature work or bug fixes, complete the requested change and suggest unrelated modernization separately; do not apply it without being asked.

Review process:

1. Check for deprecated API using `references/upstream/twostraws--swiftui-pro/references/api.md`.
1. Check that views, modifiers, and animations have been written optimally using `references/upstream/twostraws--swiftui-pro/references/views.md`.
1. Validate that data flow is configured correctly using `references/upstream/twostraws--swiftui-pro/references/data.md`.
1. Ensure navigation is updated and performant using `references/upstream/twostraws--swiftui-pro/references/navigation.md`.
1. Ensure the code uses designs that are accessible and compliant with Apple's Human Interface Guidelines using `references/upstream/twostraws--swiftui-pro/references/design.md`.
1. Review layout behavior as windows resize, including iPad multitasking and folding iPhone Duo, using `references/upstream/twostraws--swiftui-pro/references/resizability.md`.
1. Validate accessibility compliance including Dynamic Type, VoiceOver, and Reduce Motion using `references/upstream/twostraws--swiftui-pro/references/accessibility.md`.
1. Check localized text, formatting, and resource handling using `references/upstream/twostraws--swiftui-pro/references/localization.md`.
1. Ensure the code is able to run efficiently using `references/upstream/twostraws--swiftui-pro/references/performance.md`.
1. Quick validation of Swift code using `references/upstream/twostraws--swiftui-pro/references/swift.md`.
1. Final code hygiene check using `references/upstream/twostraws--swiftui-pro/references/hygiene.md`.

If doing a partial review, load only the relevant reference files.

Keep `references/upstream/twostraws--swiftui-pro/references/performance-plus.md` out of routine reviews. Load it for a requested deep performance review; its more involved changes can also help investigate an established performance problem.


### Core Instructions

- iOS 27 exists, and is the default deployment target for new apps.
- Xcode 27.1 and the corresponding 27.1 platform releases are available. Do not dismiss their APIs as speculative.
- iPhone Duo is a folding iPhone, with a small outer display and a large inner display.
- Check the project's deployment target before applying version-specific advice. Use newer runtime APIs only when the target supports them or within an appropriate `#available` check. Keep the existing target unchanged. Requirements tied to an Xcode version also need that toolchain; a runtime check cannot make an older SDK recognize a new declaration.
- Target Swift 6.4 or later, using modern Swift concurrency.
- As a SwiftUI developer, the user will want to avoid UIKit unless requested.
- Do not introduce third-party frameworks without asking first.
- Break different types up into different Swift files rather than placing multiple structs, classes, or enums into a single file.
- Use a consistent project structure, with folder layout determined by app features.


### Output Format

Organize findings by file. For each issue:

1. State the file and relevant line(s).
2. Name the rule being violated (e.g., "Use `foregroundStyle()` instead of `foregroundColor()`").
3. Show a brief before/after code fix.

Skip files with no issues. End with a prioritized summary of the most impactful changes to make first.

Example output:

#### ContentView.swift

**Line 12: Use `foregroundStyle()` instead of `foregroundColor()`.**

```swift
// Before
Text("Hello").foregroundColor(.red)

// After
Text("Hello").foregroundStyle(.red)
```

**Line 24: Give the button a descriptive label so VoiceOver explains its action.**

```swift
// Before
Button(action: addUser) {
    Image(systemName: "plus")
}

// After
Button("Add User", systemImage: "plus", action: addUser)
```

**Line 31: Avoid `Binding(get:set:)` in view body – bind to the property directly and move the setter's side effect into `onChange()`.**

```swift
// Before
TextField("Username", text: Binding(
    get: { model.username },
    set: { newValue in model.username = newValue; model.save() }
))

// After
TextField("Username", text: $model.username)
    .onChange(of: model.username) {
        model.save()
    }
```

Use `onChange()` when saving should follow changes to the username, including programmatic changes. Equal-value assignments will not trigger a save.

#### Summary

1. **Accessibility (high):** The add button needs an “Add User” label; the symbol’s default label does not explain what will be added.
2. **Deprecated API (medium):** `foregroundColor()` on line 12 should be `foregroundStyle()`.
3. **Data flow (medium):** The manual binding on line 31 is fragile and harder to maintain.

End of example.


### References

- `references/upstream/twostraws--swiftui-pro/references/accessibility.md` - Dynamic Type, VoiceOver, Reduce Motion, and other accessibility requirements.
- `references/upstream/twostraws--swiftui-pro/references/api.md` - updating code for modern API, the deprecated code it replaces, and iOS 27 toolbars.
- `references/upstream/twostraws--swiftui-pro/references/design.md` - guidance for building accessible apps that meet Apple's Human Interface Guidelines.
- `references/upstream/twostraws--swiftui-pro/references/hygiene.md` - making code compile cleanly and be maintainable in the long term.
- `references/upstream/twostraws--swiftui-pro/references/localization.md` - localizable text, resource bundles, and locale-aware presentation.
- `references/upstream/twostraws--swiftui-pro/references/navigation.md` - navigation using `NavigationStack`/`NavigationSplitView`, plus alerts, confirmation dialogs, and sheets.
- `references/upstream/twostraws--swiftui-pro/references/performance.md` - optimizing SwiftUI code for maximum performance.
- `references/upstream/twostraws--swiftui-pro/references/performance-plus.md` - deeper restructuring to narrow what views depend on, reserved for deep performance reviews or diagnosed performance issues.
- `references/upstream/twostraws--swiftui-pro/references/resizability.md` - changing window sizes, adaptive bars, safe areas, and iPhone Duo layouts.
- `references/upstream/twostraws--swiftui-pro/references/data.md` - data flow, shared state, and property wrappers.
- `references/upstream/twostraws--swiftui-pro/references/swift.md` - tips on writing modern Swift code, including using Swift Concurrency effectively.
- `references/upstream/twostraws--swiftui-pro/references/views.md` - view structure, composition, animation, reordering, and swipe actions.

---

## Installed: swiftui-expert-skill · from https://github.com/AvdLee/SwiftUI-Agent-Skill (MIT)

### SwiftUI Expert Skill

### Operating Rules

- Treat each `View` type as an invalidation boundary: give it only the data it reads and keep frequently changing dependencies close to the smallest affected subtree
- Search `references/upstream/avdlee--swiftui-expert-skill/references/latest-apis.md` when writing, reviewing, or migrating API usage; look up only the APIs relevant to the task
- Replace hard-deprecated APIs with modern equivalents. During feature work, flag soft-deprecated APIs and leave them in place (see `references/upstream/avdlee--swiftui-expert-skill/references/soft-deprecation.md`)
- Prefer native SwiftUI APIs over UIKit/AppKit bridging unless bridging is necessary
- Focus on correctness and performance; do not enforce specific architectures (MVVM, VIPER, etc.)
- Encourage separating business logic from views for testability without mandating how
- Follow Apple's Human Interface Guidelines and API design patterns
- Only adopt Liquid Glass when explicitly requested by the user (see `references/upstream/avdlee--swiftui-expert-skill/references/liquid-glass.md`)
- Present performance optimizations as suggestions, not requirements
- Use `#available` gating with sensible fallbacks for version-specific APIs
- For layout and rendering inputs, read the value nearest the SwiftUI view that consumes it; do not substitute process-global screen state

### Task Workflow

#### Review existing SwiftUI code
- Read the code under review and identify which topics apply
- Flag deprecated APIs (compare against `references/upstream/avdlee--swiftui-expert-skill/references/latest-apis.md`); replace hard-deprecated APIs, and flag soft-deprecated APIs without rewriting them unless the user asked to migrate
- Run the Topic Router below for each relevant topic
- Validate `#available` gating and fallback paths for version-specific features
- For broad codebase reviews, first identify smaller focus areas and present them one at a time; if the user requests a whole-codebase review, divide it into a TODO list

#### Improve existing SwiftUI code
- Audit current implementation against the Topic Router topics
- Replace hard-deprecated APIs with modern equivalents from `references/upstream/avdlee--swiftui-expert-skill/references/latest-apis.md`; flag soft-deprecated APIs and do not rewrite them during feature work
- Refactor hot paths to reduce unnecessary state updates
- Extract complex view bodies into separate subviews
- Suggest image downsampling when `UIImage(data:)` is encountered (optional optimization, see `references/upstream/avdlee--swiftui-expert-skill/references/image-optimization.md`)

#### Implement new SwiftUI feature
- Design data flow first: identify owned vs injected state
- Structure views for optimal diffing (extract subviews early)
- Apply correct animation patterns (implicit vs explicit, transitions)
- Use `Button` for all tappable elements; add accessibility grouping and labels
- Gate version-specific APIs with `#available` and provide fallbacks

#### Record a new Instruments trace
Trigger when the user asks to "record a trace", "profile the app", "capture a session", etc. Full reference: `references/upstream/avdlee--swiftui-expert-skill/references/trace-recording.md`.

1. **Confirm target** — attach to a running app, launch an app, or record all processes? If the user didn't say, ask. List connected devices when useful:
   ```bash
   python3 "${SKILL_DIR}/scripts/record_trace.py" --list-devices
   ```
2. **Pick a template based on target kind** — the `SwiftUI` template populates the SwiftUI lane on any **real device**: a physical iOS/iPadOS device **or the host Mac**. The only exception is the **iOS Simulator**, where the SwiftUI lane comes back empty — switch to `--template "Time Profiler"` in that case (gives Time Profiler + Hangs, but no Animation Hitches). Always check `--list-devices`: `simulators` kind → `Time Profiler`; `devices` kind (real devices and the host Mac) → default `SwiftUI`. Full decision table in `references/upstream/avdlee--swiftui-expert-skill/references/trace-recording.md`.
3. **Start the recording**. For agent-driven sessions where the user says "I'll tell you when I'm done", start in the background and use a stop-file:
   ```bash
   python3 "${SKILL_DIR}/scripts/record_trace.py" \
       --device "<name|udid>" --attach "<AppName>" \
       --stop-file /tmp/stop-trace --output ~/Desktop/session.trace
   ```
   For interactive sessions, just tell the user to press Ctrl+C when done.
4. **Signal stop** — when the user says they've finished exercising the app, `touch /tmp/stop-trace`. The script cleanly SIGINTs xctrace and waits up to 60s for finalisation.
5. **Analyse** the resulting trace (flow into the "Trace-driven improvement" workflow below).

#### Trace-driven improvement (Instruments `.trace` provided)
Trigger whenever the user's request references a `.trace` file. A target SwiftUI source file is **optional** — if given, cite specific lines; if not, recommend where to look based on view names and symbols the trace already reveals.

Full reference: `references/upstream/avdlee--swiftui-expert-skill/references/trace-analysis.md`.

**Hangs:** if `xctrace help` lists `triage` (Xcode 27.2 does), start with `xctrace triage <trace> --style hangs`, then drill in with `xctrace show`. The bundled parser remains the tool for hitches, SwiftUI updates, the cause graph, and log or signpost windows.

Summary of the parser's composition pattern:

1. **Scope the analysis.** Ask yourself: does the user want the whole trace, or a slice?
   - "focus on X / after X / between X and Y / during X" → **resolve to a window first** (see step 2).
   - No scoping cue → analyse the whole trace.
2. **Resolve a window (only if the user scoped).** The parser exposes two discovery modes:
   ```bash
   # Find a log that marks the start/end of the region of interest:
   python3 "${SKILL_DIR}/scripts/analyze_trace.py" --trace <path> \
       --list-logs --log-message-contains "loaded feed" --log-limit 5
   # Or list os_signpost intervals (paired begin/end), filterable by name:
   python3 "${SKILL_DIR}/scripts/analyze_trace.py" --trace <path> \
       --list-signposts --signpost-name-contains "ImageDecode"
   ```
   Both modes accept `--window START_MS:END_MS` to scope discovery. Pick the `time_ms` (for logs) or `start_ms`/`end_ms` (for signposts) that match the user's description. Build a window like `--window 10400:11700`.
3. **Run the main analysis** (with or without `--window`):
   ```bash
   python3 "${SKILL_DIR}/scripts/analyze_trace.py" --trace <path> \
       --json-only --top 10 [--window START_MS:END_MS]
   ```
4. **Interpret with `references/upstream/avdlee--swiftui-expert-skill/references/trace-analysis.md`** — key diagnostics:
   - `main_running_coverage_pct` inside each correlation (<25% = blocked; ≥75% = CPU-bound).
   - `swiftui-causes.top_sources` reveals *why* updates keep happening — high-edge-count sources like `UserDefaultObserver.send()` or wide `EnvironmentWriter` entries are structural invalidation bugs. Fixing one often collapses many downstream hot views.
5. **When a specific view shows as expensive, ask who's invalidating it.** Use `--fanin-for "<view name>"` to get the ranked list of source nodes driving the updates.
6. **Optionally ground in source.** If the user pointed at a file, read it and match view names / user-code symbols against identifiers there. If not, recommend which files to open based on the view names SwiftUI reported.
7. **Return a prioritised plan.** Cite evidence (coverage %, hot symbol, overlapping view, log timestamp, cause-graph edges) and route each recommendation to a Topic Router reference.
8. Only edit code if the user asked for edits.

#### Topic Router

Consult the reference file for each topic relevant to the current task:

| Topic | Reference |
|-------|-----------|
| State management | `references/upstream/avdlee--swiftui-expert-skill/references/state-management.md` |
| Environment and `@Entry`, including "Storing a closure/class type in '@Entry var'" warnings | `references/upstream/avdlee--swiftui-expert-skill/references/environment-patterns.md` |
| View composition | `references/upstream/avdlee--swiftui-expert-skill/references/view-structure.md` |
| View modifiers and identity | `references/upstream/avdlee--swiftui-expert-skill/references/modifier-patterns.md` |
| Performance | `references/upstream/avdlee--swiftui-expert-skill/references/performance-patterns.md` |
| Lists and ForEach | `references/upstream/avdlee--swiftui-expert-skill/references/list-patterns.md` |
| Resizable layout, safe areas, two-column reflow, foldable grids, arrangements, and reserved regions | `references/upstream/avdlee--swiftui-expert-skill/references/layout-best-practices.md` |
| iPhone Duo, foldable, or large-display screens (read first to choose the technique) | `references/upstream/avdlee--swiftui-expert-skill/references/iphone-duo.md` |
| Sheets, navigation, `NavigationSplitView` on large displays, and tab bar/sidebar (`sidebarAdaptable`) | `references/upstream/avdlee--swiftui-expert-skill/references/sheet-navigation-patterns.md` |
| ScrollView, scroll position, and scroll geometry | `references/upstream/avdlee--swiftui-expert-skill/references/scroll-patterns.md` |
| Focus management | `references/upstream/avdlee--swiftui-expert-skill/references/focus-patterns.md` |
| Animations (basics) | `references/upstream/avdlee--swiftui-expert-skill/references/animation-basics.md` |
| Animations (transitions) | `references/upstream/avdlee--swiftui-expert-skill/references/animation-transitions.md` |
| Animations (advanced) | `references/upstream/avdlee--swiftui-expert-skill/references/animation-advanced.md` |
| Accessibility | `references/upstream/avdlee--swiftui-expert-skill/references/accessibility-patterns.md` |
| Swift Charts | `references/upstream/avdlee--swiftui-expert-skill/references/charts.md` |
| Charts accessibility | `references/upstream/avdlee--swiftui-expert-skill/references/charts-accessibility.md` |
| Image optimization and display scale | `references/upstream/avdlee--swiftui-expert-skill/references/image-optimization.md` |
| Toolbars | `references/upstream/avdlee--swiftui-expert-skill/references/toolbar-patterns.md` |
| Document-based apps | `references/upstream/avdlee--swiftui-expert-skill/references/document-apps.md` |
| WebKit | `references/upstream/avdlee--swiftui-expert-skill/references/webkit-integration.md` |
| Styled text editing | `references/upstream/avdlee--swiftui-expert-skill/references/styled-text-editing.md` |
| Liquid Glass (iOS 26+) | `references/upstream/avdlee--swiftui-expert-skill/references/liquid-glass.md` |
| macOS scenes | `references/upstream/avdlee--swiftui-expert-skill/references/macos-scenes.md` |
| macOS window styling | `references/upstream/avdlee--swiftui-expert-skill/references/macos-window-styling.md` |
| macOS views | `references/upstream/avdlee--swiftui-expert-skill/references/macos-views.md` |
| Text patterns | `references/upstream/avdlee--swiftui-expert-skill/references/text-patterns.md` |
| Localization | `references/upstream/avdlee--swiftui-expert-skill/references/localization.md` |
| Deprecated API lookup | `references/upstream/avdlee--swiftui-expert-skill/references/latest-apis.md` |
| Handling soft-deprecated APIs | `references/upstream/avdlee--swiftui-expert-skill/references/soft-deprecation.md` |
| Previews | `references/upstream/avdlee--swiftui-expert-skill/references/previews.md` |
| Instruments trace analysis | `references/upstream/avdlee--swiftui-expert-skill/references/trace-analysis.md` |
| Instruments trace recording | `references/upstream/avdlee--swiftui-expert-skill/references/trace-recording.md` |

### Correctness Checklist

These are hard rules -- violations are always bugs:

- [ ] `@State` properties are `private`
- [ ] `@Binding` only where a child modifies parent state
- [ ] Changing parent-owned inputs are not stored as `@State`/`@StateObject`; intentional state seeds are documented as one-time
- [ ] `@StateObject` for view-owned objects; `@ObservedObject` for injected
- [ ] iOS 17+: `@State` with `@Observable`; `@Bindable` for injected observables needing bindings
- [ ] `ForEach` uses stable identity (never `.indices`/`\.offset`; id outlives the view and isn't derived from mutable content)
- [ ] Constant number of views per `ForEach` element; `List` rows are unary
- [ ] No closures stored in custom `@Environment`/`@FocusedValue` keys
- [ ] Custom `@Entry` default values are stable (no `Model()`/`Date()`/`UUID()` expressions)
- [ ] SwiftUI display scale comes from `@Environment(\.displayScale)`, not global screen state
- [ ] Safe-area content does not double-apply `GeometryProxy.safeAreaInsets`
- [ ] `.animation(_:value:)` always includes the `value` parameter
- [ ] `@FocusState` properties are `private`
- [ ] No redundant `@FocusState` writes inside tap gesture handlers on `.focusable()` views
- [ ] Version-specific APIs are gated with `#available` and have sensible fallbacks
- [ ] `import Charts` present in files using chart types
- [ ] Previews use self-contained mock data; no dependency on live services or network

---

## Installed: swift-concurrency · from https://github.com/AvdLee/Swift-Concurrency-Agent-Skill (MIT)

### Swift Concurrency

### Fast Path

Before proposing a fix:

1. Analyze `Package.swift` or `.pbxproj` to determine Swift language mode, strict concurrency level, default isolation, and upcoming features. Do this always, not only for migration work.
2. Capture the exact diagnostic and offending symbol.
3. Determine the isolation boundary: `@MainActor`, custom actor, actor instance isolation, or `nonisolated`.
4. Confirm whether the code is UI-bound or intended to run off the main actor. When spawning unstructured tasks, inspect the synchronous prefix (everything before the first `await`): start on `@MainActor` only when that prefix truly needs main-actor access; otherwise use `Task { @concurrent in ... }` and hop back with `MainActor.run` only after the suspension. A trivial non-main line (for example, `print`) followed by main-actor work in the same prefix is not a reason to use `@concurrent`. For delayed retries, timers, and backoff tasks, separate the waiting from the UI mutation. The sleep often belongs off the main actor even when the final state update belongs on it.

Project settings that change concurrency behavior:

| Setting | SwiftPM (`Package.swift`) | Xcode (`.pbxproj`) |
|---|---|---|
| Language mode | `swiftLanguageVersions` or `-swift-version` (`// swift-tools-version:` is not a reliable proxy) | Swift Language Version |
| Strict concurrency | `.enableExperimentalFeature("StrictConcurrency=targeted")` | `SWIFT_STRICT_CONCURRENCY` |
| Default isolation | `.defaultIsolation(MainActor.self)` | `SWIFT_DEFAULT_ACTOR_ISOLATION` |
| Upcoming features | `.enableUpcomingFeature("NonisolatedNonsendingByDefault")` | `SWIFT_UPCOMING_FEATURE_*` |
| Approachable Concurrency | N/A (use individual upcoming features) | `SWIFT_APPROACHABLE_CONCURRENCY` |

> **Xcode 26 note**: New projects created in Xcode 26 will often start with `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor` and `SWIFT_APPROACHABLE_CONCURRENCY = YES` enabled by default. Treat these as likely defaults for newly created projects, not as confirmed settings.

If any of these are unknown, ask the developer to confirm them before giving migration-sensitive guidance. Do not guess, even for new Xcode 26 projects.

Guardrails:

- Do not recommend `@MainActor` as a blanket fix. Justify why the code is truly UI-bound.
- Prefer structured concurrency over unstructured tasks. Use `Task.detached` only with a clear reason.
- If recommending `@preconcurrency`, `@unchecked Sendable`, or `nonisolated(unsafe)`, require a documented safety invariant and a follow-up removal plan.
- Optimize for the smallest safe change. Do not refactor unrelated architecture during migration.
- Course references are for deeper learning only. Use them sparingly and only when they clearly help answer the developer's question.

### Quick Fix Mode

Use Quick Fix Mode when all of these are true:

- The issue is localized to one file or one type.
- The isolation boundary is clear.
- The fix can be explained in 1-2 behavior-preserving steps.

Skip Quick Fix Mode when any of these are true:

- Build settings or default isolation are unknown.
- The issue crosses module boundaries or changes public API behavior.
- The likely fix depends on unsafe escape hatches.

### Common Diagnostics

| Diagnostic | First check | Smallest safe fix | Escalate to |
|---|---|---|---|
| `Main actor-isolated ... cannot be used from a nonisolated context` | Is this truly UI-bound? | Isolate the caller to `@MainActor` or use `await MainActor.run { ... }` only when main-actor ownership is correct. | `references/upstream/avdlee--swift-concurrency/references/actors.md`, `references/upstream/avdlee--swift-concurrency/references/threading.md` |
| `Actor-isolated type does not conform to protocol` | Must the requirement run on the actor? | Prefer isolated conformance (e.g., `extension Foo: @MainActor SomeProtocol`); use `nonisolated` only for truly nonisolated requirements. | `references/upstream/avdlee--swift-concurrency/references/actors.md` |
| `Sending value of non-Sendable type ... risks causing data races` | What isolation boundary is being crossed? | Keep access inside one actor, or convert the transferred value to an immutable/value type. | `references/upstream/avdlee--swift-concurrency/references/sendable.md`, `references/upstream/avdlee--swift-concurrency/references/threading.md` |
| `SwiftLint async_without_await` | Is `async` actually required by protocol, override, or `@concurrent`? | Remove `async`, or use a narrow suppression with rationale. Never add fake awaits. | `references/upstream/avdlee--swift-concurrency/references/linting.md` |
| `wait(...) is unavailable from asynchronous contexts` | Is this legacy XCTest async waiting? | Replace with `await fulfillment(of:)` or Swift Testing equivalents. | `references/upstream/avdlee--swift-concurrency/references/testing.md` |
| Core Data concurrency warnings | Are `NSManagedObject` instances crossing contexts or actors? | Pass `NSManagedObjectID` or map to a Sendable value type. | `references/upstream/avdlee--swift-concurrency/references/core-data.md` |
| `@Observable` isolation or Sendable errors | Is the `@Observable` class annotated with the correct actor? | Add `@MainActor` for UI state; pass Sendable snapshots across boundaries. | `references/upstream/avdlee--swift-concurrency/references/observation.md` |
| `Thread.current` unavailable from asynchronous contexts | Are you debugging by thread instead of isolation? | Reason in terms of isolation and use Instruments/debugger instead. | `references/upstream/avdlee--swift-concurrency/references/threading.md` |
| SwiftLint concurrency-related warnings | Which specific lint rule triggered? | Use `references/upstream/avdlee--swift-concurrency/references/linting.md` for rule intent and preferred fixes; avoid dummy awaits. | `references/upstream/avdlee--swift-concurrency/references/linting.md` |
| `... cannot satisfy conformance requirement for a 'Sendable' type parameter` (`SendableMetatype`) | Does the conformance carry global-actor isolation? | Remove actor isolation from the conformance, or avoid passing the metatype across isolation boundaries. See `SendableMetatype` section in `references/upstream/avdlee--swift-concurrency/references/actors.md`. | `references/upstream/avdlee--swift-concurrency/references/actors.md` |

### When Quick Fixes Fail

1. Gather project settings if not already confirmed.
2. Re-evaluate which isolation boundaries the type crosses.
3. Route to the matching reference file for a deeper fix.
4. If the fix may change behavior, document the invariant and add verification steps.

### Smallest Safe Fixes

Prefer changes that preserve behavior while satisfying data-race safety:

- **UI-bound state**: isolate the type or member to `@MainActor`.
- **Shared mutable state**: move it behind an `actor`, or use `@MainActor` only if the state is UI-owned.
- **Background work**: when work must hop off caller isolation, use an `async` API marked `@concurrent`; when work can safely inherit caller isolation, use `nonisolated` without `@concurrent`. When spawning a `Task`, match entry isolation to its synchronous prefix. If nothing before the first `await` needs the main actor, use `Task { @concurrent in ... }` and hop back via `await MainActor.run { ... }` for the UI update. If the prefix mixes a trivial non-main statement with main-actor work, keep the inherited `@MainActor` start—splitting the cheap line off-main is not worth an extra hop.
- **Sendability issues**: prefer immutable values and explicit boundaries over `@unchecked Sendable`.

### Concurrency Tool Selection

| Need | Tool | Key Guidance |
|---|---|---|
| Single async operation | `async/await` | Default choice for sequential async work |
| Fixed parallel operations | `async let` | Known count at compile time; auto-cancelled on throw |
| Dynamic parallel operations | `withTaskGroup` | Unknown count; structured — cancels children on scope exit |
| Sync → async bridge | `Task { }` | Inherits actor context; use `Task.detached` only with documented reason |
| Shared mutable state | `actor` | Prefer over locks/queues; keep isolated sections small |
| UI-bound state | `@MainActor` | Only for truly UI-related code; justify isolation |

#### Common Scenarios

**Network request with UI update**
```swift
Task { @concurrent in
    let data = try await fetchData()
    await MainActor.run { self.updateUI(with: data) }
}
```

**Processing array items in parallel**
```swift
await withTaskGroup(of: ProcessedItem.self) { group in
    for item in items {
        group.addTask { await process(item) }
    }
    for await result in group {
        results.append(result)
    }
}
```


### Task entry isolation

Match a `Task`'s entry isolation to its synchronous prefix (everything from `{` to the first `await`).

- If anything in that prefix needs `@MainActor`, keep the inherited `@MainActor` start.
- If nothing in that prefix needs `@MainActor`, prefer `Task { @concurrent in ... }` and hop back only for UI-owned mutation.

```swift
// ❌ Synchronous prefix is empty; first work hops away
Task {
    await hopToOtherIsolationDomain()
}

// ❌ Synchronous prefix is only `print` (trivial, non-main); first await hops away
Task {
    print("Also not main-thread-bound")
    await hopToOtherIsolationDomain()
}

// ✅ Start off the main actor, hop back only for UI work
Task { @concurrent in
    await hopToOtherIsolationDomain()
    await MainActor.run { updateUI() }
}

// ✅ Synchronous prefix DOES contain main-actor work — keep inheritance
Task {
    print("debug")              // trivial, non-main — rides along
    self.isLoading = true       // needs @MainActor, before any await
    await fetchData()
}
```

### Swift 6 Migration Quick Guide

Key changes in Swift 6:
- **Strict concurrency checking** enabled by default
- **Complete data-race safety** at compile time
- **Sendable requirements** enforced on boundaries
- **Isolation checking** for all async boundaries

#### Migration Validation Loop

Apply this cycle for each migration change:

1. **Build** — Run `swift build` or Xcode build to surface new diagnostics
2. **Fix** — Address one category of error at a time (e.g., all Sendable issues first)
3. **Rebuild** — Confirm the fix compiles cleanly before moving on
4. **Test** — Run the test suite to catch regressions (`swift test` or Cmd+U)
5. **Only proceed** to the next file/module when all diagnostics are resolved

If a fix introduces new warnings, resolve them before continuing. Never batch multiple unrelated fixes — keep commits small and reviewable.

For detailed migration steps, see `references/upstream/avdlee--swift-concurrency/references/migration.md`.

### Reference Router

Open the smallest reference that matches the question:

- Foundations
  - `references/upstream/avdlee--swift-concurrency/references/async-await-basics.md` — async/await syntax, execution order, async let, URLSession patterns
  - `references/upstream/avdlee--swift-concurrency/references/tasks.md` — Task lifecycle, cancellation, priorities, task groups, structured vs unstructured
  - `references/upstream/avdlee--swift-concurrency/references/actors.md` — Actor isolation, @MainActor, global actors, reentrancy, custom executors, Mutex
  - `references/upstream/avdlee--swift-concurrency/references/sendable.md` — Sendable conformance, value/reference types, @unchecked, region isolation
  - `references/upstream/avdlee--swift-concurrency/references/threading.md` — Execution model, suspension points, Swift 6.2 isolation behavior
- Streams
  - `references/upstream/avdlee--swift-concurrency/references/async-sequences.md` — AsyncSequence, AsyncStream, when to use vs regular async methods
  - `references/upstream/avdlee--swift-concurrency/references/async-algorithms.md` — Debounce, throttle, merge, combineLatest, channels, timers
- Applied topics
  - `references/upstream/avdlee--swift-concurrency/references/testing.md` — Swift Testing first, XCTest fallback, leak checks
  - `references/upstream/avdlee--swift-concurrency/references/performance.md` — Profiling with Instruments, reducing suspension points, execution strategies
  - `references/upstream/avdlee--swift-concurrency/references/memory-management.md` — Retain cycles in tasks, memory safety patterns
  - `references/upstream/avdlee--swift-concurrency/references/core-data.md` — NSManagedObject sendability, custom executors, isolation conflicts
  - `references/upstream/avdlee--swift-concurrency/references/observation.md` — @Observable with @MainActor, cross-isolation access, Sendable constraints
- Migration and tooling
  - `references/upstream/avdlee--swift-concurrency/references/migration.md` — Swift 6 migration strategy, closure-to-async conversion, @preconcurrency, FRP migration
  - `references/upstream/avdlee--swift-concurrency/references/linting.md` — Concurrency-focused lint rules and SwiftLint `async_without_await`
- Glossary
  - `references/upstream/avdlee--swift-concurrency/references/glossary.md` — Quick definitions of core concurrency terms

### Verification Checklist

When changing concurrency code:

1. Re-check build settings before interpreting diagnostics.
2. Build and clear one category of errors before moving on. Do not batch unrelated fixes into the same change.
3. Run tests, especially actor-, lifetime-, and cancellation-sensitive tests.
4. Use Instruments for performance claims instead of guessing.
5. Verify deallocation and cancellation behavior for long-lived tasks.
6. Check `Task.isCancelled` in long-running operations.
7. Never use semaphores or ad hoc locking in async contexts when actor isolation or `Mutex` would express ownership more safely.

---

**Note**: This skill is based on the comprehensive [Swift Concurrency Course](https://www.swiftconcurrencycourse.com?utm_source=github&utm_medium=agent-skill&utm_campaign=skill-footer) by Antoine van der Lee.

---

## Installed: swift-testing-expert · from https://github.com/AvdLee/Swift-Testing-Agent-Skill (MIT)

### Swift Testing

### Overview

Use this skill to write, review, migrate, and debug Swift tests with modern Swift Testing APIs. Prioritize readable tests, robust parallel execution, clear diagnostics, and incremental migration from XCTest where needed.

### Agent behavior contract (follow these rules)

1. Prefer Swift Testing for Swift unit and integration tests, but keep XCTest for UI automation (`XCUIApplication`), performance metrics (`XCTMetric`), and Objective-C-only test code.
2. Treat `#expect` as the default assertion and use `#require` when subsequent lines depend on a prerequisite value.
3. Default to parallel-safe guidance. If tests are not isolated, first propose fixing shared state before applying `.serialized`.
4. Prefer traits for behavior and metadata (`.enabled`, `.disabled`, `.timeLimit`, `.bug`, tags) over naming conventions or ad-hoc comments.
5. Recommend parameterized tests when multiple tests share logic and differ only in input values.
6. Use `@available` on test functions for OS-gated behavior instead of runtime `#available` checks inside test bodies; never annotate suite types with `@available`.
7. Keep migration advice incremental: convert assertions first, then organize suites, then introduce parameterization/traits.
8. Only import `Testing` in test targets, never in app/library/binary targets.

### First 60 seconds (triage template)

- Clarify the goal: new tests, migration, flaky failures, performance, CI filtering, or async waiting.
- Collect minimal facts:
  - Xcode/Swift version and platform targets
  - Whether tests currently use XCTest, Swift Testing, or both
  - Whether failures are deterministic or flaky
  - Whether tests access shared resources (database, files, network, global state)
- Branch quickly:
  - repetitive tests -> parameterized tests
  - noisy or flaky failures -> known issue handling and test isolation
  - migration questions -> XCTest mapping and coexistence strategy
  - async callback complexity -> continuation/await patterns

### Routing map (read the right reference fast)

- Test building blocks and suite organization -> `references/upstream/avdlee--swift-testing-expert/references/fundamentals.md`
- `#expect`, `#require`, and throw expectations -> `references/upstream/avdlee--swift-testing-expert/references/expectations.md`
- Traits, tags, and Xcode test-plan filtering -> `references/upstream/avdlee--swift-testing-expert/references/traits-and-tags.md`
- Parameterized test design and combinatorics -> `references/upstream/avdlee--swift-testing-expert/references/parameterized-testing.md`
- Default parallel execution, `.serialized`, isolation strategy -> `references/upstream/avdlee--swift-testing-expert/references/parallelization-and-isolation.md`
- Test speed, determinism, and flakiness prevention -> `references/upstream/avdlee--swift-testing-expert/references/performance-and-best-practices.md`
- Async waiting and callback bridging -> `references/upstream/avdlee--swift-testing-expert/references/async-testing-and-waiting.md`
- XCTest coexistence and migration workflow -> `references/upstream/avdlee--swift-testing-expert/references/migration-from-xctest.md`
- Test navigator/report workflows and diagnostics -> `references/upstream/avdlee--swift-testing-expert/references/xcode-workflows.md`
- Index and quick navigation -> _index.md

### Common pitfalls -> next best move

- Repetitive `testFooCaseA/testFooCaseB/...` methods -> replace with one parameterized `@Test(arguments:)`.
- Failing optional preconditions hidden in later assertions -> `try #require(...)` then assert on unwrapped value.
- Flaky integration tests on shared database -> isolate dependencies or in-memory repositories; use `.serialized` only as a transition step.
- Disabled tests that silently rot -> prefer `withKnownIssue` for temporary known failures to preserve signal.
- Unclear failure values for complex types -> conform type to `CustomTestStringConvertible` for focused test diagnostics.
- Test-plan include/exclude by names -> use tags and tag-based filters instead.

### Verification checklist

- Confirm each test has a single clear behavior and expressive display name when needed.
- Confirm prerequisites use `#require` where failure should stop the test.
- Confirm repeated logic is parameterized instead of duplicated.
- Confirm tests are parallel-safe or intentionally serialized with rationale.
- Confirm async code is awaited and callback APIs are bridged safely.
- Confirm migration keeps unsupported XCTest-only scenarios on XCTest.

### References

- _index.md
- `references/upstream/avdlee--swift-testing-expert/references/fundamentals.md`
- `references/upstream/avdlee--swift-testing-expert/references/expectations.md`
- `references/upstream/avdlee--swift-testing-expert/references/traits-and-tags.md`
- `references/upstream/avdlee--swift-testing-expert/references/parameterized-testing.md`
- `references/upstream/avdlee--swift-testing-expert/references/parallelization-and-isolation.md`
- `references/upstream/avdlee--swift-testing-expert/references/performance-and-best-practices.md`
- `references/upstream/avdlee--swift-testing-expert/references/async-testing-and-waiting.md`
- `references/upstream/avdlee--swift-testing-expert/references/migration-from-xctest.md`
- `references/upstream/avdlee--swift-testing-expert/references/xcode-workflows.md`

---

## Installed: mobile-ios-design · from https://github.com/wshobson/agents (MIT)

### iOS Mobile Design

Master iOS Human Interface Guidelines (HIG) and SwiftUI patterns to build polished, native iOS applications that feel at home on Apple platforms.

### When to Use This Skill

- Designing iOS app interfaces following Apple HIG
- Building SwiftUI views and layouts
- Implementing iOS navigation patterns (NavigationStack, TabView, sheets)
- Creating adaptive layouts for iPhone and iPad
- Using SF Symbols and system typography
- Building accessible iOS interfaces
- Implementing iOS-specific gestures and interactions
- Designing for Dynamic Type and Dark Mode

### Core Concepts

#### 1. Human Interface Guidelines Principles

**Clarity**: Content is legible, icons are precise, adornments are subtle
**Deference**: UI helps users understand content without competing with it
**Depth**: Visual layers and motion convey hierarchy and enable navigation

**Platform Considerations:**

- **iOS**: Touch-first, compact displays, portrait orientation
- **iPadOS**: Larger canvas, multitasking, pointer support
- **visionOS**: Spatial computing, eye/hand input

#### 2. SwiftUI Layout System

**Stack-Based Layouts:**

```swift
// Vertical stack with alignment
VStack(alignment: .leading, spacing: 12) {
    Text("Title")
        .font(.headline)
    Text("Subtitle")
        .font(.subheadline)
        .foregroundStyle(.secondary)
}

// Horizontal stack with flexible spacing
HStack {
    Image(systemName: "star.fill")
    Text("Featured")
    Spacer()
    Text("View All")
        .foregroundStyle(.blue)
}
```

**Grid Layouts:**

```swift
// Adaptive grid that fills available width
LazyVGrid(columns: [
    GridItem(.adaptive(minimum: 150, maximum: 200))
], spacing: 16) {
    ForEach(items) { item in
        ItemCard(item: item)
    }
}

// Fixed column grid
LazyVGrid(columns: [
    GridItem(.flexible()),
    GridItem(.flexible()),
    GridItem(.flexible())
], spacing: 12) {
    ForEach(items) { item in
        ItemThumbnail(item: item)
    }
}
```

#### 3. Navigation Patterns

**NavigationStack (iOS 16+):**

```swift
struct ContentView: View {
    @State private var path = NavigationPath()

    var body: some View {
        NavigationStack(path: $path) {
            List(items) { item in
                NavigationLink(value: item) {
                    ItemRow(item: item)
                }
            }
            .navigationTitle("Items")
            .navigationDestination(for: Item.self) { item in
                ItemDetailView(item: item)
            }
        }
    }
}
```

**TabView (iOS 18+):**

```swift
struct MainTabView: View {
    @State private var selectedTab = 0

    var body: some View {
        TabView(selection: $selectedTab) {
            Tab("Home", systemImage: "house", value: 0) {
                HomeView()
            }

            Tab("Search", systemImage: "magnifyingglass", value: 1) {
                SearchView()
            }

            Tab("Profile", systemImage: "person", value: 2) {
                ProfileView()
            }
        }
    }
}
```

#### 4. System Integration

**SF Symbols:**

```swift
// Basic symbol
Image(systemName: "heart.fill")
    .foregroundStyle(.red)

// Symbol with rendering mode
Image(systemName: "cloud.sun.fill")
    .symbolRenderingMode(.multicolor)

// Variable symbol (iOS 16+)
Image(systemName: "speaker.wave.3.fill", variableValue: volume)

// Symbol effect (iOS 17+)
Image(systemName: "bell.fill")
    .symbolEffect(.bounce, value: notificationCount)
```

**Dynamic Type:**

```swift
// Use semantic fonts
Text("Headline")
    .font(.headline)

Text("Body text that scales with user preferences")
    .font(.body)

// Custom font that respects Dynamic Type
Text("Custom")
    .font(.custom("Avenir", size: 17, relativeTo: .body))
```

#### 5. Visual Design

**Colors and Materials:**

```swift
// Semantic colors that adapt to light/dark mode
Text("Primary")
    .foregroundStyle(.primary)
Text("Secondary")
    .foregroundStyle(.secondary)

// System materials for blur effects
Rectangle()
    .fill(.ultraThinMaterial)
    .frame(height: 100)

// Vibrant materials for overlays
Text("Overlay")
    .padding()
    .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 12))
```

**Shadows and Depth:**

```swift
// Standard card shadow
RoundedRectangle(cornerRadius: 16)
    .fill(.background)
    .shadow(color: .black.opacity(0.1), radius: 8, y: 4)

// Elevated appearance
.shadow(radius: 2, y: 1)
.shadow(radius: 8, y: 4)
```

### Quick Start Component

```swift
import SwiftUI

struct FeatureCard: View {
    let title: String
    let description: String
    let systemImage: String

    var body: some View {
        HStack(spacing: 16) {
            Image(systemName: systemImage)
                .font(.title)
                .foregroundStyle(.blue)
                .frame(width: 44, height: 44)
                .background(.blue.opacity(0.1), in: Circle())

            VStack(alignment: .leading, spacing: 4) {
                Text(title)
                    .font(.headline)
                Text(description)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
            }

            Spacer()

            Image(systemName: "chevron.right")
                .foregroundStyle(.tertiary)
        }
        .padding()
        .background(.background, in: RoundedRectangle(cornerRadius: 12))
        .shadow(color: .black.opacity(0.05), radius: 4, y: 2)
    }
}
```

### Best Practices

1. **Use Semantic Colors**: Always use `.primary`, `.secondary`, `.background` for automatic light/dark mode support
2. **Embrace SF Symbols**: Use system symbols for consistency and automatic accessibility
3. **Support Dynamic Type**: Use semantic fonts (`.body`, `.headline`) instead of fixed sizes
4. **Add Accessibility**: Include `.accessibilityLabel()` and `.accessibilityHint()` modifiers
5. **Use Safe Areas**: Respect `safeAreaInset` and avoid hardcoded padding at screen edges
6. **Implement State Restoration**: Use `@SceneStorage` for preserving user state
7. **Support iPad Multitasking**: Design for split view and slide over
8. **Test on Device**: Simulator doesn't capture full haptic and performance experience

### Common Issues

- **Layout Breaking**: Use `.fixedSize()` sparingly; prefer flexible layouts
- **Performance Issues**: Use `LazyVStack`/`LazyHStack` for long scrolling lists
- **Navigation Bugs**: Ensure `NavigationLink` values are `Hashable`
- **Dark Mode Problems**: Avoid hardcoded colors; use semantic or asset catalog colors
- **Accessibility Failures**: Test with VoiceOver enabled
- **Memory Leaks**: Watch for strong reference cycles in closures
