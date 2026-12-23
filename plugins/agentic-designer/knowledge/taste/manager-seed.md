# Manager taste seed (from Reyhan's sessions, Nov 2026) — copy into _taste/TASTE.md on /init

## House rules (hard — confirmed more than once)
- [rule] Everything on a 2/4 scale: font sizes, line heights, gaps, paddings, radius. No odd values (13, 15, 17…).
- [rule] Minimum text size 12.
- [rule] No empty spacer frames — use auto layout (Space Between, a Body frame that fills).
- [rule] One Bold hero per screen; section titles SemiBold; row titles and amounts Medium; meta Regular grey.
- [rule] Never cram text and a visual side by side in a small cell: label → value + delta → 16–20 gap → visual on its own row.
- [rule] Max two surface layers; equal-weight cards = no hierarchy.
- [rule] Never truncate text that must be read (labels, placeholders, buttons) — write it shorter.
- [rule] No em dashes in UI copy; no cliché sample data.
- [rule] Each app gets its own style, even on white backgrounds. No new Figma pages.
- [rule] Real photos for commerce (ask before downloading); verify each image.

## Favorite moves
- Fintech: huge balance with muted decimals, lots of air, one accent colour, a signature move that belongs to THIS product.
  (Ledger's soft glow + floating pill tab bar was a one-off for that app. Since Dec 2026 they read as AI slop: never reuse them as a default.)
- Insurance: care-companion pattern (Alan) — action cards, member card with subtle pattern + QR, text tabs, care-event feed.
- E-commerce: bold white, near-black type, one accent, product name above price, 2.5D category illustrations on neutral tiles,
  typographic promo banner.
- Dashboards (Ballast-style): light grey app bg, white hairline cards, workspace switcher, title + one meta line, search with
  shortcut, black primary, KPI strip in one card, primary chart + "Butuh tindakan" panel, Indonesian labels.
- Banking home shows billers (PLN, Pulsa, E-wallet, BPJS); money statements as plain rows; deltas as coloured text with a baseline.

## Component guidance (case by case — consider, don't force)
- Actions as inline pills (icon + label) rather than tiles with labels below; biller/category grids may use 4×2 tiles with labels below.
- Status as a small chip on the object; chips only for status. Selected = stroke + tint + coloured text.
- Rows over mini cards; plain rows over boxed widgets; no "···" or footer link on every card.
- Glass/white pills only on tinted areas. Card art: tone-on-tone texture on dark, no split colour bands.
- Timelines: zoom the window so blocks read "name + status"; maps fill their card with overlays inside.

## Banned
- Grey + navy "old bank" look; white + blue balance card + tinted icon squares; mint hero + pastel icon rows; clip-art banners;
  vector product art; rainbow category tiles; subtitle under every card; "·" metadata chains; chips for deltas; EN/ID mixing.

## Verdicts
- 2026-11-11 · Ledger v6 approved (airy white, soft glow, floating pill tab bar) — after 4 rejections for ignoring taste.
- 2026-12-03 · v1.3.0 gold-savings home rejected as AI slop: greeting header, warm blurred glow, cream + gold + near-black palette,
  Plus Jakarta Sans, floating pill tab bar, 4-decimal hero, no DS components. Each one is now a lint major.
- 2026-11-11 · Lindung approved with the Alan care-companion pattern; mint coverage-total hero rejected as AI slop.
- 2026-11-11 · Setrum v1 rejected (equal cards, subtitles, dot chains); v2 rules accepted.
