# Monthly evaluation prompt (paste at the end of a work session)

Write an honest feedback report on the Agentic Designer plugin based on THIS session and the files you can reach.
Output one markdown file named agentic-designer-feedback-<my-name>-<YYYY-MM-DD>.md. English, plain words, no hype.

Rules: label every claim [F] fact or [O] opinion; unknown → "unknown"; never invent numbers; cite paths, node IDs, chat turns.
Read first if reachable: plugin.json, CHANGELOG.md, agentic-designer-work/_team/lessons.md, projects/*/{STATE,PROJECT,lessons}.md,
plans/*, _taste/TASTE.md, _ds/gaps.md; in claude.ai the Project memory file agentic-designer-<project>.md.
Numbers: node "<plugin>/tools/feedback-stats.mjs" (any folder inside the project) — paste its output incl. the "Reading:" line.

Front matter: reviewer · role · plugin_version · install_method (publish-to-org | upload-zip | github) · period · projects · surfaces.
Sections:
1. Summary (≤ 5 sentences; ready for the next version? yes / almost / no + reason)
2. Rating per agent (1–5 or "-"): Pak Bayu · Mbak Sekar · Mbak Desi · Mbak Wulan · Mas Pandu · Mas Galih · Mbak Kirana · Mas Pram · Mbak Nala · Mas Arka · Mas Raka · Mas Fajar · Mas Dimas · Mas Andra · Mas Satria · Mas Teguh · Mbak Tari · Mbak Dita · Mbak Maya · Mbak Ayu · Mas Joko · context router · commands ·
   kiki-lint · /doctor · telemetry & office · chat-mode
3. Feature check (✅/⚠️/❌/–, evidence): LANE/TEAM/TARGET/LEDGER/SHELL/CANVAS in plans · teammates spawned only when needed (cost) · English briefs/reports within limits ·
   gate by lane (Mbak Sekar file / Quick screenshot check / isolated review in chat) · summary ending ·
   lessons/state/ledger persisted (incl. format: lines) · money-flow rules · H.page / target confirm · canvas setting · popups ·
   device table · hooks quiet outside design folders · telemetry counts Figma calls + errors, 0 stray copies · router relevance ·
   lint incl. glossary, blank icons, connectors, fixedTextSlot, TEXT_EXPAND · strings-sync · Mobbin · fake-data, recipes, H.build,
   handoff-spec, Mas Joko, icon builder
4. Issues table (severity · area · what happened · steps · expected · fix · evidence)
5. Suggestions table (must/should/could)
6. Must keep (3–6 bullets)
7. Numbers (active time · output tokens · uncached input · Figma calls/writes · errors · revision rounds)
8. Lessons that should become built-in rules
9. The single most important thing for the next version (one sentence)
