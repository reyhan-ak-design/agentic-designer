// READ-ONLY handoff spec for developers. Run with use_figma; paste the returned markdown to docs/<flow>/<screen>.spec.md.
// Lists per screen: size, layout, tokens bound (fill/stroke/radius/spacing), text styles, components + props, min/max widths.
const FRAME_IDS = [];   // screen frame ids (named flow.context.state)
const vn = {}; const vname = async id => { if (!id) return null; if (vn[id]) return vn[id]; try { const v = await figma.variables.getVariableByIdAsync(id); vn[id] = v ? v.name : '?'; } catch { vn[id] = '?'; } return vn[id]; };
const sn = {}; const sname = async id => { if (!id || typeof id !== 'string') return null; if (sn[id]) return sn[id]; try { const s = await figma.getStyleByIdAsync(id); sn[id] = s ? s.name : '?'; } catch { sn[id] = '?'; } return sn[id]; };
const out = [];
for (const id of FRAME_IDS) { const f = await figma.getNodeByIdAsync(id); if (!f) continue; f.findAll(() => true);
  out.push(`## ${f.name}\nSize ${Math.round(f.width)}×${Math.round(f.height)} · layout ${f.layoutMode || 'NONE'}\n`, '| Layer | Kind | Tokens / styles | Component props | Width rules |', '|---|---|---|---|---|');
  const nodes = f.findAll(n => n.visible !== false && (n.type === 'INSTANCE' || (n.type === 'FRAME' && n.layoutMode && n.layoutMode !== 'NONE') || n.type === 'TEXT')).slice(0, 80);
  for (const n of nodes) { if (n.parent && n.parent.type === 'INSTANCE') continue; const bv = n.boundVariables || {}; const tok = [];
    for (const k of ['itemSpacing', 'paddingLeft', 'paddingTop', 'topLeftRadius']) if (bv[k]) tok.push(`${k}=${await vname(bv[k].id)}`);
    const fl = Array.isArray(n.fills) && n.fills.find(p => p.boundVariables && p.boundVariables.color); if (fl) tok.push('fill=' + await vname(fl.boundVariables.color.id));
    if (n.type === 'TEXT') tok.push('text=' + (await sname(n.textStyleId) || 'none'));
    let props = ''; if (n.type === 'INSTANCE') { const mc = await n.getMainComponentAsync(); props = (mc && mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.name : mc ? mc.name : '?') + ' ' + Object.entries(n.componentProperties || {}).map(([k, p]) => `${k.split('#')[0]}=${p.value}`).join(', ').slice(0, 120); }
    const w = (typeof n.minWidth === 'number' || typeof n.maxWidth === 'number') ? `min ${n.minWidth ?? '-'} · max ${n.maxWidth ?? '-'}` : (n.layoutSizingHorizontal || '');
    out.push(`| ${n.name.slice(0, 40)} | ${n.type.toLowerCase()} | ${tok.join(' · ')} | ${props.replace(/\|/g, '/')} | ${w} |`); } out.push(''); }
return out.join('\n');
