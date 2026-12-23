# Design research, distilled (part 1: principles, direction, slop catalog, color)
Distilled and deduplicated from bogdanptr/unslop (principles, direction, diagnose, color), heydamir/unslop, claudiusararu/no-ai-slop,
erkamyaman/unslop-anything, m0rphMZ/unslop-design, jhuse25/anti-slop, wshobson (visual-design-foundations, interaction, responsive,
accessibility). All MIT/Apache. Where a source contradicts the Manager's taste or house rules, the house rule wins and is marked **[house]**.

## A. Thirteen laws, each with a test (run on a render, not on code)
1. **One thing is first.** Blur or thumbnail the screen: one region dominates, and it answers the view's job. Build hierarchy with position > size > tone > weight > space; use the fewest. Large + bold + coloured on one element = the others are too loud.
2. **What belongs together sits together.** Remove every border and fill in your head: groups still read. If not, fix spacing, then delete the boxes. Gap between groups clearly larger than gap inside (≥ 2×).
3. **Few edges.** Draw a line down every leading edge: 2–4 lines per view. Anything 2–4 px off a neighbour is a mistake; snap it.
4. **Different looks clearly different, same looks the same.** List distinct font sizes, weights, text colours, radii, shadows, button styles: each list short, each entry has a job. 10 vs 12 radius, two greys 3 % apart, sizes 1 px apart = merge or separate.
5. **Restraint.** One accent, one or two typefaces, one material, one signature. Cover an element: if the screen is no worse, delete it (border, icon, badge, subtitle, shadow, gradient, divider).
6. **Rhythm.** Every gap on the scale; the same relationship gets the same gap everywhere; repeated elements repeat exactly.
7. **Controls look like controls**, and nothing else does. Primary action is the most prominent control. Every control has rest, hover (pointer), pressed, focus, disabled, loading.
8. **Fewer choices, bigger targets.** Count visible actions; the most-used is the easiest to reach. Touch ≥ 44×44, pointer ≥ 24×24 with space.
9. **Density fits the task.** Glanced-at screens are sparse; worked-in screens (hours) are dense, even, quiet: rows 44–56, text 12–14 **[house: min 12]**. Thinning a work view to look calm is the most common restyle failure.
10. **Optical beats mathematical.** Icon next to text aligns to the text's visual middle; play triangles shift toward the point; round shapes overshoot; large type tightens; light-on-dark looks heavier.
11. **Designed with real content.** Longest plausible name (40 chars), zero, empty list, error, 5-digit number. Nothing clips, overlaps or collapses. Remove test content after.
12. **Finished means every part.** Pick the least important element and inspect it: it was considered too. One excellent region beside five default ones reads default.
13. **Correct is not finished.** Plain is a defect. Run the premium bar below; ask what a designer with one more day would add (without inventing content).

### The premium bar (each line done, or a product reason why not)
| Line | Done when |
|---|---|
| One place at full strength | The brief's `Strength:` line is visible at a glance |
| Something only this product has | A form, pattern or visual from the subject is on screen; the swap test fails |
| Lead figure with presence | Display size, ≥ 2× the next text, open space around it |
| Colour as a field somewhere | Brand/accent fills one object or band, not only buttons and links |
| Icons from one published set | Same stroke, same size, no emoji, no hand-drawn paths |
| Data drawn, not only listed | Where rows carry a quantity, one is drawn (bar, progress, trend) from real values |
| Depth in two soft levels | The surface that matters sits on the page with a soft shadow or a clear fill step |
| No dead space | First viewport composed; no half-empty page, no orphan group |
| States designed | Hover, selected, focus, empty, loading in the new style |
| Details at 200 % | Zoom any corner: alignment, gaps, radii hold |

### Generic vs considered
| Reads generic | Reads considered |
|---|---|
| Every section same weight | One thing leads, the rest visibly quieter |
| Groups made with boxes | Groups made with space |
| Six close font sizes, most text semibold | 4–5 sizes with clear steps, weight used sparingly |
| Neutral greys + default accent everywhere | Tinted neutrals, one accent for one purpose |
| Border + shadow + fill at once | One way of separating surfaces |
| Icons decorate every label | Icons only where they speed recognition |
| Colour makes things lively | Colour means something |
| Default tracking and line height | Large type tightened, long text given room |
| Everything centred, or nothing aligns | A few shared edges |
| Library controls untouched | One field, one button, one row style, tuned to the type |
| Works with sample data | Holds with long, empty, extreme data |
| Idea fits any product | Something could only be this product |

## B. Direction: one idea taken from the product (write it before any pixel)
1. **About:** one line with a noun the user knows (*gold you own, gram by gram*; *invoices: what is owed, by whom, since when*). From the product's content and data, not its category.
2. **The view's job** as the user's question (*how much gold do I have, and is it growing?*). Everything supports it or leaves.
3. **Kind of screen** sets how loud the idea may be:
| Kind | Examples | Time | Expression |
|---|---|---|---|
| Focus | home, summary, detail around one figure | seconds, often | High: the main figure and its region carry the idea |
| Work | dashboards, tables, admin, editors | hours | Concentrated in the header band + lead figure; the working surface flat and dense |
| Form | settings, checkout, sign-up | minutes | Header, controls, one summary object; fields plain |
| Collection | feeds, catalogs, search | minutes | The item (crop, caption, selected state) |
| Marketing | landing, pricing, onboarding hero | once | Large type, the real product shown, one strong composition |
| Flow | onboarding, wizard, confirm | seconds/step | A progress device or composition shared by every step |
| Overlay | sheet, dialog, menu | seconds | Takes the view behind it; adds nothing |
4. **What is fixed:** brand colours, typeface, logo, DS, tokens. Fixed stays fixed; a component library is a constraint, not a brand (restyle through its tokens, keep its components). **[house]** A linked DS means build from its instances.
5. **Where the look comes from** (the kind of thing the subject is):
| Subject is | Look comes from | e.g. |
|---|---|---|
| A time or cycle | sky/light at that time | weather, habits, energy |
| A place or journey | terrain, map, horizon | travel, running, delivery |
| A physical thing | its material: paper, metal, card, fabric | banking cards, tickets, notes, **gold bar / coin / assay stamp** |
| An instrument or measure | dials, grids, precision, mono | finance, analytics, monitoring |
| A document or record | ledgers, receipts, statements | invoicing, accounting, health records |
| Content made by people | the content itself | social, media, commerce |
| A conversation | turns, voices, threads | chat, support, email |
| A state of mind | light and softness, or absence | meditation, focus |
6. **Five dials**, all decided (an open dial gets a default): **Atmosphere** (what the background is and stands for) · **Signature** (the one element a viewer would describe afterwards) · **Type voice** · **Material** (flat, matte, paper, glass) · **Accent source** (a stop of the atmosphere, the brand, the content, a colour the subject has). The dials must agree: warm dawn + cold blue accent + brutalist mono = three ideas.
7. **Strength line, never "none":** every view has ONE place at full strength, the rest quiet. Full strength = colour as a field + something from the subject + a display treatment + depth/detail. One place at full strength reads confident; three at medium read busy. On a work view the table never becomes the decorated thing.
8. **Brief format** (≤ 10 lines, every line checkable):
```
About: gold you own, gram by gram, at today's price
Job: how much do I have, and should I buy more now?
Kind: focus
Fixed: <DS name / none>
Atmosphere: <what and what it stands for>
Signature: <the one memorable element, from the subject>
Type voice: <face + why> · Material: <flat/paper/matte> · Accent source: <where>
Strength: <the place at full strength and its three ingredients>
Avoid: <three tier-1 tells named as defaults, e.g. "cream + gold + near-black luxury palette", "greeting header", "floating pill tab bar">
```
Ban words in a brief: clean, modern, minimal, premium, sleek. Replace each with the decision it stood for.

### Starting archetypes (change at least one dial; an archetype unchanged is a template)
| Archetype | Atmosphere | Signature | Type | Material | Accent | Fits / does not fit |
|---|---|---|---|---|---|---|
| Instrument | near-white/near-black tinted 1–2 % toward accent; faint grid allowed | figures in tabular mono, fine rules, tick-mark scale | grotesque + matching mono, tight tracking | flat, hairlines, no shadows | one signal colour on live/selected data | finance, analytics, dev tools / wellness |
| Editorial | paper off-white or deep ink | serif headings and large figures, hairline rules instead of cards | serif display + quiet sans | paper | one ink colour, sparingly | reading, notes, portfolios / live dashboards |
| Tactile | warm neutral (sand, clay, stone) | chunky soft shapes, a vessel that fills, a stack | rounded/humanist sans, medium | matte, large radii, soft shadows tinted with bg hue | one earthy or pastel | wellness, food, consumer finance / exact tools |
| Mono utility | one neutral | type itself: wide jumps between few sizes | one grotesque with character | flat, fill steps 3–5 %, no strokes | one saturated colour on one element | productivity, settings / risk: looks unfinished |
| Content-led | the content's colour, blurred large | content at full size, one crop for all | neutral sans | glass over content or flat black | sampled from content | media, commerce / needs real imagery |
| Graphic | solid saturated field or two split by a hard edge | heavy headline, a block that grows, segmented bar | heavy display + plain sans (only archetype where big text stays bold) | flat, hard edges, no blur | second saturated contrast colour | games, kids, events / hours-long screens |
| Atmospheric | real sky gradient, 3–4 stops, grain | figure as arc/horizon/path across it | soft sans, large light figures | glass, one level | warmest stop | weather, meditation / tables, long reading |
Two archetypes fit: choose by time on screen. Ten seconds a day can carry atmosphere; hours need the quieter one.

## C. Slop catalog (a pattern is a tell only when nothing about the product explains it)
**Tier 1, identity:** default indigo/violet (`#6366F1 #4F46E5 #8B5CF6 #7C3AED #A855F7`, hue 235–275 with no brand behind it) · default dark base (`#0F172A #111827 #1E293B`, cards 3–6 % lighter, same cool hue) · default light base (white cards on `#F9FAFB`, `#E5E7EB` borders) · background means nothing (flat default, or blurred blobs/glows named Glow, Blob, Ellipse 12) · generic main figure (number inside a ring, donut, or plain card) · default typeface for everything (Inter, Roboto, Poppins, system) **[house: also Plus Jakarta Sans, DM Sans, Outfit, Sora, Manrope unchosen]** · everything bold (> half the text layers SemiBold/Bold) · **[house]** cream/off-white + gold/brown + near-black "luxury" palette.
**Tier 2, structure:** no focal point (3+ sections of similar size) · everything in a card · card in a card · stat-card row leads a dashboard · uniform metric grid (icon, label, value ×4) · the filler card (tip, quote, "Did you know", lightbulb/sparkle) · full-width gradient CTA · three feature cards · centred everything · the stacked landing (hero, logos, 3 features, testimonials, pricing, CTA, all built alike) · sidebar of 10+ items starting with Dashboard · a card around every form group · five tabs because five fit (Home, Explore, Profile) · **greeting as headline** ("Good morning, Sam", "Selamat pagi, Bu Rina") · section header + "View all" on every group.
**Tier 3, detail:** boxed icons (tinted 10–20 % square/circle behind every icon) · rainbow metrics · border + fill + shadow on one element · glow under the button (accent-coloured blur > 16) · green delta pill · one highlighted bar with no values · boxed table (outer border, filled header, every cell lined, zebra) · badge in every row · default chart (library palette, legend, full grid, tooltip box) · library defaults untouched (grey-stroke field, blue focus) · eyebrow pill with sparkle above the headline · subtitle under everything · dot-separated facts (`Instan · Gratis · Aman`) · mixed control treatments (bare icon button next to a filled-circle one) · emoji as icons · sparkles/wand for "smart" · size soup (5+ sizes within a few px) · mixed corner languages (pills beside rounded rectangles of the same kind) · radius drift (> 3 radii) · spacing drift (off a 4 grid) · Title Case Everywhere · gradient text · pure `#000`/`#FFF` on colour · **[house]** floating pill tab bar inset from the edges · items cut off at the edge without a cue · 4-decimal hero number.
**From a screenshot only:** name hue families not hexes; count sizes and weights by eye; count boxes (every visible edge or fill change); name the kind of screen before judging density; run the squint and swap tests.

## D. Colour: build the background first, take every other colour from it
- **Contrast is measured, never estimated:** body/labels 4.5:1, text ≥ 24 px or ≥ 19 px bold 3:1, meaningful icons and chart marks 3:1. Measure at the element's real position against the worst region it can sit on. Unmeasured = "Not verified".
- **Background kinds**, most to least common: a quiet tinted neutral (work, form, collection, most product UI) · a material (paper, stone, clay, ink: documents, reading, calm products) · the content (blurred cover/photo + 30–50 % scrim) · a phenomenon (dawn/dusk/night/water gradient: only focus or marketing views whose subject is a time/place/state). A gradient or image behind a table, form or editor is the new default to avoid.
- **A designed neutral:** hue chroma 0.005–0.02 (OKLCH) toward the accent or brand; light pages L 0.97–0.99 (not pure white unless paper-white + ink), dark pages L 0.14–0.20 (not pure black unless media); 2–3 surface steps 2–4 % apart in the same hue; flat or a 1–2 % vertical shift. Zero-chroma grey looks dead.
- **Roles from the background:** primary text on light = darkest stop darkened (L 0.20–0.25, C 0.03–0.04); secondary/tertiary = primary mixed toward the bg at ~68 % / ~48 % (measure; over gradients often 80–85 %); hairline = text at 8–12 %; field border = text at 12–20 % or whatever reaches 3:1; chart base = text at ~45–55 %; accent = brightest/warmest stop pushed to higher chroma; on-accent = whichever of near-black/near-white measures higher. Never `#000`/`#FFF` on colour. Text tones are solid values, never opacity.
- **One accent, one job:** the primary action (solid fill) and at most the selected data point. ≤ ~10 % of the screen (far less on work views). Past four accent appearances in one view, turn the least important neutral. Links in body text = text colour + underline. No rainbow metrics; if hues encode categories, retune them to one lightness and chroma.
- **Near-black is the second emphasis:** a near-black fill for the second control and selected chips/segments, one or two per view. Not a second hue.
- **Three strengths of brand colour, one per view:** a **field** (fills one bounded object or band, e.g. the balance card or header band) · a **bleed** (fills the top and fades into the page by 40–55 % of the first viewport, 2–3 stops in one hue, a content surface across the transition) · a **wash** (accent at 8–12 % over the page, fades within 40–50 % of the viewport, never behind tables, forms or body text). **[house]** A wash or bleed is an even, hue-true tint of the page, never a blurred ellipse, glow, orb or radial spot; decorative blurred shapes are a lint major.
- **Inside a field the rules invert:** primary text = near-white or near-black (whichever measures higher); secondary = that text mixed toward the field (start 75–80 %, measure 4.5:1); quiet controls = field shifted 12–16 % toward the text colour; the primary action = text colour as fill with the accent as label; lines/pattern = field shifted 12–16 %, 1 px.
- **Status colours keep meaning:** each within ~15° of its expected hue, lightness and chroma tuned to the palette (a terracotta red on a warm palette, not `#EF4444`). Never the accent. Never dropped.
- **Gradients like real light:** 3–4 mostly vertical stops, adjacent hues, interpolate in OKLCH (`linear-gradient(in oklch, …)`), decide where the bright band is (that decides where text goes), 2–4 % monochrome grain on large gradients. In Figma (sRGB interpolation) add a middle stop where the transition goes muddy. Delete old blobs and glows, do not hide them.
- **Ready values:** Paper page `#F9F6F1`, surface `#FFFDFA`, text `#1E1A16`, secondary `#6D6863`, ink accent `#BC4527` (16.1:1, 5.1:1, 4.9:1) · Studio page `#F2F4F5`, white surfaces, text `#141618` · Ink page `oklch(0.16 0.01 60)`, surface `oklch(0.21 0.01 60)`, text `oklch(0.96 0.01 80)`.
- **Contrast code:** `lum(hex)` = sRGB → linear (c ≤ 0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4), 0.2126R + 0.7152G + 0.0722B; ratio = (hi+0.05)/(lo+0.05). Over translucent surfaces, composite first (alpha × surface + (1 − alpha) × bg).
- **Deliver the theme the source has.** Do not add a second theme unless asked; if both exist, define and measure both. Bind fills to colour variables; no raw hex on text layers where tokens exist.
