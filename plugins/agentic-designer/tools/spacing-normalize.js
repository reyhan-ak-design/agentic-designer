// spacing-normalize (use_figma) — snap font sizes, line heights, gaps, paddings and radii to the 2/4 scale.
// DRY_RUN first (lists every change), then DRY_RUN = false to apply. Skips variable-bound values, library instances' insides,
// OS chrome (status bar, home indicator, keyboard) and full pills. Re-screenshot every frame for overflow afterwards.
const FRAME_IDS = [];            // frames to normalise
const DRY_RUN = true;
const SCALE = 2;                 // 2 → even values; 4 → multiples of 4 for spacing (fonts always even)
const SPACING_SCALE = 4;         // gaps/paddings snap to this when ≥ 8 (2 below 8)
const MIN_TEXT = 12;
const CHROME = /status ?bar|home ?indicator|keyboard|notch|dynamic island/i;
const inChrome = n => { let p = n.parent; for (let i = 0; p && i < 8; i++, p = p.parent) if (CHROME.test(p.name || '')) return true; return false; };
const inInstance = n => { let p = n.parent; while (p && p.type !== 'PAGE') { if (p.type === 'INSTANCE') return true; p = p.parent; } return false; };
const snap = (v, step) => Math.max(step, Math.round(v / step) * step);
const changes = []; const fonts = new Set();
for (const id of FRAME_IDS) { const f = await figma.getNodeByIdAsync(id); if (!f) continue; f.findAll(() => true);
  for (const n of f.findAll(() => true)) { if (inChrome(n) || inInstance(n)) continue; const bv = n.boundVariables || {};
    if (n.type === 'TEXT' && typeof n.fontSize === 'number') { let fs = n.fontSize; let to = Math.max(MIN_TEXT, snap(fs, 2));
      const lh = n.lineHeight && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : null; const lhTo = lh ? snap(lh, 2) : null;
      if (to !== fs || (lh && lhTo !== lh)) { changes.push(`${n.id} "${n.characters.slice(0, 16)}" font ${fs}→${to}${lh ? ` lh ${lh}→${lhTo}` : ''}`);
        if (!DRY_RUN && !bv.fontSize) { if (n.fontName !== figma.mixed) { const k = n.fontName.family + '|' + n.fontName.style; if (!fonts.has(k)) { await figma.loadFontAsync(n.fontName); fonts.add(k); } }
          n.fontSize = to; if (lh) n.lineHeight = { unit: 'PIXELS', value: lhTo }; } }
      continue; }
    if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') for (const k of ['itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) {
      const v = n[k]; if (typeof v !== 'number' || bv[k] || v < 0) continue; const step = v >= 8 ? SPACING_SCALE : SCALE; const to = v === 0 ? 0 : snap(v, step);
      if (to !== v) { changes.push(`${n.id} ${n.name} ${k} ${v}→${to}`); if (!DRY_RUN) n[k] = to; } }
    if (typeof n.cornerRadius === 'number' && n.cornerRadius % SCALE && n.cornerRadius < Math.min(n.width, n.height) / 2 - 0.5 && !bv.topLeftRadius) {
      const to = snap(n.cornerRadius, SCALE); changes.push(`${n.id} ${n.name} radius ${n.cornerRadius}→${to}`); if (!DRY_RUN) n.cornerRadius = to; } } }
const txt = JSON.stringify({ dryRun: DRY_RUN, count: changes.length, changes: changes.slice(0, 80) });
return txt.length > 12000 ? txt.slice(0, 11800) + '…' : JSON.parse(txt);
