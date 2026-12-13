# ADR 0004 — Layered, feature-oriented architecture with lint-enforced boundaries

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

Many UI surfaces (pages, explorer, inspector, terminal, palette) present the same professional
data. Duplicated or scattered content would drift and risk inaccurate claims.

## Decision

Layers `app → features → (content) → entities → shared`, with typed content as the single source
of truth. Boundaries are enforced with ESLint `no-restricted-imports`; cross-feature imports only
through a feature's public `index.ts`; `@/` alias for cross-module imports. See
[ARCHITECTURE.md](../ARCHITECTURE.md).

## Consequences

Clear ownership and testable selectors. Slight ceremony (public index files). A dedicated plugin
such as `eslint-plugin-boundaries` can replace the hand-written patterns if rules grow.
