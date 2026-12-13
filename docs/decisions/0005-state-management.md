# ADR 0005 — URL as source of truth, Zustand for workspace UI state

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

Editor tabs, explorer and inspector must stay in sync with navigation, and direct links plus
browser back/forward must always work.

## Decision

- The current page/entity is derived from the **URL**.
- **Zustand** (added in PF-017) holds workspace UI state only: open tabs, panel sizes/visibility,
  expanded folders, inspector selection; selected parts persisted to `localStorage`.
- Local component state for transient UI. No Redux — the app has no server cache or complex
  async flows that would justify it.

## Consequences

Navigation drives the workspace, never the other way round, so there is no dual source of truth.

## Implementation notes (PF-017)

- Store: `src/features/workspace/model/workspace-store.ts`, persisted under the `developer-workspace`
  localStorage key (version 1) via a storage wrapper that never throws.
- Persisted: open tabs, sidebar view, expanded folders, inspector/panel visibility, panel height and
  tab. Not persisted: dialogs and transient UI.
- Persisted data is validated on load (`merge`): unknown file/folder ids and invalid values are
  dropped, so content changes can never break a returning visitor's workspace.
- Tab transitions are pure functions (`lib/tabs.ts`) with unit tests.
