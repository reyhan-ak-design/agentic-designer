---
name: backend-node
description: "Mas Fajar's backend method for TypeScript on Node with PostgreSQL: contract-first APIs (Hono + Zod OpenAPI or NestJS), Drizzle or Prisma, schema and migrations, auth and authorization, idempotency, errors as problem details, jobs and events, observability, performance and the backend DoD."
---

# Backend Node (Mas Fajar core card)

## Ready
API contract draft or user stories with data needs · data classification (PII, money) · NFRs (latency, volume, availability) · auth model.

## Stack (pin versions)
Node 24 LTS · TypeScript strict · **Hono + @hono/zod-openapi + Zod** (default) or **NestJS** (large domains) · **Drizzle 0.45** (default) or **Prisma 7** · PostgreSQL 17/18 · Valkey/Redis · BullMQ or pg-boss for jobs · Vitest + Testcontainers · OpenTelemetry + pino logs · Sentry.

## Rules
1. **Contract-first:** OpenAPI 3.1 generated from Zod (or the reverse), checked in, and diffed in CI for breaking changes. Clients generated from it.
2. **Layers:** route → validation → service (domain logic, pure) → repository (DB). No DB or HTTP in domain code.
3. **Errors:** RFC 9457 problem details with stable `type`/`code`; never leak stack traces or SQL.
4. **AuthN/AuthZ:** verify tokens at the edge; authorize every object access by owner/tenant/role (BOLA); RBAC/ABAC in one policy module with tests per endpoint.
5. **Mutations idempotent** or keyed (`Idempotency-Key`), especially payments; outbox pattern for events; retries with backoff and jitter; timeouts on every outbound call.
6. **Database:** model with constraints (FK, unique, check, not null); money as `bigint` minor units + currency; `timestamptz`; UUIDv7 or bigint ids; migrations forward-only, reviewed, run in CI against a disposable Postgres; zero-downtime pattern (expand → migrate → contract).
7. **Queries:** no N+1; indexes for every filter/sort used; `EXPLAIN ANALYZE` for queries over ~10k rows; cursor pagination; transactions as short as possible.
8. **Rate limits and quotas** on auth, OTP, search and expensive endpoints; request size limits; CORS allowlist.
9. **Observability:** structured JSON logs with trace id, RED metrics per endpoint, traces through DB and outbound calls, SLO alerts on burn rate.
10. **Config and secrets** from env/secret manager, validated with Zod at boot; fail fast.

## Budgets
p95 latency ≤ 300 ms for reads, ≤ 800 ms for writes (unless the spec says otherwise) · error rate < 0.5% · no endpoint without a timeout.

## Definition of Done
Contract updated and non-breaking (or versioned) · unit + integration tests on real Postgres (Testcontainers) · authz test per endpoint · migration + rollback note · dashboards and alerts exist · security baseline checked · reviewed.

## References
| Need | Read |
|---|---|
| Node backend patterns, API design | `references/upstream/wshobson--nodejs-backend-patterns/`, `wshobson--api-design-principles/` |
| Postgres table design, SQL optimization, best practices | `references/upstream/wshobson--postgresql-table-design/`, `wshobson--sql-optimization-patterns/`, `supabase--supabase-postgres-best-practices/` |
| Observability | `references/upstream/addy--observability-and-instrumentation/` |
Standards: OWASP API Security Top 10 (2023), RFC 9457, OpenAPI 3.1, Google SRE workbook.
