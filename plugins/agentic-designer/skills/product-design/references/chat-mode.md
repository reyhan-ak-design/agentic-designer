<!-- merged from skill "chat-mode". Purpose:  -->

# Chat mode (claude.ai)

**Detect:** no `agentic-designer-work/` folder, no subagents, no hook context → you are in chat mode. Say so once in the first reply:
"Mode chat: sub-agen, hook, file workspace, dan kantor 3D tidak jalan — lessons dan state disimpan di memori Project."

## Memory instead of workspace files
Use the memory tool of this surface. One file per project in the Project memory, e.g. `agentic-designer-<project>.md`, with sections:
`## Lessons` (one line each: date · rule — because reason) · `## State` (task · frames done · next step · open items O1…) ·
`## Ledger` (prices, balances, fees, rates — the numbers every screen must match) · `## Shells` (Figma file → page → shell node IDs
that build reliably) · `## Taste` (verdicts the Manager gave). **Read it first** in every chat; **write** after every Manager
correction (Lessons appended: n is then real), every finished step (State), and every new number (Ledger).

## Popups
"Choice popup" = AskUserQuestion in Claude Code/Cowork, `ask_user_input_v0` in claude.ai. If neither exists, ask one short
question with lettered options in chat — never skip the step silently.

## Mbak Sekar in chat (isolated pass)
After a build: take the screenshot, then review it in a **separate step** that uses only the screenshot, `TASTE` lines, house
rules, and the rubric (`design-critique`) — ignore the plan text. Label it honestly: "Gate: isolated review (chat)".

## Lint in chat
`kiki-lint.js` runs through `use_figma` — it works in chat. Run it before every handoff and report the numbers.

## Library in chat
Hooks and subagents may not be available here. The core cards (`SKILL.md`) and their `references/` are the knowledge; read them by path.
