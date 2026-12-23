---
name: design-craft
description: "The studio's taste in one card for every visual output (screens, pages, decks, illustration, motion, prototypes): build from a locked reference, one focal point, colour with a job, type and spacing numbers, surfaces, the slop catalog (old and new defaults), platform fit and the checks. Distilled from 37 anti-slop and craft sources; the rest is enforced by slop-lint."
---

# Design craft (the studio's taste card)

You cannot judge your own work: you will always think it looks good. So you never design from memory. Every visual decision
traces to **the Reference Lock, the brand/DS, the Manager's taste, or the brief**. Rules that a machine can check live in
`slop-lint` (Figma) and `render-audit` (HTML); this card holds the decisions a machine cannot make.
House rules from the Manager's taste always win over this card (2/4 scale, min text 12, one Bold hero, no em dash, etc.).

## 1. Direction comes from the lock, not from you
- **Brief is not a build target.** Before the first frame, a source must be locked: the existing screens/DS (running project),
  the Manager's image (clone), or a Reference Lock from real products (`_refs/<project>/lock.md`, see the Reference Hunt pack).
- **One direction, whole.** Never average references into a safe middle and never mix two structural directions. Keep the
  lead reference's sharp traits (its signature, density, type voice); secondary references add narrow details only.
- **Adapt, never copy:** structure, rhythm and the way a decision is made come from the references. Content, data, copy,
  brand and DS stay ours. A reference from another domain lends structure only.
- **Five dials, all decided** (from the lock): atmosphere (what the background is) · signature (the one thing a viewer would
  describe tomorrow, from the subject) · type voice (face + why) · material (flat, paper, matte, glass) · accent source.
- **Strength line:** exactly one place per view at full strength (colour as a field + something from the subject + a display
  treatment + depth). The rest is quiet. Three places at medium read busy; zero reads default.
- Banned brief words: clean, modern, minimal, premium, sleek. Replace each with the decision it stood for.
- **World + moments** (unslop): name the place or material the product belongs to (gold → minted metal and assay paper; payroll
  → ledgers) and let it tint the neutrals, the accent and the one moment. Chrome stays quiet; richness goes into 1–2 content
  moments (a rendered object built in code, a chart drawn with care), never spread over buttons, borders and labels.

## 2. Hierarchy and composition
- **One thing is first.** Squint: one region dominates and it answers the view's job. Build hierarchy with position > size >
  tone > weight > space, using as few as possible. The focal figure is 2–3× the visual weight of anything secondary.
- **Kind of screen sets loudness:** focus (home, detail: high, 35–50 % of the first phone viewport for the focal object) ·
  work (dashboards, tables: expression only in the header band, the working surface flat and dense) · form (plain fields,
  one summary object) · collection (the item is the design) · marketing (large type, the real product shown) · flow (one
  question per step) · overlay (adds nothing).
- **Group with space, not boxes:** inside a group 4–12, between groups ≥ 2× that (24–32), sections 48–64 (≥ 96 marketing).
  Remove every border in your head: groups must still read. Page margin 20–24 phone (never < 16), 24–48 desktop.
- **Cut before adding:** greeting headline, filler tips/quotes, subtitle restating the title, the same value twice, "View all"
  on every group, decorative icon rows. Demote data with no other home; never cut it. Never thin a work view to look calm.
- **Break the uniform grid:** the item that matters more is bigger; six cards with the same fields become a table; a stat row
  never leads. A grid stays a grid only when the items are truly equal (products, photos, plans).
- **Actions on the focal object** sit inside or against it. Phone primary action in the lower half, clear of the nav bar.
- **Real content:** longest plausible name, zero, empty, error, 5-digit amount, +30 % text for translation. Nothing clips.
- **Copy that reads designed:** a change says what it compares to ("+1,2% vs kemarin"), no exclamation marks, no trailing
  period on labels, buttons and titles, short placeholders ("Cari", not "Cari apa saja..."), no unverifiable claims.

## 3. Colour
- **Build the background first, take every colour from it.** A designed neutral: tinted 0.5–2 % toward the accent or brand
  (never dead grey), light pages L 97–99, dark L 14–20, 2–3 surface steps 2–4 % apart in the same hue.
- **One accent, one job:** the primary action and at most the selected data point, under ~10 % of the screen. Near-black is the
  second emphasis (second control, selected chips). Links in text = text colour + underline.
- **Brand colour at one strength per view:** a field (fills the focal object or a band), a bleed (top band fading by 40–55 %
  of the first viewport) or a wash (8–12 % tint). All are even, hue-true tints: never a blurred ellipse, glow or orb.
- **Inside a field the rules invert:** text near-white or near-black (whichever measures higher), secondary mixed toward the
  field and measured 4.5:1, quiet controls = field shifted 12–16 %.
- **Status colours keep meaning** (red ±15° of red), tuned to the palette, never the accent, always with a word or sign.
- **Text tones are solid values:** primary, secondary ~65–70 %, tertiary ~45–50 %; measured, never "looks fine".

## 4. Type
- **Choose the face for the brief's voice and write why.** Reflex defaults carry no information: Inter, Roboto, Poppins,
  Montserrat, Space Grotesk, Plus Jakarta Sans, DM Sans, Outfit, Sora, Manrope, system stack (unless the DS or brand names them).
  Check: the weights you plan exist, Latin coverage, real tabular figures.
- ≤ 2 families, ≤ 5 sizes per view, three text tones. Display face only on the focal figure and at most one more level.
- **Big text gets lighter, small text never thin:** ≥ 40 px 300–400, 24–38 400–500, 16–22 500, body 400. The hero's weight
  follows the house rule (one Bold hero) unless the direction is graphic or the brand face needs otherwise; its prominence
  comes from size and air first.
- Size roles on the 2/4 scale: display 56–72 phone focus (36–48 work header, 56–96 marketing) · title 24–28 · heading 18–20 ·
  body 14–16 · caption 12. Line height 1.0–1.1 display, 1.2 title, 1.4–1.6 body. Tracking −2 % at ≥ 40, −1 % titles, 0 below 24.
- **Hierarchy from tone before weight:** label and value differ by tone and size, not also by weight.
- **Figures:** tabular, one precision per kind of value; value and unit one layer, unit ~55 % size in tertiary tone; big money
  with muted decimals; never a 4-decimal hero (gold hero ≤ 3 decimals in grams, full precision only in detail rows).
- Sentence case for labels and buttons, no dot-separated fact chains, no gradient text, no emoji as icons.

## 5. Surfaces, icons, controls, navigation
- **A box must earn its edge** (groups several things, or is a control). Separate one way only: space, a fill step, a
  hairline (text at 8–12 %), or glass over imagery. Never stroke + fill + shadow together; never card in card.
- **One corner language per view** (round, soft or square) and one radius family (cards 12–16 default, 20–28 soft phone,
  6–10 dense). Nested radius = parent − padding. A field and its button share height and radius.
- **Shadows** only for floating things (sheet, menu, FAB), two soft layers in a dark tone of the background hue; never accent glow.
- **Icons from one published set** (the DS set first; else Tabler, Lucide, Phosphor, Material Symbols, SF Symbols on iOS), one
  stroke, size 1–1.25× the label, colour = the label's; filled variant marks active. No boxed icon per row unless every row's
  leading mark is the same neutral container.
- **Signature pattern** may live on the focal surface only, taken from the subject (money = engraved guilloche, gold = minted
  coin reeding or assay-bar engraving, terrain = contours, records = ruled edge): 1 px, shifted 12–16 %, seen on the second look.
- **Controls look like controls:** one filled button per view, 44–52 tall on phone, states as steps of the same colour,
  label above inputs, focus ring 2 px, error text under the field (never a red fill).
- **Navigation:** 3–4 tabs (5 only if each is daily), named by content ("Emas saya", "Riwayat"), the platform's native bar:
  iOS 26+ = the system Liquid Glass capsule (use the DS/Apple-kit instance, never a hand-drawn pill); Android = full-width M3
  navigation bar, rail on medium/expanded; web = no bottom pill. Selected = full text + filled icon. The top carries context (title or
  date, back, scope, account), never a greeting and never a title repeating the tab.

## 6. Data drawn, not only listed
The form follows the comparison: time → line · few categories → sorted horizontal bars labelled directly · parts of a whole
(2–4) → one segmented bar · value vs target → bar with the target · exact values → table. The focal figure takes its form from
the subject (savings goal = a vessel that fills; gold holdings = grams as a filling ingot or the price line with today's point;
budget = a bar draining across the month). A ring only when the subject is circular. Never invent data: compute it or mark it
`--` as a placeholder. Deltas are quiet text with a sign or arrow, never a tinted pill. Tables are set, not boxed (one hairline
per row, numbers right on tabular figures, quiet header, no zebra + lines). Stat cards are numbers only (label, figure, change vs what): no
sparkline, mini bars or icon to fill them. One main chart is clearly the biggest; other data is smaller and different in kind
(ranked list, short table); one accent per chart, the rest neutral steps.

## 7. Slop catalog (a tell is a default nobody chose; act on density, not presence)
- **Old default (2023):** indigo/violet without a brand reason · gradient text, glows, blobs, decorative glass, sparkle icons,
  emoji icons · Zap/Rocket/Shield feature icons · cards in cards · pill badges on non-status · "unlock / seamless / effortless".
- **The new calm default (the most common failed fix):** everything on white/off-white, every group a rounded card with a grey
  border and soft shadow, one radius everywhere · one blue or black accent with nothing else carrying meaning · a tinted icon
  square at the start of every row · dots beside labels that mean nothing · section headers "Ringkasan", "Aksi cepat",
  "Aktivitas terbaru" in small grey caps · generous margins sold as calm while content gets less space than chrome · grey
  subtitle under every title · a stat row of three numbers on every main screen · identical spacing everywhere.
- **Second-order "tasteful AI" defaults:** cream/beige ground · cream + gold/brown + near-black "luxury" palette · cream +
  terracotta + forest green · near-black + acid green · serif display numbers for money · mono as costume · grain for warmth ·
  decorative arcs and quarter circles · data clichés (Liburan Bali, Kopi Kenangan, "Dana Darurat 62%", "biaya sekolah").
- **App-screen tells (lint majors):** greeting header · hand-drawn floating pill tab bar (iOS system capsule excepted) · blurred colour glow behind content · reflex font ·
  over-precise hero number · items cut off at the edge · no DS instances when a DS is linked.
- **Website in a phone:** hamburger for the few top places, marketing hero or footer inside the app, hover-only controls,
  centred modals for tasks that belong in a sheet.
- **Truth tells:** failed loads shown as empty, totals from one page of results, invented social proof, labels that go
  somewhere else than they say.
- **Polish order** (redline pass across the whole screen, one layer at a time): spacing → colour → icons → copy → type →
  layout → details → visuals → motion. Light slop = fix only what the audit found; no slop = say so, 2–3 exact refinements.
- **Tests:** cover the logo (could it be a bank, a fitness app and a to-do app?) · neighbour test (would a competitor get this
  exact screen from the same prompt? change one decision and say which) · "only tidier" is not done.

## 8. Platform fit and the floor
- **iOS:** native tab bar (2–5 places, never actions), navigation stack with large titles on top-level screens, sheets with
  detents, edge-swipe back, SF Symbols, inset grouped lists for settings, system materials only on bars and sheets.
  **iPhone Duo** (foldable, 2026): compact outer + regular inner layouts cover every pose, bars move to the side (Back/Close →
  Done → groups), one more hierarchy level on the inner display, nothing tappable in the fold band (iPhone Duo pack, `/duo`).
- **Android:** navigation bar 3–5 (rail or drawer when wide), predictive back, edge-to-edge with insets, Material 3 roles,
  one FAB only for one clear primary action. **Adaptive is mandatory from April 2027** (Play Tier 3): fills the display, keeps
  state across fold, rotate and resize, works in multi-window. See the Android adaptive pack for frames.
- **Web:** decide app vs site; real buttons and links, visible focus, no horizontal scroll at 375, content max 1280–1440.
- **Floor:** contrast 4.5:1 body, 3:1 large and UI parts · targets 44 pt / 48 dp / 24 px · min text 12 · states (pressed,
  focus, disabled, loading, empty, error, offline) · nothing under the notch, home indicator or keyboard · reduced motion.

## 9. Checks (machine first, then the lock, then the eye)
1. **Lint once per round, at the end** (not after every write): Figma `slop-lint.js` via use_figma → 0 major; HTML
   `render-audit.mjs` → 0 major. Lint findings are fixed, not argued.
2. **Against the lock:** put your screenshot beside the lead reference at the same size. Each signature trait in the lock must
   be visible; the swap and neighbour tests must fail for your screen. If your screen loses the pairwise "which would I ship?"
   in both orders, it is not done.
3. **Mbak Sekar** reviews from screenshots, the lock images and the taste only. Max 2 rounds.
Summary line: `Refs: <n> from <products> · Slop: <major>/<minor> · Taste: n/n`.
