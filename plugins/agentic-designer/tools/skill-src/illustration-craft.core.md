---
name: illustration-craft
description: "Mbak Kirana's illustration method: an illustration style system per brand (palette, light, shading, stroke, perspective, detail), concept-to-object metaphors, crafted SVG spot and isometric illustrations, Fluent 3D and DS assets, AI generation only with approval, render at 1x and 4x, illustration lint, and placing art in Figma. Use for empty states, onboarding, heroes, explainers, mascots and icon-adjacent art."
---

# Illustration craft (Mbak Kirana core card)

An illustration explains one true idea about the product with a real-looking object. Decoration that says nothing is slop.

## Ready
Where it lives (empty state, onboarding, hero, explainer, error, promo, category) and its size · the one idea it must say · brand/DS illustration style if any · style direction from Pak Bayu (character, world) · output (SVG, PNG @2x/@3x, Figma, Lottie-ready layers).

## Reference first
Before a new style: collect 6–10 references from real brand illustration (the brand's own art, Behance agency case studies,
Awwwards, LottieFiles featured) per the Reference Hunt pack; lock the style in `illustration-style.json` naming the lead
reference and the traits kept (shading model, stroke, perspective, palette). Never draw a style from memory.

## Source order (stop at the first that fits the brief and quality bar)
1. The brand/DS illustration library.
2. Bundled **Fluent Emoji 3D** (`assets/illustrations/` + `index.json`, MIT) for categories, billers, small empty states.
3. **Crafted SVG by you** with the style system below: spot illustrations, object metaphors, isometric explainers (`references/upstream/anatomy/` kit).
4. AI generation (Figma `generate_vector_illustration` / `generate_image`, Weave) only when the Manager approves the cost; then you art-direct and clean it.
5. Photography (via `references/visual-assets.md`) when people and places are the product.
Icons are never drawn by hand: the DS set or Phosphor via `tools/icon-svg.mjs`.

## 1. Style system first (`illustration-style.json` per project, write it before drawing)
`palette` (≤ 5 brand-derived hues + 3 neutrals, each with base/shadow/highlight) · `light` (one direction, default top-left) · `shading` (flat · 2-tone · 3-tone · soft gradient within one hue) ·
`stroke` (none, or one width at the target size) · `corner` (radius scale) · `perspective` (flat front, 3/4, isometric 30°) · `detail` (low/medium/high) · `people` (none, or one proportion system) · `texture` (none by default).
Every illustration in a product follows the same file. Consistency across the set beats brilliance of one piece.

## 2. Concept → object
Write the idea in one sentence, then pick a **physical object or scene from the product's world** whose shape or working is that idea
(saving = a jar filling, security = a lock with real pins, sync = two gears, empty inbox = a clean tray with one letter slot).
Avoid: generic people with laptops, floating abstract blobs, confetti, rockets for "launch", lightbulbs for "idea", shields with checkmarks, trophy for "success" unless the brief insists.

## 3. Construction (craft rules)
- **One projection for every part** (flat front, 3/4, or true isometric 30°). Drawers, doors and lids move along the object's own axes; mixing an oblique top with an orthographic front reads as stock clip art.
- **Content truth:** draw what is really there (a warung drawer holds paper Rupiah and a few coins, not a pile of gold coins). Show cause and effect in one composition (the note in the drawer, its line in the ledger).
- Build on a grid (8 px at 1×). Simple geometric primitives first, then refine silhouettes. **Silhouette test:** filled black, it must still read.
- **Light and form:** base + shadow (−12 to −18% L in OKLCH) + highlight (+8 to +12% L), same hue, from one light direction. Cast shadow as a soft neutral ellipse grounding the object.
- **Hierarchy:** one focal object, 1–3 supporting details, generous negative space. Detail density highest at the focal point.
- **Lines:** every line ends on something; joins are clean; no stray hairlines; stroke widths from the style file only.
- **Color:** only palette colors; accent appears once at the focal point; no rainbow, no neon, no gradient across hues.
- **Size truth:** design at the display size, check at 1× and 4×; tiny details under 2 px at 1× are removed.
- **Dark mode:** a tuned variant (lower highlights, no pure white), not an inversion.
- **Accessibility:** decorative art `aria-hidden`; meaningful art gets alt text; never the only carrier of meaning.

## 4. Isometric and technical explainers
Use the anatomy kit (`references/upstream/anatomy/index.md`): 40–80 real parts for a figure, four-tone shading, correct painter's order, verify with its capture and line scripts. The object is the explanation.

## 5. Verify by looking (not done until you looked)
Render to PNG at 1× and 4× (Playwright) → read both (at 4×: every stroke ends inside its surface, no glare stripes, no floating parts) → fix → `node ${CLAUDE_PLUGIN_ROOT}/skills/illustration-craft/scripts/illus-lint.mjs art.svg --style illustration-style.json` (off-palette colors, hue count, stroke widths off-style, tiny parts, hidden/empty nodes, gradients across hues, text in art) → 0 major → put it **in context** (the real screen) and look again. Then Mbak Sekar reviews.

## 6. Delivery
SVG optimized (no editor metadata, ids namespaced), PNG @2x/@3x when needed, Figma via `upload_assets` or vector import into the target node, layer names `ILLUS · <idea> · <size>`, Lottie-ready layer groups (separate parts that Mas Pandu will animate). Record source and license.

## Definition of Done
Style file exists and is followed · idea stated in one sentence · silhouette test passes · 1× and 4× renders reviewed · lint 0 major · placed in context and reviewed · consistent with the rest of the set.

## References
| Need | Read |
|---|---|
| Isometric object explainers, kit, capture/line/audit scripts | `references/upstream/anatomy/` |
| SVG quality techniques (multi-stop gradients, five-zone lighting, colored shadows, noise) and category guidance | `references/upstream/svg-creator/` |
| Photos, Fluent 3D, icon sources, placing images in Figma | `references/visual-assets.md` |
| Style packs' imagery sections | `../product-design/references/styles/` |
| Golden example: style file + isometric SVG that passed review | `${CLAUDE_PLUGIN_ROOT}/knowledge/golden/` |
