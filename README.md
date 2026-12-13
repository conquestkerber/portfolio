# Stefan Mladenovic — Developer Workspace

An IDE-inspired, interactive developer portfolio built as a real product: React, strict TypeScript,
a feature-oriented architecture, automated tests and CI.

> **Status:** PF-01 – PF-08 complete (foundation, design system, IDE workspace, profile, projects,
> skills and inspector, developer tools, responsive layout and accessibility). See [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech stack

| Area      | Choice                                                    |
| --------- | --------------------------------------------------------- |
| UI        | React 19.2, React Router 7                                |
| Language  | TypeScript 6.0 (strict)                                   |
| Build     | Vite 8                                                    |
| Styling   | Tailwind CSS 4                                            |
| Quality   | ESLint 9 (typescript-eslint, jsx-a11y), Prettier 3.8      |
| Git hooks | Husky 9 + lint-staged + commitlint (Conventional Commits) |
| Tests     | Vitest 4, React Testing Library, user-event, Playwright   |
| CI        | GitHub Actions                                            |
| Hosting   | Vercel — static, no backend                               |

All versions are **pinned exactly** — see [ADR 0003](docs/decisions/0003-toolchain-versions.md).

Also: lucide-react (icons), self-hosted Inter and JetBrains Mono (`@fontsource-variable`).
State: Zustand (workspace UI state only). Motion is added only if CSS transitions prove insufficient.
Rationale: [docs/decisions](docs/decisions).

## Requirements

- Node.js **22.11+** (developed on Node 25.2, CI runs Node 22 LTS)
- npm 9.6+

## Getting started

```bash
npm install                 # installs dependencies and Git hooks
npm run dev                 # http://localhost:5173
```

First-time E2E setup (downloads a Chromium build for Playwright):

```bash
npm run test:e2e:install
```

## Scripts

| Script                  | What it does                                                  |
| ----------------------- | ------------------------------------------------------------- |
| `npm run dev`           | Start the Vite dev server                                     |
| `npm run build`         | Type-check (`tsc -b`) and create a production build in `dist` |
| `npm run preview`       | Serve the production build on http://localhost:4173           |
| `npm run typecheck`     | TypeScript project check                                      |
| `npm run lint`          | ESLint, zero warnings allowed                                 |
| `npm run lint:fix`      | ESLint with auto-fix                                          |
| `npm run format`        | Format all files with Prettier                                |
| `npm run format:check`  | Verify formatting                                             |
| `npm test`              | Unit + component tests (Vitest)                               |
| `npm run test:watch`    | Vitest in watch mode                                          |
| `npm run test:coverage` | Tests with V8 coverage report (`coverage/`)                   |
| `npm run test:e2e`      | Playwright E2E against the production build                   |
| `npm run validate`      | Everything CI runs except E2E                                 |

## Git hooks

Installed automatically by `npm install` (the `prepare` script). Requires the project to be a Git
repository (`git init` once).

- **pre-commit** — `lint-staged`: Prettier, then ESLint (zero warnings) on staged files.
- **commit-msg** — commitlint, Conventional Commits. Optional scope must be a roadmap ticket:
  `feat(PF-015): add file explorer`, `chore: bump dependencies`.
- **pre-push** — branch name check (`main`, `<type>/PF-XXX[-desc]` or `<type>/<desc>`) + typecheck.

## Project structure

```
src/
  app/        application shell: router, layouts, providers, global config, global styles
  features/   user-facing features (workspace, explorer, terminal, projects…)
  entities/   domain types + selectors (project, experience, skill, education)
  content/    typed portfolio data — the single source of professional information
  shared/     framework-level building blocks: UI components, hooks, utils, constants
  test/       test setup and helpers
public/       static files served as-is (CV, images, icons)
tests/e2e/    Playwright specs
docs/         product, architecture, design, roadmap, ADRs
```

Layer rules are enforced by ESLint — see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Workspace shortcuts

| Keys                 | Action                               |
| -------------------- | ------------------------------------ |
| `Ctrl/⌘ + K`         | Open the command palette             |
| `Ctrl/⌘ + B`         | Toggle the explorer sidebar          |
| `Ctrl/⌘ + Backquote` | Toggle the developer tools panel     |
| `Delete`             | Close the focused editor tab         |
| Arrow keys           | Navigate explorer tree, tabs, panels |

Layout preferences (open tabs, panels) are saved in the browser; "Workspace settings" in the
activity bar restores the default layout.

## Design system

Tokens and components are documented in [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Updating content

All portfolio text lives in typed modules under `src/content/`:

| What                        | File                                   |
| --------------------------- | -------------------------------------- |
| Name, title, links, CV path | `src/content/profile/site.ts`          |
| Summary, About Me, email    | `src/content/profile/profile.ts`       |
| Experience                  | `src/content/experience/experience.ts` |
| Projects                    | `src/content/projects/projects.ts`     |
| Skills                      | `src/content/skills/skills.ts`         |
| Education, languages        | `src/content/education/education.ts`   |
| Explorer files              | generated from the files above         |

- **CV:** replace `public/documents/stefan-mladenovic-cv.pdf` (same file name).
- Open content items are tracked in [docs/CONTENT_VERIFICATION.md](docs/CONTENT_VERIFICATION.md).

## Documentation

- [Product](docs/PRODUCT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)
- [Content verification](docs/CONTENT_VERIFICATION.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Architecture Decision Records](docs/decisions)
- Design reference: [docs/design/reference-desktop.png](docs/design/reference-desktop.png)
