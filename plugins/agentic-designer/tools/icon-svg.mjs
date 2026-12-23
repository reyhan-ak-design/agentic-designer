#!/usr/bin/env node
// icon-svg — real icons from Phosphor (MIT, 1,512 icons × 6 weights) for use_figma (figma.createNodeFromSvg / H.icon).
//   node icon-svg.mjs wallet,bank,receipt [--weight regular|bold|fill|light|thin|duotone] [--size 24] [--color #111111]
//   node icon-svg.mjs --find wallet        (search names)
// Prints JSON { name: "<svg …>" } — paste the map into the build script. Never draw icons from primitive shapes.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i >= 0 ? a[i + 1] : d; };
const weight = opt('weight', 'regular'), size = +opt('size', 24), color = opt('color', '#111111');
const lib = JSON.parse(fs.readFileSync(path.join(root, 'assets/icons', `phosphor-${weight}.json`), 'utf8'));
const find = opt('find', null);
if (find) { console.log(Object.keys(lib).filter(k => k.includes(find)).slice(0, 60).join('\n') || 'no match'); process.exit(0); }
const names = (a.find(x => !x.startsWith('--') && a[a.indexOf(x) - 1] !== '--weight' && a[a.indexOf(x) - 1] !== '--size' && a[a.indexOf(x) - 1] !== '--color') || '').split(',').filter(Boolean);
const out = {}, missing = [];
for (const n of names) { const inner = lib[n]; if (!inner) { missing.push(n); continue; }
  out[n] = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" fill="${color}">${inner}</svg>`; }
console.log(JSON.stringify(out));
if (missing.length) console.error('missing: ' + missing.join(', ') + ' — try --find <word>');
