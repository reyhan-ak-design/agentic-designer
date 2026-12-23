# Design research, distilled (part 2: typography and layout)
**[house]** overrides kept from the Manager's taste: every size, line height, gap, padding and radius on a 2/4 scale (no 11, 13, 15, 17); minimum text 12; one Bold hero, section titles SemiBold, row titles and amounts Medium, meta Regular grey.

## E. Typography
- **The face is a judgment, the numbers are not.** At most 2 families (a mono counts as a third only when figures need it), at most 5 sizes per view, weights by size, three text tones. A documented brand face is fixed: keep it, apply only scale, weight, tone.
- **Choose a face for the brief's voice and say why.** Defaults that carry no information: Inter, Roboto, Poppins, Open Sans, Montserrat, Space Grotesk, system stack **[house: plus Plus Jakarta Sans, DM Sans, Outfit, Sora, Manrope unless the brief gives a reason]**. Starting points by voice:
| Voice | Look for | Candidates (open-licensed) |
|---|---|---|
| Precise, technical | tight grotesque + matching mono | Geist + Geist Mono, IBM Plex Sans + Plex Mono, Hanken Grotesk |
| Editorial, considered | serif with contrast for display + quiet sans | Instrument Serif (regular only, use large), Fraunces 300–400, Newsreader + Hanken Grotesk / Figtree |
| Confident, graphic | display face for one line | Bricolage Grotesque 700–800, Unbounded 600 (one short line), Archivo |
| Soft, friendly | rounded terminals, a real light weight | Figtree, Urbanist, Onest |
| Neutral with warmth | humanist sans | Onest, Albert Sans, Hanken Grotesk |
| Indonesian market, characterful | check Latin coverage + tabular figures | Geist, Onest, Figtree, Instrument Sans, Bricolage, Fraunces |
- **Before committing:** available in Figma/project · ships the weights you plan (a 300 hero needs a real 300) · covers the content's glyphs · has lining tabular figures for prices, timers, columns (render the numerals).
- **Display face** only on the largest text (focal figure + at most one other level), never on labels or controls. Serif display over a plain sans is the most reliable pairing.
- **Big text gets lighter:** ≥ 40 px → 300 (400 if no 300 or on a busy background) · 24–39 → 400–500 · 16–23 → 500 · body/labels 400 (500 for emphasis) · captions 500. Never below 400 under 18 px. Graphic archetype is the one exception (one heavy display line). **[house]** reconcile with "one Bold hero": the hero may be Bold only when the direction is Graphic or the brand face needs it; otherwise the hero's prominence comes from size and air, not weight.
- **Size roles (snap to the 2/4 scale) [house-adjusted]:**
| Role | Focus, phone | Work/form, desktop | Marketing | Line height | Tracking |
|---|---|---|---|---|---|
| Display | 56–72 | 36–48 lead figure in header | 56–96 | 1.0–1.1 | −2 %, −3 % above 72 |
| Title | 24–28 | 20–24 | 32–40 | 1.2 | −1 % |
| Heading / large value | 18–20 | 16, Medium | 20–24 | 1.3 | 0 |
| Body, labels, cells | 14–16 | 14 | 18–20 | 1.4–1.6 | 0 |
| Caption, overline | 12 | 12 | 14 | 1.3 | 0 sentence case, 6–8 % uppercase |
A work view is small and even (a 32 px title over a 14 px table is a marketing habit). Running text 45–75 characters per line at 1.5–1.6; interface text 1.3–1.45. Sizes between two roles collapse into one.
- **Hierarchy from tone before weight:** primary 100 % (values, titles, row identity) · secondary ~65–70 % (labels, support, table headers) · tertiary ~45–50 % (units inside a figure, disabled, placeholder). Over gradients or glass, secondary ~80–85 % by measurement. A label and its value differ by tone and size, not also by weight. On work views: Medium for the one thing that identifies a row, Regular for the rest.
- **One overline style used once or twice** (e.g. the label of the main figure). Case via text-transform / Figma case setting, never retyped.
- **Set-type details:** tabular figures on changing or aligned values · negative tracking only ≥ 24 px · sentence case for labels and buttons · no gradient text · no emoji as icons (replace meaningful ones with the one icon set; delete decorative ones) · balance short headings, never centre text past two lines · **no dot separators** between facts (separate items with 12–16 gap, a stacked list, or cells) · real `…` and en dash in ranges.
- **Figures:** a value and its unit can be one text layer with two sizes (unit ~0.55 em, tertiary tone). Big money: whole number large, decimals/unit muted and smaller **[house: muted decimals, never 4-decimal heroes; gold in grams at 2–3 decimals max on the hero, full precision only in detail rows]**.
- **In Figma:** letter spacing in %, line height in % (100 hero, 140 body), case setting for uppercase, tabular figures in type details, load every font of a mixed layer before editing, restyle through text styles named by role.

## F. Layout
- **Structure by eye, spacing by number.** Use the project's tokens; otherwise the scale `4, 8, 12, 16, 24, 32, 48, 64, 96` and nothing between. The same relationship gets the same gap everywhere.
| Relationship | Gap |
|---|---|
| icon↔label, value↔unit, label↔value | 4–8 |
| padding inside card/tile/panel | 16 or 20 phone, 20 or 24 desktop, identical on siblings |
| table cell | 12–16 horizontal, 8 (dense) or 12 (comfortable) vertical |
| sibling items in a group | 8 or 12 |
| fields in a form | 16–24 |
| between groups | 24 or 32, ≥ 2× the inside gap |
| sections | 48–64 product, ≥ 96 marketing |
| around a focal figure | 32–48 phone, 48–96 desktop |
| page side margin | 20 or 24 phone (never < 16), 24–48 desktop |
- **One focal point per view:**
| Kind | Focal point | Leads by |
|---|---|---|
| Focus | one figure, object or statement | size + empty space: 35–50 % of the first phone viewport |
| Work | the primary table/list/chart/canvas | area, widest column, starts above the fold |
| Form | the field column ending in one primary action | a single column |
| Collection | the items | uninterrupted repetition, thin filters |
| Marketing | headline + one CTA | type size, the product right under/beside |
| Flow | this step's one question | being alone |
| Overlay | the decision | nothing else present |
Squint: one dominant region + 2–3 quieter groups. Four equal regions is the template look. The focal point is not in a card like the others; it may be the one full-strength object (e.g. the balance on its own field) as long as nothing else shares that treatment. **The 2–4 actions that act on the focal figure sit inside or directly against its object.**
- **Summary rows do not lead.** Promote the one or two numbers that answer the job, large; the rest become a compact label/value line. Two equal charts side by side: make the one that answers the question wide. The worked-in table moves up.
- **Cut until the focal point is obvious:** greeting as headline → caption size or cut **[house: cut on app screens]** · tips, quotes, "Did you know" → cut · subtitle restating the heading → cut · a value shown twice → merge · obvious section titles → cut the title · "View all" everywhere → only where a full view exists · decorative illustration/badge/icon rows → cut · filters, date range, search, avatar → keep small in the header. Data with no other home is demoted, never cut. Density is not clutter: never thin a work view to look calm.
- **Break the uniform grid:** demote a set of tiles to one quiet label/value group · let the item that matters more be bigger · six cards with the same four fields = a six-row table · give a small grid a centre where one primary action sits · alternate compositions on marketing pages. A grid stays a grid only when items are truly equal and compared (products, photos, plans). Never add items to fill a grid.
- **Width limits:** running text 45–75 ch · form column 320–560 · centred desktop content 1100–1280 with the background to the edges · tables and canvases take what they get.
- **One axis:** lists, forms, tables, nearly every work view align to the leading edge; centre only a single-figure focus view or short marketing text. Numbers right-aligned on tabular figures; headers align with their column.
- **Primary action placement:** phone → lower half, clear of the nav bar (consider placing it inside the composition rather than a full-width bar) · form → end of the fields, leading edge · work → page header, trailing, level with the title · overlay → footer in platform order · marketing → under the headline and again at the end.
- **The top carries context, not content:** title or date, a way back, scope controls, the account; one row on a phone. No title repeating the selected nav item, no welcome banner.
- **First viewport is composed:** lay out for the real viewport; secondary groups beside the focal region on desktop before going under; if content ends short, give the room to the focal region (taller header, more air around the lead figure), never stretch rows or add items. Side-by-side groups share a top edge.
- **Holds at other widths:** breakpoints from content; sidebars collapse before the main column drops under ~600; stacks keep reading order with the focal point first; wide tables scroll in their own container with the first column pinned; text containers get min-height, never fixed height.
- **Checks before handoff:** gap off scale → nearest step · group gap < 2× inner gap → raise to 24+ · different padding on siblings → one value · text or controls < 16 from the screen edge → inside the margin · a row of equal labelled buttons whose longest label fills its button → leave a third more room (fewer columns or label under a wider cell) · an element overlapping a group where a growing label could run under it → reserve clearance as padding.
