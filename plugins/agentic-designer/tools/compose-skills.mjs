#!/usr/bin/env node
// Builds every skills/<name>/SKILL.md from tools/skill-src/<name>.core.md + the full text of the skills listed in compose.json.
// Result: all rules live inside the preloaded skill itself (agents never have to go and read a reference).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const P = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const SRC = path.join(P, 'tools/skill-src');
const spec = JSON.parse(fs.readFileSync(path.join(SRC, 'compose.json'), 'utf8')); const report = [];
const clean = (t) => { t = t.replace(/^---\n[\s\S]*?\n---\n?/, ''); let fence = false; return t.split('\n').map(l => { if (/^\s*(```|~~~)/.test(l)) fence = !fence; if (!fence && /^#{1,5} /.test(l)) return '#' + (l.startsWith('# ') ? '#' : '') + l; return l; }).join('\n').replace(/<!--[\s\S]*?-->\n?/g, '').replace(/\n{3,}/g, '\n\n').trim(); };
for (const [name, list] of Object.entries(spec)) {
  if (name.startsWith('_')) continue;
  const dir = path.join(P, 'skills', name); fs.mkdirSync(dir, { recursive: true });
  let core = fs.readFileSync(path.join(SRC, name + '.core.md'), 'utf8');
  core = core.replace(/\n## References[^\n]*\n[\s\S]*$/, '\n').replace(/\n## Tools and data[\s\S]*$/, '\n');
  const parts = [core.trimEnd()]; const toc = [];
  for (const item of list) {
    const abs = item.startsWith('@') ? path.join(P, 'skills', item.slice(1)) : path.resolve(dir, item);
    if (!fs.existsSync(abs)) { console.error('missing', name, item); process.exit(1); }
    const raw = fs.readFileSync(abs, 'utf8'); const src = (raw.match(/Source:\s*([^·\n]+?)\s*·\s*([\w.-]+)/) || []); const merged = (raw.match(/merged from skill "([^"]+)"/) || [])[1];
    const label = path.basename(path.dirname(abs)) === 'references' || path.basename(abs) !== 'index.md' ? path.basename(abs, '.md') : path.basename(path.dirname(abs));
    let body = clean(raw);
    // make relative links resolve from SKILL.md
    const from = path.dirname(abs);
    body = body.replace(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g, (m, rel) => { const target = path.resolve(from, rel); return '](' + path.relative(dir, target).split(path.sep).join('/') + ')'; });
    // backtick paths written relative to the source file: point them at the real file, or make them plain text
    body = body.replace(/`((?:references|scripts|\.\.)\/[^`\s]+)`/g, (m, rel) => { const clean = rel.replace(/[),.;:]+$/, ''); const target = path.resolve(from, clean); if (fs.existsSync(target.replace(/\/$/, ''))) { const r = path.relative(dir, target).split(path.sep).join('/'); return '`' + (r.startsWith('.') ? r : r) + '`'; } return path.basename(clean); });
    const title = (merged || label).replace(/^[a-z0-9]+--/, '');
    const origin = src[1] ? ` · from ${src[1].trim().replace(/ @ .*/, '')} (${src[2]})` : '';
    toc.push(title); parts.push(`\n---\n\n## Installed: ${title}${origin}\n\n${body}`);
  }
  if (toc.length) parts.splice(1, 0, `\n> Installed in full below (preloaded, nothing to look up): ${toc.join(' · ')}.`);
  const out = parts.join('\n') + '\n'; fs.writeFileSync(path.join(dir, 'SKILL.md'), out); report.push([name, Math.round(out.length / 4)]);
}
for (const [n, t] of report.sort((a, b) => b[1] - a[1])) console.log(String(t).padStart(6), n);
// Research library index: everything downloaded and distilled, and where it is used in production (cards, packs, lint).
{
  const L = ['# Research library', '', 'Not preloaded. Used by /upgrade (new rules and lint checks), audits, and when writing packs.',
    'Production knowledge lives in the skill cards (preloaded), `knowledge/packs/` (injected by hooks at the step that needs them)',
    'and the lints (`slop-lint.js`, `render-audit.mjs`, `motion-lint.mjs`, `illus-lint.mjs`).', '', '## Distilled research', ''];
  for (const f of fs.readdirSync(path.join(P, 'knowledge/library/research')).sort()) L.push(`- \`knowledge/library/research/${f}\``);
  L.push('', '## Upstream sources by skill (licenses in CREDITS.md)', '');
  for (const s of fs.readdirSync(path.join(P, 'skills')).sort()) { const u = path.join(P, 'skills', s, 'references/upstream'); if (!fs.existsSync(u)) continue;
    L.push(`- **${s}:** ` + fs.readdirSync(u).sort().map(d => '`' + d + '`').join(', ')); }
  fs.writeFileSync(path.join(P, 'knowledge/library/INDEX.md'), L.join('\n') + '\n');
}
