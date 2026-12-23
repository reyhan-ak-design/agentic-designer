<!-- merged from skill "copy-craft". Purpose:  -->

# Copy craft

## Before writing (5 questions, answer from the brief — ask only what is missing)
Page/screen type and its ONE primary action · who reads it and in what moment · the problem in their own words ·
the main objection · the proof we can show (numbers, names, guarantees). No answer for proof → write without claims, never invent.

## Pages and marketing copy
- **Specific beats clever:** "Cut weekly reporting from 4 hours to 15 minutes", not "Save time on your workflow".
- Headline = outcome for the reader; subhead = how; CTA = verb + outcome ("Buka rekening gratis", not "Submit").
- One idea per section, benefit before feature, objections answered where they arise, proof next to the claim it supports.
- Value proposition: for <who> who <need>, <product> <does what>, unlike <alternative> it <difference>.

## Product microcopy (UX writing)
- **Buttons:** start with the verb, name the result ("Kirim Rp150.000", "Simpan perubahan").
- **Confirmations:** the confirm button restates action + object ("Hapus akun", never "OK"/"Ya"); the title asks the real question.
- **Errors:** what happened → why → how to fix; no codes, no blame, never a dead end.
- **Empty states:** value of this place → the first action.
- Sentence case, numerals, labels above fields (placeholders are examples, not labels), no colour-only or direction-only cues.
- Tone follows stress: onboarding warm, routine neutral, money moves and errors plainest. Keep within character limits; never
  build sentences by concatenating strings (translation breaks).

## Remove the AI voice (check every draft)
Tells: staging ("bukan sekadar X, tapi Y"), rhythm by rule (triads and dashes everywhere), inflation (ordinary facts made
"revolutionary"), formatting by rule (bold/title case on every item), leftovers ("Tentu! Berikut…"), wrong reader (re-explaining
what they know). Process: mark the tells → rewrite naturally keeping every fact → read aloud → check no fact was added or lost.

## Indonesian specifics
- One address form per product: **kamu** (consumer, casual) or **Anda** (bank, government, formal). Never mix on one screen.
- Money `Rp150.000` (no space, dot thousands), dates `12 Okt 2026`, times `14.30 WIB`.
- Don't mix English and Indonesian in one sentence unless it is the product's established term (e.g. "Top up", "QRIS").
- Copy that comes from a PRD or localization sheet is **PM-locked**: suggest changes, never silently rewrite. Read the sheet first.
- Test the longest translation: Indonesian runs ~30% longer than English — layouts must survive it.

Deeper (library): `copywriting/copywriting--*`, `copywriting/ux-writing--plugin87`, `copywriting/humanizer--blader`, `copywriting/value-prop-statements--phuryn`.

## Money copy
Label by meaning: what the recipient gets = **"Jumlah diterima" / "You'll receive"**; what leaves the wallet = **"Total dipotong" / "Total withdrawn"**; show the fee as its own line; name
the asset unit next to every amount ("0,00125 BTC", "Rp1.050.000.000").

## copy_rules template (per project — copy into PROJECT.md and edit; these are defaults, not global laws)
numbers: thousands "." decimals "," (2.380 · 10,9 jam · Rp1,69 M) · deltas: coloured text with a baseline ("+6,2% dari Selasa") ·
meta: one fact per line, no "·" chains · subtitles: only when they add a fact (usually the period) · history: no day totals next to
dates · statements: plain rows (label left, amount right) · commerce: product name above price · language: Indonesian UI, local
terms (BI-FAST/SKN/RTGS with real fees, QRIS, PLN token vs postpaid, BPJS) · no em dashes · no truncated labels.
Lint reads the project's choices (`COPY_RULES` in slop-lint).
