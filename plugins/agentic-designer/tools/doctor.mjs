#!/usr/bin/env node
// doctor — local health check for Agentic Designer (no network, read-only). node doctor.mjs [workspace]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.resolve(here, '..'); const ws = createRequire(import.meta.url)('./find-root.cjs')(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : undefined);
console.log('Project root: ' + ws);
const rows = []; const ok = (name, pass, note = '') => rows.push({ check: name, status: pass === null ? 'INFO' : pass ? 'OK' : 'FIX', note });
const read = f => { try { return fs.readFileSync(f, 'utf8'); } catch { return null; } };
const pj = JSON.parse(read(path.join(root, '.claude-plugin', 'plugin.json')) || '{}');
ok('plugin version', !!pj.version, pj.version || 'plugin.json missing');
const major = Number(process.versions.node.split('.')[0]); ok('Node.js ≥ 18', major >= 18, process.versions.node);
ok('workspace', fs.existsSync(ws), ws);
const work = path.join(ws, 'agentic-designer-work'); ok('design workspace (agentic-designer-work/)', fs.existsSync(work), fs.existsSync(work) ? '' : 'not a design workspace yet — run /init here (hooks stay quiet until then)');
for (const f of ['_team/lessons.md', '_taste/TASTE.md']) ok(f, fs.existsSync(path.join(work, f)), fs.existsSync(path.join(work, f)) ? '' : 'run /init');
const settings = read(path.join(ws, '.claude', 'settings.json')) || ''; ok('Unsplash allowed (images.unsplash.com)', settings.includes('images.unsplash.com'), settings ? '' : 'copy workspace-template/.claude/settings.json');
const demoDs = path.join(root, 'skills', 'design-system', 'references', 'ds-knowledge', 'data', 'ds-resolved.json');
if (fs.existsSync(demoDs)) { const d = JSON.parse(read(demoDs)); ok('bundled demo DS', true, `${Object.keys(d.brands).join(', ')} · ${d.source || ''}`); }
else { const own = fs.existsSync(path.join(work, '_ds')); ok('design system data', own || null, own ? '_ds/ present' : 'no DS stored yet — use /add-ds (or a demo DS)'); }
const own = path.join(work, '_ds'); if (fs.existsSync(own)) ok('your stored DSs', true, fs.readdirSync(own).filter(x => !x.startsWith('_') && !x.endsWith('.md')).join(', ') || '_ds/ (empty)');
const ev = path.join(work, '_telemetry', 'events.jsonl'); if (fs.existsSync(ev)) { const lines = read(ev).trim().split('\n'); const errs = lines.filter(l => l.includes('"error"')).length; ok('telemetry', true, `${lines.length} events, ${errs} tool errors logged`); } else ok('telemetry', null, 'no events yet');
const state = path.join(work, '_team', 'state.md'); if (fs.existsSync(state)) ok('resume point', null, '_team/state.md exists — /resume continues it');
// stray telemetry copies (older versions wrote into whatever folder the shell was in)
const strays = []; const walk = (d, depth) => { if (depth > 6) return; let es; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
  for (const e of es) { if (!e.isDirectory() || e.name === 'node_modules' || e.name === '.git') continue; const p = path.join(d, e.name);
    if (e.name === 'agentic-designer-work' && p !== work) { strays.push(p); continue; } walk(p, depth + 1); } };
walk(ws, 0);
if (strays.length && process.argv.includes('--fix')) { for (const p of strays) fs.rmSync(path.join(p, '_telemetry'), { recursive: true, force: true }); for (const p of strays) { try { if (!fs.readdirSync(p).length) fs.rmdirSync(p); } catch {} } }
ok('stray telemetry copies', strays.length === 0 || process.argv.includes('--fix'), strays.length ? `${strays.length} found${process.argv.includes('--fix') ? ' → removed _telemetry from them' : ' — run with --fix (they can hold local paths; never ship them)'}: ${strays.slice(0, 3).map(p => path.relative(ws, p)).join(', ')}` : 'none');
ok('skills', fs.existsSync(path.join(root, 'skills', 'design-craft', 'SKILL.md')) || null, `${fs.readdirSync(path.join(root, 'skills')).filter(d => fs.existsSync(path.join(root, 'skills', d, 'SKILL.md'))).length} core skills, ${fs.readdirSync(path.join(root, 'agents')).length} agents (preloaded, no skill search)`);
ok('Figma MCP', null, 'check in Claude: /mcp → figma connected · Full seat needed for edits');
ok('Mobbin connector', null, 'optional but recommended for references: Settings → Connectors → Mobbin (needs a Mobbin account). Bayu says "no Mobbin" in plans when absent');
const w = Math.max(...rows.map(r => r.check.length)); console.log(rows.map(r => `${r.status.padEnd(4)} ${r.check.padEnd(w)}  ${r.note}`).join('\n'));
process.exit(rows.some(r => r.status === 'FIX') ? 1 : 0);
