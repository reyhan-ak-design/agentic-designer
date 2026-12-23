---
name: security-baseline
description: "Short security floor for every builder: OWASP essentials for web, API, mobile and LLM features, secrets, auth, input handling, dependencies and privacy. Preloaded into engineering agents; the security agent goes deeper with security-appsec."
---

# Security baseline (core card)

Treat every input as hostile and every secret as already leaked if it touches the client.

## Always
1. **AuthZ on the server, on every object** (BOLA/IDOR). Deny by default; check ownership and role per request, never by hidden UI.
2. **Validate at the boundary** with a schema (Zod, Codable, kotlinx.serialization). Reject unknown fields (no mass assignment).
3. **Parameterized queries only;** no string-built SQL, shell or HTML. Encode output for its context (HTML, attribute, URL, JS).
4. **Secrets** live in a secret manager or env injected at runtime; never in code, client bundles, logs, screenshots or URLs. Rotate on exposure.
5. **Auth:** use the platform or a vetted provider (OIDC, passkeys, Credential Manager / ASAuthorization). Hash passwords with argon2id/bcrypt. Short-lived tokens, refresh rotation, httpOnly + Secure + SameSite cookies on web.
6. **Transport:** TLS everywhere; HSTS on web; ATS on iOS; no cleartext on Android (network security config).
7. **Mobile storage:** Keychain / Android Keystore + EncryptedDataStore for tokens; nothing sensitive in UserDefaults/SharedPreferences, logs or screenshots of sensitive screens.
8. **Dependencies:** pinned, lockfile committed, Renovate/Dependabot on, scan in CI; no install scripts from unknown sources.
9. **Logging:** no PII, tokens or card data; structured logs with request ids.
10. **Rate limit** auth, OTP, search and any costly endpoint; add idempotency keys to payments and mutations.
11. **LLM features:** treat model output and retrieved content as untrusted input; least-privilege tools; human confirm on destructive or money actions; never put secrets in prompts (OWASP LLM Top 10 2025).
12. **Privacy:** collect the minimum, honor consent, define retention; Indonesian UU PDP and GDPR-style rights (access, delete) for personal data.

## Stop and call Mas Teguh (security) when
The change touches authentication, payments, PII, file upload, webhooks, crypto, permissions, multi-tenant data, or an LLM tool that can act.

## References
| Need | Read |
|---|---|
| OWASP web/API checklists with code | `references/upstream/owasp--owasp-security/` |
| Hardening playbook | `references/upstream/addy--security-and-hardening/` |
Standards: OWASP ASVS 5.0 (L1 baseline, L2 for sensitive data), OWASP Top 10 (2025), API Security Top 10 (2023), MASVS v2, LLM Top 10 (2025).
