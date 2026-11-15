# Architecture notes

This file describes the architecture that is **actually implemented**. The stack is proposed in
[ADR 0001](adr/0001-technology-stack.md) and awaits the team's acceptance at Sprint 1 Planning.

## Constraints from the Product Vision

- Responsive web application, usable on laptop and mobile widths.
- Local, single-user, no accounts and no external services required; data persists between sessions.
- Starts locally with a small number of commands; provides clearly labeled sample data for demos.
- Deterministic, explainable rules for planning, overload and suggestions (no external AI service).

## Current structure

| Path | Responsibility |
|---|---|
| `src/routes/` | SvelteKit pages: Overview (`/`), My Work (`/work`), Planner (`/planner`), error page. |
| `src/routes/+layout.svelte` | App shell: skip link, header, main navigation, `<main>` landmark. |
| `src/lib/navigation.ts` | Main sections and the rule that marks the current section (pure, unit tested). |
| `src/lib/components/` | Reusable UI components (for example the empty state). |
| `src/app.css` | Global design tokens, typography and the shared focus style. |
| `scripts/start.js` | Starts the production build on `127.0.0.1:3000` by default. |
| `e2e/` | Playwright end-to-end and accessibility tests. |

Imports inside the application use the `#lib/...` alias (Node subpath imports, SvelteKit 3) with an
explicit file extension, for example `#lib/navigation.ts`.

## Principles

- Pure domain rules live in `src/lib/` modules without framework or database imports and have unit
  tests next to them (`*.test.ts`).
- Server-only code (later: database access) lives in `src/lib/server/` so it can never be bundled for
  the browser.
- Pages work without client-side JavaScript; SvelteKit enhances them when it is available.
