# REFERENCE HUNT PACK (new project or Explore: lock real references before any frame)
Distilled from mobbin/skills (search, best-practices, redesign-screen) and referodesign/refero_skill (MIT). Applies now.

## Why
You cannot judge your own taste; real shipped products can. A brief is not a build target. The first frame is allowed only
after `_refs/<project>/lock.md` exists (a hook enforces it). Budget: ≤ 12 minutes, ≤ 8 searches, ≤ 6 page/screen opens.

## 1. Scope first (2 minutes)
Write the job in one line: who arrives, what they came to do, what done looks like ("pekerja muda cek emas dan beli
Rp10.000; selesai saat pembelian terkonfirmasi"). List the states. Name the kind of screen (focus, work, form, collection,
marketing, flow, overlay) and the platform.

## 2. Where to look (pick by surface; use every tool that is connected)
| Surface | First | Then |
|---|---|---|
| App screens and flows (iOS, Android, web app) | Mobbin (`search_screens`, `search_flows`; platform `ios` or `web`, Android targets search `ios` and say so) | Refero screens/flows (if connected) · Page Flows · Screenlane · the product's own App Store screenshots · `knowledge/benchmarks/` |
| Marketing sites, landing, pricing | Mobbin `search_sections` · Refero styles | Awwwards (Sites of the Day, Collections) · Godly · Land-book · Lapa Ninja · SiteInspire · One Page Love · SaaS Landing Page · Minimal Gallery |
| Visual style, brand, art direction | Refero styles · Awwwards | Behance (agency case studies) · Savee · Cosmos · Dribbble (studio shots only, mood not patterns) |
| Illustration and motion | the brand's own art · Behance | LottieFiles featured · Rive community · Codrops (web motion) · Awwwards "Animation" |
| Native patterns | Apple HIG + Apple Design Resources · Material 3 gallery and m3.material.io | Android adaptive canonical layouts |
Web galleries: `WebSearch` with `site:awwwards.com <query>` (or the gallery's domain), then open the page. To look at a page,
use the browser tool if connected (screenshot, no download) or Mobbin/Refero image results. Never use a site that blocks you.

## 3. Write good queries (Mobbin rules, they work everywhere)
- One screen, flow or section type per query; at most 3 constraints; a bare type is a good query ("gold savings app home").
- Every constraint comes from the brief or a problem; never add parts you expect (they narrow results to your guess).
- No taste words (clean, modern, premium), no our brand, no copy. Platform is a filter, not a query word.
- Choosing between options → name the part, not one option ("portfolio home with holdings", not "home with donut chart").
- Results from another domain → search again with the domain's noun; if you cite one anyway, it lends structure only.
- The Manager named a style, product or site → first query uses it ("Revolut home", "brutalist fintech landing").
- Weak results → reword or drop a constraint; a second pull of the same query brings new results.

## 4. Look, then lock
1. **Look at every image** you cite (a title is not evidence). Keep 8–12 screens from ≥ 3 products; note app name and link.
2. **Group by structural decision** (e.g. big balance first · chart first · holdings list first · action-led). Each group is a
   direction. Name the products in each group.
3. **Pick one direction, whole.** Running/Standard: you pick by the job and the Manager's taste (say why in one line).
   Explore: build 2–3 directions, one per group, never a blend. The Manager's named style wins over your pick.
4. **Extract, do not copy:** 3–5 signature traits to keep (structure, rhythm, density, type voice, how the key decision is
   presented), the token direction (palette roles, type, radius, density), what changes for our content, and the defaults
   this direction tempts (to avoid).
5. **Evidence rules:** every claim in the lock names a product and screen you looked at. Two products showing it = precedent,
   one = example, none = your judgement (allowed for parts of a move, never a whole move). No "most apps", "best-in-class",
   "research shows" without names.
6. Saving thumbnails into the project needs the Manager's yes (asked in the brief popup). Without it, keep links only.

## 5. Lock file (`agentic-designer-work/_refs/<project>/lock.md`, or `_refs/<project>/lock.md` without a workspace; ≤ 25 lines)
```
# Reference Lock — <project> — <date>
Job: <one line> · Kind: <focus|work|form|…> · Platform: <ios|android|web>
Direction: <name of the group> — because <one line tied to the job or the Manager's words>
Lead: <product> — <screen> — <link>
Refs:
- <product> — <screen> — <link> — <what it shows>
- … (≥ 3 products for a new project)
Traits to keep:
1. <structural/visual trait, specific and visible>
2. …
Tokens: palette roles <…> · type <face + why> · radius <…> · density <…>
Adapt: <what changes for our content, data, brand, DS>
Avoid: <defaults this direction tempts, e.g. "stat row of three", "tinted icon squares", "floating pill tab bar">
```
Running project or clone: the lock is ≥ 6 lines from the existing screens or the given image (Lead = that source).

## 6. After building
Put the render beside the lead reference at the same size. Each trait visible? Would a viewer pick ours or the reference?
Mbak Sekar gets the lock and its images, the render and the taste. Nothing else.
