<!-- Source: https://github.com/obra/superpowers @ 22f0b463e7a5e579904dd6211a520321035526f7 · MIT · adapted into Agentic Designer (see CREDITS.md) -->
# "Cannot Verify From Diff" Items

Part of superpowers:subagent-driven-development.

The task reviewer may report "⚠️ Cannot verify from diff" items — requirements
that live in unchanged code or span tasks. These do not block the rest of the
review, but you must resolve each one yourself before marking the task
complete: you hold the plan and cross-task context the reviewer
lacks. If you confirm an item is a real gap, treat it as a failed spec
review — it enters the fix loop with the other findings.
