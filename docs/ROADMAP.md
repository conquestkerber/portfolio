# Roadmap

Status values: **Planned · In Progress · Implemented · Tested · Blocked · Verified**

Work proceeds epic by epic; each epic ends with a report and owner approval before the next one
starts.

## EPIC PF-01 — Project Foundation — **Verified**

| Ticket | Title                           | Status                                                 |
| ------ | ------------------------------- | ------------------------------------------------------ |
| PF-001 | Initialize React project        | Tested                                                 |
| PF-002 | Configure development tooling   | Tested                                                 |
| PF-003 | Establish software architecture | Tested                                                 |
| PF-004 | Configure automated testing     | Tested                                                 |
| PF-005 | Configure CI and documentation  | Implemented (CI workflow runs on first push to GitHub) |

## EPIC PF-02 — Design System — **Verified**

| Ticket | Title                    | Status                                                                        |
| ------ | ------------------------ | ----------------------------------------------------------------------------- |
| PF-006 | Design tokens            | Tested                                                                        |
| PF-007 | Base UI components       | Tested                                                                        |
| PF-008 | Navigation components    | Tested                                                                        |
| PF-009 | Interactive components   | Tested                                                                        |
| PF-010 | Visual assets            | Implemented (placeholders until approved media — see CONTENT_VERIFICATION #9) |
| PF-011 | Design system validation | Tested (axe: 0 violations)                                                    |

## EPIC PF-03 — IDE Workspace — **Verified**

| Ticket | Title                            | Status |
| ------ | -------------------------------- | ------ |
| PF-012 | Workspace layout                 | Tested |
| PF-013 | Global navigation                | Tested |
| PF-014 | Activity bar                     | Tested |
| PF-015 | File explorer                    | Tested |
| PF-016 | Editor tabs                      | Tested |
| PF-017 | Workspace state                  | Tested |
| PF-018 | Resizable and collapsible panels | Tested |
| PF-019 | Status bar                       | Tested |

Section pages show an "In progress" placeholder until their content epic (PF-04 – PF-07).
Tablet/mobile drawers for explorer and inspector are part of PF-045 / PF-046.

## EPIC PF-04 — Professional Profile — **Verified**

| Ticket | Title                      | Status                                                     |
| ------ | -------------------------- | ---------------------------------------------------------- |
| PF-020 | Typed professional content | Tested                                                     |
| PF-021 | Home screen                | Tested                                                     |
| PF-022 | About screen               | Tested (wording review pending — CONTENT_VERIFICATION #16) |
| PF-023 | Experience timeline        | Tested                                                     |
| PF-024 | Education and languages    | Tested (official names pending — #10)                      |
| PF-025 | Contact and resume         | Tested (CV without phone number pending — B1)              |

The home-page context inspector content (core technologies) is delivered with the inspector in PF-035.

## EPIC PF-05 — Project Showcase — **Verified**

| Ticket | Title                            | Status                                                                                                                                       |
| ------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| PF-026 | Project content models           | Tested                                                                                                                                       |
| PF-027 | Project catalog                  | Tested                                                                                                                                       |
| PF-028 | Project detail template          | Tested                                                                                                                                       |
| PF-029 | Professional projects            | Tested (wording review — CONTENT_VERIFICATION #18)                                                                                           |
| PF-030 | Personal projects                | Tested (3P feature statuses pending — #8)                                                                                                    |
| PF-031 | Academic projects                | Tested                                                                                                                                       |
| PF-032 | Project media and external links | Implemented (gallery and link validation ready; no approved media or public links yet — #9, #12). QR codes deferred until store links exist. |

## EPIC PF-06 — Skills and Context Inspector — **Verified**

| Ticket | Title                         | Status                                                                    |
| ------ | ----------------------------- | ------------------------------------------------------------------------- |
| PF-033 | Skill content models          | Tested (20 classifications await confirmation — CONTENT_VERIFICATION #13) |
| PF-034 | Skills overview               | Tested                                                                    |
| PF-035 | Context inspector             | Tested                                                                    |
| PF-036 | Cross-navigation              | Tested                                                                    |
| PF-037 | Inspector interaction testing | Tested                                                                    |

## EPIC PF-07 — Interactive Developer Tools — **Verified**

| Ticket | Title                       | Status                                                 |
| ------ | --------------------------- | ------------------------------------------------------ |
| PF-038 | Terminal                    | Tested                                                 |
| PF-039 | Jira board                  | Tested (demonstration data — CONTENT_VERIFICATION #21) |
| PF-040 | AI workflow                 | Tested                                                 |
| PF-041 | Source control panel        | Tested (no public repositories confirmed yet — #12)    |
| PF-042 | Command palette             | Tested                                                 |
| PF-043 | Developer tools integration | Tested                                                 |

Mobile access to the tools panel and palette (no hardware keyboard) is delivered in PF-046.

## EPIC PF-08 — Responsive Design and Accessibility — **Tested** (awaiting approval)

| Ticket | Title                | Status                                                                                   |
| ------ | -------------------- | ---------------------------------------------------------------------------------------- |
| PF-044 | Desktop optimization | Tested (1440 and 1366 × 768; regions re-dock when the window grows)                      |
| PF-045 | Tablet adaptation    | Tested (768 / 1024: menu drawer with explorer, inspector drawer, docked tools panel)     |
| PF-046 | Mobile adaptation    | Tested (390: menu, tools and inspector drawers; search button opens the palette)         |
| PF-047 | Accessibility        | Tested (axe-core in Playwright on every page type, both projects; skip-link fix)         |
| PF-048 | UX refinement        | Tested (no horizontal scrolling, tabs stay on one line and scroll the selection in view) |

## EPIC PF-09 — Production and Deployment — Planned

PF-049 SEO and metadata · PF-050 Performance optimization · PF-051 Production testing ·
PF-052 Content verification · PF-053 Deployment · PF-054 Release documentation
