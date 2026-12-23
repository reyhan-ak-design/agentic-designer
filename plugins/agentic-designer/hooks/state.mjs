// Shared per-session state for the hooks (lane, injected packs). Lives in the OS temp folder so it works with or without a
// design workspace. Never throws.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const dir = path.join(os.tmpdir(), 'agentic-designer');
const file = sid => path.join(dir, String(sid || 'nosession').replace(/[^\w.-]/g, '').slice(0, 64) + '.json');
export function load(sid) { try { return JSON.parse(fs.readFileSync(file(sid), 'utf8')); } catch { return { packs: [] }; } }
export function save(sid, st) { try { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(file(sid), JSON.stringify(st)); } catch {} }
export function readPack(root, name, max = 16000) {
  try { let s = fs.readFileSync(path.join(root, 'knowledge/packs', name + '.md'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim(); return s.length > max ? s.slice(0, max) + '\n…' : s; } catch { return ''; }
}
// A Reference Lock counts when it has a Lead line, at least one reference link and a traits list, and was written after `since`.
export function findLock(projectDir, since = 0) {
  const roots = [path.join(projectDir, 'agentic-designer-work', '_refs'), path.join(projectDir, '_refs')];
  for (const r of roots) { let subs = []; try { subs = fs.readdirSync(r); } catch { continue; }
    for (const d of subs) { const f = path.join(r, d, 'lock.md'); try { const st = fs.statSync(f); if (st.mtimeMs < since) continue; const t = fs.readFileSync(f, 'utf8');
      if (/^Lead:/mi.test(t) && /https?:\/\//.test(t) && /Traits to keep/i.test(t)) return f; } catch {} } }
  return '';
}
