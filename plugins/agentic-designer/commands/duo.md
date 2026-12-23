---
description: Design a screen or flow for iPhone Duo (Apple's foldable iPhone) per the HIG — outer and inner displays, side bars, the fold, arrangement views, Split View
argument-hint: <screen, flow or Figma link> [poses: outer · inner · inner-wide · book · tabletop · split]
---
Make this ready for iPhone Duo: $ARGUMENTS

Apply the iPhone Duo pack (the router injects it; if it is not in context read `${CLAUDE_PLUGIN_ROOT}/knowledge/packs/iphone-duo.md` now).
1. Start from the existing iPhone design (running project) or a Reference Lock (new project). It is still iPhone: HIG patterns stay.
2. Two layouts cover every pose: compact for the outer display, regular for the inner. Build frames: `duo-outer` 466 × 678,
   `duo-inner` 669 × 951, `duo-inner-land` 951 × 669, plus `duo-book` or `duo-tabletop` only where folding matters (media, camera,
   reading, calls, long forms) and `duo-split` when the app is likely used beside another. Use the DS Duo shell when it exists.
3. Bars on the side where the HIG puts them (outer, inner wide, book, split), in the HIG order (Back/Close → Done → groups); every
   toolbar item has a symbol and a title; frequent and badged items keep priority; same relative positions across poses.
4. Inner display shows one more level of hierarchy side by side when the content has it (list + detail); state continuity between
   frames (same item, scroll, typed text). Nothing tappable or essential in the fold band; even grid columns.
5. Lint once (slop-lint), then Mbak Sekar against the lock. Write `specs/duo-<screen>.md` for Mas Dimas (size classes, which views
   become split/overlay arrangements, toolbar priorities, reserved regions to respect).
Reply in Indonesian: the frames, the key decisions, and what Mas Dimas must build.
