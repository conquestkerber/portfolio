# ADR 0003 — Pinned toolchain versions

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

The project should install the same way on every machine and in CI, without requiring a global
Node or npm upgrade. Developed on Node 25.2.1 and npm 9.6.7; CI runs Node 22 LTS.

## Decision

- Resolve every dependency with npm 9.6.7 and `--before=2026-04-18`, so versions come from one
  known release window instead of whatever was published last.
- **Pin exact versions** (`save-exact`).
- Verified: every installed package's `engines.node` accepts Node 22.11+ and 25, and there are no
  peer dependency conflicts (no `--legacy-peer-deps` needed).
- **ESLint 9 flat config** (ESLint 8 is end-of-life) and **Vitest** (shares Vite's config and
  transforms).
- Formatting and commits: 4-space indent, 120 columns, double quotes, ES5 trailing commas,
  Conventional Commits via commitlint, branch-name check on pre-push (ticket ids `PF-XXX`).
- `package-lock.json` resolves every package from the public npm registry.

## Consequences

Upgrades happen deliberately: raise `--before`, reinstall, re-run `npm run validate` and
`npm run test:e2e`, and update this ADR.
