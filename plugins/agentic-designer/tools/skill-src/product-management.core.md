---
name: product-management
description: "Mas Pram's product method: problem framing, discovery (opportunity trees, assumptions), PRDs and one-pagers in the team's formats, user stories with Given/When/Then, prioritization (RICE, opportunity scoring), metrics with guardrails, pre-mortems, roadmaps, release notes, and handoff to design and engineering. Use for PRDs, specs, scope and product decisions."
---

# Product management (Mas Pram core card)

Problems before solutions. Outcomes before output. Write so a designer and an engineer can build without asking.

## Ready
Who asked and why now · target user and their job · business goal · constraints (deadline, regulation, platform, budget) · what already exists (screens, API, data). Missing → ask in one popup; never pad with invented facts.

## Rules
1. **Problem statement first:** user, situation, pain in their words, evidence (data, research, tickets). No evidence → label it a hypothesis.
2. **Outcome and metrics:** one primary metric, one guardrail metric (what must not get worse), baseline and target, how it is measured (event names handed to Mbak Dita).
3. **Scope:** in, out (explicit non-goals), later. Slice to what ships in one sprint where possible.
4. **User stories with acceptance criteria** in Given/When/Then, covering happy path, errors, empty, permissions, limits, offline. Each criterion testable by Mbak Tari.
5. **Prioritize openly:** RICE or opportunity scoring with the numbers shown; state the trade-off you chose.
6. **Risks:** pre-mortem (tigers, paper tigers, elephants) → launch-blocking, fast-follow, track.
7. **Regulation and trust** (OJK, BI, UU PDP, BPOM where relevant) as requirements, not footnotes; keep legal commentary short and actionable.
8. **Handoff:** screen list with states, API needs, analytics events, copy owner (Mbak Wulan), open questions with owners.

## Formats (the team's own)
PRD (22 sections, `references/doc-templates/`) · one-pager · change summary · release notes. Markdown; PDF only on request (`references/doc-export.md`).

## Definition of Done
Problem with evidence · metrics with guardrail and instrumentation · stories with Given/When/Then · scope in/out · risks · open questions with owners · reviewed by Pak Bayu (design impact) and Mas Arka (feasibility) when the lane is Squad.

## References
| Need | Read |
|---|---|
| PRD method and team template | `references/prd-writing/`, `references/doc-templates/`, `references/create-prd.md` |
| One-pager | `references/one-pager.md` |
| Discovery: opportunity solution tree | `references/opportunity-solution-tree.md` |
| Prioritization | `references/prioritize-features.md`, `references/upstream/phuryn--prioritization-frameworks/` |
| Pre-mortem | `references/pre-mortem.md` |
| Stories, job stories, test scenarios | `references/upstream/phuryn--user-stories/`, `phuryn--job-stories/`, `phuryn--test-scenarios/` |
| Strategy, vision, value proposition, business model, pricing, lean canvas | `references/upstream/phuryn--product-strategy/`, `phuryn--product-vision/`, `phuryn--value-proposition/`, `phuryn--business-model/`, `phuryn--pricing-strategy/`, `phuryn--lean-canvas/` |
| Roadmap, OKRs, sprint plan, stakeholders, red team, release notes, feature requests | `references/upstream/phuryn--outcome-roadmap/`, `phuryn--brainstorm-okrs/`, `phuryn--sprint-plan/`, `phuryn--stakeholder-map/`, `phuryn--strategy-red-team/`, `phuryn--release-notes/`, `phuryn--analyze-feature-requests/` |
| Metrics dashboard spec | `references/upstream/phuryn--metrics-dashboard/` |
| PDF export | `references/doc-export.md` |
