#!/usr/bin/env node
// lottie-strip.mjs — renders a Lottie JSON as a frame strip PNG (start → end) so you and Mbak Sekar can look at every phase.
// Usage: node lottie-strip.mjs anim.json out.png [--frames 6] [--size 160]
// Needs Playwright. lottie-web is taken from node_modules if installed, otherwise from cdnjs (needs internet).
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const args = process.argv.slice(2);
const [file, out] = args.filter(a => !a.startsWith('--') && !/^\d+$/.test(a)); if (!file || !out) { console.error('usage: node lottie-strip.mjs anim.json out.png [--frames 6] [--size 160]'); process.exit(2); }
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? +args[i + 1] : d; };
const n = opt('frames', 6), size = opt('size', 160); const data = fs.readFileSync(file, 'utf8'); const L = JSON.parse(data);
let lib = null; for (const r of [require, createRequire(path.join(process.cwd(), 'x.js'))]) { if (lib) break; try { lib = fs.readFileSync(r.resolve('lottie-web/build/player/lottie.min.js'), 'utf8'); } catch {} }
const { chromium } = require('playwright'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: n * (size + 16) + 16, height: size + 48 }, deviceScaleFactor: 2 });
await p.setContent(`<body style="margin:0;padding:16px;display:flex;gap:16px;font:12px system-ui;color:#555;background:#fff">${lib ? `<script>${lib}</script>` : '<script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>'}</body>`);
await p.waitForFunction(() => window.lottie, null, { timeout: 15000 }).catch(() => { console.error('lottie-web not found: run `npm i lottie-web` in this folder or allow cdnjs.cloudflare.com'); process.exit(2); });
const total = L.op - L.ip;
await p.evaluate(({ data, n, size, total, fr }) => { for (let i = 0; i < n; i++) { const f = Math.round(i * (total - 1) / (n - 1)); const w = document.createElement('div'); w.style.cssText = `width:${size}px;text-align:center`; const box = document.createElement('div'); box.style.cssText = `width:${size}px;height:${size}px;background:#f5f6f8;border-radius:10px;margin-bottom:6px`; w.appendChild(box); w.append(Math.round(f / fr * 1000) + ' ms'); document.body.appendChild(w);
  const a = lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, animationData: JSON.parse(data) }); a.addEventListener('DOMLoaded', () => a.goToAndStop(f, true)); } }, { data, n, size, total, fr: L.fr });
await p.waitForTimeout(500); await p.screenshot({ path: out }); await b.close(); console.log('strip →', path.resolve(out));
