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

> Installed in full below (preloaded, nothing to look up): copy-craft · ux-writing · localization-ops.

---

## Installed: copy-craft

### Copy craft

### Before writing (5 questions, answer from the brief — ask only what is missing)
Page/screen type and its ONE primary action · who reads it and in what moment · the problem in their own words ·
the main objection · the proof we can show (numbers, names, guarantees). No answer for proof → write without claims, never invent.

### Pages and marketing copy
- **Specific beats clever:** "Cut weekly reporting from 4 hours to 15 minutes", not "Save time on your workflow".
- Headline = outcome for the reader; subhead = how; CTA = verb + outcome ("Buka rekening gratis", not "Submit").
- One idea per section, benefit before feature, objections answered where they arise, proof next to the claim it supports.
- Value proposition: for <who> who <need>, <product> <does what>, unlike <alternative> it <difference>.

### Product microcopy (UX writing)
- **Buttons:** start with the verb, name the result ("Kirim Rp150.000", "Simpan perubahan").
- **Confirmations:** the confirm button restates action + object ("Hapus akun", never "OK"/"Ya"); the title asks the real question.
- **Errors:** what happened → why → how to fix; no codes, no blame, never a dead end.
- **Empty states:** value of this place → the first action.
- Sentence case, numerals, labels above fields (placeholders are examples, not labels), no colour-only or direction-only cues.
- Tone follows stress: onboarding warm, routine neutral, money moves and errors plainest. Keep within character limits; never
  build sentences by concatenating strings (translation breaks).

### Remove the AI voice (check every draft)
Tells: staging ("bukan sekadar X, tapi Y"), rhythm by rule (triads and dashes everywhere), inflation (ordinary facts made
"revolutionary"), formatting by rule (bold/title case on every item), leftovers ("Tentu! Berikut…"), wrong reader (re-explaining
what they know). Process: mark the tells → rewrite naturally keeping every fact → read aloud → check no fact was added or lost.

### Indonesian specifics
- One address form per product: **kamu** (consumer, casual) or **Anda** (bank, government, formal). Never mix on one screen.
- Money `Rp150.000` (no space, dot thousands), dates `12 Okt 2026`, times `14.30 WIB`.
- Don't mix English and Indonesian in one sentence unless it is the product's established term (e.g. "Top up", "QRIS").
- Copy that comes from a PRD or localization sheet is **PM-locked**: suggest changes, never silently rewrite. Read the sheet first.
- Test the longest translation: Indonesian runs ~30% longer than English — layouts must survive it.

Deeper (library): `copywriting/copywriting--*`, `copywriting/ux-writing--plugin87`, `copywriting/humanizer--blader`, `copywriting/value-prop-statements--phuryn`.

### Money copy
Label by meaning: what the recipient gets = **"Jumlah diterima" / "You'll receive"**; what leaves the wallet = **"Total dipotong" / "Total withdrawn"**; show the fee as its own line; name
the asset unit next to every amount ("0,00125 BTC", "Rp1.050.000.000").

### copy_rules template (per project — copy into PROJECT.md and edit; these are defaults, not global laws)
numbers: thousands "." decimals "," (2.380 · 10,9 jam · Rp1,69 M) · deltas: coloured text with a baseline ("+6,2% dari Selasa") ·
meta: one fact per line, no "·" chains · subtitles: only when they add a fact (usually the period) · history: no day totals next to
dates · statements: plain rows (label left, amount right) · commerce: product name above price · language: Indonesian UI, local
terms (BI-FAST/SKN/RTGS with real fees, QRIS, PLN token vs postpaid, BPJS) · no em dashes · no truncated labels.
Lint reads the project's choices (`COPY_RULES` in slop-lint).

---

## Installed: ux-writing

### Skill: UX Writing

> **Step 0: is the kit here?** This skill reads files from the kit. Check once:
> `ls ${CLAUDE_SKILL_DIR}/../../../tokens >/dev/null 2>&1 && echo KIT_OK || echo KIT_MISSING`
> On `KIT_MISSING` only the skill folders were installed, which is what
> `npx skills add` does. Say so plainly, point the user at
> `npx ux-ui-agent-skills init` or the plugin install, and stop. Do not guess the
> contents of a file you could not open.

Produce or critique interface copy in the project's voice.

### Steps
1. Read `${CLAUDE_SKILL_DIR}/../../../content/voice-tone.md` (voice principles, tone spectrum, formulas, microcopy patterns, inclusive language, pre-ship checklist).
2. Match tone to the user's emotional state (onboarding/success/routine/error/destructive). Higher stress → plainer language.
3. Apply the formulas:
   - Buttons: frontload the verb, name the outcome.
   - **Confirmation dialogs:** the confirm button **restates the action and object**: "Delete account", not "Delete"/"OK"/"Yes"/"Confirm". The title asks ("Delete account?"), the button answers in matching words. Cancel stays "Cancel". For irreversible/high-stakes actions, require a **type-to-confirm** step (WCAG 3.3.4/3.3.6).
   - Errors: what happened → why → how to fix (no dead ends, no codes/stack traces).
   - Empty states: value → first action.
4. Enforce mechanics: sentence case, no ALL CAPS, numerals, no blame on the user, labels (not placeholders), no directional/color-only instructions.
5. Run the 10-item pre-ship copy checklist.

### Output
Final copy (or a redline review) that reads naturally aloud and passes the checklist. Keep within any character limits for tight UI.

### Verification (mandatory before declaring done)
Run every line through the 10-item pre-ship checklist in `${CLAUDE_SKILL_DIR}/../../../content/voice-tone.md`. Do not skip it:
- Reads naturally **aloud**; frontloaded verb on actions; no jargon/blame/dead-ends.
- Errors follow what→why→how; empty states give value→action; no bare "No data"/"Error".
- Mechanics: sentence case, numerals, labels (not placeholders), no color/direction-only cues, inclusive language.
- Within character limits; translatable (no concatenation; see `${CLAUDE_SKILL_DIR}/../../../accessibility/i18n-rtl.md`).

---

## Installed: localization-ops

### Localization Ops (Wulan)

### Source of truth
The Google Sheet (tab **Strings (FE)**): `Key · Value EN · Value ID · Menu · Platform · Status · Notes · Figma Link`.
Statuses: **New** (added, not reviewed) · **Pending** (in review) · **Live** (approved, shipped) · **Archived** (retired; kept for matching stale canvas text).
Import happens through the Manager's **Apps Script** (CSV/XLSX import); AI drafts are marked blue for review.
The **Localization Sync** Figma plugin syncs values to the canvas (value match → key tag match → archived match).

### Reading the sheet
- If the Google Drive/Sheets connector is available, read the tab directly (read-only).
- Otherwise ask the Manager to export the tab as CSV into `agentic-designer-work/<project>/localization/input/`.

### Workflow
1. **Extract** (read-only): text nodes on the requested Figma page/frames with node ids, frame name (→ Menu),
   and container width.
2. **Match** against the sheet: existing key by value, `common_` keys for shared strings (Batal, Simpan, Lanjut…),
   archived rows for stale text. Never create a duplicate key for an existing value.
3. **Propose keys** for new strings: `<menu>_<element>_<purpose>` in snake_case (e.g. `transfer_amount_error_min`);
   shared UI words go to `common_`.
4. **Draft values** for the missing language with UI context (element type, screen, length budget). Risky
   copy (money, legal, errors, onboarding) → ask Wulan for the final wording. Keep the glossary consistent.
5. **Length check:** estimate rendered width from the container and the source; flag strings > 30% longer or
   exceeding their container and provide a shorter alternative in Notes.
6. **Output CSV** matching the sheet columns exactly to `localization/out/<date>-<menu>.csv`:
   Status = **New**, Notes = `AI draft — review` (+ length warnings, alternatives), Figma Link = frame link.
   Never set **Live**; never edit or delete existing rows.
7. **After the Manager imports and syncs:** run `kiki-lint.js` on the synced frames and report any
   `clippedText` overflow with the key and a shorter option.

### Report (to Bayu, one block)
New keys · reused keys · strings needing review · overflow risks · CSV path.

### strings-sync recipe (v1.2.3 — tested in a real session)
1. **Read the sheet** by tab **gid**, not by name (gviz silently returns the first tab when a name doesn't match, emoji tab names
   included). Check the first row of the result matches the expected tab before using it.
2. **Placeholders:** follow the sheet's style (`%s`, `%1$s`, `%v`; notification tabs may use `[Amount] [Asset]`) — never `{asset}`.
3. **Diff before proposing:** search existing keys first (e.g. "Withdraw %1$s" may already exist); propose only missing strings.
4. **Default scope:** fill Key, ID, EN, Feature / Screen; no rows for network/token names (TRON, XRP, MetaMask…); no notification
   rows unless asked.
5. **One table** in the agreed format (`# · Feature / Screen · Key · EN · ID · Catatan`), then paste as TSV after the last row
   (Ctrl+Down), restore the header format if a paste reset it, and **read back** every written row.
6. Drive connector can't open the sheet → use the signed-in browser (gviz CSV via fetch) and say so.
