---
description: Process new images in the taste inbox (or a Mobbin collection) and update TASTE.md
argument-hint: [optional note, e.g. "fokus tipografi"] or "mobbin <collection name>"
---
Update the Manager's taste. $ARGUMENTS

<!-- merged from skill "taste-library". Purpose:  -->

# Taste library

## Folder (workspace)
```
agentic-designer-work/_taste/
  inbox/               ← Manager drops images here (png/jpg/webp), any name
  library/<tag>/       ← processed images, filed by tag (e.g. fintech, editorial, dark, web, onboarding)
  TASTE.md             ← the distilled taste (always loaded)
```

## How the Manager feeds it
Drop images into `inbox/` and (optionally) add one line per image to `TASTE.md` under **Inbox notes**:
`ref-name.png — suka: tipografi besar + foto crop ketat` or `— tidak: terlalu ramai`. No note = "likes it".

## "Update taste" (Bayu, on request or after an approval)
1. Look at every inbox image (vision). For each, extract: what makes it good or bad in concrete terms (type scale, color
   proportion, composition, imagery treatment, density, signature move) + tags.
2. Move it to `library/<main-tag>/` and add a row to **Library**: `file · tags · verdict · 1-line why`.
3. Update the distilled sections (keep each ≤ 12 bullets, merge duplicates, newest wins):
   **House rules** (always true for this Manager) · **Favorite moves** · **Banned** (dislikes + `anti-slop` additions) ·
   **Golden references** (the 3–6 best, by tag).
4. Report in chat: n images processed, new rules, changed rules.

## Using it in a task
Read `TASTE.md`; pick the 3 library images whose tags best match the brief; use them as hero references and as Fresh
Eyes' comparison set. House rules override Style Pack defaults; the brief overrides both.

## Learning from verdicts
Each Manager approval/rejection adds one line under **Verdicts** (`date · screen · kept/rejected · why`). When a verdict
repeats, promote it to a House rule or Banned item.

## TASTE.md template (create if missing)
```
# TASTE — <Manager>
## House rules
## Favorite moves
## Banned
## Golden references
## Library
| file | tags | verdict | why |
## Inbox notes
## Verdicts
```

## v1.2.6 — the Manager never has to repeat a correction
1. **Capture every correction immediately.** The moment the Manager rejects or corrects something ("label dibawah no no",
   "gradientnya lebih lembut"), append one line before doing anything else:
   `- YYYY-MM-DD · <rule> — because <reason> · "<Manager's words>" · scope: global | <project>`
   Global taste → `_taste/TASTE.md` (applies to every project). Project taste → `projects/<slug>/taste.md`.
2. **Promote on the second time.** A correction that appears twice (same meaning) moves to **House rules** in TASTE.md, marked
   `[rule]`; if a machine can check it, add it to the project's lint config (`ALLOW`/thresholds) and say so in the summary.
3. **Taste check before showing anything.** Go through every House rule and Verdict that fits the brief; fix misses; report
   `Taste: <passed>/<checked>`. Mbak Sekar reviews against the same lines.
4. **Approved = remembered too.** When the Manager approves a direction, record what made it work (one line under Verdicts) and
   offer to save the screen as golden.
5. **Seed:** an empty `_taste/TASTE.md` in the company edition starts from `knowledge/taste/manager-seed.md` (copied by `/init`).
   Component preferences in the seed are guidance (case by case), not hard rules.

**From Mobbin:** `/taste mobbin <collection name>`: read that collection through the Mobbin connector (`list_collections` →
`get_collection_contents`), study the previews, and write House rules, Favorite moves and Banned items into `TASTE.md` with the
`mobbin_url` of each example. Store notes and links only; never download or redistribute Mobbin images. No connector → say so and stop.
Reply in Indonesian (≤ 6 bullets): images processed, new rules, changed rules.
