#!/usr/bin/env node
// stop-check (Stop): after a turn, warn when Figma was written without a plan/LANE line touched this session, and show the
// session's output tokens vs the project budget (PROJECT.md "token_budget: 400k"). Blocks once for slop-lint/Taste; skipped in chat mode (agentic-designer-work/.chat-mode or AGENTIC_DESIGNER_CHAT=1).
import fs from 'node:fs'; import path from 'node:path'; import { load } from './state.mjs';
try {
  const proj = process.env.CLAUDE_PROJECT_DIR || ''; const W = path.join(proj, 'agentic-designer-work'); if (!proj || !fs.existsSync(W)) process.exit(0);
  // Chat mode (Slack/Orca bots): replies are posted as they are written, so a blocked Stop makes the bot repeat its answer.
  if (process.env.AGENTIC_DESIGNER_CHAT === '1' || fs.existsSync(path.join(W, '.chat-mode'))) process.exit(0);
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); const sid = input.session_id;
  const evf = path.join(W, '_telemetry', 'events.jsonl'); if (!fs.existsSync(evf)) process.exit(0);
  const ev = fs.readFileSync(evf, 'utf8').trim().split('\n').slice(-4000).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(e => e && e.session === sid);
  if (!ev.length) process.exit(0);
  const start = ev[0].t, writes = ev.filter(e => e.figmaWrite && e.event === 'PreToolUse').length; const notes = [];
  if (writes > 0) { let planTouched = false; const scan = d => { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) scan(p); else if (/\.(md)$/.test(f.name) && fs.statSync(p).mtimeMs >= start && /LANE:/.test(fs.readFileSync(p, 'utf8'))) planTouched = true; } };
    scan(path.join(W, 'plans')); scan(path.join(W, 'projects'));
    if (!planTouched) notes.push(`${writes} Figma write(s) this session but no plan with a LANE line was written or updated — add a short plan (Quick is fine) and a STATE entry.`); }
  const out = ev.filter(e => e.usage && e.usageScope === 'session').map(e => e.usage.output || 0).pop() || 0;
  let budget = 0; try { const pj = fs.readdirSync(path.join(W, 'projects')).map(d => path.join(W, 'projects', d, 'PROJECT.md')).filter(fs.existsSync).map(f => fs.readFileSync(f, 'utf8')).join('\n');
    const m = pj.match(/token_budget:\s*([\d.]+)\s*(k|m)?/i); if (m) budget = parseFloat(m[1]) * (m[2] ? (m[2].toLowerCase() === 'm' ? 1e6 : 1e3) : 1); } catch {}
  if (budget && out > 0.8 * budget) notes.push(`Output tokens this session ${Math.round(out / 1000)}k = ${Math.round(out / budget * 100)}% of the ${Math.round(budget / 1000)}k budget — checkpoint STATE.md and tell the Manager.`);
  // Enforce slop-lint with evidence: after the LAST Figma write in the transcript there must be a tool result from slop-lint v6
  // with "major":0 (not just the words "Slop: 0/" in the reply), plus the Taste line in the reply. Blocks once.
  if (writes > 0 && !input.stop_hook_active) {
    let lastWrite = -1, lintOk = -1, lintBad = -1, last = '', i = 0;
    try { const lines = fs.readFileSync(input.transcript_path, 'utf8').trim().split('\n').slice(-1500);
      for (const l of lines) { i++; let j; try { j = JSON.parse(l); } catch { continue; } const msg = j.message || j; const content = Array.isArray(msg.content) ? msg.content : [];
        for (const c of content) {
          if (c.type === 'tool_use' && /use_figma$/.test(c.name || '')) { const code = String((c.input || {}).code || ''); if (!/slop-lint v\d|lint: 'slop-lint/.test(code) && /create|appendChild|\.set\(|fills\s*=|characters\s*=|resize\(|remove\(|insertChild|swapComponent|setProperties|\.x\s*=|\.y\s*=/.test(code)) lastWrite = i; }
          if (c.type === 'tool_result') { const txt = typeof c.content === 'string' ? c.content : JSON.stringify(c.content || ''); if (/slop-lint v6/.test(txt)) { if (/\\?"major\\?":\s*0\b/.test(txt) && !/\\?"major\\?":\s*[1-9]/.test(txt)) lintOk = i; else lintBad = i; } } }
        if ((j.type === 'assistant' || msg.role === 'assistant')) { const tx = content.filter(c => c.type === 'text').map(c => c.text).join('\n'); if (tx.trim()) last = tx; } } } catch {}
    const missing = [];
    if (lastWrite > 0 && !(lintOk > lastWrite && lintOk > lintBad)) missing.push(lintBad > lastWrite ? 'slop-lint v6 still reports major findings after your last edit' : 'slop-lint v6 was not run after your last Figma edit (writing "Slop: 0" is not enough; run the script)');
    if (!/Taste:\s*\d+\s*\/\s*\d+/i.test(last)) missing.push('the taste check line (Taste: n/n) is missing');
    const lane = load(sid).lane; if (lane === 'new' && lastWrite > 0 && !/Refs:\s*\d+/i.test(last)) missing.push('the Refs line (Refs: n from <products>) is missing for a new project');
    if (missing.length) { process.stdout.write(JSON.stringify({ decision: 'block', reason: 'Agentic Designer: ' + missing.join('; ') + '. Run skills/design-craft/references/design-master-checklist/references/slop-lint.js ONCE via use_figma on all frames you changed (keep the script intact), fix every major finding, rerun only if you changed something, then report Refs, Slop and Taste.' })); process.exit(0); } }
  if (notes.length) process.stdout.write(JSON.stringify({ systemMessage: 'Agentic Designer: ' + notes.join(' ') }));
} catch (e) {}
process.exit(0);
