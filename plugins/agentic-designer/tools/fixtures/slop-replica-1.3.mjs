import fs from 'node:fs';
const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
let id = 0;
function node(type, props = {}, children = []) { const n = { id: '1:' + (++id), type, name: props.name || type, visible: true, x: 0, y: 0, width: 10, height: 10, fills: [], strokes: [], effects: [], ...props, children };
  for (const c of children) c.parent = n; n.findAll = fn => { const r = []; const w = x => { for (const c of x.children || []) { if (fn(c)) r.push(c); w(c); } }; w(n); return r; }; return n; }
const solid = (h, o) => [{ type: 'SOLID', color: hex(h), visible: true, opacity: o ?? 1 }];
const T = (s, y, fs = 16) => node('TEXT', { characters: s, fontSize: fs, fontName: { family: 'Plus Jakarta Sans', style: 'Regular' }, fills: solid('#1e1b16'), width: 200, height: fs * 1.4, absoluteBoundingBox: { x: 20, y, width: 200, height: fs * 1.4 } });
const tab = node('FRAME', { name: 'tab-bar', width: 353, height: 64, cornerRadius: 32, fills: solid('#1e1b16'), layoutMode: 'HORIZONTAL', absoluteBoundingBox: { x: 20, y: 760, width: 353, height: 64 } }, ['Beranda', 'Riwayat', 'Target', 'Akun'].map((s, i) => T(s, 800, 12)));
const glow = node('ELLIPSE', { name: 'atmosphere-glow', width: 360, height: 260, fills: solid('#e9c77a'), effects: [{ type: 'LAYER_BLUR', radius: 80, visible: true }], absoluteBoundingBox: { x: -80, y: -60, width: 360, height: 260 } });
const btn = node('FRAME', { name: 'btn-beli', width: 170, height: 52, cornerRadius: 12, fills: solid('#1e1b16'), absoluteBoundingBox: { x: 20, y: 336, width: 170, height: 52 } }, [T('Beli emas', 350)]);
const bar = node('RECTANGLE', { name: 'progress', width: 300, height: 4, fills: solid('#b8862b'), absoluteBoundingBox: { x: 20, y: 270, width: 300, height: 4 } });
const gold = node('RECTANGLE', { name: 'chip', width: 120, height: 40, fills: solid('#b8862b'), absoluteBoundingBox: { x: 20, y: 400, width: 120, height: 40 } });
const frame = node('FRAME', { name: 'home.default.ios', width: 393, height: 852, clipsContent: true, fills: solid('#f4f4f2'), absoluteBoundingBox: { x: 0, y: 0, width: 393, height: 852 } }, [glow, T('9.41', 20, 15), T('Selamat pagi,', 64), T('Bu Rina', 88, 20), T('2,4815', 170, 48), btn, bar, gold, tab]);
const figma = { getNodeByIdAsync: async () => frame, setCurrentPageAsync: async () => {} };
let code = fs.readFileSync(process.argv[2], 'utf8').replace(/^const FRAME_IDS = \[\];.*$/m, "const FRAME_IDS = ['x'];");
const res = await new Function('figma', 'return (async()=>{' + code + '})()')(figma);
const r = Array.isArray(res) ? res[0] : JSON.parse(res)[0]; console.log('major', r.major, Object.keys(r.MAJOR).join(', ')); console.log('minor', r.minor, Object.keys(r.minor_list).join(', '));
