# 0002 — Code organisation in three layers

- Status: accepted
- Date: 2026-11-15
- Deciders: Sebastiano Druda (Scrum Master), as part of the Sprint 1 restructuring; to be reviewed by
  the team at the Sprint 1 Retrospective

## Context

After Sprint 1 the library folder `src/lib` mixed three kinds of code at the same level: pure rules
(`domain/`), database access (`server/`), and interface code spread over `components/`, `styles/`,
`assets/` and loose files such as `navigation.ts`, `notices.ts`, `forms.ts` and `types.ts`. Browser
tests and their configuration lived at the repository root next to the tool configuration. Sprint 2
adds tasks, availability and planning, so the structure had to make clear where new code belongs.

Options considered:

1. **Keep the flat structure** — no work, but no rule for where new files go.
2. **Feature folders** (`courses/`, `assignments/`, `planning/`, each with rules, storage and
   components) — strong cohesion per feature, but the features share dates, effort and components
   heavily, and SvelteKit's `server/` folder convention would be split across many places.
3. **Three layers** (`domain/`, `server/`, `ui/`) with a one-way dependency rule — matches the
   architecture already described, keeps SvelteKit's server-only guarantee in one folder, and stays
   small for a five-person team.

## Decision

Option 3. `src/lib/domain` holds pure rules and domain types, `src/lib/server` persistence and
server-side use cases, and `src/lib/ui` everything that renders or runs in the browser. Routes may use
all three; `ui` and `server` may use `domain`; `domain` uses nothing outside itself. Browser tests and
their Playwright configuration move to `tests/e2e/`; unit and integration tests stay next to the code
they test. The Prettier configuration moves into `package.json`; configuration files that tools only
find in the repository root stay there.

## Consequences

- New code has an obvious place, and the dependency direction can be checked in reviews.
- Imports change from `#lib/components/…` to `#lib/ui/components/…`; behaviour, routes and data are
  unchanged, and the full test suite passed after the move.
- If a feature grows large (for example the Planner in Sprint 2), it can get its own sub-folder inside
  each layer (`domain/planning/`, `ui/components/planner/`) without changing the rule.
