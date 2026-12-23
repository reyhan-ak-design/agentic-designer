// Icon builder (use_figma, WRITE) — spec JSON → one component set per icon with a Weight variant per stroke width.
// Idempotent (skips icons whose set already exists), vectorized from SVG, SCALE constraints, keywords in the description.
// Run in chunks (≤ 25 icons per call). Start with H.page() rules: set PAGE_NAME to the icon page.
const PAGE_NAME = 'Icons';                     // target page (must exist)
const SIZE = 24;                               // frame size
const WEIGHTS = { Thin: 1, Light: 1.25, Regular: 1.5, Medium: 1.75, Semibold: 2, Bold: 2.5, Heavy: 3 };
const SPEC = [ /* { name: 'arrow-right', svg: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" stroke="#000" fill="none"/></svg>', keywords: 'next, forward' } */ ];
const pg = figma.root.children.find(p => p.name === PAGE_NAME); if (!pg) throw new Error('page not found: ' + PAGE_NAME);
await figma.setCurrentPageAsync(pg);
const existing = new Set(pg.findAll(n => n.type === 'COMPONENT_SET').map(n => n.name));
const made = [], skipped = [];
let x = 0; const yBase = pg.children.reduce((m, n) => Math.max(m, n.y + n.height), 0) + 80;
for (const ic of SPEC) {
  if (existing.has(ic.name)) { skipped.push(ic.name); continue; }
  const comps = [];
  for (const [wName, w] of Object.entries(WEIGHTS)) {
    const c = figma.createComponent(); c.name = `Weight=${wName}`; c.resize(SIZE, SIZE); c.fills = [];
    const v = figma.createNodeFromSvg(ic.svg); const g = v.children.length === 1 ? v.children[0] : v;
    const strokeNodes = ('findAll' in g ? g.findAll(n => 'strokeWeight' in n) : []).concat('strokeWeight' in g ? [g] : []);
    for (const n of strokeNodes) { try { if (n.strokes && n.strokes.length) n.strokeWeight = w; } catch {} }
    c.appendChild(v); v.resize(SIZE, SIZE); v.x = 0; v.y = 0; v.name = 'vector';
    v.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    comps.push(c);
  }
  const set = figma.combineAsVariants(comps, pg); set.name = ic.name; set.description = ic.keywords || '';
  set.layoutMode = 'HORIZONTAL'; set.itemSpacing = 16; set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 16;
  set.x = x; set.y = yBase; x += set.width + 40; made.push(set.id);
}
return { made: made.length, skipped, ids: made.slice(0, 40) };
