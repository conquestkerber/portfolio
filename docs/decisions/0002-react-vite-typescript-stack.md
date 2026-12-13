# ADR 0002 — React + Vite + TypeScript, static SPA

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

The portfolio needs rich client-side interaction (workspace shell, tabs, terminal, command
palette), must be free to host, and has no server-side data.

## Decision

- React 19 + Vite 8 single-page application, React Router 7 in data-router mode
  (`createBrowserRouter`).
- No backend. Content is bundled as typed TypeScript modules.
- SEO: evaluate static prerendering of public routes in PF-049 rather than adopting an SSR
  framework now.

## Alternatives considered

- **Next.js** — strong SEO story, but SSR/RSC adds complexity the app does not need; the workspace
  is client-state heavy.
- **React Router framework mode** — viable later for prerendering; data-router mode keeps PF-01
  simple and can migrate.

## Consequences

Simple static deployment. Deep links need a host rewrite to `index.html`. Initial HTML is
client-rendered until prerendering is evaluated.
