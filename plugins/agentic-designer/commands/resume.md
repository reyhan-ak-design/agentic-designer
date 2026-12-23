---
description: Continue an interrupted task (account limit, disconnect, compaction) from the project's saved state
argument-hint: "[project]"
---
Read `agentic-designer-work/_team/state.md` (index) → pick the project ($ARGUMENTS, else the most recent; ask with a popup if two
are recent) → read `projects/<slug>/STATE.md` and the plan it points to. Verify on the canvas what exists (one read script for the
listed frame ids, with `H.page()`), never rebuild finished sections (builders are idempotent; DS edits use `D.lastStep`), continue
from "next step", keep STATE.md current, and say in ≤ 3 lines where you resumed.
