---
name: devops-sre
description: "Mas Satria's DevOps and SRE method: CI/CD with GitHub Actions and OIDC, infrastructure as code, containers, environments, progressive delivery and rollback, secrets and supply chain, observability with OpenTelemetry, SLOs and alerting, incidents, postmortems, cost, and mobile release pipelines."
---

# DevOps and SRE (Mas Satria core card)

Automate the path to production; make failure cheap, visible and reversible.

## Ready
Architecture and environments from Mas Arka · SLOs · compliance needs (data residency, audit) · budget.

## Rules
1. **Everything as code:** infra (Terraform/OpenTofu modules, remote state with locking), pipelines, dashboards, alerts. No click-ops in production.
2. **CI:** build → typecheck/lint → unit → integration → security scans (SAST, deps, secrets, IaC) → artifact with SBOM and provenance (SLSA-style). Cache wisely; keep PR pipelines < 10 min.
3. **CD:** trunk-based, small PRs, feature flags; environments dev → staging → prod with parity; progressive delivery (canary → % rollout) with automatic rollback on SLO burn; database migrations decoupled (expand/contract).
4. **Identity:** GitHub Actions OIDC to cloud, no long-lived keys; least-privilege roles per pipeline; secrets in a manager, rotated.
5. **Supply chain:** pinned actions by SHA, lockfiles, Renovate, signed images, minimal base images, non-root containers, read-only FS where possible.
6. **Observability:** OpenTelemetry traces/metrics/logs, structured logs with trace ids, RED/USE dashboards, synthetic checks for critical journeys.
7. **SLOs and alerts:** SLIs per journey, multi-window burn-rate alerts, every alert has a runbook and an owner; page only on user impact.
8. **Incidents:** severity levels, incident commander, comms template, timeline; **blameless postmortem** within 5 days with action items tracked.
9. **Cost:** tags on every resource, budgets and anomaly alerts, right-size, scale to zero for non-prod.
10. **Mobile delivery:** fastlane or Xcode Cloud for iOS, Gradle Play Publisher for Android; signing secrets in CI vault; staged rollouts; crash monitoring gates promotion.

## Definition of Done
Pipeline build → test → scan → deploy works end to end · rollback tested · dashboards, alerts and runbooks exist · cost tags · docs updated.

## References
| Need | Read |
|---|---|
| CI/CD and launch | `references/upstream/addy--ci-cd-and-automation/`, `addy--shipping-and-launch/`, `wshobson--deployment-pipeline-design/`, `wshobson--github-actions-templates/` |
| Terraform | `references/upstream/terrashark/`, `wshobson--terraform-module-library/` |
| Observability, SLOs | `references/upstream/wshobson--distributed-tracing/`, `wshobson--slo-implementation/` |
| Incidents and postmortems | `references/upstream/wshobson--incident-runbook-templates/`, `wshobson--postmortem-writing/` |
| Cost | `references/upstream/wshobson--cost-optimization/` |
Sources: Google SRE book and workbook, Accelerate/DORA, twelve-factor, SLSA, CIS benchmarks.
