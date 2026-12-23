<!-- merged from skill "taste-core". Purpose:  -->

# Taste core (preloaded — the floor every screen must clear)

## 1. Pick the mode from the surface (write `MODE:` in the plan)
- **Operate** (app screens, back office, dashboards, settings): scanability, consistency, platform conventions, density that
  fits the task. Ambition goes into clarity, hierarchy, and one precise detail — not decoration.
- **Persuade** (landing, campaign, pricing, onboarding hero): one bold idea, real imagery, a point of view; earn attention.
- **Read** (docs, articles, help): measure 60–75 characters, rhythm, structure for comprehension.
- **Experience** (portfolio, showcase): the work leads; the interface recedes.
A product's landing page is Persuade even when the product is Operate.

## 2. Ground taste in references (before the rough hero)
At least **2 real references** (Mobbin, the Manager's, `_taste/`, golden screens) with the one move borrowed from each.
No references → say so; never design from the average of everything.

## 3. Refuse (each one is a defect, not a style)
- Same-size cards of icon + heading + text as the page structure; nested cards; every row boxed as its own card.
- The hero-metric template (big number, small label, supporting stats, accent) as filler.
- An ALL-CAPS kicker/eyebrow above a heading; decorative section numbers 01 / 02 / 03.
- Gradient text; gradient or multi-hue fills on tiles, chips, buttons; purple/indigo/violet accents not from the DS.
- Glass/blur as decoration; neon glow; stacked "puffy" shadows; radii ≥ 40 on filled cards; a coloured stripe on one card edge.
- Emoji or Unicode glyphs instead of icons; an icon stacked on every number; decorative dots, rings, sparklines faking data.
- Monospace as a "technical" costume; one font carrying everything with no scale contrast; crushed or ultra-wide tracking.
- Copy: "Elevate / Supercharge / Seamlessly / Unlock / Revolusioner / Tanpa ribet / Solusi terbaik", "not just X, it's Y",
  fake precision (99.9%, 10x, "trusted by thousands"), "Oops! Something went wrong", lorem, em dashes in UI copy.
- Light or dark chosen by category instead of the use scene.

## 3b. Second-order slop — the "tasteful AI" look (also refused, in every case)
These read as "designed" but are the model's 2025–26 defaults. Never use them unless the brief or the DS names them:
- **Palettes:** cream/beige/off-white ground (#F0–#F7 warm) · cream + terracotta/burnt orange + forest/bottle green ·
  near-black + lime/acid green · beige + orange · sage + cream · a lime "success" pill as the accent.
- **Type:** Geist, Inter, Space Grotesk, Instrument Serif, Fraunces, Playfair, DM Serif, Newsreader as the voice; a serif display
  face for balances/prices; a tiny "Rp" next to a giant serif number; Inter/Geist + one serif as "editorial" pairing.
- **Ornament:** a quarter/half circle or blob peeking from a card corner; decorative arcs and rings; grain/noise for "warmth".
- **Data clichés:** Liburan Bali, villa Ubud, Kopi Kenangan as every transaction, "Dana Darurat 62%", round "12% lebih hemat".
- **The 2026 test:** if a viewer would say "this looks AI-made this year", it is slop — redo the direction, not the details.

## 3c. Where a direction must come from (no DS, no brief → still no defaults)
1. Ask one choice popup: audience · 3 brand words · a reference app or "pick for me".
2. Or derive it from **real references** (Mobbin search for the category + the Manager's taste): name 3 apps, take the palette
   logic, type voice, and one signature move from them — write `DIRECTION FROM:` in the plan.
3. **Operate surfaces (banking, BO):** start from the platform font (SF Pro / Roboto) or a face picked for a named brand trait;
   color from the product's real brand or a reference's logic — never from the archetypes above.

## 4. Craft floor (verify by looking, at the real size)
Contrast ≥ 4.5:1 body / 3:1 large · tight groups, generous separation, more space above a heading than below · clear type scale
and weight steps, measure ≤ 75ch · one authored motion moment, not identical entrances everywhere · states: hover, pressed,
disabled, loading, error, empty · real content and data (`tools/fake-data.mjs` — people, transactions, accounts, merchants, goals, notes; never the clichés in §3b) · controls name their action, errors name the
problem and the fix · every brief requirement findable within seconds.

## 5. The swap-logo test (Mbak Sekar asks it on every review)
Cover the logo and product name. Could this screen belong to any other app in the category? If yes, it is generic: find the
product-specific move (content, data shape, a signature component, imagery, a precise detail) and make it visible.

## 6. Explore directions must truly differ
Three directions differ in **≥ 3 of 5**: layout model · typographic voice · colour usage · imagery · density/rhythm.
A recolour or a font swap is not a direction.

## 7. Checks before handoff
`slop-lint.js` (0 major, incl. second-order guards) + `kiki-lint.js` + Mbak Sekar (swap-logo test + the 2026 test). Summary adds `Slop: <major>/<minor>`.
Deeper: `impeccable` (commands and craft floor), `taste-skill`, `hallmark`, `slop-guards`, `avoid-ai-design`.
