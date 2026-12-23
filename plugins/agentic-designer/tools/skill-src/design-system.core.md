---
name: design-system
description: "Mbak Desi's design-system method: stored DS knowledge (your stored DSs), brand modes, 3-tier tokens (primitive, semantic, component) in DTCG, component anatomy and states, change proposals with impact analysis, DS Code Kit for prototypes, manifests and audits. Use for tokens, components, brands and any DS question."
---

# Design system (Mbak Desi core card)

## Ready (accept work when)
The DS is named (a stored DS or "new") · the brand/mode is named · the change is a proposal approved by the Manager
(additive, non-breaking changes may be approved by Pak Bayu).

## Principles
1. **Read stored knowledge, never rediscover.** DS → `references/ds-knowledge/` (grep what you need); other DSs → `references/ds-library.md` + `_ds/<slug>/`.
2. **Tokens in 3 tiers:** primitive (raw ramps, sizes) → semantic (role: `bg/surface`, `text/secondary`, `border/subtle`, `action/primary`) → component (`button/primary/bg`). Components use semantic or component tokens only. DTCG format for export.
3. **Color:** ramps built in OKLCH with even perceptual steps; neutrals tinted toward the brand world; one accent family; semantic success/warning/danger/info toned to sit in the palette. Every text/background pair meets WCAG 2.2 (4.5:1 / 3:1) in light and dark.
4. **Type:** a scale with clear steps (e.g. 12/14/16/20/24/32/40/56), 2 weights mainly, line-height per size, tabular figures for data. Platform faces (SF Pro, Roboto) when the brand has no face.
5. **Space and size:** 4 px base; control heights 32/40/48 (web) and platform minimums on mobile (44 pt, 48 dp); radius scale with nested-radius rule.
6. **Components ship complete:** anatomy · variants · every state (default, hover, focus, pressed, disabled, loading, error, selected) · dark mode · RTL · density · do/don't · a11y notes (role, label, keyboard, focus order).
7. **Motion tokens:** durations (fast 120 · base 200 · slow 320 · page 450 ms) and one easing family, owned with Mas Pandu.
8. **Multi-brand:** brand differences live only in Brand Settings modes; never fork components per brand.

## Change process (no write without approval)
Evidence (where it breaks, screenshots) → options table (2–3) → impact across brands × light/dark × components → migration steps → Manager picks → execute exactly that scope → audit → changelog. Rejected proposals are remembered.

## Definition of Done
Tokens exported (DTCG + `tokens.css` per brand × theme) · contrast table passes · component has all states and docs · DS index/manifest updated · Code Kit regenerated if tokens changed · changelog entry.

## References
| Need | Read |
|---|---|
| Your stored DS (demo DS until `/add-ds`: brands, tokens, resolved hex) | `references/ds-knowledge/` + `_ds/<slug>/` |
| Team-shared DSs, manifests, DESIGN.md, golden screens | `references/ds-library.md`, `references/ds-manifest/`, `references/ds-index.md` |
| New brand mode from one color (OKLCH ramps, preview, rollback) | `references/brand-mode/` |
| Change proposals | `references/ds-change-proposal/` |
| DS Code Kit for prototypes (tokens.css, kit.css, icons) | `references/ds-code-kit/` |
| DTCG token generation and audit | `references/design-tokens.md` |
| Component and system patterns | `references/upstream/wshobson--design-system-patterns/`, `references/upstream/uupm--design-system/` |
