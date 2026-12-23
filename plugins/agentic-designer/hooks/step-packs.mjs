#!/usr/bin/env node
// step-packs (PostToolUse on use_figma): inject the Figma build pack once per session, right when Figma work starts, so the
// mechanics are present without being preloaded into every agent. Never blocks.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { load, save, readPack } from './state.mjs';
try {
  const root = process.env.CLAUDE_PLUGIN_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); const st = load(input.session_id); st.packs = st.packs || [];
  if (st.packs.includes('pack:figma-build')) process.exit(0);
  const t = readPack(root, 'figma-build'); if (!t) process.exit(0);
  st.packs.push('pack:figma-build'); save(input.session_id, st);
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: '=== FIGMA BUILD PACK (apply it for every Figma write in this session; already loaded, do not re-read) ===\n' + t } }));
} catch (e) {}
process.exit(0);
