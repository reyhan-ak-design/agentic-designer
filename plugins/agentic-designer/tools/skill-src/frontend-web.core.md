---
name: frontend-web
description: "Mas Raka's web method for Next.js 16 + React 19 + TypeScript strict + Tailwind 4: structure, Server Components first, data and caching, forms and validation, design-system fidelity, accessibility (WCAG 2.2 AA), Core Web Vitals budgets, testing (Vitest, Testing Library, Playwright + axe), security and the web DoD."
---

# Frontend web (Mas Raka core card)

## Ready
Designs or prototype with all states · tokens/Code Kit · API contract (OpenAPI/types) · acceptance criteria · browsers and devices.

## Stack (pin versions)
Next.js 16.4 App Router · React 19.x + React Compiler · TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) · Tailwind 4.3 (CSS-first `@theme` tokens from the DS) · shadcn/ui on Base UI or Radix · TanStack Query for client server-state, Zustand only if needed · Zod + React Hook Form · Vitest + Testing Library · Playwright + @axe-core/playwright · Biome or ESLint flat config · Sentry + OpenTelemetry.

## Structure
`app/` routes only · `features/<domain>/{components,server,hooks,schemas}` · `components/ui` (design system) · `lib/` clients and utils · tests co-located. No barrel files across features. Server-only code imports `server-only`.

## Rules
1. **Server Components by default;** `"use client"` only at interactive leaves. Never import server code into client.
2. **Data:** fetch on the server; mutations via Server Actions or route handlers validated with Zod on the server; revalidate by tag. **Caching explicit** (Cache Components / `use cache`): never cache per-user data in shared caches.
3. **Design fidelity:** tokens only (no raw hex/px outside `@theme`), DS components first, every state from the design, dark mode, container queries for components, fluid type with clamp only where designed.
4. **Accessibility WCAG 2.2 AA:** semantic HTML first, labels, focus visible and not obscured, keyboard paths, target size ≥ 24 px, no drag-only actions, accessible auth, `prefers-reduced-motion`, announce async status.
5. **Performance budgets (p75):** LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 · first-load JS ≤ 170 KB gz per route · Lighthouse ≥ 90 on mid-tier mobile. `next/image`, `next/font`, no layout shift, lazy below the fold, stream with Suspense.
6. **Security:** only `NEXT_PUBLIC_` reaches the browser; CSP with nonces; sanitize any HTML; httpOnly cookies; CSRF-safe actions; patch Next.js security releases within days.
7. **Errors and states:** `error.tsx`/`not-found.tsx` per segment, skeletons that match layout, optimistic UI only with rollback.
8. **i18n:** messages by key (next-intl or similar), Rupiah/date via `Intl`, no concatenation.

## Testing minimum
Unit for logic · component tests for interactive parts · Playwright E2E for every critical journey with an axe scan · visual snapshot for DS components.

## Definition of Done
Matches design at all breakpoints (screenshot compared) · all states · a11y checks pass (axe 0 serious) · CWV budgets met in a production build · tests green · typecheck/lint clean · `render-audit.mjs` 0 major for new pages · reviewed.

## References
| Need | Read |
|---|---|
| UI engineering, a11y engineering, browser testing with DevTools | `references/upstream/addy--frontend-ui-engineering/`, `addy--accessibility-engineering/`, `addy--browser-testing-with-devtools/` |
| App Router patterns, state, Tailwind design system, TS types, testing | `references/upstream/wshobson--nextjs-app-router-patterns/`, `wshobson--react-state-management/`, `wshobson--tailwind-design-system/`, `wshobson--typescript-advanced-types/`, `wshobson--javascript-testing-patterns/` |
| Performance | `../engineering-core/references/performance-optimization/` |
Standards: Next.js and React docs, WCAG 2.2, web.dev Core Web Vitals, OWASP Top 10.
