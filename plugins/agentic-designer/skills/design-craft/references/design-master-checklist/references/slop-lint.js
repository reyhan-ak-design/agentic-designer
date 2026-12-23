// slop-lint v6 — deterministic AI-slop detector for Figma frames. READ-ONLY. Runs via use_figma on every surface (chat too).
// Guards adapted for Figma from Gesso-Build/skills anti-slop (MIT) and impeccable's craft floor (Apache-2.0).
// Major = fix before handoff (0 allowed). Minor = fix or justify in the summary. Returns ≤ 12k chars.
const FRAME_IDS = [];                 // screen frames to check
const MODE = 'operate';               // 'operate' (apps, BO) | 'persuade' (landing, campaign) | 'read' | 'experience'
const ALLOW = [];                     // also 'font:Geist' style entries when the brief/DS names a font
const MIN_TEXT = 12;                  // smallest allowed font size
const SCALE = 2;                      // sizes must be multiples of this (2/4 scale): font, line height, gap, padding, radius
const DOMAIN = null;                  // 'ecommerce' → product images must be real photos (IMAGE fills)
const COPY_RULES = { dotChain: false, subtitleEverywhere: false };   // project copy_rules switch these on
const DS_BOUND = null;                // null = auto (≥ 70% fills bound to variables → DS-driven); true/false to force
const BENEFIT = /\b(elevate|supercharge|seamless(ly)?|unlock|unleash|empower|revolutioni[sz]e|next[- ]level|game[- ]chang|cutting[- ]edge|effortless(ly)?|world[- ]class|revolusioner|tanpa ribet|solusi terbaik|serba mudah|makin mudah|lebih dari sekadar|terdepan|super ?app terbaik)\b/i;
const NOTXBUTY = /\b(not just|isn't just|more than just|bukan sekadar|bukan hanya)\b[^.]{0,60}\b(it's|but|tapi|melainkan|namun)\b/i;
const FAKEPREC = /(\b99[.,]9+ ?%|\b\d{1,3}x (faster|better|lebih)|(^|\s)#1 (in|di|app|bank|choice|pilihan)\b|trusted by (thousands|millions)|dipercaya (oleh )?(ribuan|jutaan))/i;
const APOLOGY = /\b(oops|ups!|whoops|uh[- ]oh|something went wrong|ada yang salah)\b/i;
const AI_FONTS = /^(Geist|Inter|Plus Jakarta Sans|DM Sans|Outfit|Sora|Poppins|Space Grotesk|Instrument Serif|Instrument Sans|Fraunces|Playfair( Display)?|DM Serif( Display| Text)?|Newsreader|General Sans|Satoshi|Manrope)$/i;
const SERIF = /(serif|fraunces|playfair|newsreader|lora|garamond|caslon|tiempos|georgia|merriweather|libre baskerville|crimson|instrument serif|dm serif)/i;
const CLICHE = /\b(liburan bali|villa ubud|ubud|patungan villa|dana darurat|kopi kenangan|starbucks|netflix|spotify|john doe|jane doe|acme)\b/i;
const EMOJI = /^\s*(\p{Extended_Pictographic}|[\u2600-\u27BF])/u;
const hsl = c => { const mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b), l = (mx + mn) / 2, d = mx - mn; if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === c.r ? ((c.g - c.b) / d) % 6 : mx === c.g ? (c.b - c.r) / d + 2 : (c.r - c.g) / d + 4; return { h: (h * 60 + 360) % 360, s, l }; };
const vis = p => p && p.visible !== false && (p.opacity ?? 1) > 0.05;
const grad = n => Array.isArray(n.fills) && n.fills.find(f => vis(f) && /GRADIENT/.test(f.type));
const solidFill = n => Array.isArray(n.fills) ? n.fills.find(f => vis(f) && f.type === 'SOLID') : null;
const unbound = (n, f) => !(f && f.boundVariables && f.boundVariables.color) && !n.fillStyleId;
const isCardish = n => (n.type === 'FRAME' || n.type === 'INSTANCE' || n.type === 'COMPONENT') && (solidFill(n) || grad(n)) && (typeof n.cornerRadius === 'number' ? n.cornerRadius : 0) >= 8 && n.width >= 120 && n.height >= 60;
const raised = n => (n.effects || []).some(e => e.visible !== false && e.type === 'DROP_SHADOW') || (Array.isArray(n.strokes) && n.strokes.some(vis));
const CHROME = /status ?bar|home ?indicator|keyboard|notch|dynamic island|system bar|navigation bar \(system\)/i;
const inChrome = n => { let p = n.parent; for (let i = 0; p && i < 8; i++, p = p.parent) if (CHROME.test(p.name || '')) return true; return CHROME.test(n.name || ''); };   // OS chrome is not the designer's choice
const inIllus = n => { for (let p = n.parent; p && p.type !== 'PAGE'; p = p.parent) if (/^ILLUS\b/.test(p.name || '')) return true; return false; };   // v5: art by Mbak Kirana is checked as a set, not as hand-made clipart
const EASE_BAD = { EASE_IN: 'M', EASE_IN_BACK: 'M', BOUNCY: 'm', EASE_OUT_BACK: 'm', EASE_IN_AND_OUT_BACK: 'm' };
const out = [];
for (const id of FRAME_IDS) {
  const frame = await figma.getNodeByIdAsync(id); if (!frame) { out.push({ frame: id, error: 'not found' }); continue; }
  frame.findAll(() => true); const all = frame.findAll(n => n.visible !== false);
  const M = {}, m = {}; const hit = (bag, g, n, why) => { if (ALLOW.includes(g)) return; (bag[g] ||= []).length < 6 && bag[g].push(`${n.id} ${String(n.name).slice(0, 24)}${why ? ' · ' + why : ''}`); };
  const fillsAll = all.flatMap(n => Array.isArray(n.fills) ? n.fills.filter(f => f.type === 'SOLID' && vis(f)) : []);
  const boundShare = fillsAll.length ? fillsAll.filter(f => f.boundVariables && f.boundVariables.color).length / fillsAll.length : 0;
  const dsBound = DS_BOUND === null ? boundShare >= 0.7 : DS_BOUND;
  const textsAll = all.filter(n => n.type === 'TEXT'); const styledShare = textsAll.length ? textsAll.filter(n => n.textStyleId && typeof n.textStyleId === 'string').length / textsAll.length : 0;
  const fonts = new Set(); let texts = 0; const famCount = {}; const colorHits = { cream: 0, terracotta: 0, forest: 0, lime: 0, nearBlack: 0, gold: 0 };
  const bgs = [frame, ...frame.children.filter(c => c.width >= frame.width * 0.9 && c.height >= frame.height * 0.5)];
  for (const b of bgs) { const f = solidFill(b); if (f && (!dsBound || unbound(b, f))) { const c = hsl(f.color); if (c.l >= 0.88 && c.l < 0.985 && c.h >= 25 && c.h <= 60 && c.s >= 0.12) colorHits.cream += 2; } }
  // v6: warm washes and decorative glows hidden in gradients (radial/linear) on the ground or large overlays
  const warm = c => c.l >= 0.84 && c.l < 0.985 && c.h >= 20 && c.h <= 62 && c.s >= 0.08;
  for (const n of [frame, ...all]) { if (n !== frame && n.width * n.height < frame.width * frame.height * 0.2) continue; if (inChrome(n)) continue;
    for (const f of (Array.isArray(n.fills) ? n.fills : [])) { if (!vis(f) || !/GRADIENT/.test(f.type)) continue; const st = f.gradientStops || [];
      if (st.some(s => warm(hsl(s.color)) && (s.color.a ?? 1) * (f.opacity ?? 1) > 0.15)) { colorHits.cream += 2; hit(M, 'warm-wash', n, 'cream/beige gradient on the ground'); }
      if (/RADIAL|DIAMOND/.test(f.type) && st.some(s => (s.color.a ?? 1) < 0.7) && st.length >= 2) hit(M, 'decorative-glow', n, 'radial glow as decoration'); } }
  // v6: greeting headline at the top ("Selamat pagi, …", "Hi …", "Good morning")
  { const top = all.filter(n => n.type === 'TEXT' && !inChrome(n) && n.absoluteBoundingBox && n.absoluteBoundingBox.y - frame.absoluteBoundingBox.y < 200).sort((p, q) => p.absoluteBoundingBox.y - q.absoluteBoundingBox.y);
    for (const n of top.slice(0, 4)) if (/^(selamat (pagi|siang|sore|malam)|halo\b|hai\b|hi\b|hello\b|hey\b|good (morning|afternoon|evening)|welcome back)/i.test(String(n.characters || '').trim())) { hit(M, 'greeting-header', n, String(n.characters).slice(0, 30)); break; } }
  // v6: floating pill tab bar / bottom nav (template trend). iOS 26+ system tab bar IS a floating Liquid Glass capsule: an
  // INSTANCE (DS or Apple kit) on an iOS frame is native and passes; a hand-drawn pill, or any pill on Android/web, is the tell.
  const androidFrame = /android|pixel|galaxy|fold-|tablet|web|desktop/i.test(frame.name || '');
  for (const n of all) { if (!('children' in n) || n.type === 'TEXT' || !n.absoluteBoundingBox) continue; if (n.type === 'INSTANCE' && !androidFrame) continue; const fb = frame.absoluteBoundingBox, b = n.absoluteBoundingBox;
    const nearBottom = fb.y + fb.height - (b.y + b.height) <= 48 && b.y > fb.y + fb.height * 0.75; const inset = b.x - fb.x >= 8 && fb.x + fb.width - (b.x + b.width) >= 8;
    const pill = typeof n.cornerRadius === 'number' && n.cornerRadius >= Math.min(b.height / 2 - 4, 24); const items = n.findAll ? n.findAll(c => c.type === 'TEXT').length : 0;
    if (nearBottom && inset && pill && b.height >= 44 && b.height <= 96 && b.width >= fb.width * 0.55 && items >= 3) { hit(M, 'floating-tabbar', n, 'use the native full-width tab bar / navigation bar'); break; } }
  // v6: content clipped at the frame edge (half-visible items, bars cut off)
  if (frame.clipsContent) for (const n of all) { if (n === frame || inChrome(n) || !n.absoluteBoundingBox || n.type === 'TEXT') continue; const fb = frame.absoluteBoundingBox, b = n.absoluteBoundingBox;
    const imgFill = Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE'); if (imgFill || b.width >= fb.width * 0.95) continue;
    const out = Math.max(0, fb.x - b.x) + Math.max(0, b.x + b.width - (fb.x + fb.width)); if (out > 2 && out < b.width * 0.9 && n.parent && n.parent.type !== 'PAGE' && (n.type === 'INSTANCE' || n.type === 'FRAME' || n.type === 'VECTOR')) { const p = n.parent; const scroller = p && (p.overflowDirection === 'HORIZONTAL' || p.overflowDirection === 'BOTH'); if (!scroller) { hit(M, 'clipped-edge', n, Math.round(out) + 'px outside the frame'); } } }
  // v6: over-precise hero numbers (4+ decimals at display size)
  for (const n of all) if (n.type === 'TEXT' && typeof n.fontSize === 'number' && n.fontSize >= 28 && /\d[.,]\d{4,}/.test(String(n.characters))) { hit(m, 'over-precise-hero', n, 'round the display number; keep precision in the detail line'); break; }
  for (const n of all) {
    if (inIllus(n)) continue;
    // v5: illustration sets (frames/groups named "ILLUS · <idea> · <size>")
    if (/^ILLUS\b/.test(n.name || '') && 'findAll' in n) { const parts = n.findAll(c => c.visible !== false); const cols = [];
      for (const c of parts) for (const f of (Array.isArray(c.fills) ? c.fills : [])) { if (!vis(f)) continue; if (f.type === 'SOLID') cols.push(hsl(f.color)); else if (/GRADIENT/.test(f.type)) { const st = f.gradientStops.map(s => hsl(s.color)).filter(x => x.s > 0.25); if (st.length > 1) { const sp = Math.max(...st.map(x => x.h)) - Math.min(...st.map(x => x.h)); if (Math.min(sp, 360 - sp) > 30) hit(M, 'illus-cross-hue-gradient', c); } } }
      const hues = []; for (const c of cols.filter(c => c.s > 0.25 && c.l > 0.15 && c.l < 0.9)) if (!hues.some(h => Math.min(Math.abs(h - c.h), 360 - Math.abs(h - c.h)) < 25)) hues.push(c.h);
      if (hues.length > 5) hit(M, 'illus-rainbow', n, hues.length + ' hues'); else if (hues.length > 3) hit(m, 'illus-many-hues', n, hues.length + ' hues');
      const sw = new Set(parts.filter(c => Array.isArray(c.strokes) && c.strokes.some(vis) && typeof c.strokeWeight === 'number' && c.strokeWeight > 0).map(c => c.strokeWeight)); if (sw.size > 2) hit(m, 'illus-stroke-mix', n, [...sw].join('/') + ' px');
      if (parts.some(c => c.type === 'TEXT')) hit(m, 'illus-text-in-art', n);
      continue; }
    // v5: prototype motion (reactions) must use sane easing
    for (const r of (n.reactions || [])) for (const a of (r.actions || (r.action ? [r.action] : []))) { const tr = a && a.transition; if (!tr || !tr.easing) continue; const sev = EASE_BAD[tr.easing.type]; if (sev) hit(sev === 'M' ? M : m, 'motion-easing', n, tr.easing.type.toLowerCase());
      if (typeof tr.duration === 'number' && tr.duration > 0.5 && !/overlay|sheet|modal|page|splash/i.test(n.name)) hit(m, 'motion-slow', n, Math.round(tr.duration * 1000) + ' ms'); }
    if (n.type === 'TEXT') { texts++; const t = n.characters || ''; const fs = typeof n.fontSize === 'number' ? n.fontSize : 14; const fn = n.fontName && n.fontName.family; if (fn) { fonts.add(fn); famCount[fn] = (famCount[fn] || 0) + 1; }
      if (fn && SERIF.test(fn) && fs >= 28 && /\d/.test(t) && !(n.textStyleId && typeof n.textStyleId === 'string') && !ALLOW.includes('font:' + fn)) hit(M, 'serif-display-numbers', n, fn + ' ' + fs + 'px');
      if (CLICHE.test(t)) hit(m, 'cliche-data', n, t.match(CLICHE)[0]);
      if (grad(n)) hit(M, 'gradient-text', n);
      if (EMOJI.test(t)) hit(M, 'emoji-icon', n, t.slice(0, 12));
      const sys = inChrome(n);
      if (fs < MIN_TEXT && !sys) hit(M, 'tiny-text', n, fs + 'px');
      if (fs % SCALE && !sys) hit(M, 'odd-size', n, 'font ' + fs);
      const lhv = n.lineHeight && typeof n.lineHeight === 'object' && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : null; if (lhv && Math.round(lhv) % SCALE && !sys) hit(M, 'odd-size', n, 'line height ' + lhv);
      if ((n.textTruncation === 'ENDING' || n.textAutoResize === 'TRUNCATE') && /placeholder|label|button|btn|cta|title|tab|chip/i.test((n.parent && n.parent.name || '') + ' ' + n.name)) hit(M, 'truncated-label', n, t.slice(0, 24));
      if (COPY_RULES.dotChain && (t.match(/ · /g) || []).length >= 2) hit(m, 'dot-chain', n, t.slice(0, 40));
      if (/lorem ipsum|dolor sit amet/i.test(t)) hit(M, 'lorem', n);
      if (BENEFIT.test(t)) hit(M, 'benefit-speak', n, t.match(BENEFIT)[0]);
      if (APOLOGY.test(t)) hit(M, 'apologetic-error', n, t.slice(0, 30));
      if (NOTXBUTY.test(t)) hit(m, 'not-x-but-y', n, t.slice(0, 40));
      if (FAKEPREC.test(t)) hit(m, 'fabricated-precision', n, t.match(FAKEPREC)[0]);
      if (/\u2014/.test(t)) hit(m, 'em-dash-copy', n);
      if (t.length > 60 && t === t.toUpperCase() && /[A-Z]/.test(t)) hit(m, 'all-caps-body', n);
      const ls = n.letterSpacing && typeof n.letterSpacing === 'object' ? (n.letterSpacing.unit === 'PERCENT' ? n.letterSpacing.value : n.letterSpacing.value / fs * 100) : 0;
      if (ls <= -5) hit(m, 'crushed-tracking', n, ls.toFixed(1) + '%'); if (ls >= 8 && t !== t.toUpperCase()) hit(m, 'wide-tracking', n, ls.toFixed(1) + '%');
      const lh = n.lineHeight && typeof n.lineHeight === 'object' && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value / fs : null; if (lh && fs <= 18 && lh < 1.2 && t.length > 40) hit(m, 'tight-line-height', n, lh.toFixed(2));
      if (fn && /mono/i.test(fn) && t.length > 60 && !/\d{4,}|[{}();=]/.test(t)) hit(m, 'monospace-costume', n);
      // eyebrow / kicker: short ALL-CAPS small text immediately above a much larger heading
      const sib = n.parent && 'children' in n.parent ? n.parent.children : []; const i = sib.indexOf(n); const nx = sib[i + 1];
      if (t.length >= 3 && t.length <= 32 && t === t.toUpperCase() && /[A-Z]/.test(t) && fs <= 14 && nx && nx.type === 'TEXT' && typeof nx.fontSize === 'number' && nx.fontSize >= fs * 1.6) hit(M, 'eyebrow-kicker', n, t);
      if (/^0[1-9]\.?$/.test(t.trim()) && fs >= 16) hit(m, 'numbered-section-markers', n, t.trim());
      continue; }
    // sizes on the 2/4 scale (only own nodes, not inside library instances or OS chrome)
    const sysN = inChrome(n);
    if (!sysN && n.type !== 'INSTANCE' && 'layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') { for (const k of ['itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) if (typeof n[k] === 'number' && n[k] % SCALE && !(n.boundVariables && n.boundVariables[k])) { hit(M, 'odd-size', n, k + ' ' + n[k]); break; } }
    if (!sysN && typeof n.cornerRadius === 'number' && n.cornerRadius % SCALE && n.cornerRadius < 999 && n.cornerRadius < Math.min(n.width, n.height) / 2 - 0.5 && !(n.boundVariables && n.boundVariables.topLeftRadius)) hit(M, 'odd-size', n, 'radius ' + n.cornerRadius);   // full pills (radius = half the height) are fine
    // spacer frames: empty frames used only for space inside a layout
    if (!sysN && (n.type === 'FRAME' || n.type === 'RECTANGLE') && n.parent && n.parent.layoutMode && n.parent.layoutMode !== 'NONE' && (/spacer|space|gap/i.test(n.name) || (n.type === 'FRAME' && !n.children.length && !(Array.isArray(n.fills) && n.fills.some(vis)) && !(n.strokes || []).some(vis) && !(n.effects || []).length))) hit(M, 'spacer-frame', n);   // any fill (incl. image) = content
    // text and a visual crammed side by side in a narrow cell
    if ('children' in n && n.layoutMode === 'HORIZONTAL' && n.width < 320 && n.children.some(c => c.type === 'TEXT' || (c.type === 'FRAME' && c.children && c.children.some(x => x.type === 'TEXT'))) && n.children.some(c => /chart|graph|spark|bar|ring|donut|progress/i.test(c.name) || c.type === 'VECTOR' && c.width > 40)) hit(M, 'text-visual-adjacent', n, Math.round(n.width) + 'px cell');
    // badges clipped by a parent that clips content
    if (/badge|count|dot|notif/i.test(n.name) && n.parent && n.parent.clipsContent && (n.x < 0 || n.y < 0 || n.x + n.width > n.parent.width || n.y + n.height > n.parent.height)) hit(M, 'clipped-badge', n, 'in ' + n.parent.name);
    // commerce: product images must be real photos
    if (DOMAIN === 'ecommerce' && /product|image|photo|thumb|img/i.test(n.name) && n.width >= 80 && n.height >= 80 && (n.type === 'FRAME' || n.type === 'RECTANGLE') && !(Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE'))) hit(M, 'vector-product-art', n);
    // v4: hand-made art and placeholder chrome
    const PRIM = c => ['ELLIPSE', 'RECTANGLE', 'POLYGON', 'STAR', 'VECTOR', 'BOOLEAN_OPERATION', 'LINE'].includes(c.type);
    if (!sysN && (n.type === 'FRAME' || n.type === 'GROUP') && !/^ph\//.test(n.name) && n.parent && n.parent.type !== 'INSTANCE' && 'findAll' in n) {
      const kids = n.findAll(c => c.visible !== false); const prim = kids.filter(PRIM).length; const hasImg = kids.concat([n]).some(c => Array.isArray(c.fills) && c.fills.some(f => f.type === 'IMAGE')); const hasText = kids.some(c => c.type === 'TEXT'); const hasInst = kids.some(c => c.type === 'INSTANCE');
      if (!hasImg && !hasText && !hasInst) {
        if (n.width <= 48 && n.height <= 48 && prim >= 3 && !kids.some(c => /^ph\//.test(c.name))) hit(M, 'handmade-icon', n, prim + ' shapes');
        else if (n.width > 48 && n.width <= 480 && prim >= 5 && !kids.some(c => /^ph\//.test(c.name))) hit(M, 'handmade-illustration', n, prim + ' shapes'); } }
    if (/status ?bar/i.test(n.name) && 'findAll' in n) { const v = n.findAll(c => c.type === 'VECTOR').length; const pills = n.findAll(c => c.type === 'RECTANGLE' && (c.cornerRadius || 0) >= 3).length; if (!v && pills >= 2) hit(M, 'placeholder-status-bar', n); }
    if ('children' in n && n.children.length >= 4 && n.children.filter(k => Math.abs(k.width - n.children[0].width) < 6).length >= 4) {   // rainbow tiles (with or without auto layout): first filled tile inside each sibling
      const firstTile = k => { const q = [k]; while (q.length) { const c = q.shift(); const f = c !== n && (c.type === 'FRAME' || c.type === 'RECTANGLE' || c.type === 'ELLIPSE') && c.width >= 32 && c.width <= 120 ? solidFill(c) : null; if (f) return hsl(f.color); if ('children' in c) q.push(...c.children); } return null; };
      const hues = n.children.filter(k => k.visible !== false).map(firstTile).filter(c => c && c.s > 0.2 && c.l > 0.3 && c.l < 0.985); const buckets = new Set(hues.map(c => Math.round(c.h / 40) % 9));
      if (hues.length >= 4 && buckets.size >= 4) hit(M, 'rainbow-tiles', n, buckets.size + ' hues'); }
    // decorative vector shapes inside banners/cards that hold text (diagonal panels, plates, blobs drawn by hand)
    const blurred = (n.effects || []).some(e => e.visible !== false && (e.type === 'LAYER_BLUR' || e.type === 'BACKGROUND_BLUR') && (e.radius || 0) >= 16);
    // v6: a blurred or faded colored shape on an app/BO screen is a decorative glow (the 2025-26 "atmosphere" tell), not an exemption
    if (['VECTOR', 'ELLIPSE', 'RECTANGLE', 'POLYGON'].includes(n.type) && n.width * n.height >= 6000 && !inChrome(n) && (blurred || /atmosphere|glow|aura|halo|blob/i.test(n.name))) { const sf0 = solidFill(n) || ((n.fills || []).find(p => p.visible !== false && /GRADIENT/.test(p.type))); const c0 = sf0 && (sf0.color ? hsl(sf0.color) : hsl(sf0.gradientStops[0].color));
      if (!c0 || c0.s > 0.12) { hit(MODE === 'operate' ? M : m, 'decorative-glow', n, (blurred ? 'blurred ' : '') + 'colored shape as atmosphere'); if (c0 && c0.h >= 20 && c0.h <= 62) colorHits.cream += 2; } }
    const atmosphere = blurred || (n.opacity ?? 1) <= 0.5 || /atmosphere|glow|background|bg\b|texture/i.test(n.name);
    const textHost = [n.parent, n.parent && n.parent.parent].find(h => h && h.type !== 'PAGE' && 'findAll' in h && h.findAll(c => c.type === 'TEXT').length && h.width <= 420);
    if (!sysN && !atmosphere && ['VECTOR', 'ELLIPSE', 'POLYGON', 'STAR'].includes(n.type) && n.width >= 56 && n.height >= 56 && !/chart|graph|spark|line|map|progress|ring|donut|logo|avatar|photo|qr/i.test(n.name) && !(Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE')) && textHost && !/^ph\//.test(n.parent.name)) hit(M, 'decorative-vector', n, Math.round(n.width) + '×' + Math.round(n.height) + ' in ' + textHost.name);   // soft blurred atmospheres are allowed
    // clip-art inside banners/cards that also hold text
    if (!sysN && (n.type === 'FRAME' || n.type === 'GROUP') && n.width >= 40 && n.width <= 400 && !/^ph\//.test(n.name) && n.parent && 'children' in n.parent && n.parent.children.some(c => c.type === 'TEXT' || ('findAll' in c && c.findAll(x => x.type === 'TEXT').length)) && 'findAll' in n) {
      const kids = n.findAll(c => c.visible !== false); if (kids.filter(PRIM).length >= 8 && !kids.some(c => c.type === 'TEXT' || c.type === 'INSTANCE') && !kids.concat([n]).some(c => Array.isArray(c.fills) && c.fills.some(f => f.type === 'IMAGE'))) hit(M, 'clipart', n, kids.filter(PRIM).length + ' shapes'); }
    if (DOMAIN === 'ecommerce' && (n.type === 'FRAME' || n.type === 'INSTANCE') && n.height <= 420 && n.width <= 260 && 'findAll' in n && n.findAll(c => Array.isArray(c.fills) && c.fills.some(f => f.type === 'IMAGE')).length) { const ts = n.findAll(c => c.type === 'TEXT').map(c => c.characters.trim()); const price = ts.some(t => /^Rp ?\d/.test(t)); const named = ts.some(t => /[A-Za-z]{3,}\s+[A-Za-z]{2,}/.test(t) && !/^Rp|%|sisa|terjual|habis/i.test(t));
      if (price && !named) hit(M, 'price-without-name', n); }
    const g = grad(n);
    if (g && n.width <= 480 && n.height <= 320) { const stops = g.gradientStops.map(s => hsl(s.color)).filter(c => c.s > 0.25); const spread = stops.length > 1 ? Math.max(...stops.map(c => c.h)) - Math.min(...stops.map(c => c.h)) : 0;
      hit(MODE === 'persuade' ? m : M, spread > 60 ? 'multicolor-fill' : 'gradient-fill', n); }
    { const f0 = solidFill(n); if (f0 && (!dsBound || unbound(n, f0)) && n.width * n.height > 400) { const c = hsl(f0.color);
      if (c.h >= 5 && c.h <= 25 && c.s >= 0.55 && c.l >= 0.42 && c.l <= 0.65) colorHits.terracotta++;
      if (c.h >= 110 && c.h <= 175 && c.l <= 0.2 && c.s >= 0.15) colorHits.forest++;
      if (c.h >= 65 && c.h <= 105 && c.s >= 0.45 && c.l >= 0.68) colorHits.lime++;
      if (c.l <= 0.12) colorHits.nearBlack++;
      if (c.h >= 28 && c.h <= 50 && c.s >= 0.3 && c.l >= 0.3 && c.l <= 0.7) colorHits.gold++;
      if (c.l >= 0.88 && c.l < 0.985 && c.h >= 25 && c.h <= 60 && c.s >= 0.12 && n.width >= 200) colorHits.cream++; } }
    if ((n.type === 'ELLIPSE' || (n.type === 'VECTOR' && /blob|circle|arc|shape|deco/i.test(n.name))) && n.parent && isCardish(n.parent) && n.width >= 60) {
      const pr = n.parent; const clipped = n.x < 0 || n.y < 0 || n.x + n.width > pr.width || n.y + n.height > pr.height; if (clipped || n.width >= pr.width * 0.3) hit(M, 'decorative-blob', n, 'in ' + pr.name); }
    const sf = solidFill(n); if (sf && unbound(n, sf)) { const c = hsl(sf.color); if (c.h >= 235 && c.h <= 290 && c.s > 0.45 && c.l > 0.25 && c.l < 0.75) hit(M, 'indigo-accent-off-ds', n); }
    const sh = (n.effects || []).filter(e => e.visible !== false && e.type === 'DROP_SHADOW');
    if (sh.length >= 2 || sh.some(e => e.radius >= 24 && e.color.a >= 0.2)) hit(m, 'heavy-shadow', n, sh.length + ' shadows');
    if (sh.some(e => !e.offset.x && !e.offset.y && e.radius >= 16 && hsl(e.color).s > 0.5)) hit(M, 'glow', n);
    if ((n.effects || []).some(e => e.visible !== false && e.type === 'BACKGROUND_BLUR') && n.width > 120) hit(m, 'glass-decoration', n);
    const r = typeof n.cornerRadius === 'number' ? n.cornerRadius : 0; if ((sf || g) && r >= 40 && !(n.height <= 64 && r >= n.height / 2 - 1) && n.width > 100) hit(m, 'over-rounded', n, r + 'px');
    if ('strokeLeftWeight' in n && Array.isArray(n.strokes) && n.strokes.some(vis)) { const L = n.strokeLeftWeight, R = n.strokeRightWeight, T = n.strokeTopWeight, B = n.strokeBottomWeight;
      if ((L >= 2 && !R && !T && !B) || (R >= 2 && !L && !T && !B)) hit(M, 'edge-stripe', n, (L || R) + 'px'); }
    if (isCardish(n) && raised(n) && 'children' in n) { const inner = n.findAll(c => c !== n && isCardish(c) && raised(c) && !/tooltip|popover|tip/i.test(c.name) && (typeof c.cornerRadius === 'number' ? c.cornerRadius : 0) >= 10); if (inner.length) hit(M, 'nested-cards', n, inner.length + ' inside'); }
    // icon + heading + text card grid (≥ 3 same-size siblings)
    if ('children' in n && n.children.length >= 3 && n.layoutMode && n.layoutMode !== 'NONE') { const kids = n.children.filter(k => k.visible !== false && 'children' in k);
      const same = kids.filter(k => Math.abs(k.width - kids[0].width) < 4 && Math.abs(k.height - kids[0].height) < 8);
      const iconCard = k => { const ch = k.children.filter(c => c.visible !== false); const top = ch[0]; const txt = ch.filter(c => c.type === 'TEXT').length;
        return top && (top.type === 'INSTANCE' || top.type === 'VECTOR' || (top.type === 'FRAME' && top.width <= 64)) && top.width <= 64 && txt >= 2; };
      if (same.length >= 3 && same.filter(iconCard).length >= 3 && MODE !== 'operate') hit(M, 'icon-card-grid', n, same.length + ' cards');
      else if (same.length >= 3 && same.filter(iconCard).length >= 3) hit(m, 'icon-card-grid', n, same.length + ' cards'); }
  }
  if (COPY_RULES.subtitleEverywhere) { const cards = frame.findAll(c => isCardish(c) && 'children' in c); const withSub = cards.filter(c => { const ts = c.findAll(x => x.type === 'TEXT'); return ts.length >= 2 && ts.some(x => typeof x.fontSize === 'number' && x.fontSize <= 14 && x.characters.length > 20); }); if (cards.length >= 3 && withSub.length / cards.length > 0.6) hit(m, 'subtitle-everywhere', frame, withSub.length + '/' + cards.length + ' cards'); }
  if (fonts.size === 1 && texts > 12 && MODE !== 'operate') hit(m, 'single-font-page', frame, [...fonts][0]);
  // second-order slop: the "tasteful AI" palettes and default fonts
  const ch = colorHits;
  if (ch.cream >= 2 && !ALLOW.includes('cream-ground')) hit(M, 'cream-ground', frame);
  if (ch.cream >= 1 && ch.terracotta >= 1 && ch.forest >= 1 && !ALLOW.includes('ai-palette')) hit(M, 'ai-palette-archetype', frame, 'cream + terracotta + forest green');
  else if (ch.nearBlack >= 2 && ch.lime >= 1 && !ALLOW.includes('ai-palette')) hit(M, 'ai-palette-archetype', frame, 'near-black + lime');
  else if (ch.forest >= 1 && ch.lime >= 1 && !ALLOW.includes('ai-palette')) hit(M, 'ai-palette-archetype', frame, 'forest green + lime pill');
  if (ch.cream >= 2 && ch.nearBlack >= 1 && ch.gold >= 1 && !ALLOW.includes('ai-palette')) hit(M, 'ai-palette-archetype', frame, 'cream + gold/brown + near-black "luxury" template');
  const mainFont = Object.entries(famCount).sort((a, b) => b[1] - a[1])[0];
  if (mainFont && styledShare < 0.7 && AI_FONTS.test(mainFont[0]) && mainFont[1] >= texts * 0.3 && !ALLOW.includes('font:' + mainFont[0])) hit(M, 'ai-default-font', frame, mainFont[0]);
  // Android adaptive (Google Play Tier 3 from April 2027): an Android screen should ship with foldable/tablet siblings
  if (/android/i.test(frame.name + ' ' + ((frame.parent && frame.parent.name) || '')) && !ALLOW.includes('no-foldable')) {
    const sib = (frame.parent && 'children' in frame.parent ? frame.parent.children : []).concat(figma.currentPage.children);
    if (!sib.some(x => /fold|tablet|inner|outer|large|expanded|1:1|4:3/i.test(x.name))) hit(m, 'no-foldable-variant', frame, 'Android: add outer 10:16, inner 1:1 / 4:3 and tablet frames (Play Tier 3 from April 2027)'); }
  const count = b => Object.values(b).reduce((s, a) => s + a.length, 0);
  out.push({ lint: 'slop-lint v6', frame: frame.name, mode: MODE, dsBound, styledShare: +styledShare.toFixed(2), major: count(M), minor: count(m), MAJOR: M, minor_list: m });
}
const res = JSON.stringify(out); return res.length > 12000 ? res.slice(0, 11800) + '…(truncated — lint fewer frames per call)' : out;
