# ADR 0006 — Add dependencies only when first used

- **Status:** Accepted
- **Date:** 2026-12-10

## Decision

Libraries from the agreed stack are installed in the epic that first uses them:
Zustand (PF-03), Motion (only if CSS transitions prove insufficient), lucide-react and self-hosted fonts (PF-02).
Tiny helpers (e.g. `cn`) are written in-house instead of adding a package.

## Consequences

Smaller install and bundle, no unused code. Each addition is visible in the epic report.

New packages are added with exact versions and must satisfy ADR 0003 (Node 25 engines, available
in the configured registry, no peer conflicts).

## Additions

- PF-08: `axe-core` 4.11.3 (devDependency) for automated accessibility checks in Playwright. Already
  present in `node_modules` as a dependency of `eslint-plugin-jsx-a11y`; declared explicitly so tests
  do not rely on a transitive package. Used directly (`addScriptTag`) — no `@axe-core/playwright` wrapper.
