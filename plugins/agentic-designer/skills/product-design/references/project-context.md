<!-- merged from skill "project-context". Purpose:  -->

# Project Context & Learning Memory

## Files (in the workspace)
```
agentic-designer-work/
  _team/lessons.md          ← global rules learned from feedback (all projects)
  _team/taste-profile.md    ← Manager's approvals/rejections with reasons
  <project>/PROJECT.md      ← per-project context
  <project>/lessons.md      ← project-specific rules
knowledge/patterns/*.md     ← pattern library (written during research; see reference-research)
```

## PROJECT.md (create on first task; ≤ 60 lines)
Client/product · audience · platforms + frame sizes · DS file + brand mode · Style Pack · Domain Pack ·
key decisions (with date) · local components built · copy language/tone · open questions.

## Using memory (cheap)
- Bayu reads PROJECT.md, both lessons files, and taste-profile at task start, then passes **only the
  relevant lines** into each brief. Agents do not re-read the files themselves.
- Designers check `knowledge/patterns/` for an existing pattern note before any Mobbin search.

## Learning from the Manager
- Every correction the Manager gives → Bayu writes a candidate rule in the matching lessons file:
  `- [date] <rule> — because <reason> (source: <task>)`.
- Additive, clearly-scoped rules (a new do/don't, a preference) apply immediately and are listed in
  Bayu's next report under "Learned". Rules that change a core standard (checklist thresholds, agent
  roles, skill rules) are proposed in the report and applied only after the Manager says yes.
- Every pass → one line in taste-profile ("approved: <what> — liked <why>" if a reason is given).
  Every rejection → one line with the reason. Designers read the top 10 most recent lines.
- Merge duplicates; keep each file under ~100 lines by summarizing older entries.
