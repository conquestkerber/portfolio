# ADR 0007 — In-house accessible component primitives

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

The design system needs accordions, dialogs, dropdown menus and tooltips (PF-009). Headless libraries
(Radix UI, React Aria, Headless UI) solve this well but add dependencies, and the set needed here is
small.

## Decision

Build the primitives in `src/shared/components` following the WAI-ARIA Authoring Practices:

- **Dialog** uses the native `<dialog>` element (`showModal`), which gives focus trapping, inert
  background, Escape handling and focus restoration from the browser.
- **DropdownMenu**, **Accordion**, **Tooltip**: implemented per APG patterns, covered by component
  tests (keyboard, ARIA state) and an axe-core audit of the showcase page (0 violations).
- Icons: **lucide-react** (tree-shaken per icon). Fonts: self-hosted **@fontsource-variable**.
- No CSS-in-JS and no class-merging library; `cn()` joins classes and components own their colors.

## Consequences

Zero extra runtime dependencies for interaction logic, full control over styling. Tooltips and menus
use simple absolute positioning (no collision detection); revisit (e.g. Floating UI) only if a real
clipping problem appears in the workspace layout.
