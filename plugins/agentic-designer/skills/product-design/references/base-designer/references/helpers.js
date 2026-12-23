// Agentic Designer — helpers.js (prepend to every use_figma build script). Keep this file stable (cache-friendly).
// M = manifest subset injected by the builder: { comps:{name:{key, props}}, vars:{name:key}, text:{name:key}, effects:{name:key} }
const H = (() => {
  const varCache = {}, compCache = {}, textCache = {};
  async function v(name) { if (varCache[name]) return varCache[name]; const key = M.vars[name]; if (!key) throw new Error('token not in manifest: ' + name);
    return (varCache[name] = await figma.variables.importVariableByKeyAsync(key)); }
  async function preload(varNames = [], compNames = [], textNames = []) { // batch imports in parallel
    await Promise.all([...varNames.map(v), ...compNames.map(comp), ...textNames.map(ts)]); }
  async function comp(name) { if (compCache[name]) return compCache[name]; const c = M.comps[name]; if (!c) throw new Error('component not in manifest: ' + name);
    const n = c.set ? await figma.importComponentSetByKeyAsync(c.key) : await figma.importComponentByKeyAsync(c.key); return (compCache[name] = n); }
  async function ts(name) { if (textCache[name]) return textCache[name]; const key = M.text[name]; if (!key) throw new Error('text style not in manifest: ' + name);
    const s = await figma.importStyleByKeyAsync(key); await figma.loadFontAsync(s.fontName); return (textCache[name] = s); }
  // instance with variant + text/boolean props
  async function inst(name, variant = {}, props = {}) { if (PAGE) guard(); const c = await comp(name); let n;
    if (c.type === 'COMPONENT_SET') { const match = c.children.find(k => Object.entries(variant).every(([p, val]) => k.variantProperties?.[p] === val)) || c.defaultVariant; n = match.createInstance(); }
    else n = c.createInstance();
    if (Object.keys(props).length) { const defs = n.componentProperties, set = {};
      for (const [k, val] of Object.entries(props)) { const full = Object.keys(defs).find(d => d === k || d.split('#')[0] === k); if (full) set[full] = val; } n.setProperties(set); }
    return n; }
  async function fill(node, token) { const p = figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await v(token)); node.fills = [p]; }
  async function stroke(node, token, weightToken) { const p = figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await v(token)); node.strokes = [p];
    if (weightToken) node.setBoundVariable('strokeWeight', await v(weightToken)); }
  async function space(node, { gap, px, py, pt, pb, pl, pr, radius } = {}) { const b = async (f, t) => t && node.setBoundVariable(f, await v(t));
    await b('itemSpacing', gap); await b('paddingLeft', pl || px); await b('paddingRight', pr || px); await b('paddingTop', pt || py); await b('paddingBottom', pb || py);
    if (radius) for (const f of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) node.setBoundVariable(f, await v(radius)); }
  function stack(dir, name, parent) { const f = figma.createAutoLayout ? figma.createAutoLayout(dir === 'h' ? 'HORIZONTAL' : 'VERTICAL') : figma.createFrame();
    if (!figma.createAutoLayout) f.layoutMode = dir === 'h' ? 'HORIZONTAL' : 'VERTICAL'; f.name = name; f.fills = []; if (parent) { parent.appendChild(f); f.layoutSizingHorizontal = 'FILL'; } return f; }
  async function txt(styleName, chars, colorToken, parent) { const s = await ts(styleName); const t = figma.createText(); await t.setTextStyleIdAsync(s.id); t.characters = chars;
    if (colorToken) await fill(t, colorToken); if (parent) { parent.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; } return t; }
  function add(parent, node, sizing = 'FILL') { parent.appendChild(node); if (parent.layoutMode && parent.layoutMode !== 'NONE') node.layoutSizingHorizontal = sizing; return node; }
  const created = []; const track = n => (created.push(n.id), n);
  // ---- v1.2.3: safe returns + icon swap ----
  // use_figma results above ~19k characters fail (SSE parse error) — always return through H.out (≤ 12k chars, summarised)
  function out(data, max = 12000) { let t = typeof data === 'string' ? data : JSON.stringify(data);
    if (t.length <= max) return data; if (Array.isArray(data)) { let n = data.length; while (n > 1 && JSON.stringify(data.slice(0, n)).length > max - 200) n = Math.floor(n * 0.7);
      return { items: data.slice(0, n), truncated: data.length - n, note: 'filter or page on the Figma side for the rest' }; }
    return { text: t.slice(0, max - 200), truncated: t.length - (max - 200), note: 'filter on the Figma side' }; }
  // swap an icon instance and restore fills/radius from the new main component (prevents blank icons after swapComponent)
  async function swapIcon(instance, key) { const c = await figma.importComponentByKeyAsync(key); instance.swapComponent(c);
    instance.findAll(n => 'fills' in n).forEach(n => { try { if (Array.isArray(n.fills) && n.fills.length === 0 && n.type !== 'FRAME') n.fills = []; } catch {} });
    try { const mc = await instance.getMainComponentAsync(); if (mc && 'cornerRadius' in mc && typeof mc.cornerRadius === 'number') instance.cornerRadius = mc.cornerRadius; } catch {}
    const vis = instance.findAll(n => n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION').filter(n => Array.isArray(n.fills) && n.fills.some(f => f.visible !== false) || Array.isArray(n.strokes) && n.strokes.length);
    if (!vis.length) for (const n of instance.findAll(n => n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION')) { try { n.resetOverrides && n.resetOverrides(); } catch {} }
    try { instance.resetOverrides && instance.findAll(() => false); } catch {}
    return instance; }
  // ---- v1.2.7: real icons + real OS chrome ----
  // icon(svg) — svg string from tools/icon-svg.mjs (Phosphor) or a DS icon; never hand-drawn shapes. Named "ph/<name>".
  function icon(svg, name, size = 24, color) { const f = figma.createNodeFromSvg(svg); f.name = 'ph/' + name; f.resize(size, size); f.fills = [];
    f.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    if (color) f.findAll(n => n.type === 'VECTOR').forEach(v => { v.fills = [{ type: 'SOLID', color }]; });
    return f; }
  // statusBar({ signal, wifi, battery }) — svgs from icon-svg (cell-signal-full, wifi-high, battery-full; fill weight, size 18).
  async function statusBar(svgs, { width = 390, dark = false, time = '9:41', platform = 'ios' } = {}) {
    const ink = dark ? { r: 1, g: 1, b: 1 } : { r: 0, g: 0, b: 0 };
    const bar = figma.createFrame(); bar.name = 'Status bar'; bar.layoutMode = 'HORIZONTAL'; bar.primaryAxisAlignItems = 'SPACE_BETWEEN'; bar.counterAxisAlignItems = 'CENTER';
    bar.resize(width, platform === 'ios' ? 54 : 32); bar.paddingLeft = platform === 'ios' ? 32 : 16; bar.paddingRight = platform === 'ios' ? 28 : 16; bar.paddingTop = platform === 'ios' ? 18 : 6; bar.fills = [];
    let font = { family: 'SF Pro Text', style: 'Semibold' }; try { await figma.loadFontAsync(font); } catch { font = { family: 'Inter', style: 'Semi Bold' }; await figma.loadFontAsync(font); }
    const t = figma.createText(); t.fontName = font; t.characters = time; t.fontSize = platform === 'ios' ? 17 : 14; t.fills = [{ type: 'SOLID', color: ink }]; bar.appendChild(t);
    const right = figma.createFrame(); right.name = 'System icons'; right.layoutMode = 'HORIZONTAL'; right.itemSpacing = 6; right.counterAxisAlignItems = 'CENTER'; right.primaryAxisSizingMode = 'AUTO'; right.counterAxisSizingMode = 'AUTO'; right.fills = [];
    for (const k of ['signal', 'wifi', 'battery']) if (svgs[k]) right.appendChild(icon(svgs[k], k, k === 'battery' ? 26 : 18, ink));
    bar.appendChild(right); return bar; }
  // ---- v1.2.1: page guard, slot warm-up, recipes, spec builds ----
  let PAGE = null;
  async function page(nameOrId) { const pg = figma.root.children.find(p => p.id === nameOrId || p.name === nameOrId); if (!pg) throw new Error(`page not found: ${nameOrId} (pages: ${figma.root.children.map(p => p.name).join(', ')})`);
    if (figma.currentPage !== pg) await figma.setCurrentPageAsync(pg); PAGE = pg; return pg; }
  function guard() { if (!PAGE) throw new Error('call await H.page("<work page>") first — builders never write to an undeclared page'); if (figma.currentPage !== PAGE) throw new Error(`current page is "${figma.currentPage.name}", expected "${PAGE.name}"`); }
  function slot(root, predicate) { root.findAll(() => true); return root.findOne(predicate); }   // warm instance/SLOT subtrees before lookup
  async function recipe(key, parent) { guard(); const c = await figma.importComponentByKeyAsync(key); const n = c.createInstance(); if (parent) add(parent, n); track(n); return n; }
  // spec: { type: 'h'|'v'|'text'|'inst'|'recipe', name, gap, px, py, radius, fill, style, chars, color, comp, variant, props, key, children: [] }
  async function build(spec, parent) { guard(); let n;
    if (spec.type === 'text') n = await txt(spec.style, spec.chars, spec.color, null);
    else if (spec.type === 'inst') n = await inst(spec.comp, spec.variant || {}, spec.props || {});
    else if (spec.type === 'recipe') n = await recipe(spec.key, null);
    else { n = stack(spec.type === 'h' ? 'h' : 'v', spec.name || 'section'); await space(n, spec); if (spec.fill) await fill(n, spec.fill); }
    if (spec.name && spec.type !== 'text') n.name = spec.name;
    if (parent) add(parent, n, spec.sizing || 'FILL');
    for (const ch of spec.children || []) await build(ch, n);
    return n; }
  function result(extra = {}) { return Object.assign({ created }, extra); }
  return { v, preload, comp, ts, inst, fill, stroke, space, stack, txt, add, track, result, page, guard, slot, recipe, build, out, swapIcon, icon, statusBar };
})();
