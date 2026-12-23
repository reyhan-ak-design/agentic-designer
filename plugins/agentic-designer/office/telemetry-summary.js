#!/usr/bin/env node
// Summarize telemetry per session: ACTIVE minutes (gaps < 10 min), output tokens, uncached input, cache reads (shown apart),
// Figma writes, library skills read, and per-agent usage (forks tagged with their briefed role).
// Usage: node telemetry-summary.js [workspace-folder | agentic-designer-work folder]
const fs = require('fs'), path = require('path');
const root = require('../tools/find-root.cjs')(process.argv[2]);
const f = path.join(root, 'agentic-designer-work', '_telemetry', 'events.jsonl'); if (!fs.existsSync(f)) { console.log('No telemetry yet under', root); process.exit(0); }
console.log('Reading: ' + f);
const S = {};
for (const l of fs.readFileSync(f, 'utf8').split('\n').filter(Boolean)) { let e; try { e = JSON.parse(l); } catch { continue; }
  const s = (S[e.session] ||= { ts: [], agents: {}, tools: 0, writes: 0, lib: 0 }); s.ts.push(e.t);
  if (e.event === 'PreToolUse') s.tools++; if (e.figmaWrite) s.writes++; if (e.result === 'error') s.errors = (s.errors || 0) + 1; if (e.librarySkill) s.lib++;
  const who = e.role ? `${e.agent}:${e.role}` : e.agent;
  if (e.usage) { const a = (s.agents[who] ||= { input: 0, output: 0, cache_read: 0, cache_write: 0, runs: 0 });
    if (e.usageScope === 'session') { Object.assign(a, e.usage); a.runs = 1; } else { a.runs++; for (const k of ['input', 'output', 'cache_read', 'cache_write']) a[k] += e.usage[k] || 0; } } }
const k = n => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n));
for (const [id, s] of Object.entries(S)) { s.ts.sort((a, b) => a - b); let act = 0; for (let i = 1; i < s.ts.length; i++) { const g = s.ts[i] - s.ts[i - 1]; if (g < 6e5) act += g; }
  let out = 0, unc = 0, cr = 0; for (const u of Object.values(s.agents)) { out += u.output; unc += u.input + u.cache_write; cr += u.cache_read; }
  console.log(`\nSession ${String(id).slice(0, 8)} · ${new Date(s.ts[0]).toLocaleDateString()} · active ${Math.round(act / 6e4)} min · ${s.tools} tool calls · ${s.writes} Figma writes · ${s.errors || 0} errors · ${s.lib} library skills read`);
  console.log(`  output ${k(out)} · uncached input ${k(unc)} · cache reads ${k(cr)} (cheap, shown apart)`);
  for (const [a, u] of Object.entries(s.agents)) console.log(`  ${a.padEnd(20)} runs ${u.runs}  out ${k(u.output)}  uncached ${k(u.input + u.cache_write)}  cache ${k(u.cache_read)}`); }
