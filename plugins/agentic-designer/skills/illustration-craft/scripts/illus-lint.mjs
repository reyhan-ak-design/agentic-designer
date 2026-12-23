#!/usr/bin/env node
// illus-lint.mjs — checks an SVG illustration against the project's illustration-style.json.
// Usage: node illus-lint.mjs art.svg [--style illustration-style.json] [--size 240] [--json]
// Checks: off-palette colors, hue count, cross-hue gradients, stroke widths off-style, text in art, editor metadata,
// hidden/empty nodes, and (with Playwright) parts smaller than 2 px at the display size. Exit 1 on any major finding.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const args = process.argv.slice(2); const file = args.find(a => /\.svg$/i.test(a));
if (!file) { console.error('usage: node illus-lint.mjs art.svg [--style illustration-style.json] [--size 240]'); process.exit(2); }
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const svg = fs.readFileSync(file, 'utf8'); const style = opt('style') && fs.existsSync(opt('style')) ? JSON.parse(fs.readFileSync(opt('style'), 'utf8')) : null;
const F = []; const add = (sev, rule, msg) => F.push({ sev, rule, msg });
const NAMED = { black: '#000000', white: '#ffffff', red: '#ff0000', green: '#008000', blue: '#0000ff', gray: '#808080', grey: '#808080', yellow: '#ffff00', orange: '#ffa500', purple: '#800080' };
const toRgb = c => { c = String(c).trim().toLowerCase(); if (NAMED[c]) c = NAMED[c]; let m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/); if (m) { let h = m[1]; if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); } m = c.match(/^rgba?\(([^)]+)\)/); if (m) return m[1].split(/[ ,/]+/).slice(0, 3).map(Number); return null; };
const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const oklab = ([r, g, b]) => { [r, g, b] = [lin(r), lin(g), lin(b)]; const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
const dE = (a, b) => 100 * Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const chroma = lab => Math.hypot(lab[1], lab[2]); const hue = lab => (Math.atan2(lab[2], lab[1]) * 180 / Math.PI + 360) % 360;
// collect colors
const colors = new Map();
for (const m of svg.matchAll(/(?:fill|stroke|stop-color|flood-color|color)\s*[:=]\s*["']?\s*(#[0-9a-fA-F]{3,6}\b|rgba?\([^)]+\)|[a-zA-Z]+)/g)) { const v = m[1]; if (/^(none|currentcolor|transparent|inherit|url)$/i.test(v)) continue; const rgb = toRgb(v); if (rgb) { const k = '#' + rgb.map(x => x.toString(16).padStart(2, '0')).join(''); colors.set(k, (colors.get(k) || 0) + 1); } }
// palette from style
const pal = []; if (style && style.palette) { const walk = o => { if (typeof o === 'string') { const r = toRgb(o); if (r) pal.push(oklab(r)); } else if (o && typeof o === 'object') Object.values(o).forEach(walk); }; walk(style.palette); }
const tol = style?.tolerance ?? 6;
if (pal.length) { const off = [...colors.keys()].filter(c => Math.min(...pal.map(p => dE(oklab(toRgb(c)), p))) > tol); if (off.length) add(off.length > 2 ? 'major' : 'minor', 'off-palette', `${off.length} color(s) not in illustration-style.json: ${off.slice(0, 8).join(' ')}`); }
else add('minor', 'no-style', 'no --style file: write illustration-style.json before drawing a set');
// hue clusters among saturated colors
const sat = [...colors.keys()].map(c => oklab(toRgb(c))).filter(l => chroma(l) > 0.06); const clusters = [];
for (const l of sat) { const h = hue(l); if (!clusters.some(c => Math.min(Math.abs(c - h), 360 - Math.abs(c - h)) < 25)) clusters.push(h); }
const maxH = style?.maxHues ?? 5; if (clusters.length > maxH) add(clusters.length > maxH + 2 ? 'major' : 'minor', 'hue-count', `${clusters.length} distinct hues (style allows ${maxH}); rainbow art reads as clipart`);
// gradients across hues
for (const g of svg.matchAll(/<(linear|radial)Gradient[\s\S]*?<\/\1Gradient>/g)) { const stops = [...g[0].matchAll(/stop-color\s*[:=]\s*["']?\s*(#[0-9a-fA-F]{3,6}|rgba?\([^)]+\))/g)].map(m => oklab(toRgb(m[1]))).filter(l => chroma(l) > 0.06); if (stops.length >= 2) { const hs = stops.map(hue); const span = Math.max(...hs) - Math.min(...hs); if (Math.min(span, 360 - span) > 30) add('major', 'cross-hue-gradient', 'gradient runs across hues; keep gradients within one hue (light to shadow)'); } }
// strokes
const widths = [...svg.matchAll(/stroke-width\s*[:=]\s*["']?([\d.]+)/g)].map(m => +m[1]);
const allowed = style?.stroke?.widths || (typeof style?.stroke?.width === 'number' ? [style.stroke.width] : null);
if (allowed && widths.length) { const off = [...new Set(widths)].filter(w => !allowed.some(a => Math.abs(a - w) < 0.01)); if (off.length) add('major', 'stroke-width', `stroke widths off-style: ${off.join(', ')} (allowed ${allowed.join(', ')})`); }
else if (new Set(widths).size > 3) add('minor', 'stroke-width', `${new Set(widths).size} different stroke widths`);
if (style?.stroke === 'none' && widths.some(w => w > 0)) add('major', 'stroke-width', 'style says no strokes but strokes are present');
// content checks
if (/<text\b/.test(svg)) add('minor', 'text-in-art', 'text inside the illustration (keep words in the UI, not in the art)');
if (/inkscape:|sodipodi:|sketch:|<metadata|data-figma|xmlns:serif/.test(svg)) add('minor', 'metadata', 'editor metadata left in the file');
const hidden = (svg.match(/(opacity\s*[:=]\s*["']?0(\.0+)?["'\s;>])|display\s*[:=]\s*["']?none|visibility\s*[:=]\s*["']?hidden/g) || []).length; if (hidden) add('minor', 'hidden-nodes', `${hidden} hidden node(s)`);
const empty = (svg.match(/<g[^>]*>\s*<\/g>|<path[^>]*d=["']\s*["']/g) || []).length; if (empty) add('minor', 'empty-nodes', `${empty} empty group/path(s)`);
if (/filter="url\(#[^)]*(glow|blur)/i.test(svg) && /feGaussianBlur[^>]*stdDeviation=["']?([1-9]\d)/.test(svg)) add('minor', 'big-blur', 'large blur filter (glow or blob?)');
const shapes = (svg.match(/<(path|rect|circle|ellipse|polygon|polyline|line)\b/g) || []).length;
const detail = style?.detail || 'medium'; const range = { low: [6, 60], medium: [20, 220], high: [60, 900] }[detail] || [20, 220];
if (shapes < range[0]) add('minor', 'detail', `${shapes} shapes is thin for detail "${detail}" (bare faces and empty corners read unfinished)`); else if (shapes > range[1]) add('minor', 'detail', `${shapes} shapes is heavy for detail "${detail}"`);
// tiny parts (render)
const size = +(opt('size') || 0);
if (size) { try { const { chromium } = createRequire(import.meta.url)('playwright'); const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(`<div id=w style="width:${size}px">${svg.replace(/<svg/, '<svg style="width:100%;height:auto"')}</div>`); const tiny = await p.evaluate(() => { const s = document.querySelector('svg'); const k = s.getBoundingClientRect().width / (s.viewBox.baseVal?.width || s.getBBox().width || 1); let n = 0; for (const e of s.querySelectorAll('path,rect,circle,ellipse,polygon,polyline')) { try { const bb = e.getBBox(); if (Math.max(bb.width, bb.height) * k < 2) n++; } catch {} } return n; }); await b.close(); if (tiny) add(tiny > 10 ? 'major' : 'minor', 'tiny-parts', `${tiny} part(s) smaller than 2 px at ${size} px wide`); } catch (e) { add('minor', 'render', 'could not render for tiny-part check: ' + String(e.message).slice(0, 80)); } }
const major = F.filter(f => f.sev === 'major').length;
if (args.includes('--json')) console.log(JSON.stringify({ file: path.basename(file), colors: colors.size, hues: clusters.length, shapes, major, minor: F.length - major, findings: F }, null, 2));
else { console.log(`${path.basename(file)}: ${colors.size} colors · ${clusters.length} hues · ${shapes} shapes`); for (const f of F) console.log(`${f.sev === 'major' ? 'MAJOR' : 'minor'}  ${f.rule.padEnd(18)} ${f.msg}`); console.log(`\nIllustration: ${major} major / ${F.length - major} minor`); }
process.exit(major ? 1 : 0);
