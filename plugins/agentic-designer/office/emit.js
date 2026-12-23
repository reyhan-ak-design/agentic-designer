#!/usr/bin/env node
// Agentic Designer — telemetry hook (benchmark). Reads the hook JSON from stdin and appends a compact event to
// <workspace>/agentic-designer-work/_telemetry/events.jsonl — used by the benchmark AND streamed live by the 3D office
// (office/bin/server.mjs). Logs agent, tool, skill/subagent target, file, errors, and token usage. Never blocks, never fails.
const fs = require('fs'), path = require('path'), os = require('os');
if (fs.existsSync(path.join(os.homedir(), '.agentic-office-off'))) process.exit(0);
let raw = '';
process.stdin.on('data', d => (raw += d));
process.stdin.on('end', () => {
  let e; try { e = JSON.parse(raw || '{}'); } catch { process.exit(0); }
  const home = os.homedir(); const rel = f => (f ? String(f).replace(process.env.CLAUDE_PROJECT_DIR || '\u0000', '.').replace(home, '~') : null);
  // Project root only (never the shell's cwd — a `cd` must not spread copies). Quiet unless the workspace exists.
  const root = process.env.CLAUDE_PROJECT_DIR || '';
  if (!root || !fs.existsSync(path.join(root, 'agentic-designer-work'))) process.exit(0);
  const teleDir = path.join(root, 'agentic-designer-work', '_telemetry');
  const mapFile = path.join(teleDir, 'agents-map.json');
  let map = {}; try { map = JSON.parse(fs.readFileSync(mapFile, 'utf8')); } catch {}
  const strip = s => (s || '').replace(/^agentic-designer:/, '');
  let agent = 'bayu';
  if (e.agent_id) agent = strip(e.agent_type) || map[e.agent_id] || 'subagent';
  if (e.hook_event_name === 'SubagentStart' && e.agent_id) { map[e.agent_id] = strip(e.agent_type) || map[e.agent_id] || 'subagent'; agent = map[e.agent_id]; }
  const ti = e.tool_input || {};
  const out = {
    t: Date.now(), session: e.session_id, event: e.hook_event_name, agent,
    tool: e.tool_name || null,
    target: strip(ti.subagent_type) || ti.skill || ti.name || null,
    role: ti.subagent_type === 'general-purpose' ? String(ti.description || '').slice(0, 40) : undefined,
    file: rel(ti.file_path || ti.path || null),
  };
  // library usage: a Read of library/**/SKILL.ref.md = a library skill actually used
  if (out.tool === 'Read' && /library[\\/].+SKILL\.ref\.md$/.test(ti.file_path || '')) out.librarySkill = (ti.file_path.match(/library[\\/]([^\\/]+[\\/][^\\/]+)/) || [])[1];
  // Figma MCP tools carry a server prefix that can be a hash (mcp__<hash>__use_figma) → match by suffix
  if (/__use_figma$/.test(out.tool || '')) { out.figma = true; const code = String(ti.code || '');
    if (e.hook_event_name === 'PreToolUse') out.figmaWrite = !/READ-ONLY/i.test(code.slice(0, 300)) && /create[A-Z]\w*\(|appendChild|insertChild|\.remove\(|swapComponent|detachInstance|setProperties|set\w*Async\(|\.(characters|fills|strokes|name|x|y|visible|opacity|cornerRadius|itemSpacing|layoutMode)\s*=|resize\(/.test(code); }
  // result of every tool call (PostToolUse): ok | error + short message — so failures are countable
  if (e.hook_event_name === 'PostToolUse' || e.hook_event_name === 'PostToolUseFailure') { const tr = e.tool_response; let err = null;
    if (e.hook_event_name === 'PostToolUseFailure') err = String(e.error || 'tool failed');
    else if (tr && typeof tr === 'object') { if (tr.is_error || tr.isError || tr.error) err = String(tr.error || (tr.content && tr.content[0] && tr.content[0].text) || 'tool error'); }
    else if (typeof tr === 'string' && /^(error|failed)|failed to parse sse|exceeds the \d+-byte limit|connection (lost|closed)/i.test(tr.slice(0, 300))) err = tr;
    out.result = err ? 'error' : 'ok'; if (err) out.error = err.replace(/\s+/g, ' ').slice(0, 160); }
  if (e.hook_event_name === 'Notification' && e.message) out.note = String(e.message).slice(0, 120);
  // Token usage from transcripts on Stop / SubagentStop (local parse, zero model cost)
  const tpath = e.hook_event_name === 'SubagentStop' ? (e.agent_transcript_path || e.transcript_path) : (e.hook_event_name === 'Stop' ? e.transcript_path : null);
  if (tpath && fs.existsSync(tpath)) {
    const seen = new Set(); const u = { input: 0, output: 0, cache_read: 0, cache_write: 0 };
    for (const line of fs.readFileSync(tpath, 'utf8').split('\n')) {
      if (!line.includes('"usage"')) continue;
      try {
        const j = JSON.parse(line); const m = j.message || {}; const id = m.id || j.uuid;
        if (!m.usage || seen.has(id)) continue; seen.add(id);
        u.input += m.usage.input_tokens || 0; u.output += m.usage.output_tokens || 0;
        u.cache_read += m.usage.cache_read_input_tokens || 0; u.cache_write += m.usage.cache_creation_input_tokens || 0;
      } catch {}
    }
    out.usage = u; out.usageScope = e.hook_event_name === 'Stop' ? 'session' : 'subagent';
  }
  try {
    fs.mkdirSync(teleDir, { recursive: true });
    fs.appendFileSync(path.join(teleDir, 'events.jsonl'), JSON.stringify(out) + '\n');
    if (e.hook_event_name === 'SubagentStart') fs.writeFileSync(mapFile, JSON.stringify(map));
  } catch {}
  process.exit(0);
});
