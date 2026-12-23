<p align="center"><img src="docs/assets/banner.png" alt="Agentic Designer: a design studio of Claude Code agents" width="100%"></p>

<p align="center">
  <img alt="version" src="https://img.shields.io/badge/version-1.5.1-1e3fc8">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-ffc56b">
  <img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin-0b0b12">
  <img alt="Figma" src="https://img.shields.io/badge/works%20in-Figma-f24e1e">
</p>

**Agentic Designer** turns Claude Code into a product studio of 21 agents. You brief it like a design lead. **Pak Bayu**, the lead
designer, locks references from real products first, plans in a few lines and builds the screens in Figma with *your* design
system. A separate critic, **Mbak Sekar**, then judges the screenshots without ever seeing the plan.


## What it does
- **Designs and builds in Figma**: real components and tokens from your DS, any industry and visual style, phones,
  tablets, web, foldables (Fold/Flip) and dual-screen devices in portrait and landscape, with min/max-width specs for devs.
- **Explores**: `/explore` builds three genuinely different directions (safe · strong · bold), never three recolors.
- **Starts from references**: no frame is drawn until screens from real products are locked, so the direction is never a default.
- **Reviews itself honestly**: Mbak Sekar sees only screenshots, the locked references and your taste file; a pixel-diff mode checks small edits.
- **Remembers your design system**: `/add-ds` reads it once (tokens per brand × theme, sizes, fonts, component keys); after
  that agents stop re-querying Figma. `/new-brand` and `/optimize-brand` manage brand modes safely (preview → dry run → one mode).
- **Prototypes**: interactive HTML with a device viewer (phone, landscape, foldable, dual-screen) or clickable Figma flows.
- **Motion**: Figma Smart Animate, **Lottie JSON**, or a dev spec (durations, easings) from your motion tokens.
- **Illustrates**: a brand illustration system, spot art and empty states as clean SVG.
- **Writes**: in-product copy, marketing copy, PRDs, research plans and change summaries.
- **Goes on to build**: web, iOS, Android and backend engineers, plus DevOps, security and QA, routed by a tech lead.
- **Keeps the canvas clean**: no notes or annotations in your files; explanations stay in chat.
- **Shows its work**: a live 3D office where you can watch the agents walk to their desks, grab skills, and hand off.

## How it works
```mermaid
flowchart LR
  B[Brief] --> R[Reference lock]
  R --> P[Plan, 12 lines at most]
  P --> H[Rough hero in Figma]
  H --> F{Mbak Sekar}
  F -- direction OK --> BU[Build with your components and tokens]
  F -- weak --> P
  BU --> PO[2 polish passes from screenshots]
  PO --> L[Lint: tokens, contrast, naming, states]
  L --> S[Short summary in chat]
```

Pak Bayu works alone by default and calls a teammate only when the job needs one.

| Team | Agent | Does |
|---|---|---|
| **Design** | **Pak Bayu** | Leads, designs and builds in Figma |
| | **Mbak Sekar** | Independent critic, from screenshots only |
| | **Mbak Desi** | Design systems, tokens, brand modes |
| | **Mbak Kirana** | Illustration |
| | **Mas Pandu** | Motion, Lottie, motion code |
| | **Mas Galih** | Interactive prototypes |
| | **Mas Joko** | Bulk Figma and file work |
| **Product and words** | **Mas Pram** | PRDs, scope, prioritization |
| | **Mbak Nala** | UX research |
| | **Mbak Wulan** | UX writing and localization |
| | **Mbak Ayu** | Marketing and brand copy |
| **Engineering** | **Mas Arka** | Tech lead, architecture, routing |
| | **Mas Raka** · **Mas Dimas** · **Mas Andra** | Web · iOS · Android |
| | **Mas Fajar** | Backend |
| | **Mas Satria** · **Mas Teguh** · **Mbak Tari** | DevOps · security · QA |
| **Data and growth** | **Mbak Dita** · **Mbak Maya** | Analytics · marketing, SEO, CRO |

## Quick start
Requirements: [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) or Cowork (plain chat can't run subagents, files or
scripts), the **Figma MCP** connected (Full seat for editing), and Node.js 18+ (lint, office, scripts). A preflight at session start
shows the loaded version and warns if Node.js is missing.

**Option A, from GitHub (auto-updates):**
```bash
claude plugin marketplace add https://github.com/reyhan-ak-design/agentic-designer.git
claude plugin install agentic-designer@agentic-designer-marketplace --scope project
```
**Option B, Claude desktop app:** download `agentic-designer-personal-plugin-v1.5.1.zip` from Releases →
**Customize → Plugins → + → Upload plugin**.

Then, in your design workspace: `/init` → `/doctor` → `/add-ds <your Figma DS link>` (or try the built-in demo DS) → brief Pak Bayu.

## Commands
| Command | What it does |
|---|---|
| `/explore` | Three directions for a screen |
| `/fold`, `/responsivemobile` | Foldable / dual-screen and responsive Android + iPhone versions |
| `/duo` | iPhone Duo: outer and inner displays, side bars, the fold |
| `/refs` · `/illustrate` · `/copy` | Lock references · illustrate · write marketing or in-product copy |
| `/critique` · `/a11y` · `/harden` | Independent review · accessibility audit · states and edge cases |
| `/bolder` · `/quieter` · `/distill` · `/polish` | Push it · calm it · strip it · finish it |
| `/feature` · `/research` · `/marketing` | Build a feature end to end · research · go to market |
| `/prototype` · `/motion` | Prototype (HTML or Figma) · animation (Figma, Lottie, dev spec) |
| `/add-ds` · `/refresh-ds` | Store your design system once · refresh what changed |
| `/new-brand` · `/optimize-brand` | New brand mode with preview · audit a brand against the base |
| `/rename-screens` | Name screens `flow.context.state[.variant][.device]` |
| `/summary` | Change summary or PRD in the template format |
| `/taste` · `/upgrade` | Learn your taste from images · turn repeated feedback into rules |
| `/init` · `/doctor` · `/resume` | Set up · health check · continue after an interruption |
| `/agentic-designer:office` | Open the live 3D office |

## Example briefs
```
/explore Home for a crypto app "Kora", iOS 390×844, feel: confident, premium, calm. Default only.
/fold home.wallet.default, Galaxy Z Fold cover + inner, portrait and landscape
/new-brand Acme Pay
/prototype Top-up flow: pick amount, choose VA or QRIS, PIN, success/failed, HTML + foldable
```

## Quality & safety
- 190 automated checks (`node tools/test.mjs`): scripts, manifests, brand tools, prototype lint, pixel-diff, naming grammar.
- Design-system edits are dry-run first, use tested helpers (variant clones keep their property references), and are audited after every change.
- Brand tools write only to the brand collection and only to the one target mode; everything is previewed before Figma is touched.

## Credits
Some skills adapt open-source work; sources and licenses are in [CREDITS](plugins/agentic-designer/CREDITS.md) and [licenses](plugins/agentic-designer/licenses).

Made by **Reyhan Adinata Kurniawan**, product designer. three.js (MIT) is loaded from a CDN for the office.
Licensed under the [MIT License](LICENSE).
