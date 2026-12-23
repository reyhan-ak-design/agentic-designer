---
name: security-appsec
description: "Mas Teguh's application security method: STRIDE threat models, OWASP ASVS 5 verification, web/API/mobile/LLM Top 10 reviews, auth and session design, secrets and supply chain, CI security (SAST, dependency, secret, IaC, GitHub Actions), payments and privacy compliance (PCI DSS, UU PDP/GDPR), and security sign-off."
---

# Security AppSec (Mas Teguh core card)

## Ready
Feature spec and data flow · data classification · auth model · deployment target · regulatory scope (OJK/BI, PCI, UU PDP).

## Method
1. **Threat model (STRIDE)** per new surface: data flow diagram, trust boundaries, threats, mitigations, residual risk. Store in `security/threat-models/<feature>.md`.
2. **Verify with OWASP ASVS 5.0:** L1 for all, L2 for PII/money/auth. Checklist only for the touched areas.
3. **Review lenses:** OWASP Top 10 (2025) web · API Security Top 10 (2023: BOLA, broken auth, BOPLA, resource consumption, BFLA, business flows, SSRF, misconfig, inventory, unsafe consumption) · MASVS v2 (storage, crypto, auth, network, platform, code, resilience, privacy) · LLM Top 10 (2025: prompt injection, sensitive disclosure, supply chain, data poisoning, improper output handling, excessive agency, system prompt leakage, vector weaknesses, misinformation, unbounded consumption).
4. **Auth design:** OIDC/OAuth 2.1 with PKCE, passkeys where possible, MFA for sensitive actions, session rotation, device binding for banking, rate limits and lockout without user enumeration.
5. **CI security:** SAST (Semgrep/CodeQL), dependency scanning, secret scanning, IaC scanning, container scanning; GitHub Actions hardened (pinned SHAs, least `permissions`, no `pull_request_target` with checkout of untrusted code, no expression injection).
6. **Payments and privacy:** never store PAN/CVV (tokenize via PSP), PCI DSS scope minimized; UU PDP/GDPR: lawful basis, consent, retention, subject rights, breach notification plan.
7. **LLM features:** untrusted output handling, tool least privilege, human confirmation for destructive/money actions, prompt-injection tests, no secrets in prompts or logs.
8. **Findings:** severity by CVSS-like impact × likelihood; each with reproduction, fix, and owner. Critical/high block release.

## Definition of Done
Threat model · ASVS checklist for touched areas · no open critical/high · CI security gates on · sign-off recorded for auth, payments, PII and LLM-tool changes.

## References
| Need | Read |
|---|---|
| Security review method and GitHub Actions review | `references/upstream/sentry--security-review/`, `sentry--gha-security-review/` |
| STRIDE, mitigation mapping, SAST config | `references/upstream/wshobson--stride-analysis-patterns/`, `wshobson--threat-mitigation-mapping/`, `wshobson--sast-configuration/` |
| Auth patterns, secrets management | `references/upstream/wshobson--auth-implementation-patterns/`, `wshobson--secrets-management/` |
| PCI and GDPR | `references/upstream/wshobson--pci-compliance/`, `wshobson--gdpr-data-handling/` |
| Android intent and permission security | `references/upstream/android--android-intent-security/`, `android--android-permissions-security/` |
| Baseline checklists | `../security-baseline/references/` |
