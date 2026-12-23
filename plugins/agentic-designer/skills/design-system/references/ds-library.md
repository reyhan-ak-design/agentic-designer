<!-- merged from skill "ds-library". Purpose:  -->

# Shared DS library (team)

Folder per DS: `skills/design-system/references/<slug>/` → `manifest.json` · `DESIGN.md` · `ds-resolved.json` (optional) · `VERSION.md`
(`figma file key · library version or last-modified · verified <date> · by <name>`).

## Read order (first match wins)
1. Workspace `agentic-designer-work/_ds/<slug>/` (newest, maybe not shared yet)
2. This shared library `skills/design-system/references/<slug>/`
3. DS → `ds-knowledge`

## /ds-status
List every DS found in 1–3 with version + verified date; flag any older than 30 days or whose Figma version differs from the
stored one (one cheap read of the file's `lastModified` / library version when the Manager asks). Never re-index silently.

## /share-ds <slug>
1. Check `_ds/<slug>/` is complete (manifest + DESIGN.md + VERSION.md; truncated data = error).
2. Copy it into the company repo (`_team/config.md` → `repo:`) at `plugins/agentic-designer/skills/design-system/references/<slug>/`,
   add a CHANGELOG line, bump the patch version — only after the Manager's yes (same flow as `studio-upgrade`).
3. Tell the Manager the ship steps (commit, push, `plugin update`, or re-upload the zip for zip users).
The personal edition never contains this folder.
