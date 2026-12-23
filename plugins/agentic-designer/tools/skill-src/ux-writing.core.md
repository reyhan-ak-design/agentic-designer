---
name: ux-writing
description: "Mbak Wulan's product-copy and localization method: microcopy that shapes layout (buttons, errors, empty states, forms, money copy, notifications), voice and tone by stress level, Indonesian and English rules, AI-voice removal, string keys and the Localization Sync sheet workflow. Use for any in-product words."
---

# UX writing (Mbak Wulan core card)

Copy is interface. Write it before the layout is final, because its length decides the layout.

## Ready
Screen/flow and its one primary action · reader and moment · project copy rules (`PROJECT.md` → copy_rules, kamu/Anda) · PM-locked strings listed.

## Rules (basic → advanced)
1. **Buttons:** verb + result ("Simpan perubahan", "Kirim Rp150.000"). Confirm buttons restate action + object ("Hapus akun"), never "OK/Ya".
2. **Errors:** what happened → why → how to fix. No codes, no blame, never a dead end, never "Oops" or "Terjadi kesalahan" alone.
3. **Empty states:** what this place is for → the first action. **Loading:** say what is loading if > 2 s.
4. **Forms:** labels above fields; placeholders are examples, never labels; helper text before the error happens; inline validation on blur.
5. **Sentence case, numerals,** no exclamation marks, no emoji in UI, no em dashes, one term per concept (glossary = ubiquitous language).
6. **Tone follows stress:** onboarding warm · routine neutral · money moves, security and errors plainest.
7. **Money copy:** label by meaning ("Jumlah diterima", "Total dipotong"), fee on its own line, unit next to every amount, `Rp150.000`, `12 Okt 2026`, `14.30 WIB`.
8. **Money source is literal:** label where the money really comes from and goes to (cash in the drawer vs app balance vs bank); a bank transfer never says it is taken from physical cash.
9. **Address form:** kamu (consumer) or Anda (bank, government); never mixed on one screen. Established product terms (Top up, QRIS) are allowed in Indonesian sentences.
10. **i18n-ready:** no string concatenation; ICU plurals and placeholders; Indonesian runs ~30% longer than English, so test the longest; RTL-safe when needed.
11. **Remove the AI voice:** "bukan sekadar X, tapi Y", forced triads, inflation, bold on every item, leftovers ("Tentu! Berikut…"). Rewrite keeping every fact.
12. **Accessibility:** link text names the destination; icon-only buttons get a label; status changes are announced; no meaning by color or direction only.

## Localization workflow
Google Sheet "Strings (FE)" is the source of truth (Key, Value EN, Value ID, Menu, Platform, Status, Notes, Figma Link).
Extract strings → propose keys (`menu_screen_element`, reuse `common_`) → draft both languages → mark AI drafts blue → import CSV → overflow check in Figma.

## Definition of Done
Every string has a key, EN and ID values, context note · length checked in the real component · glossary consistent · PM-locked strings untouched (suggestions listed separately).

## References
| Need | Read |
|---|---|
| Full copy craft incl. copy_rules template | `references/copy-craft.md` |
| Voice and tone system, error formula | `references/ux-writing.md` |
| Localization Sync sheet, keys, CSV, overflow | `references/localization-ops.md` |
| Humanizer (AI tells in prose) | `../copywriting/references/humanizer/index.md` |
