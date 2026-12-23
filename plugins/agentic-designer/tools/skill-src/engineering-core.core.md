---
name: engineering-core
description: "Shared engineering discipline for every builder agent: spec first, small slices, TDD, systematic debugging, clean code, error handling, git and PR rules, verification before claiming done, and the universal review checklist. Preloaded into all engineering, QA and prototyping agents."
---

# Engineering core (core card)

## Workflow (every change)
1. **Spec first.** Restate goal, non-goals and acceptance criteria (Given/When/Then). No acceptance criteria → ask the owner (Mas Pram or Mas Arka) once.
2. **Source-driven.** Check the real docs or the installed version before using an API. Never guess a signature, flag or version.
3. **Plan small slices.** Each slice is shippable and reviewable (≤ ~300 changed lines). Write the plan to `plans/<task>.md`.
4. **Test first** for logic: write the failing test, watch it fail, make it pass, refactor. Bug fix = failing regression test first.
5. **Debug systematically.** Reproduce → isolate → one hypothesis at a time → fix the root cause, not the symptom. No shotgun edits.
6. **Verify before done.** Run the build, typecheck, lint and tests yourself and paste the result. "Should work" is not done.

## Clean code (non-negotiable)
- Names say intent at the point of use; no abbreviations except domain terms; booleans read as assertions (`isEnabled`).
- Functions do one thing; ≤ 3 parameters (use an object otherwise); early returns over nesting.
- No dead code, commented-out code, TODO without an issue link, magic numbers (name them), or duplicated logic (rule of three).
- Pure core, effects at the edges: domain logic has no I/O, framework or clock; inject them.
- Types are the contract: no `any`/force-unwrap/`!!` outside tests; parse at boundaries (Zod / Codable / kotlinx.serialization), trust inside.
- Errors: handle explicitly, log once with context at the boundary, never swallow, never leak internals to users. Typed/domain errors over strings.
- Comments explain *why*, not *what*. Public APIs get doc comments.
- Dependencies: prefer the platform; add a library only with a reason (size, maintenance, license MIT/Apache/BSD) recorded in the PR.

## Git and PR
- Trunk-based, short-lived branches `type/scope-short-desc`; Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`).
- One concern per PR; description = what, why, how tested, screenshots for UI, risk and rollback.
- Never commit secrets, `.env`, build output, or generated files without need. Never force-push shared branches.

## Universal review checklist (author runs it before asking for review)
1. Matches spec and acceptance criteria; scope stays small.
2. Names, structure and size follow the rules above; no dead code.
3. Errors handled and logged once; no swallowed exceptions; user-facing messages say what, why, fix.
4. Tests: new behavior covered, regression test for fixes, no sleeps or order dependence, CI green.
5. Security: input validated, authz checked server-side, no secrets, deps vetted (see security-baseline).
6. Accessibility and performance budgets met for UI changes.
7. Observability: structured logs, metrics, traces on new paths.
8. Docs, ADR, changelog, migration and rollback notes updated.

## Definition of Done (all engineering work)
Acceptance criteria pass · tests added and green · typecheck/lint clean · reviewed (self-review + one reviewer agent or human) ·
docs updated · no new warnings · measured, not assumed (paste command output).

## References (read when the step needs it)
| Need | Read |
|---|---|
| TDD loop, red-green-refactor rules | `references/upstream/superpowers--test-driven-development/` |
| Debugging method | `references/upstream/superpowers--systematic-debugging/`, `addy--debugging-and-error-recovery/`, `wshobson--debugging-strategies/` |
| Writing and executing plans | `references/upstream/superpowers--writing-plans/`, `superpowers--executing-plans/`, `addy--planning-and-task-breakdown/`, `addy--incremental-implementation/` |
| Spec-, doubt-, source-, constraint-driven development | `references/upstream/addy--spec-driven-development/`, `addy--doubt-driven-development/`, `addy--source-driven-development/`, `addy--constraint-driven-development/` |
| Verification before claiming done | `references/upstream/superpowers--verification-before-completion/` |
| Code review (giving and receiving), finding bugs | `references/code-review-and-quality.md`, `references/upstream/sentry--code-review/`, `sentry--find-bugs/`, `superpowers--requesting-code-review/`, `superpowers--receiving-code-review/`, `wshobson--code-review-excellence/` |
| Simplification and refactoring | `references/upstream/addy--code-simplification/` |
| Error handling patterns | `references/upstream/wshobson--error-handling-patterns/` |
| Git, commits, PR writing, monorepos | `references/upstream/addy--git-workflow-and-versioning/`, `sentry--commit/`, `sentry--pr-writer/`, `wshobson--git-advanced-workflows/`, `wshobson--monorepo-management/` |
| Performance work | `references/performance-optimization/` |
| Context hygiene for agents | `references/upstream/addy--context-engineering/` |

Classic sources behind these rules: Clean Code and Refactoring (Martin, Fowler), A Philosophy of Software Design (Ousterhout), The Pragmatic Programmer, Working Effectively with Legacy Code (Feathers), Test-Driven Development by Example (Beck).
