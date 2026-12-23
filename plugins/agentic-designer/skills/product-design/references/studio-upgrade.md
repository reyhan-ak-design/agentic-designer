<!-- merged from skill "studio-upgrade". Purpose:  -->

# Studio upgrade (self-improvement, human-approved)

## When
- The Manager corrects the same thing twice, a Mbak Sekar / lint finding repeats across 2+ screens, or the Manager asks.

## 1. Propose (never edit silently)
Write `agentic-designer-work/_team/proposals/<date>-<slug>.md`:
```
UPGRADE — <slug> · evidence: <screens/feedback, dates>
Why: <the repeated problem in one line>
Change: <file> → <exact new/changed lines>   (one block per file; keep diffs small)
Test: <how we'll know it worked — e.g. lint catches X on frame Y; next Explore run avoids trope Z>
Risk: <what could get worse>
```
Show the Manager a 3-line summary in chat and ask **one** question: apply?

## 2. Apply (only after "yes")
- Repo path: read `agentic-designer-work/_team/config.md` (`repo: D:\agentic-designer-marketplace`). Missing → ask once and save it.
- Edit files **in the repo**, never in the installed plugin cache (`~/.claude/plugins/…`).
- Bump the patch version in `plugins/agentic-designer/.claude-plugin/plugin.json`, add a CHANGELOG entry, update the
  README "Versi saat ini" line. Run the relevant check (`node --check`, lint on a test frame) before finishing.
- Record the rule in `_team/lessons.md` with a pointer to the skill line that now enforces it.

## 3. Ship
Tell the Manager exactly: commit + push (GitHub Desktop or `git add -A && git commit -m "vX.Y.Z" && git push`), then
`claude plugin marketplace update agentic-designer-marketplace` and
`claude plugin update agentic-designer@agentic-designer-marketplace --scope project`, then restart.

## Rules
- Prefer changing **one** skill line or lint rule over adding new skills; delete rules that stopped earning their keep.
- Never weaken accessibility, the no-notes-on-canvas rule, or scope/budget rules via self-upgrade.
- Optional helper: Anthropic's free **skill-creator** skill (anthropics/skills) can evaluate a changed skill — use it if installed.

## Normalize lessons (every /upgrade run)
Rewrite lesson lines that use other styles into `- YYYY-MM-DD · rule — because reason` (keep `format:` / `glossary:` prefixes),
in `_team/lessons.md` and every `projects/*/lessons.md`, after showing the Manager the diff count. Never change the meaning.
