# FIGMA BUILD PACK (applies to every Figma write in this session; injected once)
Mechanics only; taste is in design-craft and the Reference Lock.

## Before the first write (one read-only call)
Target page exists (never create pages without the Manager's yes) · file editable · DS manifest present
(`_ds/<slug>/manifest.json`, compare `libraryHash`) · fonts in the manifest load · template shell id from `PROJECT.md shells:`.
Return `{ok, missing[]}`; anything missing → one line to the Manager or Mbak Desi, then stop. Without a DS: create a small local
set of colour, type and spacing variables first and use them everywhere (lint with `TOKENS='waived'`).

## Read discipline (reads are slow; writes are not)
Stored manifest (0 calls) → a targeted Plugin-API script returning only the fields you need → `get_metadata` → 
`get_design_context` on ONE node (never a page) → `get_screenshot` (768 px for polish, 1024 for the final and Sekar).
Take text from layer data, never from a screenshot. Keep every result ≤ 12k characters (`H.out(data)`).

## Build (one section per call)
1. Wrapper: clone the template shell for the platform and name the frame `flow.context.state` (`home.gold.default`).
2. Each section in its own call, built inside the wrapper: prepend
   `${CLAUDE_PLUGIN_ROOT}/skills/product-design/references/base-designer/references/helpers.js` unchanged, paste only the
   manifest subset as `M`, `await H.page('<page>')` first, `await H.preload([...vars],[...comps],[...text])`, then build.
   Helpers: `H.inst(name, variant)` DS instance · `H.txt(style, chars, colorToken, parent)` · `H.fill/stroke(node, token)` ·
   `H.space(node, {gap, pad})` · `H.stack(dir, name, parent)` auto layout · `H.add(parent, node, 'FILL'|'HUG')` ·
   `H.icon(svg, name, size, color)` · `H.recipe(key, parent)` saved sections · `H.build(spec, parent)` JSON layout spec ·
   `H.slot(root, fn)` slot content · `H.statusBar()` · `H.result({...})` → `{createdNodeIds, errors}`.
3. Hero/signature section first and best. States: clone the finished default and change only what differs.
4. After the first screen of a project, save reusable sections as components on the existing Recipes page and list their keys
   in `projects/<slug>/recipes.md`; later screens use `H.recipe(key)`.

## Make it last (a designer must be able to keep working in the file)
- **DS linked → instances only.** Restyle through component properties and overrides; never detach; never draw a look-alike.
  Text overrides through TEXT properties (`Label#2:0`), not by editing nested text.
- **Bind every fill, stroke, spacing and radius** to variables or styles (`figma.variables.setBoundVariableForPaint`; assigning
  `boundVariables` does nothing). No raw hex on text layers.
- **Auto layout everywhere,** gaps and padding on the 2/4 scale; no empty spacer frames (use Space Between or a Body frame that
  fills). Absolute only for a deliberate overlap (`layoutPositioning = 'ABSOLUTE'` before `x`/`y`).
- **Text stays text:** load every font of a mixed layer first; a value and its unit can be one layer with two sizes; case via
  the text case setting, tabular figures in type details; letter spacing and line height in %.
- **Name every layer by role** (`Header / title`, `Holding / grams`), including SVG children (`icon/<name>`). Delete cut
  elements; never hide them.
- **Icons are real files** from one set (DS set first; else Tabler/Lucide/Phosphor/Material Symbols via jsDelivr SVG, SF
  Symbols on iOS mockups). Insert as vector, bind colour to the text variable. A 404 means a wrong name.
- **Images:** the Manager's uploads → free Unsplash only after a yes (verify every photo, report visible logos) → DS
  illustrations → designed placeholders. Never grey boxes.
- CSS → Figma: `backdrop-filter: blur(24px)` = background blur 48; gradients interpolate in sRGB, add a middle stop where it
  muddies; background blur shows only when the fill is partly transparent.

## Gotchas that cost the most time
Set `layoutSizing*` only after the node is inside an auto-layout parent · build inside the wrapper in the same call
(reparenting across calls can fail) · page context resets every call (`H.page` first) · variables default to ALL_SCOPES (set
scopes) · library variables need import by key · load fonts before `characters`, never default to Inter · never move
variants out of a component set · traversal of a non-current page can come back truncated · only `return`ed values are
visible · on error obey `safeToRetryWithoutCanvasRead` (false → read the canvas first). Append new failures to
`base-designer/references/gotchas.md`.

## Finish a round
Screenshot every changed frame once at 768 px → fix overflow and clipping → run slop-lint ONCE on all changed frames
(`skills/design-craft/references/design-master-checklist/references/slop-lint.js`, script unchanged) → fix majors → rerun only
if you changed something. Spacing drift: `tools/spacing-normalize.js` (dry run, then apply). Data must add up across screens.
