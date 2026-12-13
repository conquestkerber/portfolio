# Architecture

## Goals

- Professional information is defined **once**, as typed data, and every surface (pages, explorer,
  context inspector, terminal, command palette) reads it through selectors.
- Features are isolated and replaceable; shared code does not know about features.
- The app stays a static SPA deployable without paid infrastructure.

## Layers

```
app  ──►  features  ──►  entities  ──►  shared
  │          │              ▲
  │          └──► content ──┘
  └──────────────► (any lower layer)
```

| Layer       | Responsibility                                                                                        | May import                      |
| ----------- | ----------------------------------------------------------------------------------------------------- | ------------------------------- |
| `app/`      | Bootstrapping, router, layouts, providers, global config and styles                                   | everything                      |
| `features/` | User-facing functionality (workspace, explorer, editor-tabs, terminal, projects, skills…)             | `entities`, `content`, `shared` |
| `content/`  | Typed portfolio data (profile, experience, projects, skills, education, workflow). No React.          | `entities`, `shared`            |
| `entities/` | Domain types, identifiers, selectors and relationship helpers (project, experience, skill, education) | `shared`                        |
| `shared/`   | Generic UI components, hooks, utils, constants, theme. No domain knowledge.                           | nothing above it                |

### Enforced rules (ESLint `no-restricted-imports`)

- Each layer may only import from the layers listed above. Violations fail `npm run lint`.
- Features import other features **only through their public `index.ts`**
  (`@/features/explorer`, never `@/features/explorer/ui/Row`).
- Cross-module imports use the `@/` alias; `../../` relative imports are forbidden.
- `eval`, `new Function` and implied eval are forbidden (the terminal must never execute code).

### Feature module shape

```
features/<name>/
  index.ts          public API — the only import target for other modules
  ui/               components
  model/            Zustand store slices, state logic
  lib/              pure helpers (unit-tested)
  <name>.test.tsx   colocated tests
```

Folders are created when a feature needs them, not up front.

## State strategy

| Kind of state                                                                       | Owner                                                                        |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| What is open / selected page or project                                             | **URL** (React Router) — source of truth                                     |
| Open editor tabs, panel sizes and visibility, expanded folders, inspector selection | **Zustand** (`features/workspace`), persisted to `localStorage` where useful |
| Transient UI (hover, input text, open dropdown)                                     | Local component state                                                        |
| Professional content                                                                | Static typed modules in `content/`                                           |

Tabs are derived from navigation: navigating opens/activates a tab; closing the active tab
navigates to a fallback. Direct URLs and browser back/forward therefore always work without any
prior workspace interaction.

## Workspace (PF-03)

| Module                               | Responsibility                                                                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `content/workspace/explorer-tree.ts` | The virtual file tree: every file/folder has a stable id, title, section and route. Single source for explorer, tabs, breadcrumbs, search, status bar. |
| `entities/workspace-file`            | Tree types and pure selectors (flatten, visible rows, route lookup, ancestors, tab label).                                                             |
| `features/workspace`                 | Zustand store (persisted), URL→workspace sync, shortcuts, top bar, settings dialog.                                                                    |
| `features/activity-bar`              | Explorer / Search / Projects / Source control / Developer tools / Settings actions.                                                                    |
| `features/explorer`                  | Sidebar with the ARIA tree (full keyboard support) and file search.                                                                                    |
| `features/editor-tabs`               | Route-synced tab strip (open, switch, close with fallback, Delete key, arrow keys).                                                                    |
| `features/context-inspector`         | Right sidebar shell; entity content arrives in PF-035.                                                                                                 |
| `features/developer-tools`           | Bottom panel: tab switching, collapse, pointer + keyboard resizing (separator).                                                                        |
| `features/status-bar`                | Real status only: identity, current file, panel toggles, stack, version.                                                                               |
| `app/layouts/WorkspaceLayout`        | Composes the regions; `<main>` holds tabs and the independently scrolling editor.                                                                      |

**Flow:** navigation (explorer, tabs, top nav, links, back/forward, direct URL) changes the URL →
`useRouteSync` opens the tab and reveals the file → components derive the active file from the URL.
Closing the active tab navigates to its neighbour (right, then left, then `README.md`).

## Routing

- Route paths live in `shared/constants/routes.ts` (`ROUTES`, `projectPath()`, `experiencePath()`).
- The route tree (`app/router/routes.tsx`) is separate from the browser router so tests mount the
  identical tree in a memory router (`src/test/render.tsx`).
- Section routes (`/experience/:experienceId`, `/projects/:projectId`, `/skills/:category`, …)
  validate the URL against the workspace tree and render the in-app 404 for unknown ids.
- `app/routes.test.tsx` guarantees every workspace node has a dedicated route.
- Hosting must rewrite unknown paths to `index.html` (configured in PF-053).

## Content model

| Content module                       | Entity (types + selectors) | Used by                                                 |
| ------------------------------------ | -------------------------- | ------------------------------------------------------- |
| `content/profile/site.ts`            | —                          | Identity, CV path, social links                         |
| `content/profile/profile.ts`         | —                          | Home, About, Contact                                    |
| `content/experience/experience.ts`   | `entities/experience`      | Timeline, detail pages                                  |
| `content/projects/projects.ts`       | `entities/project`         | Catalog, case studies, featured cards, related projects |
| `content/education/education.ts`     | `entities/education`       | Education, Languages                                    |
| `content/skills/skills.ts`           | `entities/skill`           | Skills explorer, inspector, technology links            |
| `content/workspace/explorer-tree.ts` | `entities/workspace-file`  | Explorer, tabs, breadcrumbs, search                     |

- Entities use stable string ids (`tyllo`, `3p-travel`); relations are id arrays resolved by
  selectors (`projectsByIds`, `concurrentWith`, …).
- `src/content/integrity.test.ts` enforces: unique ids, two-way experience ↔ project links, academic
  projects linked from education, an explorer file for every project/experience, CV periods, and
  no phone numbers in content.
- Dates are `YYYY-MM` strings; formatting and durations live in `shared/utils/period.ts`
  (ongoing periods are computed against the current date).
- Missing information is never invented: optional fields stay empty and the UI hides the section.
- The explorer tree is generated from the content (experience, projects, skill categories), so a new
  entry needs no change outside its content file.
- Skill levels are derived from evidence (`levelOf` in `content/skills/skills.ts`), not set by hand.

## Projects (PF-05)

- `Project` extends `ProjectSummary` with optional case-study sections (problem, objectives, role,
  architecture, case studies, features with status, research, decisions, testing, media, roadmap,
  links, notes). The detail page builds its section list from what exists — no empty headings.
- Catalog filters (`category`, `tech`, `q`, `view`) live in the URL query string; invalid values
  are ignored. Filtering and ordering are pure selectors (`filterProjects`).
- External links render only for absolute `https:` URLs (`validLinks`).

## Skills and context inspector (PF-06)

- A skill has exactly one evidence-based classification (professional / personal / academic /
  learning) and links to the projects and experience behind it. No percentages.
- `findSkillByName` resolves technology names and aliases ("Redux" → Redux Toolkit), so every
  technology badge on detail pages and in the inspector links to `/skills?skill=<id>`.
- The inspector derives its content from the URL (`useInspectorContext`): `?skill=` first, then
  the project / experience of the route, core technologies on `README.md`, skill files, and finally
  the file itself. No inspector state is stored.
- Below `xl` the inspector is hidden; the skills pages show the same details inline.
- `content/skills/skills.test.ts` enforces: professional ⇒ experience evidence, non-learning ⇒ some
  evidence, academic ⇒ an academic project, the portfolio's own stack is never professional, and
  every project/experience technology maps to a skill.

## Developer tools (PF-07)

| Module                     | Notes                                                                                                                                                                                                                   |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `features/terminal`        | `lib/commands.ts` is a fixed command table over typed content — tokenised input, max 200 chars, no `eval`/shell. Session store (not persisted) queues commands; the mounted terminal executes them and owns navigation. |
| `features/jira-board`      | Read-only board from `content/workflow/jira-3p.ts`, labelled as demonstration data.                                                                                                                                     |
| `features/ai-workflow`     | Predefined examples (`content/workflow/ai-workflow.ts`); no network or AI service.                                                                                                                                      |
| `features/source-control`  | Lists only `https` repositories from `content/workflow/repositories.ts`; never simulates commits.                                                                                                                       |
| `features/command-palette` | Combobox + grouped listbox over pages, projects, experience, skills and terminal commands, derived from content. Opened with Ctrl/⌘+K or the top-bar search.                                                            |
| `features/workflow`        | `/workflow` page: process, tools, AI examples and shortcuts into the tools panel.                                                                                                                                       |

## Responsive workspace (PF-08)

| Region            | Docked from | Narrower screens                                       |
| ----------------- | ----------- | ------------------------------------------------------ |
| Main navigation   | `lg` 1024   | Menu drawer (left), opened by the top-bar menu button  |
| Activity bar      | `lg`        | Its actions are in the menu drawer's "Tools" section   |
| Explorer / search | `lg`        | Menu drawer; search → command palette (top-bar button) |
| Developer tools   | `md` 768    | Tools drawer (bottom sheet)                            |
| Context inspector | `xl` 1280   | Inspector drawer (right)                               |

- `shared/hooks/use-breakpoint.ts` (`useSyncExternalStore` + `matchMedia`) decides whether a region
  is **mounted**, so the docked and drawer versions never coexist (no duplicate ids/landmarks).
- Store actions `toggleExplorer`, `togglePanel`, `toggleInspector`, `revealPanelTab` pick docked vs
  drawer by viewport; every trigger (status bar, editor tab strip, shortcuts, palette, terminal links,
  `/workflow`) uses them. `drawer` is transient state and never persisted.
- `app/layouts/WorkspaceDrawers.tsx` composes the drawers (app layer: it combines features). Drawers
  close on navigation and when the viewport grows enough to dock the region.
- `shared/components/Drawer` is a native modal `<dialog>`: focus trap, inert page, Escape, focus return.
- Scroll-into-view inside tab strips uses `shared/utils/scroll.ts` (`revealWithin`) instead of
  `Element.scrollIntoView`, which moved Chrome's focus starting point so the first Tab skipped the
  skip link.

## Responsive content

Page layouts use **container queries** (`@container` on the editor panel, `@xl:` / `@2xl:` / `@5xl:`
variants) because the editor width depends on which side panels are open, not on the viewport.

## Import alias

`@/*` → `src/*`, configured in `tsconfig.app.json` (`paths`) and `vite.config.ts` (`resolve.alias`).
