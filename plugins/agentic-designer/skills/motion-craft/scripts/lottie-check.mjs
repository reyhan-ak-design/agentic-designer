#!/usr/bin/env node
// lottie-check.mjs — validates a Lottie (Bodymovin) JSON for UI use: structure, frame rate, duration, size, easing, bounds.
// Usage: node lottie-check.mjs <file.json> [--json] [--max-kb 100] [--max-s 3]. Exit 1 on any major finding.
import fs from 'node:fs';
const args = process.argv.slice(2); const file = args.find(a => !a.startsWith('--') && /\.json$/.test(a));
if (!file) { console.error('usage: node lottie-check.mjs <file.json>'); process.exit(2); }
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? +args[i + 1] : d; };
const F = []; const add = (sev, rule, msg) => F.push({ sev, rule, msg });
const raw = fs.readFileSync(file, 'utf8'); const kb = Buffer.byteLength(raw) / 1024; let L;
try { L = JSON.parse(raw); } catch (e) { console.log('MAJOR  invalid-json  ' + e.message); process.exit(1); }
for (const k of ['v', 'fr', 'ip', 'op', 'w', 'h', 'layers']) if (L[k] === undefined) add('major', 'structure', `missing top-level "${k}"`);
if (L.fr > 60) add('major', 'fps', `${L.fr} fps (max 60)`); else if (L.fr && ![24, 25, 30, 48, 50, 60].includes(L.fr)) add('minor', 'fps', `unusual frame rate ${L.fr}`);
const dur = (L.op - L.ip) / (L.fr || 60); if (!(dur > 0)) add('major', 'duration', 'op must be greater than ip');
if (dur > opt('max-s', 3)) add('minor', 'duration', `${dur.toFixed(2)} s (UI states should be ≤ ${opt('max-s', 3)} s unless it is a loop or illustration)`);
if (kb > opt('max-kb', 100)) add(kb > opt('max-kb', 100) * 3 ? 'major' : 'minor', 'size', `${kb.toFixed(1)} KB (budget ${opt('max-kb', 100)} KB)`);
if (!Array.isArray(L.layers) || !L.layers.length) add('major', 'layers', 'no layers');
let kf = 0, kfEased = 0, linearOnly = 0, imgs = (L.assets || []).filter(a => a.p && /\.(png|jpe?g|webp)$|^data:image/.test(a.p)).length;
const visit = o => { if (!o || typeof o !== 'object') return; if (o.a === 1 && Array.isArray(o.k)) { for (const k of o.k) { if (k.t === undefined) continue; kf++; if (k.o && k.i) { kfEased++; const ox = [].concat(k.o.x)[0], ix = [].concat(k.i.x)[0], oy = [].concat(k.o.y)[0], iy = [].concat(k.i.y)[0]; if (ox === oy && ix === iy) linearOnly++; } } } for (const v of Object.values(o)) visit(v); };
visit(L.layers); visit(L.assets);
if (kf === 0) add('minor', 'static', 'no animated properties (is this meant to be static?)');
else if (kfEased < kf * 0.5) add('major', 'easing', `${kf - kfEased}/${kf} keyframes have no easing handles`);
if (kfEased && linearOnly > kfEased * 0.6) add('minor', 'linear', `${linearOnly}/${kfEased} eased keyframes are effectively linear`);
if (imgs) add('minor', 'raster', `${imgs} raster image asset(s); prefer vectors for UI Lottie`);
const layerCount = (function count(ls) { return (ls || []).reduce((n, l) => n + 1, 0) + (L.assets || []).reduce((n, a) => n + (a.layers ? a.layers.length : 0), 0); })(L.layers);
if (layerCount > 60) add('minor', 'layer-count', `${layerCount} layers (heavy for mobile)`);
for (const l of L.layers || []) { const ks = l.ks || {}; for (const [k, dim] of [['s', 2], ['p', 2], ['a', 2]]) { const pr = ks[k]; if (pr && pr.a === 0 && !(Array.isArray(pr.k) && pr.k.length >= dim)) add('major', 'transform', `layer "${l.nm}" ${k} must be an array of ${dim}+ numbers (renders broken)`); }
  const solid = (l.shapes || []).flatMap(g => g.it || [g]).some(x => x.ty === 'fl'); const idx = (L.layers || []).indexOf(l); if (solid && idx === 0 && (L.layers || []).length > 1) add('minor', 'order', `filled layer "${l.nm}" is the top layer and may hide the others (layers[0] draws on top)`); }
for (const l of L.layers || []) { const p = l.ks && l.ks.p && (l.ks.p.a ? l.ks.p.k[0]?.s : l.ks.p.k); if (Array.isArray(p) && (p[0] < -L.w || p[0] > 2 * L.w || p[1] < -L.h || p[1] > 2 * L.h)) add('minor', 'off-canvas', `layer "${l.nm}" starts far outside the canvas`); }
if ((L.markers || []).length === 0 && dur > 1.5) add('minor', 'markers', 'no markers; add named segments (intro/loop/outro) for developers');
const major = F.filter(f => f.sev === 'major').length;
if (args.includes('--json')) console.log(JSON.stringify({ file, kb: +kb.toFixed(1), durationS: +dur.toFixed(2), fps: L.fr, keyframes: kf, major, minor: F.length - major, findings: F }, null, 2));
else { console.log(`${file}: ${L.w}×${L.h} · ${L.fr} fps · ${dur.toFixed(2)} s · ${kb.toFixed(1)} KB · ${kf} keyframes`); for (const f of F) console.log(`${f.sev === 'major' ? 'MAJOR' : 'minor'}  ${f.rule.padEnd(12)} ${f.msg}`); console.log(`\nLottie: ${major} major / ${F.length - major} minor`); }
process.exit(major ? 1 : 0);
