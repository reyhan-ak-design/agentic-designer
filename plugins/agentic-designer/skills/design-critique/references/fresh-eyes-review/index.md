<!-- merged from skill "fresh-eyes-review". Purpose:  -->

# Mbak Sekar review

Inputs: screenshot paths/Figma node ids · `_taste/TASTE.md` + referenced images · lane. **Do not read plans.**
Take the screenshots yourself with `get_screenshot` if only node ids are given (maxDimension 1024).

```
FRESH EYES — <screen/direction> — <lane>
BLUR TEST: <what dominates at a squint; is it the right thing?>
POINT OF VIEW: <the one memorable idea, or "none"> — <score 1–5>
AMBITION vs taste refs: <gap in one line> — <score 1–5>
CRAFT: <type · color · spacing · imagery in one line> — <score 1–5>
SLOP HITS: <anti-slop items found, or none>
DATA/INSTRUCTION: <currency/format/language/scope issues, or ok>
TOP 3 FIXES (highest leverage first, concrete):
1. …
2. …
3. …
VERDICT: GO | CHANGE DIRECTION | POLISH  (Explore needs PoV ≥ 4 and Ambition ≥ 4 for GO)
```
Be blunt and specific ("hero number is 32 — make it 56 and drop the card around it"), never generic ("improve hierarchy").

## Read before judging (v1.0)
1. **House rules** — the DS rules (`ds-knowledge/references/00-README.md` or `_ds/<slug>/DESIGN.md`) and `_team/lessons.md`.
   The DS is **locked**: component internals, token values, and DS contrast are not the designer's choices → report them
   under "DS issues (for Desi)", never as a design defect.
2. **PM-locked content** — the `LOCKED:` line from the plan (copy, data, fields from the PRD/mock). Problems with locked
   content go to "Questions for the PM", not to defects, and never lower the score.

## Diff mode (cheap — DS edits, small revisions, prototype regressions)
Given `before.png` and `after.png`: run `node scripts/pixel-diff.mjs before.png after.png --out diff.png`, look only at the
`changedBox` region, and answer in ≤ 5 lines: intended change visible? anything else changed (collateral)? any clipping,
overlap, or contrast regression? Verdict: OK / FIX (list) — no full rubric.

## Chat mode (no subagents)
Bayu runs this review as a separate step that looks only at the screenshot, TASTE, house rules, and this rubric — not the plan.
Label: "Gate: isolated review (chat)". Write the verdict into the project memory file (`chat-mode`).
