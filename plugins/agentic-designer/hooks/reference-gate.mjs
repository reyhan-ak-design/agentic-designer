#!/usr/bin/env node
// reference-gate (PreToolUse on use_figma): on a NEW project (router lane "new"), the first script that creates frames or
// layers is denied until a Reference Lock exists (_refs/<project>/lock.md with Lead, links and traits). Reads, lint runs and
// edits on running projects or clones are never blocked. Fails open on any error.
import fs from 'node:fs'; import { load, findLock } from './state.mjs';
try {
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); const st = load(input.session_id);
  if (st.lane !== 'new') process.exit(0);
  const code = String((input.tool_input || {}).code || '');
  if (/slop-lint|kiki-lint/.test(code) || !/figma\.create(Frame|AutoLayout|Component|Rectangle|Text|Ellipse|Vector|Section)\b|\.createInstance\(|\.clone\(\)/.test(code)) process.exit(0);
  const proj = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  if (findLock(proj, Date.now() - 7 * 864e5)) process.exit(0);
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny',
    permissionDecisionReason: 'Agentic Designer: new project without a Reference Lock. Run the Reference Hunt (pack injected at the start of this task): look at 8–12 real screens from at least 3 products (Mobbin, Refero, Awwwards or other galleries; the Manager\'s named style first), pick one direction, and write agentic-designer-work/_refs/<project>/lock.md with a "Lead:" line, reference links and a "Traits to keep" list. Then build. If the Manager said to skip references, ask him to confirm "tanpa referensi".' } }));
} catch (e) {}
process.exit(0);
