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

> Installed in full below (preloaded, nothing to look up): visual-assets · svg-creator.

---

## Installed: visual-assets

### Visual assets

**Rule:** no paid APIs, and **never plain grey boxes**. Use real images when available; otherwise a **designed placeholder**:
- correct aspect ratio and crop for the final image · brand tint or subtle pattern · a subject icon ·
- layer name for developers: `IMG · <subject> · <ratio> · max <width>` (e.g. `IMG · hero-food · 4:3 · max 560`).
Designed placeholders are acceptable finals for tests and handoff; real photos are preferred for pitches.

### Source order (stop at the first that fits)
1. **Manager uploads** — `agentic-designer-work/_assets/<project>/` (brand photos, product shots, mascots). Always first.
2. **Unsplash (free)** — search unsplash.com, download from `images.unsplash.com` (allowed in the workspace settings)
   with `curl`, then upload to Figma (Unsplash License: free for commercial use, no attribution required; do not imply endorsement by people shown).
3. **DS illustrations / icon set** — the illustration library or empty-state art in the design system (manifest).
4. **Designed placeholder** (above) — the default when no free image fits.
5. **AI generation** — not used (paid). Only if the Manager explicitly asks for Figma Weave, and then with its cost shown first.
Record every asset in the handoff: source, link/file, license.

### Art direction (read the Style Pack's "Imagery" section)
- One consistent treatment per screen: same light, tone, and crop logic across images.
- Subjects fit the audience and market (Indonesian people, places, products, prices where relevant).
- Crops: faces and focal points on thirds; never crop through eyes or product logos; leave text-safe areas.
- Text on images: use a DS overlay token (scrim/gradient from the DS) or a surface card — contrast must pass.
- Food, travel, property, commerce: image quality is the product — use the best available, large, and uncluttered.
- Finance, B2B: prefer illustration, abstract brand shapes, or product UI over stock-photo cliché (handshakes, piggy banks).

### Placing images in Figma
- Create or pick the target frame/rectangle first (DS image/avatar component when it exists), then
  `upload_assets` (Figma MCP) with `nodeIds` = targets and `scaleMode: "FILL"`; POST the image bytes to the returned URLs.
- Keep images ≤ 2× display size; one upload call per batch (≤ 10 images).
- Never use images as the only carrier of meaning; add alt text in the handoff for dev.

### Source order: never hand-draw icons; illustrations only through Mbak Kirana's system
**Icons:** the project DS icon set → **Phosphor** (`node ${CLAUDE_PLUGIN_ROOT}/tools/icon-svg.mjs <names> --weight <w> --size <px>` → `H.icon(svg, name)`).
One weight per product (regular/light for calm, bold/fill for loud). Building an icon from rectangles and circles is a defect
(lint `handmade-icon`).
**OS chrome:** `H.statusBar({ signal, wifi, battery })` with `cell-signal-full`, `wifi-high`, `battery-full` (fill) — never pills.
**Illustrations, in this order:**
1. Real photography (commerce, people, places) — ask before downloading (Unsplash), verify each photo, note logos.
2. **Fluent Emoji 3D** (MIT, bundled: `assets/illustrations/` + `index.json` with ID/EN tags) for categories, billers, empty and
   success states, onboarding — the 2.5D look. Place it: create a rectangle named `illustration/<name>`, then `upload_assets`
   with that node id and the PNG file (`assets/illustrations/fluent-3d/<file>.png`). One set per product, on neutral tiles.
3. Figma AI (`generate_vector_illustration` / `generate_image`) — **paid credits: ask the Manager first**, describe style + palette.
4. Crafted art by **Mbak Kirana** (`illustration-craft`): style file first, rendered at 1× and 4×, `illus-lint.mjs` 0 major, placed in a frame named `ILLUS · <idea> · <size>` (slop-lint checks the set instead of flagging it as hand-made).
5. No illustration (typography, a real product shot, or space) is better than a clip-art one.
Assembling art from ≥ 5 primitive shapes outside an `ILLUS` frame is a defect (lint `handmade-illustration`): ad-hoc drawing by a non-illustrator. Category tiles share one neutral
fill (lint `rainbow-tiles`).

---

## Installed: svg-creator · from https://github.com/upbrew-tech/svg-creator-skill (Apache-2.0)

### SVG Creator Skill

### THE MANDATORY WORKFLOW

Every SVG goes through the feedback loop script. No exceptions. You cannot deliver an SVG you haven't rendered and visually verified.

#### The Loop

```
WRITE SVG → RENDER → VIEW PNG → ASSESS → FIX → RENDER → VIEW → ... → DELIVER
```

#### Step-by-Step

**1. Write SVG to a working file:**
```bash
cat > /home/claude/draft.svg << 'SVGEOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  ...
</svg>
SVGEOF
```

**2. Render it (MANDATORY — the script tracks this):**
```bash
python3 /path/to/skill/scripts/svg_loop.py render /home/claude/draft.svg
```
This creates `/home/claude/svg_preview.png`.

**3. View the rendered PNG (MANDATORY — you must actually look):**
Use the `view` tool on `/home/claude/svg_preview.png`. Study what you see.

**4. Assess the result. Ask yourself:**
- Are elements positioned correctly?
- Any gaps, overlaps, or misalignment?
- Do proportions look right?
- Are colors and gradients working?
- For characters: are body parts connected naturally?

**5. If anything is wrong, fix the SVG and go back to step 2.**
Edit `/home/claude/draft.svg` with str_replace or rewrite, then render and view again.

**6. When it looks good, deliver:**
```bash
python3 /path/to/skill/scripts/svg_loop.py finish /home/claude/draft.svg output-name.svg
```
This copies the SVG + preview PNG to `/mnt/user-data/outputs/`. The script REFUSES to deliver if you never rendered.

Then use `present_files` to share the output SVG with the user.

#### Iteration Guidelines
- **Simple icons, logos, patterns:** 1-2 iterations usually enough
- **Diagrams, infographics:** 2-3 iterations
- **Scenes, illustrations:** 3-5 iterations
- **Characters, figures, animals:** 5-8 iterations (build incrementally — torso first, then limbs one at a time, rendering after each addition)

#### Script Commands Reference
```bash
python3 scripts/svg_loop.py render <file.svg>   # Render + view cycle
python3 scripts/svg_loop.py finish <file.svg> [name.svg]  # Deliver (blocks if no render)
python3 scripts/svg_loop.py status               # Check iteration count
python3 scripts/svg_loop.py reset                # Start fresh
```

---

### VISUAL QUALITY TECHNIQUES

Apply these while building the SVG. They work for all SVG types.

#### Multi-Stop Gradients (4+ Stops)
Two-stop gradients look flat. Use 4-8 stops with hue shifts:
```xml
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1" color-interpolation="linearRGB">
  <stop offset="0%" stop-color="#0f172a"/>
  <stop offset="25%" stop-color="#1e3a5f"/>
  <stop offset="50%" stop-color="#3b82f6"/>
  <stop offset="75%" stop-color="#93c5fd"/>
  <stop offset="90%" stop-color="#fde68a"/>
  <stop offset="100%" stop-color="#f97316"/>
</linearGradient>
```
For spheres: use radial gradient with `fx="0.3" fy="0.3"` (offset toward light source).

#### Five-Zone Lighting
Every non-trivial object needs: specular highlight (bright, warm), light area, half-tone (true color), form shadow (cooler hue — blue/purple, NEVER black), reflected light (subtle warm glow on shadow edge, opacity 0.10-0.20).

#### Colored Shadows
Shadows use dark blue (#1a1a4e), purple (#2d1b4e), or teal (#0d3b4f). Never pure black or gray.

#### Drop Shadow Filter
```xml
<filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"
  color-interpolation-filters="linearRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur"/>
  <feOffset in="blur" dx="3" dy="5" result="offset"/>
  <feFlood flood-color="#1e1b4b" flood-opacity="0.30" result="color"/>
  <feComposite in="color" in2="offset" operator="in" result="shadow"/>
  <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
```

#### Noise Texture (Breaks Digital Perfection)
```xml
<filter id="grain" color-interpolation-filters="linearRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/>
  <feBlend in="SourceGraphic" mode="soft-light"/>
</filter>
```
Apply at 5-15% opacity on surfaces and backgrounds.

#### Critical Defaults
- All `<filter>` elements: `color-interpolation-filters="linearRGB"`
- All gradient elements: `color-interpolation="linearRGB"`
- Animated elements: `transform-box: fill-box; transform-origin: center;`

---

### CATEGORY-SPECIFIC GUIDANCE

#### Characters, Figures, Animals
The hardest category. Build incrementally with aggressive feedback:
1. Draw torso → render → verify
2. Add legs → render → verify connection
3. Add arms → render → verify
4. Add head → render → verify
5. Add details → render → final check

Use thick `<line>` with `stroke-linecap="round"` for limbs. Add `<circle>` at every joint drawn AFTER the limbs. This gives the most reliable connected look.

For animated characters: use React/JSX artifacts with forward kinematics (JS computes positions from joint angles — guarantees connected joints).

#### Icons (24×24 stroke-based)
Grid-aligned, 2px stroke, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `stroke="currentColor"`. Stay within 2-22 coordinate range. Usually one-pass works.

#### Logos and Badges
Geometric construction, centered. Gradient fills for depth. Max 2-3 colors. Test legibility at small size (render at 64px width).

#### Scenes and Landscapes
Layer back-to-front: sky → far elements (desaturated, light) → mid elements → foreground (vivid). Add atmospheric haze (semi-transparent blue-white rect) between layers. Vignette overlay last.

#### Data Visualizations
Compute positions from data. Use gradient fills on bars/segments. Subtle grid lines (#f1f5f9). Round caps everywhere.

#### Patterns
Small repeating tiles. Use `<pattern>` element with `patternUnits="userSpaceOnUse"`. `patternTransform="rotate(45)"` for diagonal variants.

---

### DOCUMENT STRUCTURE
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"
     role="img" aria-labelledby="svg-title">
  <title id="svg-title">Descriptive Title</title>
  <defs></defs>
  <g id="background">...</g>
  <g id="midground">...</g>
  <g id="foreground">...</g>
  <g id="effects">...</g>
</svg>
```

### ADVANCED REFERENCE
Read `references/upstream/svg-creator/references/advanced-techniques.md` for complete recipes: filter chains, feTurbulence guide, feComponentTransfer color grading, material simulation, composition templates, atmospheric effects, animation (CSS + SMIL), and more.
