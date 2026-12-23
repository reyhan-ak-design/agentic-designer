#!/usr/bin/env node
// feedback-stats — privacy-safe numbers for the monthly feedback (no paths, no prompts): sessions, active minutes,
// output tokens, Figma writes, library skills suggested vs read, top skills/agents, tool errors.
//   node feedback-stats.mjs <workspace> [--days 30]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; const findRoot = createRequire(import.meta.url)('./find-root.cjs');
const ws = findRoot(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : undefined); const di = process.argv.indexOf('--days'); const days = di > 0 ? +process.argv[di + 1] : 30;
const f = path.join(ws, 'agentic-designer-work', '_telemetry', 'events.jsonl'); console.log('Reading: ' + f);
if (!fs.existsSync(f)) { console.log('no telemetry yet'); process.exit(0); }
const since = Date.now() - days * 864e5; const ev = fs.readFileSync(f, 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(e => e && e.t > since);
const bySes = {}; for (const e of ev) (bySes[e.session] ||= []).push(e.t);
let active = 0; for (const ts of Object.values(bySes)) { ts.sort((a, b) => a - b); for (let i = 1; i < ts.length; i++) { const g = ts[i] - ts[i - 1]; if (g < 10 * 60e3) active += g; } }
const cnt = (arr, k) => arr.reduce((m, x) => (m[x] = (m[x] || 0) + 1, m), k || {}); const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(' · ');
const out = ev.filter(e => e.usage && e.usageScope === 'session').reduce((s, e) => s + (e.usage.output || 0), 0);
const uncached = ev.filter(e => e.usage && e.usageScope === 'session').reduce((s, e) => s + (e.usage.input || 0) + (e.usage.cache_write || 0), 0);
const suggested = ev.filter(e => e.event === 'SkillSuggest').length, read = ev.filter(e => e.librarySkill).length;
console.log([`Period: last ${days} days`, `Sessions: ${Object.keys(bySes).length} · active time: ${Math.round(active / 60e3)} min`,
  `Output tokens: ${out.toLocaleString()} · uncached input: ${uncached.toLocaleString()} (cache reads excluded)`,
  `Figma calls: ${ev.filter(e => e.figma && e.event === 'PreToolUse').length} (writes ${ev.filter(e => e.figmaWrite).length}) · tool errors: ${ev.filter(e => e.result === 'error' || e.error).length}${(() => { const m = cnt(ev.filter(e => e.error).map(e => e.error.slice(0, 40))); const t = top(m); return t ? ' — ' + t : ''; })()}`,
  `Library skills: suggested ${suggested} times, read ${read} times — top: ${top(cnt(ev.filter(e => e.librarySkill).map(e => e.librarySkill))) || '-'}`,
  `Our skills: ${top(cnt(ev.filter(e => e.tool === 'Skill' && e.target).map(e => e.target))) || '-'}`,
  `Agents: ${top(cnt(ev.filter(e => e.event === 'SubagentStart').map(e => e.agent))) || '-'}`].join('\n'));
