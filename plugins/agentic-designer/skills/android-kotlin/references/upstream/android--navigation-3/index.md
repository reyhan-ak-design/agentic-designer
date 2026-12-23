<!-- Source: https://github.com/android/skills @ 34c494c (2026-12-04) · Apache-2.0 · Google LLC · adapted into Agentic Designer (see CREDITS.md); deep reference paths flattened (a/b.md -> a__b.md) -->

---
name: navigation-3
description: Learn how to install and migrate to Jetpack Navigation 3, and how to
  implement features and patterns such as deep links, multiple backstacks, scenes
  (dialogs, bottom sheets, list-detail, two-pane, supporting pane), conditional navigation
  (such as logged-in navigation versus anonymous), returning results from flows, integration
  with Hilt, ViewModel, Kotlin, and view interoperability.
license: Complete terms in LICENSE.txt
metadata:
  author: Google LLC
  last-updated: '2026-12-01'
  keywords:
  - recipe
  - Android
  - Navigation 2
  - Navigation 3
  - migration
  - Compose
  - guide
  - dependencies
  - NavKey
  - NavHost
  - NavDisplay
  - BottomSheet
  - list-detail
  - scenes
  - two-pane
  - supporting pane
  - multiple backstacks
  - dialog
  - Hilt
  - ViewModel
  - View interop
  - DeepLinkSerializer
  - DeepLinkMatcher
  - DeepLinkKey
  - SceneDecorator
  - NavEntryDecorator.
---

*** ** * ** ***

## Migration guide

- *[Navigation 2 to Navigation 3 migration guide](references/android__guide__navigation__navigation-3__migration-guide.md)*: Step-by-step guide to migrate an Android application from Navigation 2 to Navigation 3, covering dependency updates, route changes, state management, and UI component replacements.

### Requirements

- *[Guide: Migrate to type-safe navigation in Compose](references/android__guide__navigation__type-safe-destinations.md)* : Step-by-step guide to migrating an Android application from string-based navigation to **Type-Safe Navigation** in Jetpack Compose using Jetpack Navigation 2.

## Developer documentation

- *[Navigation 3](references/android__guide__navigation__navigation-3__index.md)*. Search documentation for more information on basics, saving and managing navigation state, modularizing navigation code, creating custom layouts using Scenes, animating between destinations, or applying logic or wrappers to destinations.

## Recipes

Code examples showcasing common patterns.

### Basic API usage

- *[Basic](references/android__guide__navigation__navigation-3__recipes__basic.md)*: Shows most basic API usage.
- *[Saveable back stack](references/android__guide__navigation__navigation-3__recipes__basicsaveable.md)*: Shows basic API usage with a persistent back stack.
- *[Entry provider DSL](references/android__guide__navigation__navigation-3__recipes__basicdsl.md)*: Shows basic API usage using the entryProvider DSL.
- *[Basic Parcelable](references/android__guide__navigation__navigation-3__recipes__basicparcelable.md)*: Shows how to use Parcelable with Navigation 3 arguments.

### Common UI

- *[Common UI](references/android__guide__navigation__navigation-3__recipes__common-ui.md)*: Demonstrates how to implement a common navigation UI pattern with a bottom navigation bar and multiple back stacks, where each tab in the navigation bar has its own navigation history.

### Deep links

- *[Static URI](references/android__guide__navigation__navigation-3__recipes__deeplinks-staticuri.md)*: Shows how to handle simple static URI deep links.
- *[URI with Arguments](references/android__guide__navigation__navigation-3__recipes__deeplinks-uriarguments.md)*: Shows how to parse path and query arguments from a deep link.
- *[Synthetic BackStack](references/android__guide__navigation__navigation-3__recipes__deeplinks-syntheticbackstack.md)*: Shows how to handle deep links with a synthetic back stack.
- *[Custom Matcher](references/android__guide__navigation__navigation-3__recipes__deeplinks-custommatcher.md)*: Shows how to implement custom deep link matching logic.
- *[Custom Serializer](references/android__guide__navigation__navigation-3__recipes__deeplinks-serializer.md)*: Shows how to use a custom DeepLinkSerializer with Kotlinx Serialization to parse non-primitive deep link arguments.
- *[Composite Filter](references/android__guide__navigation__navigation-3__recipes__deeplinks-compositefilter.md)*: Shows how to combine multiple DeepLinkMatcher.Filter instances using infix operator functions.
- *[DeepLinkKey](references/android__guide__navigation__navigation-3__recipes__deeplinks-deeplinkkey.md)*: Shows how to associate deep link URI pattern templates with navigation keys using a DeepLinkKey interface.

### Scenes

#### Use built-in Scenes

- *[Dialog](references/android__guide__navigation__navigation-3__recipes__dialog.md)*: Shows how to create a Dialog.

#### Create custom Scenes

- *[BottomSheet](references/android__guide__navigation__navigation-3__recipes__bottomsheet.md)*: Shows how to create a BottomSheet destination.
- *[List-Detail Scene](references/android__guide__navigation__navigation-3__recipes__scenes-listdetail.md)*: Demonstrates how to implement adaptive list-detail layouts using the Navigation 3 Scenes API.
- *[Two pane Scene](references/android__guide__navigation__navigation-3__recipes__scenes-twopane.md)*: Demonstrates how to implement adaptive two-pane layouts using the Navigation 3 Scenes API.

#### Scene decorators

- *[Responsive Navigation Scene Decorator](references/android__guide__navigation__navigation-3__recipes__navscenedecorator.md)*: Shows how to use NavigationSceneDecorator to implement responsive navigation UI.
- *[Dialog Scene Decorator](references/android__guide__navigation__navigation-3__recipes__dialogscenedecorator.md)*: Shows how to use DialogSceneDecorator in Jetpack Compose.

### Material Adaptive

- *[Material List-Detail](references/android__guide__navigation__navigation-3__recipes__material-listdetail.md)*: Demonstrates how to implement an adaptive list-detail layout using Material 3 Adaptive.
- *[Material Supporting Pane](references/android__guide__navigation__navigation-3__recipes__material-supportingpane.md)*: Demonstrates how to implement an adaptive supporting pane layout using Material 3 Adaptive.

### Animations

- *[Animations](references/android__guide__navigation__navigation-3__recipes__animations.md)*: Shows how to override the default animations for all destinations and a single destination.
- *[Conditional Transitions](references/android__guide__navigation__navigation-3__recipes__conditional-transitions.md)*: Shows how to implement conditional transition animations.

### Common back stack behavior

- *[Multiple back stacks](references/android__guide__navigation__navigation-3__recipes__multiple-backstacks.md)*: Shows how to create multiple top level routes, each with its own back stack. Top level routes are displayed in a navigation bar allowing users to switch between them. State is retained for each top level route, and the navigation state persists config changes and process death.
- *[Retain](references/android__guide__navigation__navigation-3__recipes__retain.md)*: Shows how to retain values for items on the back stack and implement a custom NavEntryDecorator.

### Conditional navigation

- *[Conditional navigation](references/android__guide__navigation__navigation-3__recipes__conditional.md)*: Switch to a different navigation flow when a condition is met. For example, for authentication or first-time user onboarding.

### Lifecycle

- *[Lifecycle Owner](references/android__guide__navigation__navigation-3__recipes__lifecycle-owner.md)*: Shows how to use and observe Lifecycle in Navigation 3.

### Architecture

- *[Modularized navigation code (Hilt)](references/android__guide__navigation__navigation-3__recipes__modular-hilt.md)*: Demonstrates how to decouple navigation code into separate modules using Hilt or Dagger for DI.
- *[Modularized navigation code (Koin)](references/android__guide__navigation__navigation-3__recipes__modular-koin.md)*: Demonstrates how to decouple navigation code into separate modules using Koin for DI.
- *[Dynamic Feature Module](references/android__guide__navigation__navigation-3__recipes__dynamicfeature.md)*: Demonstrates how to implement navigation to dynamic feature modules using Play Feature Delivery.

### Working with ViewModel

#### Passing navigation arguments

- *[Basic ViewModel](references/android__guide__navigation__navigation-3__recipes__passingarguments.md)* : Navigation arguments are passed to a `ViewModel` constructed using `viewModel()`

#### Sharing ViewModels

- *[Shared ViewModel](references/android__guide__navigation__navigation-3__recipes__sharedviewmodel.md)* : Shows how to share a `ViewModel` between different screens using a custom `NavEntryDecorator`.

### Returning results

- *[Returning Results as Events](references/android__guide__navigation__navigation-3__recipes__results-event.md)* : Returning results as events to content in another `NavEntry`
- *[Returning Results as State](references/android__guide__navigation__navigation-3__recipes__results-state.md)* : Returning results as state stored in a `CompositionLocal`
- *[Returning Results as Serializable State](references/android__guide__navigation__navigation-3__recipes__results-serializable.md)*: Returning results as serializable state that survives configuration changes and process death.

### Interoperability

- *[Fragment and View Interop](references/android__guide__navigation__navigation-3__recipes__interop.md)* : Shows how to use `AndroidFragment` and `AndroidView` within a Navigation 3 application.
