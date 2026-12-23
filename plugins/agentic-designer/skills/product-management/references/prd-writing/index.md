<!-- merged from skill "prd-writing". Purpose:  -->

# PRD Writing (Pram)

## Before writing
- Read the request, `PROJECT.md`, and any research brief from Pram (`research/`). If research is missing
  and the problem space is unfamiliar, ask Bayu to have Pram run `product-research` first.
- Ask **at most 3** questions, only for things that change scope or success (target user, business goal,
  hard constraints). Otherwise write with explicit `Assumption:` lines.

## Quality bar
- Every requirement is testable; every user story has acceptance criteria.
- Specific over generic: real numbers, real limits, real user types, real edge cases for the domain.
- Scope is honest: explicit non-goals and "later" items.
- Written for three readers at once: PM/PO (why and what), design (flows and states), engineering
  (behavior, rules, data, non-functional needs).
- Language: the requester's language; product terms consistent with Wulan's glossary if one exists.

## Structure
Use `references/prd-template.md`. Omit a section only if it genuinely does not apply, and say so in one line.

## Output
- Default: Markdown at `agentic-designer-work/<project>/docs/PRD-<feature>.md` (also ideal as AI context).
- PDF **only when asked**: export with `doc-export`.
- Tell Bayu the path; Bayu reports it in one line.

## Deeper references (library — phuryn/pm-skills and others)
`library/pm/create-prd--phuryn` · `opportunity-solution-tree` · `prioritize-features` · `brainstorm-okrs` · `pre-mortem` ·
`job-stories` · `stakeholder-map` · `outcome-roadmap` (all under `library/pm/<name>--phuryn`). Output still follows `doc-templates`.

## Built-in from the library (pm-skills)
- Start from the problem and the outcome metric, not the feature; write the opportunity as "users struggle to … because …".
- **Pre-mortem** before sign-off: "it's six months later and this failed — why?" List the top 5 reasons and the mitigation for each.
- Prioritise with an explicit method (RICE or value/effort) and show the scores; job stories ("When …, I want to …, so I can …")
  for requirements that describe behaviour.
