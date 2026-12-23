# Design research, distilled (part 6: the 20-rule pass, DESIGN.md dials, decks, docs, interaction, accessibility)
From m0rphMZ/unslop-design, jhuse25/anti-slop (web, decks, docs), wshobson (visual-design-foundations, interaction-design, responsive-design, accessibility-compliance).

## V. The 40-second pass and the 20 rules (each passes or fails; "mostly" is a fail)
Phases: Structure (1–4) · Hierarchy (6–11) · Craft (12–17) · Behaviour (18–20). Fix order: accessibility and honesty (15, 19, 20, focus) → hierarchy and action (7, 8, 10, 11) → truth and specificity (1, 2, 6, 9) → craft. Extra weight: landing 6, 7, 9, 10 · dashboard 8, 15, 18, 19 · form 2, 10, 15, 19 · mobile 7, 10, 15, 17 · empty state 9, 10, 19.
1. **Delete filler badges** (`Baru`, `Cepat`, `Aman`, `AI-powered`); keep only badges that change a decision or show real state (`Beta`, `Gagal`, `3 belum dibaca`). Test: remove it; does a decision change?
2. **Drop redundant labels:** one label per control, one heading per section; no icon + label + placeholder + helper all saying the same.
3. **Unitalicize random words;** hierarchy from size, weight, colour.
4. **Mono only where text is exact or machine-readable** (codes, IDs, keys, logs, shortcuts, tabular data), never headlines or buttons.
5. **A design system:** every colour, size, radius, shadow and duration resolves to a token; a new value is a new token.
6. **Show the actual product,** not 3D blobs, generic illustrations, stock offices, orbs. A new visitor knows what they get in 3 s.
7. **Enlarge the main feature:** 2–3× the visual weight of anything secondary. Squint: the first thing noticed is the thing that matters.
8. **Group with spacing:** inside a group smaller than between groups (8 vs 24); hide borders and groups still read.
9. **Specific headlines:** concrete nouns, numbers, outcomes ("Mulai nabung emas dari Rp10.000"). Put a competitor's logo on it: if it still fits, rewrite.
10. **One primary action per screen:** primary solid, high contrast, larger; secondary outline/tinted; tertiary text. Blur: one obvious button.
11. **One accent** for action and state, < ~10 % of pixels; structure neutral.
12. **Icons are siblings:** one family, stroke, fill style, corner, optical size; remove colour and they still match.
13. **Remove embellishments:** decorative gradients, blobs, grid overlays, glass panels, sparkles, fake charts, floating shapes, glows. Keep texture only when it carries information or brand meaning.
14. **Inner radius = outer − padding** (card 16 with 8 padding → inner 8). Corners parallel, never pinched.
15. **Contrast:** body 4.5:1, large 3:1, UI boundaries 3:1; never light grey body copy. Desaturate and squint: body still reads.
16. **Wrap headlines properly:** ~20–28 characters per display line, 2–3 lines max, no single-word last line; `balance` headlines, `pretty` body.
17. **Align by eye:** icons offset for internal padding, circles look smaller than squares; trust the eye over the number.
18. **Tabular numbers** wherever values change or compare (change 1 → 8: nothing shifts).
19. **Loading states:** anything > ~300 ms gets feedback (skeleton for layout, spinner for short waits, progress for measurable work, optimistic update for safe actions, a disabled button with a pending label on submit). Never a silent click.
20. **Animate useful feedback only:** cause and effect, 120–240 ms, ease-out entering, ease-in exiting, transform and opacity, reduced motion respected. Remove it: if nothing is harder to understand, it was decoration.
Score: Slopped 0–9 · Generic 10–13 · Almost 14–17 · Clean 18–20. Done = ≥ 18 with 10, 15, 19 passing; the result still looks like the brand, not like this rule set. Audit output: score + verdict, then violations by impact, one line of diagnosis + one line of fix each; smallest change that passes.

## W. Per-project DESIGN.md dials and the signature rule (jhuse anti-slop)
- **Three dials 1–10** before building: VARIANCE (symmetry ↔ artistic; > 4 bans the centred hero: split, left-aligned + asset, or asymmetric space) · MOTION (static ↔ cinematic; > 5 allows perpetual micro-interactions and springs, always under reduced motion) · DENSITY (gallery ↔ cockpit; > 7 bans generic cards for rules/space and puts numbers in mono). Baseline 7/5/4 for marketing; app screens set them from the kind of screen.
- **Palette:** each colour = name + hex + role; one accent, saturation < 80 %, no neon, no purple glows, never pure `#000`; one temperature (do not drift warm/cool).
- **Type:** display tight tracking, hierarchy by weight and colour not giant size; body relaxed at ≤ 65 ch; no serif in dashboards/software UI; dashboards use sans + mono pairs. (Their suggested faces include Outfit and Satoshi; **[house]** Outfit is a reflex default for the Manager, choose and justify.)
- **Components:** buttons give tactile feedback on press (−1 px translate or 0.98 scale), no outer glow, no custom cursors · cards only when elevation communicates hierarchy · inputs: label above, helper in markup, error below, no floating labels · loaders are skeletons with the real layout dimensions · **empty states show how to populate the data**, not "No data" · inline errors.
- **Layout:** no overlapping elements; no three identical cards (2-column zig-zag, asymmetric grid, horizontal scroll); grid over flex math; full height `min-h-[100dvh]` never `h-screen`; collapse to one column under 768, no horizontal scroll; headlines with `clamp()`; body ≥ 16 px; targets ≥ 44.
- **Data and copy:** no John Doe/Acme/Nexus, no fake round numbers (99,99 %, 50 %) → organic real numbers; no "Elevate/Seamless/Unleash/Next-Gen"; no "Scroll to explore" or bouncing chevrons.
- **Signature element (the one affirmative rule):** exactly ONE, declared before building, named in one sentence. Memorable (describable a week later), Owned (comes from this business, not a catalog of effects; a spotlight border added because it was on a list is decoration), Sustained (recurs coherently, not one firework). It can live in motion, materiality (owned photo treatment, grain, an anomalous border or radius), typography used structurally, **data** (one real piece of the business presented as nobody else presents it; the best kind), or interaction (one useful unique gesture). If the brief asks for restraint, the signature is the restraint executed with rigour; say so. Two signatures = none.
- **Pre-flight:** zero tells · one signature present and sustained · mobile collapse, no horizontal scroll · loading/empty/error states · motion under reduced motion with content visible by default, transform/opacity only, lightest tier · everything re-tokenised to the client brand (no component-library default visible).

## X. Decks (anti-slop decks)
- **Assertion-evidence:** the slide title is a complete sentence stating the takeaway; the body is ONE piece of evidence (chart, image, diagram). One idea per slide; two assertions = two slides. Titles-only test: reading only the titles tells the story (situation → tension → resolution, or question → answer).
- **Ban:** bullet soup as primary content, shell slides (an Agenda that only lists, an empty section title, "Thank you"/"Questions?"), SmartArt, vendor transitions (cube, morph, page curl), 3D/gradient/shadowed charts, legends where direct labels fit, emoji bullets, clipart.
- **Scale:** read from 3 metres; detail goes to speaker notes; one big number beats a sentence about it (with its source in a small footer).
- **Archetypes, varied:** cover (assertive title, one real sub-line, an owned image) · section divider (a colour change that breathes) · assertion-evidence (the workhorse) · big number · real attributed quote · comparison in two clean zones · hand-built diagram · close with ONE concrete next action.
- **Charts:** data palette derived from the accent, direct labels, the title already says what to see, tables with rules not boxes and right-aligned mono numbers. Motion: cut or short fade; builds only to reveal in speaking order.
- **Signature:** one real business figure shown as nobody in the sector shows it, an owned grid or motif threading the deck, a display face on every divider, or a returning narrative device (a counter, a map that completes).

## Y. Documents (anti-slop docs)
- **BLUF / pyramid:** conclusion and recommendation first; no intro restating the prompt ("Di era digital ini…"), no conclusion that only summarises (end with the implication or next action). Titles inform ("Migrasi balik modal dalam 7 bulan"), not label ("Analisis"). Each section changes a decision or is cut.
- **Voice:** rare deliberate bold (no bold-bombing) · no connector clichés (Furthermore, Moreover, Additionally, "It is important to note"; Indonesian: "Selain itu" chains, "Perlu diketahui bahwa", "Dengan demikian" as filler) · concrete names, figures, dates · varied sentence rhythm · no em-dash crutch, no emoji, no decorative unicode.
- **Prose by default; a list only for genuinely parallel, scannable items,** parallel in form; never one-line bullets chained into a chopped paragraph.
- **Editorial design:** a type pair with character (client's first), clear H1/H2/H3 jumps with more space above than below, generous margins, line length 60–75 ch, designed tables (horizontal rules, right-aligned numbers), the client's brand on the cover, real citations for every factual claim.

## Z. Interaction and accessibility essentials (wshobson)
- **Motion purposes:** feedback (the action happened), orientation (where things come from and go), focus (direct attention to a change), continuity (keep context). Durations: 100–150 ms micro-feedback (hover, press) · 200–300 ms small transitions (toggles, dropdowns) · 300–500 ms medium (modals, page changes) · 500 ms+ only for choreographed sequences. Easing: out `cubic-bezier(0.16,1,0.3,1)` entering · in `cubic-bezier(0.55,0,1,0.45)` exiting · in-out `cubic-bezier(0.65,0,0.35,1)` moving between · spring overshoot `cubic-bezier(0.34,1.56,0.64,1)` only for playful moments. Press feedback: scale 0.98 with a stiff spring (stiffness ~400, damping ~17).
- **Responsive:** content-based breakpoints (common 640/768/1024/1280/1536), mobile-first; **container queries** for components (`container-type: inline-size`, `cqi` units, `clamp()` inside); intrinsic layouts; subgrid for nested alignment; `dvh` units; feature queries.
- **WCAG 2.2 AA checklist:** 1.1.1 text alternatives · 1.3.1 structure programmatically determinable · 2.1.1 everything keyboard reachable · 2.4.1 skip link · 1.4.3 contrast 4.5:1 / 3:1 · 1.4.11 non-text contrast 3:1 (field edges, icons, focus rings) · 2.4.7 focus visible · **2.5.8 target size ≥ 24×24 (new in 2.2)**; AAA 1.4.6 7:1 and 2.5.5 44×44. ARIA: roles, states (expanded, selected, disabled, busy), relations (labelledby, describedby), live regions for dynamic changes; focus trapping in dialogs; heading hierarchy and landmarks; mobile: 44×44 dp targets, VoiceOver/TalkBack labels, gesture alternatives, Dynamic Type.
