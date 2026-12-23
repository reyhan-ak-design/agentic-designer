# DS knowledge (read, don't re-query)

| Need | Read |
|---|---|
| Your DS (after `/add-ds`) | `agentic-designer-work/_ds/<slug>/ds-resolved.json` + `_ds/<slug>/DESIGN.md` + `manifest.json` (component keys, props) |
| Demo DS (until you add yours) | `data/ds-resolved.json` (fictional brands: Base, Nimbus) |
| Format of the stored data | `references/format.md` |

## Rules
1. **No discovery scripts against the DS file.** Use MCP only to import by key (`importComponentSetByKeyAsync`,
   `importStyleByKeyAsync`, `importVariableByKeyAsync` via the manifest) and to build.
2. Read only the section you need (grep), never the whole folder.
3. Bind Semantic tokens + text/effect styles only. Set brand and theme modes on the wrapper.
4. **Stale check:** a key that fails to import, a property that doesn't exist, or a Manager message "DS updated"
   → run `/refresh-ds <slug> <part>` (re-export only that part with `scripts/`). Never silently work around a stale entry.
5. No DS stored yet → `/add-ds` first; the demo DS is only for trying the plugin.
