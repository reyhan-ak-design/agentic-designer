/* Agentic Designer device viewer v2 (prototypes). Paste inline before </body>; zero dependencies, artifact-safe.
   Needs <html data-platform="ios|android" data-scope="normal|full"> and the whole app inside <div id="app">.
   Draws the real hardware (bezel, hinge, buttons, corner radii) and the system UI (status bar, Dynamic Island or notch,
   cameras, home indicator or gesture pill, crease), then hands the app its safe areas as CSS variables on #app:
   --sa-top/right/bottom/left, --side-col, --side-col-top, plus data-platform, data-device, data-class, data-bars,
   data-bar-edge, data-fold, data-pose. Sizes in pt (iOS) / dp (Android).
   Sources: Apple tech specs, Apple's iOS 27 design resource (iPhone Duo outer 466×678 pt, inner 951×669 / 669×951 pt, fold
   at 475.5 pt, safe areas: 84 pt vertical bar trailing on outer and inner wide, inner tall 84 top = 36 status + 48 bar and
   95 bottom; vertical Dynamic Island on both displays; Touch ID, no Face ID) via mirzaaghazadeh/iphone-duo-skills (MIT),
   simulator readings (corner radii 8/59 outer, 55 inner; camera 37 pt at 399.7,29.3); fold band 27 pt is a mockup guide; Samsung/Wikipedia specs (Galaxy Z Fold8 cover
   1248×1972 px, inner 2448×1848 px 4:3; Z Fold8 Ultra cover 1080×2520, inner 2256×2504) at Samsung's 2.625 density.
   Simulator readings are approximations: verify in Xcode Device Hub / Android Studio before shipping code.
   Keys: D next device · F fold guide · R hardware on/off. URL: ?device=<id> · ?bare=1 (screen only, system UI kept,
   for screenshots and audits) · ?sys=0 (no system UI). */
(() => {
  const S = (t, r, b, l) => ({ t, r, b, l });
  const DEVICES = {
    ios: {
      normal: [
        { id: 'iphone', name: 'iPhone 17 · 6.3"', w: 402, h: 874, hw: 'iphone', r: 62, bz: 11, sys: 'island', sa: S(62, 0, 34, 0), home: 134 },
        { id: 'iphone-small', name: 'iPhone 16e · 6.1"', w: 390, h: 844, hw: 'iphone', r: 47, bz: 12, sys: 'notch', sa: S(47, 0, 34, 0), home: 134 },
        { id: 'iphone-max', name: 'iPhone 17 Pro Max · 6.9"', w: 440, h: 956, hw: 'iphone', r: 62, bz: 11, sys: 'island', sa: S(62, 0, 34, 0), home: 134 }],
      full: [
        { id: 'duo-outer', name: 'Duo · outer (closed)', w: 466, h: 678, hw: 'duo-closed', r: [8, 59, 59, 8], bz: [17, 18, 17, 9], sys: 'side', cam: { x: 418.2, y: 47.8, d: 37, kind: 'island' }, sa: S(0, 84, 0, 0), colTop: 184, bars: 'side', home: 120 },
        { id: 'duo-inner', name: 'Duo · inner tall', w: 669, h: 951, hw: 'duo-open', r: 55, bz: 21, sys: 'top', cam: { x: 468, y: 18, d: 20, kind: 'udc' }, sa: S(36, 0, 20, 0), crease: 'h', home: 180 },
        { id: 'duo-inner-land', name: 'Duo · inner wide', w: 951, h: 669, hw: 'duo-open', r: 55, bz: 21, sys: 'side', cam: { x: 909, y: 47.8, d: 37, kind: 'island' }, sa: S(0, 84, 0, 0), colTop: 184, bars: 'side', crease: 'v', home: 180 },
        { id: 'duo-book', name: 'Duo · book (half folded)', w: 951, h: 669, hw: 'duo-open', r: 55, bz: 21, sys: 'side', cam: { x: 909, y: 47.8, d: 37, kind: 'island' }, sa: S(0, 84, 0, 0), colTop: 184, bars: 'side', crease: 'v', fold: 'v', band: 27, pose: 'book', home: 180 },
        { id: 'duo-tabletop', name: 'Duo · table (half folded)', w: 669, h: 951, hw: 'duo-open', r: 55, bz: 21, sys: 'top', cam: { x: 468, y: 18, d: 20, kind: 'udc' }, sa: S(36, 0, 20, 0), crease: 'h', fold: 'h', band: 27, pose: 'tabletop', home: 180 },
        { id: 'duo-split', name: 'Duo · Split View', w: 951, h: 669, hw: 'duo-open', r: 55, bz: 21, sys: 'side', cam: { x: 909, y: 47.8, d: 37, kind: 'island' }, sa: S(0, 0, 0, 84), colTop: 20, bars: 'side', edge: 'leading', crease: 'v', split: 471, home: 120 }]
    },
    android: {
      normal: [
        { id: 'phone', name: 'Pixel 10 · 6.3"', w: 412, h: 923, hw: 'pixel', r: 44, bz: 11, sys: 'android', cam: { x: 206, y: 26, d: 22, kind: 'hole' }, sa: S(52, 0, 24, 0), home: 108 },
        { id: 'phone-small', name: 'Galaxy A · 6.7"', w: 360, h: 800, hw: 'galaxy', r: 30, bz: [10, 10, 15, 10], sys: 'android', cam: { x: 180, y: 20, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), home: 96 }],
      full: [
        { id: 'fold-outer', name: 'Z Fold8 · cover', w: 475, h: 751, hw: 'fold-closed', r: 28, bz: [19, 13, 19, 9], sys: 'android', cam: { x: 237.5, y: 22, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), home: 108 },
        { id: 'fold-inner-land', name: 'Z Fold8 · inner (4:3)', w: 933, h: 704, hw: 'fold-open', r: 26, bz: [24, 21, 24, 21], sys: 'android', cam: { x: 700, y: 20, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), crease: 'v', home: 140 },
        { id: 'fold-inner', name: 'Z Fold8 · inner tall', w: 704, h: 933, hw: 'fold-open', r: 26, bz: [21, 24, 21, 24], sys: 'android', cam: { x: 20, y: 233, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), crease: 'h', home: 140 },
        { id: 'fold-book', name: 'Z Fold8 · book (half open)', w: 933, h: 704, hw: 'fold-open', r: 26, bz: [24, 21, 24, 21], sys: 'android', cam: { x: 700, y: 20, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), crease: 'v', fold: 'v', band: 24, pose: 'book', home: 140 },
        { id: 'fold-tabletop', name: 'Z Fold8 · table (half open)', w: 704, h: 933, hw: 'fold-open', r: 26, bz: [21, 24, 21, 24], sys: 'android', cam: { x: 20, y: 233, d: 16, kind: 'hole' }, sa: S(40, 0, 24, 0), crease: 'h', fold: 'h', band: 24, pose: 'tabletop', home: 140 },
        { id: 'fold-ultra-outer', name: 'Z Fold8 Ultra · cover', w: 411, h: 960, hw: 'fold-closed', r: 30, bz: [19, 15, 19, 10], sys: 'android', cam: { x: 205.5, y: 22, d: 14, kind: 'hole' }, sa: S(40, 0, 24, 0), home: 108 },
        { id: 'fold-ultra-inner', name: 'Z Fold8 Ultra · inner', w: 859, h: 954, hw: 'fold-open', r: 26, bz: 23, sys: 'android', cam: { x: 645, y: 22, d: 14, kind: 'hole' }, sa: S(40, 0, 24, 0), crease: 'v', home: 140 },
        { id: 'tablet', name: 'Tablet 11" (landscape)', w: 1280, h: 800, hw: 'tablet', r: 20, bz: 26, sys: 'android', cam: { x: 640, y: -13, d: 8, kind: 'bezel' }, sa: S(32, 0, 24, 0), home: 160 }]
    }
  };
  const root = document.documentElement, app = document.getElementById('app'); if (!app) return;
  const platform = root.dataset.platform === 'android' ? 'android' : 'ios', scope = root.dataset.scope === 'full' ? 'full' : 'normal';
  const list = DEVICES[platform].normal.concat(scope === 'full' ? DEVICES[platform].full : []);
  const q = new URLSearchParams(location.search), bare = q.has('bare'), noSys = q.get('sys') === '0';
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let idx = Math.max(0, list.findIndex(d => d.id === (q.get('device') || store.get('dv-device-' + platform))));
  let showFold = false, showHw = !bare;
  const IOSF = '-apple-system,"SF Pro Text","SF Pro",system-ui,sans-serif', ANDF = '"Google Sans","Roboto",system-ui,sans-serif';
  const css = document.createElement('style');
  css.textContent = `
  .dv-stage{min-height:100vh;display:flex;flex-direction:column;align-items:center;gap:16px;padding:16px;box-sizing:border-box;background:var(--dv-stage,#e8e8ec);color:#1c1c1e}
  @media (prefers-color-scheme:dark){.dv-stage{background:var(--dv-stage-dark,#141417);color:#f2f2f7}}
  .dv-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:100%;font:500 12px/1.2 system-ui,-apple-system,sans-serif}
  .dv-bar button{border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;border-radius:999px;padding:8px 12px;cursor:pointer;min-height:32px}
  .dv-bar button[aria-pressed="true"]{background:rgba(127,127,127,.22);font-weight:600}
  .dv-wrap{position:relative;flex:none;transform-origin:top center}
  .dv-hw{position:relative;box-sizing:content-box}
  .dv-scr{position:relative;overflow:hidden;container-type:inline-size;isolation:isolate;background:#000}
  .dv-scr > #app{position:absolute;inset:0;overflow:auto}
  .dv-bare .dv-scr{border-radius:0!important}
  .dv-btn{position:absolute;border-radius:2px;pointer-events:none}
  .dv-hinge{position:absolute;pointer-events:none}
  .dv-sys,.dv-sys *{pointer-events:none;box-sizing:border-box}
  .dv-sys{position:absolute;inset:0;z-index:2147483640}
  .dv-sys .t::after{content:attr(data-t)}
  .dv-sys svg{display:block;fill:currentColor}
  .dv-row{position:absolute;display:flex;align-items:center;gap:6px}
  .dv-island{position:absolute;background:#000;border-radius:999px}
  .dv-cam{position:absolute;border-radius:50%}
  .dv-cam.hole{background:radial-gradient(circle at 40% 38%,#2a3140 0 18%,#07080a 34%,#000 70%);box-shadow:0 0 0 1px rgba(0,0,0,.9)}
  .dv-cam.udc{background:radial-gradient(circle,rgba(127,127,127,.10) 0 45%,rgba(127,127,127,.05) 60%,transparent 72%);mix-blend-mode:multiply}
  .dv-cam.lens{background:radial-gradient(circle at 38% 36%,#323a4a 0 16%,#0b0c10 32%,#000 64%)}
  .dv-home{position:absolute;height:5px;border-radius:3px;transform:translateX(-50%)}
  .dv-home.android{height:4px;border-radius:2px}
  .dv-crease{position:absolute;pointer-events:none;z-index:2147483641}
  .dv-shade{position:absolute;inset:0;pointer-events:none;z-index:2147483642}
  .dv-fold{position:absolute;pointer-events:none;z-index:2147483646;background:repeating-linear-gradient(45deg,rgba(255,59,48,.16) 0 6px,transparent 6px 12px);outline:1px dashed rgba(255,59,48,.6);opacity:0;transition:opacity .15s}
  .dv-fold.on{opacity:1}
  .dv-other{position:absolute;top:0;bottom:0;right:0;background:#f2f2f7;overflow:hidden}
  @media (prefers-color-scheme:dark){.dv-other{background:#1c1c1e}}
  .dv-other i{position:absolute;display:block;border-radius:12px;background:rgba(127,127,127,.16)}
  .dv-divider{position:absolute;top:0;bottom:0;background:#000;z-index:2147483639}
  .dv-divider::after{content:"";position:absolute;left:50%;top:50%;width:4px;height:44px;margin:-22px 0 0 -2px;border-radius:2px;background:rgba(255,255,255,.55)}
  .dv-label{font:500 12px/1.3 system-ui,sans-serif;opacity:.7;text-align:center}`;
  document.head.appendChild(css);
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
  const stage = el('div', 'dv-stage' + (bare ? ' dv-bare' : '')), bar = el('div', 'dv-bar'), wrap = el('div', 'dv-wrap'), hw = el('div', 'dv-hw', wrap), scr = el('div', 'dv-scr', hw), label = el('div', 'dv-label');
  bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Device');
  const fold = el('div', 'dv-fold'); fold.setAttribute('data-dv-fold', ''); fold.setAttribute('aria-hidden', 'true');
  const sys = el('div', 'dv-sys'); sys.setAttribute('aria-hidden', 'true');
  const crease = el('div', 'dv-crease'), shade = el('div', 'dv-shade'), other = el('div', 'dv-other'), divider = el('div', 'dv-divider');
  [crease, shade, other, divider].forEach(x => x.setAttribute('aria-hidden', 'true'));
  app.parentNode.insertBefore(stage, app); scr.appendChild(app); scr.append(other, divider, crease, shade, sys, fold);
  if (!bare) stage.appendChild(bar); stage.appendChild(wrap); if (!bare) stage.appendChild(label);
  if (bare) stage.style.padding = '0';
  list.forEach((d, i) => { const b = el('button', '', bar); b.type = 'button'; b.textContent = d.name; b.onclick = () => set(i); });
  const ICON = {
    sig: '<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
    wifi: '<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.2A10.3 10.3 0 0 0 8 .6 10.3 10.3 0 0 0 .8 3.5L2 4.7a8.6 8.6 0 0 1 6-2.4Zm0 3.4c1.4 0 2.7.5 3.7 1.4l1.2-1.2A7 7 0 0 0 8 4a7 7 0 0 0-4.9 1.9l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Zm0 3.3c.6 0 1.2.2 1.6.6L8 11.4 6.4 9.6c.4-.4 1-.6 1.6-.6Z"/></svg>',
    bat: '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".38"/><rect x="2" y="2" width="20" height="9" rx="2.4"/><path d="M25 4.4v4.2c.8-.3 1.4-1.1 1.4-2.1s-.6-1.8-1.4-2.1Z" opacity=".4"/></svg>',
    aWifi: '<svg width="17" height="17" viewBox="0 0 24 24"><path d="M12 20.5 .6 8.2C3.7 5.5 7.7 4 12 4s8.3 1.5 11.4 4.2L12 20.5Z"/></svg>',
    aSig: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M21 3v18H3L21 3Z"/></svg>',
    aBat: '<svg width="9" height="16" viewBox="0 0 9 16"><rect x="2.5" y="0" width="4" height="2" rx=".6"/><rect x="0" y="1.6" width="9" height="14.4" rx="1.6"/></svg>'
  };
  const rad = r => Array.isArray(r) ? r.map(x => x + 'px').join(' ') : r + 'px';
  const box = v => Array.isArray(v) ? v : [v, v, v, v];
  function widthClass(w) { return platform === 'android' ? (w < 600 ? 'compact' : w < 840 ? 'medium' : 'expanded') : (w < 600 ? 'compact' : 'regular'); }
  // ---------- hardware ----------
  function drawHardware(d) {
    hw.querySelectorAll('.dv-btn,.dv-hinge').forEach(x => x.remove());
    if (!showHw) { Object.assign(hw.style, { padding: '0', background: 'none', borderRadius: '0', boxShadow: 'none' }); return [0, 0, 0, 0]; }
    const [t, r, b, l] = box(d.bz), sr = box(d.r);
    const metal = d.hw.startsWith('duo') || d.hw === 'iphone' ? '#8e8e93' : d.hw.startsWith('fold') ? '#5f6368' : '#3c4043';
    const body = d.hw === 'iphone' || d.hw.startsWith('duo') ? 'linear-gradient(160deg,#2c2c2f,#0b0b0c 55%,#1d1d20)' : 'linear-gradient(160deg,#26282b,#0a0a0b 55%,#1b1c1e)';
    const outer = [sr[0] + Math.max(t, l), sr[1] + Math.max(t, r), sr[2] + Math.max(b, r), sr[3] + Math.max(b, l)];
    if (d.hw === 'duo-closed' || d.hw === 'fold-closed') { outer[0] = Math.min(outer[0], 16); outer[3] = Math.min(outer[3], 16); }
    Object.assign(hw.style, { padding: `${t}px ${r}px ${b}px ${l}px`, background: body, borderRadius: rad(outer),
      boxShadow: `inset 0 0 0 2.5px ${metal},inset 0 0 0 3.5px rgba(0,0,0,.6),0 1px 0 4px rgba(255,255,255,.03),0 30px 60px -20px rgba(0,0,0,.45),0 12px 24px -12px rgba(0,0,0,.35)` });
    const W = d.w + l + r, H = d.h + t + b;
    const btn = (side, y, len) => { const e = el('div', 'dv-btn', hw); e.style.background = `linear-gradient(${side === 'l' ? 90 : 270}deg,${metal},#3a3a3c)`;
      if (side === 'l' || side === 'r') Object.assign(e.style, { top: y + 'px', height: len + 'px', width: '3.5px', [side === 'l' ? 'left' : 'right']: '-3px' });
      else Object.assign(e.style, { left: y + 'px', width: len + 'px', height: '3.5px', top: '-3px' }); };
    const hinge = side => { const e = el('div', 'dv-hinge', hw); Object.assign(e.style, side === 'l'
      ? { left: '-7px', top: '10px', bottom: '10px', width: '12px', borderRadius: '8px 0 0 8px', background: 'linear-gradient(90deg,#1a1a1c,#6d6d72 35%,#2a2a2d 70%,#111)' }
      : {}); };
    if (d.hw === 'iphone') { btn('l', H * .14, 32); btn('l', H * .22, 58); btn('l', H * .30, 58); btn('r', H * .24, 92); if (d.r > 50) btn('r', H * .55, 52); }
    if (d.hw === 'duo-closed') { hinge('l'); btn('r', H * .16, 70); btn('t', W * .58, 46); btn('t', W * .72, 46); }
    if (d.hw === 'duo-open') { if (d.w > d.h) { btn('t', W * .80, 46); btn('t', W * .88, 46); } else btn('r', H * .1, 46); }
    if (d.hw === 'pixel' || d.hw === 'galaxy') { btn('r', H * .22, 50); btn('r', H * .31, 92); }
    if (d.hw === 'fold-closed') { hinge('l'); btn('r', H * .25, 84); btn('r', H * .38, 50); }
    if (d.hw === 'fold-open') { if (d.w > d.h) { btn('t', W * .73, 84); btn('t', W * .86, 50); } else btn('r', H * .12, 84); }
    if (d.hw === 'tablet') { btn('t', W * .82, 50); btn('r', H * .14, 70); }
    return [t, r, b, l];
  }
  // ---------- system UI ----------
  function drawSystem(d) {
    sys.innerHTML = ''; if (noSys) return;
    const ios = platform === 'ios', f = ios ? IOSF : ANDF, content = d.split ? d.split : d.w - (d.sa.r || 0) - (d.sa.l || 0), cx = (d.sa.l || 0) + content / 2;
    const add = (cls, style, html) => { const e = el('div', cls, sys); Object.assign(e.style, style); if (html) e.innerHTML = html; return e; };
    const time = (style, size, weight) => add('t', { position: 'absolute', font: `${weight} ${size}px/1 ${f}`, letterSpacing: ios ? '-.2px' : '.1px', ...style }).setAttribute('data-t', '9:41');
    if (d.sys === 'island' || d.sys === 'notch') {
      const iw = d.sys === 'island' ? 126 : 162, ih = d.sys === 'island' ? 37 : 32, iy = d.sys === 'island' ? 11 : 0, cy = d.sys === 'island' ? iy + ih / 2 : 24;
      const ear = (d.w - iw) / 2;
      add('dv-island', d.sys === 'island' ? { left: (d.w - iw) / 2 + 'px', top: iy + 'px', width: iw + 'px', height: ih + 'px' }
        : { left: (d.w - iw) / 2 + 'px', top: '-1px', width: iw + 'px', height: ih + 1 + 'px', borderRadius: '0 0 20px 20px' });
      time({ left: 0, width: ear + 'px', textAlign: 'center', top: cy - 8.5 + 'px', paddingLeft: '12px' }, 17, 600);
      add('dv-row', { right: 0, width: ear + 'px', justifyContent: 'center', top: cy - 6.5 + 'px', paddingRight: '8px' }, ICON.sig + ICON.wifi + ICON.bat);
    } else if (d.sys === 'top') {
      time({ left: '28px', top: '9px' }, 15, 600);
      add('dv-row', { right: '24px', top: '10px' }, ICON.sig + ICON.wifi + ICON.bat);
    } else if (d.sys === 'side') {
      const cxCol = d.w - 42;
      if (d.cam && d.cam.kind === 'island') add('dv-island', { left: d.cam.x - d.cam.d / 2 + 'px', top: '11px', width: d.cam.d + 'px', height: '98px' });
      const ty = d.cam && d.cam.kind === 'island' ? 120 : 70;
      time({ left: cxCol - 42 + 'px', width: '84px', textAlign: 'center', top: ty + 'px' }, 15, 600);
      add('dv-row', { left: cxCol - 42 + 'px', width: '84px', justifyContent: 'center', top: ty + 22 + 'px', gap: '5px' }, ICON.sig + ICON.wifi);
      add('dv-row', { left: cxCol - 42 + 'px', width: '84px', justifyContent: 'center', top: ty + 40 + 'px' }, ICON.bat);
    } else if (d.sys === 'android') {
      const sh = d.sa.t, mid = sh / 2;
      time({ left: (d.w > 700 ? 28 : 24) + 'px', top: mid - 7 + 'px' }, 14, 500);
      add('dv-row', { right: (d.w > 700 ? 28 : 22) + 'px', top: mid - 8 + 'px', gap: '5px' }, ICON.aWifi + ICON.aSig + ICON.aBat);
    }
    if (d.cam && d.cam.kind !== 'island') { const c = add('dv-cam ' + (d.cam.kind === 'udc' ? 'udc' : d.cam.kind === 'bezel' ? 'lens' : 'hole'), { left: d.cam.x - d.cam.d / 2 + 'px', top: d.cam.y - d.cam.d / 2 + 'px', width: d.cam.d + 'px', height: d.cam.d + 'px' });
      if (d.cam.kind === 'bezel') { c.style.top = -(box(d.bz)[0] / 2) - d.cam.d / 2 + 'px'; if (!showHw) c.remove(); } }
    if (d.cam && d.cam.kind === 'island') { /* camera sits inside the vertical island */ }
    if (d.home) add('dv-home' + (ios ? '' : ' android'), { left: cx + 'px', bottom: (ios ? 8 : 10) + 'px', width: d.home + 'px' });
    tone();
  }
  // status/home colour follows the app's background under them (or #app[data-status="light|dark"])
  function bgAt(x, y) { for (const e of document.elementsFromPoint(x, y)) { if (!app.contains(e) && e !== app) continue; const c = getComputedStyle(e).backgroundColor; const m = c.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > .5)) return m.slice(0, 3).map(Number); } return null; }
  function lum(c) { if (!c) return 1; const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; }
  function tone() {
    const d = list[idx], sr = scr.getBoundingClientRect(), k = sr.width / d.w || 1, forced = app.dataset.status;
    const fg = (x, y) => forced ? (forced === 'light' ? '#fff' : '#000') : (lum(bgAt(sr.left + x * k, sr.top + y * k)) > .4 ? '#000' : '#fff');
    const top = d.sys === 'side' ? fg(d.w - 20, 150) : fg(d.w * .15, Math.max(6, (d.sa.t || 20) / 2));
    sys.querySelectorAll('.t,.dv-row').forEach(e => e.style.color = top);
    const h = sys.querySelector('.dv-home'); if (h) { const c = fg(parseFloat(h.style.left), d.h - 10); h.style.background = c; h.style.opacity = c === '#000' ? '.85' : '.9'; }
  }
  // ---------- fold, crease, pose, split ----------
  function drawFold(d) {
    const v = (d.crease || d.fold) === 'v', mid = (v ? d.w : d.h) / 2;
    if (d.crease) { const cw = Math.round((v ? d.w : d.h) * .028); Object.assign(crease.style, v ? { display: 'block', left: mid - cw / 2 + 'px', top: 0, width: cw + 'px', height: '100%' } : { display: 'block', top: mid - cw / 2 + 'px', left: 0, height: cw + 'px', width: '100%' });
      crease.style.background = `linear-gradient(${v ? 90 : 180}deg,transparent,rgba(0,0,0,.035) 30%,rgba(255,255,255,.07) 48%,rgba(0,0,0,.05) 56%,transparent)`; } else crease.style.display = 'none';
    if (d.pose) { shade.style.display = 'block'; const a = d.pose === 'book' ? 90 : 180;
      shade.style.background = `linear-gradient(${a}deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.05) 40%,rgba(0,0,0,.13) 49.6%,rgba(255,255,255,.10) 50.4%,rgba(255,255,255,.03) 58%,rgba(0,0,0,0) 72%,rgba(0,0,0,.05) 100%)`; } else shade.style.display = 'none';
    if (d.fold) { const b = d.band || 24; fold.style.display = 'block'; fold.classList.toggle('on', showFold);
      Object.assign(fold.style, d.fold === 'v' ? { left: (d.w - b) / 2 + 'px', top: 0, width: b + 'px', height: '100%' } : { top: (d.h - b) / 2 + 'px', left: 0, height: b + 'px', width: '100%' });
      app.style.setProperty('--fold-start', ((d.fold === 'v' ? d.w : d.h) - b) / 2 + 'px'); app.style.setProperty('--fold-size', b + 'px');
    } else { fold.style.display = 'none'; app.style.removeProperty('--fold-start'); app.style.removeProperty('--fold-size'); }
    if (d.split) { const gap = d.w - d.split * 2; app.style.right = 'auto'; app.style.width = d.split + 'px';
      Object.assign(divider.style, { display: 'block', left: d.split + 'px', width: gap + 'px' }); Object.assign(other.style, { display: 'block', width: d.split + 'px' });
      const ow = d.split - 84; other.innerHTML = [[16, 20, ow - 32, 34], [16, 74, ow - 32, 132], [16, 222, (ow - 44) / 2, 120], [28 + (ow - 44) / 2, 222, (ow - 44) / 2, 120], [16, 358, ow - 32, 64], [16, 430, ow - 32, 64], [16, 502, ow - 32, 64], [d.split - 74, 150, 64, 64], [d.split - 74, d.h - 200, 64, 170]]
        .map(([x, y, w, h], i) => `<i style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${i > 6 ? 32 : 14}px"></i>`).join('');
    } else { app.style.right = ''; app.style.width = ''; divider.style.display = 'none'; other.style.display = 'none'; other.innerHTML = ''; }
  }
  function set(i) {
    idx = (i + list.length) % list.length; const d = list[idx];
    scr.style.width = d.w + 'px'; scr.style.height = d.h + 'px'; scr.style.borderRadius = rad(d.r);
    const [t, r, b, l] = drawHardware(d), W = d.w + l + r, H = d.h + t + b;
    const scale = bare ? 1 : Math.min(1, (innerWidth - 48) / W, (innerHeight - 150) / H);
    wrap.style.transform = scale < 1 ? `scale(${scale})` : ''; wrap.style.marginBottom = scale < 1 ? `${-(1 - scale) * H}px` : '';
    const sa = d.sa, wc = widthClass(d.split || d.w);
    Object.assign(app.dataset, { device: d.id, class: wc, bars: d.bars || 'bottom', barEdge: d.edge || 'trailing', fold: d.fold || 'none', pose: d.pose || 'flat', platform });
    const v = { '--dv-w': (d.split || d.w) + 'px', '--dv-h': d.h + 'px', '--sa-top': sa.t + 'px', '--sa-right': sa.r + 'px', '--sa-bottom': sa.b + 'px', '--sa-left': sa.l + 'px', '--side-col': d.bars === 'side' ? '84px' : '0px', '--side-col-top': (d.colTop || 0) + 'px' };
    for (const k in v) app.style.setProperty(k, v[k]);
    drawFold(d); drawSystem(d);
    [...bar.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === idx)));
    label.textContent = `${d.name} · ${d.w} × ${d.h} ${platform === 'ios' ? 'pt' : 'dp'} · ${wc}${d.split ? ' · this app ' + d.split + ' wide' : ''}${d.fold ? ' · F shows the fold band' : ''}`;
    store.set('dv-device-' + platform, d.id); requestAnimationFrame(() => { alignFold(); tone(); });
    app.dispatchEvent(new CustomEvent('dv:change', { bubbles: true, detail: { id: d.id, w: d.split || d.w, h: d.h, platform, widthClass: wc, bars: d.bars || 'bottom', fold: d.fold || 'none', pose: d.pose || 'flat', safeArea: sa } }));
  }
  // Elements marked .ad-split or [data-fold-align] get --fold-local: where the fold starts inside them (unscaled px), so a
  // two-pane grid can put its gutter exactly on the fold.
  function alignFold() {
    const d = list[idx], sr = scr.getBoundingClientRect(), k = sr.width / d.w || 1;
    for (const e of app.querySelectorAll('.ad-split,[data-fold-align]')) {
      if (!d.fold) { e.style.removeProperty('--fold-local'); continue; }
      const r = e.getBoundingClientRect(), fs = parseFloat(getComputedStyle(app).getPropertyValue('--fold-start')) || 0;
      e.style.setProperty('--fold-local', Math.max(0, fs - (d.fold === 'v' ? (r.left - sr.left) : (r.top - sr.top)) / k) + 'px');
    }
  }
  let mo = 0; new MutationObserver(() => { cancelAnimationFrame(mo); mo = requestAnimationFrame(() => { alignFold(); tone(); }); }).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-status'] });
  addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.key === 'd' || e.key === 'D') set(idx + 1); if (e.key === 'f' || e.key === 'F') { showFold = !showFold; set(idx); } if (e.key === 'r' || e.key === 'R') { showHw = !showHw; set(idx); } });
  addEventListener('resize', () => set(idx)); addEventListener('hashchange', () => setTimeout(tone, 50));
  app.addEventListener('scroll', () => tone(), true);
  set(idx);
})();
