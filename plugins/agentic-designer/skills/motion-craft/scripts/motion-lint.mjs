#!/usr/bin/env node
// motion-lint.mjs — static motion checks for CSS/SCSS/HTML/JS/TS(X)/Vue/Svelte/Swift/Kotlin files or folders.
// Usage: node motion-lint.mjs <files|dirs...> [--json] [--max-ui-ms 400]. Exit 1 on any major finding.
import fs from 'node:fs'; import path from 'node:path';
const args = process.argv.slice(2); const json = args.includes('--json');
const maxUi = +(args[args.indexOf('--max-ui-ms') + 1] || 0) || 400;
const files = []; const EXT = /\.(css|scss|less|html|js|jsx|ts|tsx|vue|svelte|swift|kt)$/;
const walk = p => { const s = fs.statSync(p); if (s.isDirectory()) { for (const f of fs.readdirSync(p)) if (!/^(node_modules|\.git|dist|build|\.next)$/.test(f)) walk(path.join(p, f)); } else if (EXT.test(p)) files.push(p); };
for (const a of args.filter(a => !a.startsWith('--') && !/^\d+$/.test(a))) walk(a);
const F = []; const add = (sev, rule, file, line, msg) => F.push({ sev, rule, file, line, msg });
let anyAnim = false, anyReduced = false;
const ms = v => { const m = String(v).match(/([\d.]+)\s*(ms|s)\b/); return m ? (m[2] === 's' ? +m[1] * 1000 : +m[1]) : null; };
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8'); const lines = src.split('\n'); const kind = path.extname(file).slice(1);
  if (/prefers-reduced-motion|useReducedMotion|reduceMotion|accessibilityReduceMotion|isReduceMotionEnabled|ANIMATOR_DURATION_SCALE|animatorDurationScale|reducedMotion/i.test(src)) anyReduced = true;
  lines.forEach((l, i) => {
    const n = i + 1;
    if (/@keyframes|animation\s*:|transition\s*:|transition-property|\.animate\(|motion\.|gsap\.|withAnimation|\.animation\(|animate\w*AsState|AnimatedVisibility|updateTransition|lottie/i.test(l)) anyAnim = true;
    if (/transition\s*:\s*all\b|transition-property\s*:\s*all|\btransition-all\b/.test(l)) add('major', 'transition-all', file, n, 'transition: all (name the properties: transform, opacity, color)');
    if (/(transition|animation)[^;]*\bease-in\b(?!-out)|cubic-bezier\(\s*0?\.[4-9]\d*\s*,\s*0\s*,\s*1\s*,\s*1\s*\)|ease:\s*["']power\d\.in["']|easing:\s*["']ease-in["']|Easing\.EaseIn\b|\.easeIn\b/.test(l)) add('major', 'ease-in', file, n, 'ease-in on UI motion (use ease-out for enter/exit, ease-in-out for moves)');
    const LAYOUT = /^(width|height|top|left|right|bottom|inset|margin[\w-]*|padding[\w-]*|min-width|min-height)$/;
    for (const m of l.matchAll(/transition(?:-property)?\s*:\s*([^;}]+)/g)) for (const part of m[1].split(',')) { const prop = part.trim().split(/\s+/)[0]; if (LAYOUT.test(prop)) add('major', 'layout-property', file, n, `transition on ${prop} (use transform/opacity)`); }
    for (const m of l.matchAll(/(?<=^|[{};\s])(?:\d+%|from|to)\s*\{([^}]*)\}/g)) for (const decl of m[1].split(';')) { const prop = decl.split(':')[0].trim(); if (LAYOUT.test(prop)) add('major', 'layout-property', file, n, `keyframes animate ${prop} (use transform/opacity)`); }
    if (/(animate|gsap\.(to|from|fromTo)|motion\.\w+)[^\n]*\b(width|height|top|left|marginTop|marginLeft)\s*:/.test(l)) add('major', 'layout-property', file, n, 'JS animation of a layout property (use transform/opacity)');
    if (/scale\(\s*0\s*\)|scale:\s*0[\s,;})]|scaleEffect\(\s*0\s*\)|scaleX\s*=\s*0f?\b/.test(l)) add('major', 'scale-zero', file, n, 'scale(0) entrance (start from 0.9-0.97 + opacity 0)');
    if (/(bounce|elastic|back\.out|easeOutBack|Spring\(\s*dampingRatio\s*=\s*Spring\.DampingRatioHighBouncy)/i.test(l)) add('minor', 'bouncy', file, n, 'bounce/elastic easing (keep it off UI chrome, money and security)');
    if (/infinite|repeat\s*:\s*-1|repeatForever|RepeatMode\.(Restart|Reverse)\b.*infiniteRepeatable|infiniteRepeatable/.test(l) && !/spin|loader|loading|progress|skeleton|shimmer/i.test(l)) add('minor', 'infinite-loop', file, n, 'infinite loop on a non-loading element');
    if (/(animate-pulse|animate-ping|animate-bounce)/.test(l)) add('minor', 'attention-loop', file, n, 'looping attention animation');
    for (const m of l.matchAll(/(?:transition(?:-duration)?|animation(?:-duration)?|duration)\s*[:=]\s*([^;,}]+)/gi)) { const v = ms(m[1]); if (v != null && v > maxUi && !/modal|drawer|sheet|page|route|splash|onboard|hero|marketing|scroll|spin|loader|loading|progress|skeleton|shimmer/i.test(l)) add('minor', 'slow-ui', file, n, `${v} ms UI motion (> ${maxUi} ms; justify or shorten)`); }
    if (kind === 'swift' && /\.animation\(\s*\.[a-zA-Z]+(\([^)]*\))?\s*\)/.test(l) && !/value:/.test(l)) add('major', 'swift-animation-no-value', file, n, '.animation(_:) without value: is deprecated; use .animation(_:value:) or withAnimation');
    if (/will-change\s*:\s*(?!transform|opacity)/.test(l)) add('minor', 'will-change', file, n, 'will-change on a non-compositor property');
  });
}
if (anyAnim && !anyReduced) add('major', 'reduced-motion', '(project)', 0, 'motion found but no reduced-motion handling (prefers-reduced-motion / accessibilityReduceMotion / animator duration scale)');
const major = F.filter(f => f.sev === 'major').length, minor = F.length - major;
if (json) console.log(JSON.stringify({ files: files.length, major, minor, findings: F }, null, 2));
else { for (const f of F.slice(0, 80)) console.log(`${f.sev === 'major' ? 'MAJOR' : 'minor'}  ${f.rule.padEnd(22)} ${f.file}:${f.line}  ${f.msg}`); console.log(`\nMotion: ${major} major / ${minor} minor (${files.length} files)`); }
process.exit(major ? 1 : 0);
