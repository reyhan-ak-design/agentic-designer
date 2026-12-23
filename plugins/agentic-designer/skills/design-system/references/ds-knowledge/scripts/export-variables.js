// READ-ONLY. Run in the DS file (use_figma). Exports one collection as compact lines: name [type] value-per-mode.
// Set COLLECTION to the collection name prefix ('01', '02', '03', '-> Typography', ...). Aliases are shown as @name.
const COLLECTION = '02';
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const c = cols.find(x => x.name.startsWith(COLLECTION)); if (!c) return { error: 'collection not found', available: cols.map(x => x.name) };
const hex = x => '#' + [x.r, x.g, x.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('') + (x.a !== undefined && x.a < 1 ? Math.round(x.a * 255).toString(16).padStart(2, '0') : '');
const fmt = async v => { if (v && typeof v === 'object' && v.type === 'VARIABLE_ALIAS') { const t = await figma.variables.getVariableByIdAsync(v.id); return '@' + (t ? t.name : '?'); } if (v && typeof v === 'object' && 'r' in v) return hex(v); if (typeof v === 'number') return +v.toFixed(3); return typeof v === 'string' ? v : JSON.stringify(v); };
const out = [`## ${c.name} | ${c.modes.map(m => m.name).join(' / ')} | ${c.variableIds.length} vars`];
for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); const vals = []; for (const m of c.modes) vals.push(await fmt(v.valuesByMode[m.modeId])); out.push(`${v.name} ${vals.every(x => x === vals[0]) ? '= ' + vals[0] : vals.join(' | ')}`); }
if (out.length - 1 !== c.variableIds.length) return { error: 'TRUNCATED', got: out.length - 1, expected: c.variableIds.length };
return out.join('\n');
