# Testing

## Layers

| Level      | Tool                                                | Location                       | Command            |
| ---------- | --------------------------------------------------- | ------------------------------ | ------------------ |
| Unit       | Vitest                                              | `src/**/*.test.ts` (colocated) | `npm test`         |
| Component  | Vitest + React Testing Library + user-event (jsdom) | `src/**/*.test.tsx`            | `npm test`         |
| End-to-end | Playwright (Chromium, desktop 1440×900 + Pixel 7)   | `tests/e2e/*.spec.ts`          | `npm run test:e2e` |

E2E runs against the **production build** (`vite build` + `vite preview`), so it tests what is
deployed, including direct loading of deep routes.

## Conventions

- Query by role, label and text (accessible selectors). `data-testid` only as a last resort.
- Test behaviour, not implementation details. No snapshot-only tests.
- Use `renderApp(path)` from `src/test/render.tsx` for anything that touches routing — it mounts
  the real route tree in a memory router and returns a configured `user` (user-event).
- Do not change app behaviour just to satisfy a test.

## Current suite (PF-01 – PF-08)

- `shared/constants/routes.test.ts` — route path uniqueness and id-based path builders.
- `shared/utils/cn.test.ts` — class name helper.
- `app/App.test.tsx` — landing render, CV link, 404 page and navigation back home.
- `shared/theme/tokens.test.ts` — WCAG AA contrast for every text token on every surface.
- `shared/components/*.test.tsx` — Button, Tooltip (focus, Escape, hover delay), Accordion,
  Dialog, NavItem, Breadcrumbs, EditorTab, ExplorerRow, SearchInput.
- `entities/workspace-file/selectors.test.ts`, `content/workspace/explorer-tree.test.ts`,
  `app/routes.test.tsx` — tree selectors, content integrity, a route for every workspace node.
- `features/workspace/lib/tabs.test.ts` — open/close/fallback/sanitize transitions.
- `app/workspace.test.tsx` — integration through the real router: deep links, explorer keyboard
  navigation, tab open/close/fallback/focus, back/forward, 404 ids, activity bar, search, panel
  tabs and resizing limits, inspector, settings, shortcuts, persistence sanitizing.
- `tests/e2e/workspace.spec.ts` — the same journeys in Chromium against the production build,
  including refresh restoring tabs.
- `shared/utils/period.test.ts`, `entities/experience/selectors.test.ts` — dates, durations, overlap.
- `content/integrity.test.ts` — cross-entity links, CV periods, no phone numbers.
- `app/profile.test.tsx` — home, about, experience timeline/detail/404, education, languages,
  contact (mailto + copy), resume viewer.
- `tests/e2e/profile.spec.ts` — home → featured project, timeline → detail → concurrent role,
  contact and resume.
- `entities/project/selectors.test.ts` — filtering, ordering, technology list, link validation.
- `shared/components/ImageGallery.test.tsx` — viewer, buttons and arrow-key navigation.
- `app/projects.test.tsx` — catalog groups, URL-synced filters, shared links, empty state; case
  studies, feature statuses, omitted sections, 404.
- `tests/e2e/projects.spec.ts` — shareable filters across reload, case study accordion, every
  project URL.
- `entities/skill/selectors.test.ts`, `content/skills/skills.test.ts` — alias resolution, filters,
  evidence and classification rules.
- `app/skills-inspector.test.tsx` — skills explorer filters / selection / URL, category files, 404;
  inspector for README, experience, project, file fallback, unknown ids, collapse / restore, and
  technology → skill cross-navigation.
- `tests/e2e/skills.spec.ts` — skill → evidence → project on all viewports; inspector cross-links.
- `features/terminal/lib/commands.test.ts` — every command, aliases, no evaluation of input,
  oversized input, completion.
- `features/command-palette/palette-items.test.ts` — coverage and search ranking.
- `app/devtools.test.tsx` — terminal history/completion/no keyboard trap/navigation, Jira demo
  dialog, AI examples, source control empty state, workflow page, palette keyboard flow.
- `tests/e2e/devtools.spec.ts` — terminal navigation, Ctrl/⌘+K palette, Jira dialog focus return.
- `test/viewport.ts` — `matchMedia` polyfill for jsdom; `setViewportWidth(px)` simulates a resize
  (default 1440). `shared/utils/scroll.test.ts` — container-only scrolling helper.
- `app/responsive.test.tsx` — which regions are docked or drawers at 390 / 1024 / 1440, menu
  drawer navigation and explorer, tools drawer terminal, Ctrl+B / Ctrl+\` on narrow screens,
  drawers closing when the viewport grows.
- `tests/e2e/responsive.spec.ts` — drawers at 390 (focus return after Escape, explorer, terminal,
  inspector, search), tablet 768, laptop 1366 with resize across xl, skip link, explorer keyboard.
- `tests/e2e/a11y.spec.ts` — axe-core on 14 page types and the command palette, plus "no
  horizontal overflow", on the desktop and mobile projects.
- `tests/e2e/smoke.spec.ts` — landing loads without console errors, direct-load 404, CV file is
  served, no horizontal overflow (desktop + mobile).

## Accessibility audit

Automated: `tests/e2e/support/axe.ts` injects `axe-core` (devDependency, same version that
`eslint-plugin-jsx-a11y` already installs) and fails on any WCAG 2.0/2.1/2.2 A + AA or best-practice
violation, including WCAG 2.2 target size (24×24 px). Drawers and the palette are audited while open.

Manual checks still worth doing before release (not automatable): VoiceOver on macOS/iOS reading
order, 200 % browser zoom, Windows high-contrast mode.

## Planned coverage

See the testing strategy in the master prompt §15: selectors and entity relationships, filters and
search, terminal command parsing, workspace state transitions, explorer/tabs/inspector/palette
interactions, and the full E2E journey list.
