# Content verification

Source of truth: the CV of December 2026. Everything on the site comes from it; nothing is invented.

## Release blocker

| #   | Item                                 | Detail                                                                                                                                                           | Status |
| --- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| B1  | **CV PDF contains the phone number** | The site publishes email only, but the downloadable CV includes the phone number. Replace `public/documents/stefan-mladenovic-cv.pdf` with a version without it. | Open   |

## Open items

| #   | Item                       | Where                                                                                        |
| --- | -------------------------- | -------------------------------------------------------------------------------------------- |
| 1   | GitHub and LinkedIn URLs   | `src/content/profile/site.ts` → `social` (links stay hidden while `null`)                    |
| 2   | Project screenshots        | `media` on a project in `src/content/projects/projects.ts`; images under `public/images/`    |
| 3   | Public repositories        | `src/content/workflow/repositories.ts` (Source Control panel shows an empty state until set) |
| 4   | 3P progress                | Feature statuses in `projects.ts` and demo tickets in `src/content/workflow/jira-3p.ts`      |
| 5   | Skill evidence assumptions | See below                                                                                    |

### Skill evidence assumptions (#5)

Skill levels are derived from evidence (job → professional, personal project → personal, faculty →
academic). The CV lists these skills without saying where they were used, so they are linked as
follows — correct them in `src/content/skills/skills.ts` if needed:

- Linked to Tyllo: React Navigation, Reanimated, Xcode, CocoaPods, WebSockets, Docker, Firebase,
  Sentry, OneSignal, OneTrust, Google Mobile Ads, ConfigCat, Keycloak, Jira.
- Not linked to anything (shown as "Familiar / Learning"): Cypress.

## Never publish

API keys, tokens, private repository content, internal endpoints, confidential client
information, proprietary code, unverified metrics or the phone number.
