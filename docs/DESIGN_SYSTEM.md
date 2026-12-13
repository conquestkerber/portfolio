# Design system

**Concept:** Premium Dark IDE Hybrid — VS Code-inspired workspace with the readability of a modern
product site. Reference: [`docs/design/reference-desktop.png`](design/reference-desktop.png).

- Tokens: `src/shared/theme/tokens.css` (Tailwind v4 `@theme static`)
- Components: `src/shared/components` (public API in `index.ts`)

## Color tokens

Every text token is verified ≥ 4.5:1 (WCAG 2.2 AA) against every surface by
`src/shared/theme/tokens.test.ts`.

| Group       | Tokens → utilities                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Surfaces    | `app` #0B1020 · `workspace` #0D1424 · `sidebar` #0E1525 · `surface` #151D30 · `surface-interactive` #1B2940 · `surface-hover` #1F2D47 |
| Borders     | `border` #29354A · `border-strong` #3A4760                                                                                            |
| Accents     | `primary` #3B82F6 · `primary-strong` #2563EB · `cyan` #22D3EE · `purple` #8B5CF6 · `purple-strong` #7C3AED                            |
| Accent text | `primary-text` #60A5FA · `purple-text` #A78BFA · `cyan-text` #22D3EE · `error-text` #F87171                                           |
| Text        | `fg` #F1F5F9 · `fg-secondary` #A8B3C7 · `fg-muted` #8592A8 · `fg-on-accent` #FFFFFF                                                   |
| Status      | `success` #22C55E · `warning` #F59E0B · `error` #EF4444                                                                               |
| Projects    | `accent-news` #E11D48 · `accent-travel` #8B5CF6 · `accent-finance` #14B8A6 · `accent-archive` #F59E0B · `accent-neutral` #3B82F6      |

### Deviations from the initial palette (accessibility)

| Initial                    | Change                       | Reason                                    |
| -------------------------- | ---------------------------- | ----------------------------------------- |
| Muted text `#64748B`       | `#8592A8`                    | 3.98:1 on app background (fails AA)       |
| Accent colors used as text | Lighter `*-text` variants    | `#3B82F6` / `#8B5CF6` < 4.5:1 on surfaces |
| Primary button blue→purple | `#2563EB → #7C3AED` gradient | White text on `#3B82F6` is 3.68:1         |

Base accents remain for fills, borders, gradients and icons.

## Typography

| Role                                         | Font                        | Notes                                |
| -------------------------------------------- | --------------------------- | ------------------------------------ |
| Headings, body, navigation, cards            | **Inter Variable**          | self-hosted (`@fontsource-variable`) |
| File names, code, terminal, metadata, status | **JetBrains Mono Variable** | self-hosted                          |

Scale: Tailwind defaults plus `text-2xs` (11px) for badges and the status bar. Hero title uses
`text-5xl` bold; page titles `text-3xl/4xl`; section titles `text-xl/2xl`. Fonts are served from the
app's own origin (no third-party CDN); browsers download only the unicode ranges a page uses.

## Layout tokens

`topbar` 3rem · `activity-bar` 3.5rem · `explorer` 16rem · `inspector` 20rem · `tabbar` 2.5rem ·
`statusbar` 1.75rem · `panel-min` 8rem — used as `h-topbar`, `w-explorer`, etc.

## Shape, elevation, motion

- Radii: `rounded-control` 6px (buttons, inputs, rows) · `rounded-card` 12px (cards, popovers).
- Shadows: `shadow-card`, `shadow-popover`, `shadow-glow-primary` (primary button only).
- Motion: `--duration-fast/base/slow` = 120/180/280ms, `ease-standard`. `transition-base` utility.
  All animation and transitions are disabled under `prefers-reduced-motion: reduce`.
- Focus: 2px cyan `:focus-visible` outline with offset on every interactive element.

## Component library

| Component                                | Notes                                                                                  |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| `Button`, `buttonClasses()`              | primary / secondary / ghost / subtle × sm / md / lg. `buttonClasses` styles links.     |
| `IconButton`                             | Required `label` (accessible name + tooltip), optional `pressed` toggle.               |
| `Card`                                   | Surface container; `interactive` adds hover elevation.                                 |
| `Badge`                                  | Tech / status pills, tones + optional dot.                                             |
| `SearchInput`                            | Labelled search field, clear button, shortcut hint.                                    |
| `SectionHeader`                          | Eyebrow (mono comment), title with configurable heading level, action slot.            |
| `EmptyState`                             | Empty list or search result, with an optional action.                                  |
| `NavItem`                                | Router `NavLink`, gradient underline, `aria-current="page"`.                           |
| `Breadcrumbs`                            | File-path style, `nav[aria-label=Breadcrumb]`.                                         |
| `ExplorerRow`, `FileIcon`                | `role="treeitem"` with level / expanded / selected; icon by file extension.            |
| `EditorTab`, `PanelTab`                  | `role="tab"`; editor tabs close with Delete (`aria-keyshortcuts`), × for pointer.      |
| `ActivityBarButton`                      | Active indicator bar, right tooltip, `aria-pressed`.                                   |
| `StatusBarItem`                          | Static text or button.                                                                 |
| `Accordion`                              | WAI-ARIA accordion, single / multiple, controlled or uncontrolled.                     |
| `Dialog`                                 | Native `<dialog>`: focus trap, inert background, Escape, focus restore.                |
| `Drawer`                                 | Native modal `<dialog>` docked left / right / bottom; content mounts only while open.  |
| `Tooltip`                                | Hover (300ms) + focus, Escape dismiss (WCAG 1.4.13).                                   |
| `GradientCover`, `HeroGlyph`, `Monogram` | Decorative, `aria-hidden`. Project accents via `Accent` type.                          |
| `ImageGallery`                           | Thumbnail grid + native-dialog viewer, ←/→ navigation; renders nothing without images. |

## Rules

- Use tokens, never raw hex values in components.
- Components accept `className` for **layout** (margin, width, grid placement). Don't override
  colors from outside — add a variant instead.
- Icons inside controls are decorative (`aria-hidden`); the control carries the name.
- No third-party logos or brand marks without permission — projects use neutral monograms.
