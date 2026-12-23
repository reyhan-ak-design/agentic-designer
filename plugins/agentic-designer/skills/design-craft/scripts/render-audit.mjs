#!/usr/bin/env node
// render-audit.mjs — opens an HTML page in headless Chromium at 1280, 768 and 390 px and measures what was painted:
// slop tells (first- and second-order) + craft floor (overlap, clipping, horizontal scroll, min text, contrast, targets).
// Usage: node render-audit.mjs <page.html|url> [--json] [--widths 1280,768,390] [--allow-fonts "Inter,Geist"] [--brand "#hex,#hex"]
//        [--devices ios-normal|ios-full|android-normal|android-full|<id,id>]  (prototypes with the device viewer: renders each
//        device with ?bare=1&device=<id> at its size and flags controls inside the fold band: control-on-fold)
// Exit code 1 when any major finding exists. Needs Playwright (pre-installed in Claude sandboxes; else `npm i playwright`).
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { try { ({ chromium } = await import('playwright')); } catch { console.error('render-audit: Playwright not found. Install with `npm i -D playwright` (or use the sandbox).'); process.exit(2); } }
const args = process.argv.slice(2); const target = args.find(a => !a.startsWith('--'));
if (!target) { console.error('usage: node render-audit.mjs <page.html|url> [--json]'); process.exit(2); }
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const widths = (opt('widths') || '1280,768,390').split(',').map(Number);
const DEV = { iphone: [402, 874], 'iphone-small': [390, 844], 'iphone-max': [440, 956], 'duo-outer': [466, 678], 'duo-inner': [669, 951], 'duo-inner-land': [951, 669], 'duo-book': [951, 669], 'duo-tabletop': [669, 951], 'duo-split': [951, 669],
  phone: [412, 923], 'phone-small': [360, 800], 'fold-outer': [475, 751], 'fold-inner-land': [933, 704], 'fold-inner': [704, 933], 'fold-book': [933, 704], 'fold-tabletop': [704, 933], 'fold-ultra-outer': [411, 960], 'fold-ultra-inner': [859, 954], tablet: [1280, 800] };
const SETS = { 'ios-normal': ['iphone', 'iphone-small', 'iphone-max'], 'android-normal': ['phone', 'phone-small'] };
SETS['ios-full'] = [...SETS['ios-normal'], 'duo-outer', 'duo-inner', 'duo-inner-land', 'duo-book', 'duo-tabletop', 'duo-split'];
SETS['android-full'] = [...SETS['android-normal'], 'fold-outer', 'fold-inner-land', 'fold-inner', 'fold-book', 'fold-tabletop', 'fold-ultra-outer', 'fold-ultra-inner', 'tablet'];
const devices = opt('devices') ? (SETS[opt('devices')] || opt('devices').split(',')).filter(d => DEV[d]) : [];
const allowFonts = (opt('allow-fonts') || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
const brand = (opt('brand') || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
const url = /^https?:|^file:/.test(target) ? target : 'file://' + path.resolve(target);

const AUDIT = ({ allowFonts, brand }) => {
  const F = []; const add = (sev, rule, el, msg) => F.push({ sev, rule, where: el ? sel(el) : '', msg });
  function sel(el) { if (!el || !el.tagName) return ''; const id = el.id ? '#' + el.id : ''; const c = (el.className && typeof el.className === 'string') ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; const t = (el.innerText || '').trim().slice(0, 30).replace(/\s+/g, ' '); return `${el.tagName.toLowerCase()}${id}${c}${t ? ` "${t}"` : ''}`; }
  const parse = c => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const hsl = ({ r, g, b }) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return { h, s, l }; };
  const hex = ({ r, g, b }) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const isBrand = c => brand.includes(hex(c));
  const bgOf = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (/gradient|url\(/.test(cs.backgroundImage)) return { img: true }; const c = parse(cs.backgroundColor); if (c && c.a > 0.9) return c; } return { r: 255, g: 255, b: 255, a: 1 }; };
  const visible = el => { if (el.checkVisibility && !el.checkVisibility({ contentVisibilityAuto: true, opacityProperty: true, visibilityProperty: true })) return false; if (el.closest('details:not([open]) > :not(summary)')) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const textEls = [...document.querySelectorAll('body *')].filter(el => visible(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0));
  // page level
  if (document.documentElement.scrollWidth > innerWidth + 1) add('major', 'horizontal-scroll', null, `page scrolls sideways (${document.documentElement.scrollWidth}px > ${innerWidth}px)`);
  const bodyBg = parse(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255 }; const bh = hsl(bodyBg);
  if (bh.l > 0.9 && bh.l < 0.975 && bh.h >= 25 && bh.h <= 60 && bh.s > 0.15 && !isBrand(bodyBg)) add('major', 'cream-ground', document.body, `warm cream page background ${hex(bodyBg)} (second-order default)`);
  const fonts = new Map(); const sizes = new Set(); const weights = new Map(); let purple = 0, accentHues = new Set();
  for (const el of textEls) {
    const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize); const r = el.getBoundingClientRect();
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(); fonts.set(fam, (fonts.get(fam) || 0) + 1); sizes.add(Math.round(fs)); weights.set(cs.fontWeight, (weights.get(cs.fontWeight) || 0) + 1);
    const txt = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim();
    // min text
    if (fs < 11) add('major', 'min-text', el, `text ${fs}px (< 11)`); else if (fs < 12 && !el.closest('table,td,th,[data-dense]')) add('minor', 'min-text', el, `text ${fs}px (< 12 outside dense data)`);
    // contrast
    const fg = parse(cs.color); const bg = bgOf(el);
    if (fg && !bg.img) { const big = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700); const cr = ratio(fg, bg); const need = big ? 3 : 4.5; if (cr < need) add(cr < need - 1 ? 'major' : 'minor', 'contrast', el, `contrast ${cr.toFixed(2)}:1 (needs ${need}:1) ${hex(fg)} on ${hex(bg)}`); }
    // clipping and truncation
    if ((el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(cs.overflowX)) || (el.scrollHeight > el.clientHeight + 2 && /hidden|clip/.test(cs.overflowY) && cs.webkitLineClamp === 'none')) add('major', 'clipped-text', el, 'text is clipped by its own box');
    if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1 && /button|label|th|nav|a/.test(el.tagName.toLowerCase() + (el.closest('button,nav,label') ? ' button' : ''))) add('major', 'truncated-label', el, 'label truncated with ellipsis');
    // slop tells in type
    if (/text/.test(cs.webkitBackgroundClip || cs.backgroundClip) && /gradient/.test(cs.backgroundImage)) add('major', 'gradient-text', el, 'gradient-clipped text');
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt) && el.closest('button,h1,h2,h3,h4,nav,label,a,li,th')) add('major', 'emoji-label', el, 'emoji used as icon or in a label');
    if (/—/.test(txt) && txt.length < 160) add('minor', 'em-dash', el, 'em dash in UI copy');
    if (/!\s*$/.test(txt) && (txt.length < 80 || el.closest('button,h1,h2,h3,label,a'))) add('minor', 'exclamation', el, 'exclamation mark in interface text');
    if (/\b(supercharge|seamless(ly)?|unlock|revolutioni[sz]e|game.?changing|elevate|effortless(ly)?|next.?level|solusi terbaik|tanpa ribet|revolusioner)\b/i.test(txt)) add('major', 'hype-copy', el, `hype word: "${txt.slice(0, 40)}"`);
    if (/lorem ipsum|\[x\]|123,456|john doe/i.test(txt)) add('major', 'placeholder-data', el, 'placeholder content');
    // eyebrow above H1/H2
    if (/uppercase/.test(cs.textTransform) && fs <= 14 && parseFloat(cs.letterSpacing) > 0.5) { const next = el.nextElementSibling || el.parentElement?.nextElementSibling; if (next && /^H[12]$/.test(next.tagName)) add('major', 'eyebrow', el, 'small uppercase tracked kicker above the headline'); }
    if (parseFloat(cs.letterSpacing) < -0.2 && fs < 16) add('minor', 'tight-small-text', el, 'negative tracking on small text');
    const c = fg && hsl(fg); if (c && c.s > 0.35 && c.l > 0.25 && c.l < 0.75) { accentHues.add(Math.round(c.h / 20)); if (c.h >= 245 && c.h <= 290 && !isBrand(fg)) purple++; }
  }
  // fonts
  const DEFAULT_FACES = ['inter', 'geist', 'space grotesk', 'instrument serif', 'fraunces', 'playfair display', 'dm serif display', 'newsreader', 'poppins', 'manrope'];
  for (const [fam, n] of fonts) if (DEFAULT_FACES.includes(fam.toLowerCase()) && !allowFonts.includes(fam.toLowerCase())) add(n > 5 ? 'major' : 'minor', 'default-font', null, `"${fam}" carries ${n} text elements (unchosen default; pass --allow-fonts if it is the brand face)`);
  if (fonts.size > 3) add('minor', 'font-count', null, `${fonts.size} font families`);
  if (sizes.size > 9) add('minor', 'type-scale', null, `${sizes.size} different font sizes (no clear scale)`);
  if ((weights.get('700') || 0) + (weights.get('800') || 0) + (weights.get('900') || 0) > textEls.length * 0.3) add('minor', 'heavy-weights', null, 'more than 30% of text is 700+ weight; hierarchy should come from size and color');
  // surfaces
  const all = [...document.querySelectorAll('body *')].filter(visible);
  let glows = 0, gradSurfaces = 0, nestedCards = 0, transAll = 0, pills = 0;
  for (const el of all) {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (/rgba?\((?!0, 0, 0)[^)]*\) 0px 0px (1[6-9]|[2-9]\d)px/.test(cs.boxShadow) || /drop-shadow\([^)]*(rgb\((?!0, 0, 0))/.test(cs.filter)) glows++;
    const g = cs.backgroundImage.match(/(linear|radial|conic)-gradient\(([^)]*\)[^)]*)+\)/);
    if (g && r.width * r.height > 20000) { const cols = [...cs.backgroundImage.matchAll(/rgba?\([^)]+\)/g)].map(m => parse(m[0])).filter(c => c && c.a > 0.2); const hs = cols.map(hsl).filter(h => h.s > 0.25); if (hs.length >= 2 && Math.max(...hs.map(h => h.h)) - Math.min(...hs.map(h => h.h)) > 40) gradSurfaces++; }
    if (/all/.test(cs.transitionProperty) && cs.transitionDuration !== '0s') transAll++;
    const br = parseFloat(cs.borderTopLeftRadius); const hasBox = (parseFloat(cs.borderTopWidth) > 0 || /rgb/.test(cs.boxShadow)) && br >= 8;
    if (hasBox && r.width > 120 && r.height > 60) { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const pc = getComputedStyle(p); if ((parseFloat(pc.borderTopWidth) > 0 || /rgb/.test(pc.boxShadow)) && parseFloat(pc.borderTopLeftRadius) >= 8 && p.getBoundingClientRect().width > r.width + 8 && !p.matches('body,main,section,html')) { nestedCards++; break; } } }
    if (cs.borderLeftWidth && parseFloat(cs.borderLeftWidth) >= 3 && parseFloat(cs.borderRightWidth) === 0 && r.height > 40) { const c = parse(cs.borderLeftColor); if (c && hsl(c).s > 0.3) add('major', 'side-stripe', el, 'colored side-stripe border on a card'); }
    if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName) || el.getAttribute('role') === 'button') { if ((r.width < 24 || r.height < 24) && !(el.tagName === 'A' && el.closest('p,li'))) add('major', 'tap-target', el, `target ${Math.round(r.width)}×${Math.round(r.height)} (< 24px)`); else if (innerWidth <= 480 && r.height < 40 && el.tagName !== 'A') add('minor', 'tap-target', el, `mobile target height ${Math.round(r.height)} (< 44 recommended)`); }
    if (/(animate-pulse|animate-ping|animate-bounce)/.test(el.className && typeof el.className === 'string' ? el.className : '')) add('minor', 'loop-motion', el, 'looping attention animation');
  }
  if (glows > 2) add('major', 'glow', null, `${glows} colored glows/shadows`); else if (glows) add('minor', 'glow', null, `${glows} colored glow`);
  if (gradSurfaces > 1) add('major', 'hue-gradient', null, `${gradSurfaces} large multi-hue gradient surfaces`); else if (gradSurfaces) add('minor', 'hue-gradient', null, '1 multi-hue gradient surface (density, not presence)');
  if (nestedCards > 2) add('major', 'nested-cards', null, `${nestedCards} cards inside cards`); else if (nestedCards) add('minor', 'nested-cards', null, `${nestedCards} card inside a card`);
  if (transAll) add('minor', 'transition-all', null, `${transAll} elements use transition: all`);
  if (purple > 3) add('major', 'purple-accent', null, `violet/indigo accent on ${purple} text elements (not a declared brand color)`);
  if (accentHues.size > 4) add('minor', 'many-accents', null, `${accentHues.size} saturated text hues; one accent carries emphasis`);
  // overlap between text boxes
  const boxes = textEls.slice(0, 400).map(el => ({ el, r: el.getBoundingClientRect() }));
  let overlaps = 0;
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j]; if (a.el.contains(b.el) || b.el.contains(a.el)) continue; const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top); if (x > 4 && y > 4 && overlaps < 5) { overlaps++; add('major', 'text-overlap', a.el, `overlaps ${sel(b.el)}`); } }
  // content escaping viewport
  for (const { el, r } of boxes) if (r.right > innerWidth + 2 || r.left < -2) { add('major', 'off-viewport', el, 'text escapes the viewport'); break; }
  if (!document.documentElement.lang) add('minor', 'lang', null, 'missing <html lang>');
  for (const img of document.querySelectorAll('img')) if (!img.hasAttribute('alt')) add('minor', 'img-alt', img, 'image without alt');
  if (!/prefers-reduced-motion/.test([...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join(' '); } catch { return ''; } }).join(' ')) && [...document.querySelectorAll('*')].some(e => getComputedStyle(e).animationName !== 'none')) add('major', 'reduced-motion', null, 'animations without a prefers-reduced-motion rule');
  const fb = document.querySelector('[data-dv-fold]');
  if (fb && getComputedStyle(fb).display !== 'none') { const f = fb.getBoundingClientRect(); let n = 0;
    for (const el of document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch],[tabindex]:not([tabindex="-1"])')) {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') continue;
      const x = Math.min(r.right, f.right) - Math.max(r.left, f.left), y = Math.min(r.bottom, f.bottom) - Math.max(r.top, f.top);
      if (x > 2 && y > 2 && n < 8) { n++; add('major', 'control-on-fold', el, 'tappable control inside the fold band (move it to one side of the fold)'); } } }
  return F;
};

const browser = await chromium.launch(); const results = [];
try {
  const runs = devices.length ? devices.map(d => ({ w: DEV[d][0], h: DEV[d][1], u: url + (url.includes('?') ? '&' : '?') + 'bare=1&device=' + d, tag: d }))
    : widths.map(w => ({ w, h: w > 600 ? 900 : 844, u: url, tag: w }));
  for (const r of runs) {
    const page = await browser.newPage({ viewport: { width: r.w, height: r.h }, deviceScaleFactor: 1 });
    await page.goto(r.u, { waitUntil: 'load' }); await page.waitForTimeout(400);
    const f = await page.evaluate(AUDIT, { allowFonts, brand }); results.push(...f.map(x => ({ ...x, width: r.tag }))); await page.close();
  }
} finally { await browser.close(); }
const key = f => f.rule + '|' + f.where + '|' + f.msg.replace(/\d+px/g, '');
const merged = []; const seen = new Map();
for (const f of results) { const k = key(f); if (seen.has(k)) { seen.get(k).widths.push(f.width); continue; } const m = { ...f, widths: [f.width] }; delete m.width; seen.set(k, m); merged.push(m); }
const major = merged.filter(f => f.sev === 'major'), minor = merged.filter(f => f.sev === 'minor');
if (args.includes('--json')) console.log(JSON.stringify({ major: major.length, minor: minor.length, findings: merged }, null, 2));
else { for (const f of [...major, ...minor].slice(0, 60)) console.log(`${f.sev === 'major' ? 'MAJOR' : 'minor'}  ${f.rule.padEnd(18)} ${f.msg}${f.where ? '  @ ' + f.where : ''}  [${f.widths.join('/')}]`); console.log(`\nSlop/craft: ${major.length} major / ${minor.length} minor`); }
process.exit(major.length ? 1 : 0);
