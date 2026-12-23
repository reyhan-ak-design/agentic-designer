#!/usr/bin/env node
// Verifies every `references/...`, `../<skill>/...`, `${CLAUDE_PLUGIN_ROOT}/...` path cited in SKILL.md cards and agent files exists.
import fs from 'node:fs'; import path from 'node:path';
const P = path.resolve(process.argv[2] || '.'); const bad = [];
const exists = p => { if (!p.includes('*')) return fs.existsSync(p); const dir = path.dirname(p), pat = new RegExp('^' + path.basename(p).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'); return fs.existsSync(dir) && fs.readdirSync(dir).some(f => pat.test(f)); };
const files = [...fs.readdirSync(path.join(P, 'skills')).map(s => path.join(P, 'skills', s, 'SKILL.md')).filter(fs.existsSync), ...fs.readdirSync(path.join(P, 'agents')).map(a => path.join(P, 'agents', a))];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8'); const base = path.dirname(f);
  for (const row of t.split('\n')) {
    let prefixDir = null;
    for (const m of row.matchAll(/`([^`\s]+)`/g)) {
      let p = m[1].replace(/[),.;:]+$/, '');
      if (p.startsWith('${CLAUDE_PLUGIN_ROOT}/')) p = path.join(P, p.slice(22)); else if (/^(references|\.\.\/)/.test(p)) p = path.resolve(base, p);
      else if (prefixDir && /^[a-z0-9-]+--[a-z0-9*-]+\/?$/.test(p)) p = path.join(prefixDir, p); else continue;
      if (/references\/upstream\//.test(p)) prefixDir = p.replace(/(references\/upstream)\/.*/, '$1');
      p = p.split(' ')[0];
      if (!exists(p.replace(/\/$/, ''))) bad.push(path.relative(P, f) + ' → ' + path.relative(P, p));
    }
  }
}
console.log(bad.length ? bad.join('\n') : 'all references resolve'); process.exit(bad.length ? 1 : 0);
