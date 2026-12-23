<!-- merged from skill "visual-assets". Purpose:  -->

# Visual assets

**Rule:** no paid APIs, and **never plain grey boxes**. Use real images when available; otherwise a **designed placeholder**:
- correct aspect ratio and crop for the final image · brand tint or subtle pattern · a subject icon ·
- layer name for developers: `IMG · <subject> · <ratio> · max <width>` (e.g. `IMG · hero-food · 4:3 · max 560`).
Designed placeholders are acceptable finals for tests and handoff; real photos are preferred for pitches.

## Source order (stop at the first that fits)
1. **Manager uploads** — `agentic-designer-work/_assets/<project>/` (brand photos, product shots, mascots). Always first.
2. **Unsplash (free)** — search unsplash.com, download from `images.unsplash.com` (allowed in the workspace settings)
   with `curl`, then upload to Figma (Unsplash License: free for commercial use, no attribution required; do not imply endorsement by people shown).
3. **DS illustrations / icon set** — the illustration library or empty-state art in the design system (manifest).
4. **Designed placeholder** (above) — the default when no free image fits.
5. **AI generation** — not used (paid). Only if the Manager explicitly asks for Figma Weave, and then with its cost shown first.
Record every asset in the handoff: source, link/file, license.

## Art direction (read the Style Pack's "Imagery" section)
- One consistent treatment per screen: same light, tone, and crop logic across images.
- Subjects fit the audience and market (Indonesian people, places, products, prices where relevant).
- Crops: faces and focal points on thirds; never crop through eyes or product logos; leave text-safe areas.
- Text on images: use a DS overlay token (scrim/gradient from the DS) or a surface card — contrast must pass.
- Food, travel, property, commerce: image quality is the product — use the best available, large, and uncluttered.
- Finance, B2B: prefer illustration, abstract brand shapes, or product UI over stock-photo cliché (handshakes, piggy banks).

## Placing images in Figma
- Create or pick the target frame/rectangle first (DS image/avatar component when it exists), then
  `upload_assets` (Figma MCP) with `nodeIds` = targets and `scaleMode: "FILL"`; POST the image bytes to the returned URLs.
- Keep images ≤ 2× display size; one upload call per batch (≤ 10 images).
- Never use images as the only carrier of meaning; add alt text in the handoff for dev.

## Source order: never hand-draw icons; illustrations only through Mbak Kirana's system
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
