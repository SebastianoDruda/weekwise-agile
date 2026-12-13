# 0002 — Code organisation in three layers

- Status: accepted
- Date: 2026-11-15
- Deciders: Sebastiano Druda (Scrum Master), as part of the Sprint 1 restructuring; to be reviewed by
  the team at the Sprint 1 Retrospective (no review is recorded)

## Context

After Sprint 1 the folder `src/lib` mixed three kinds of code at the same level: pure rules
(`domain/`), database access (`server/`), and interface code spread over `components/`, `styles/`,
`assets/` and loose files such as `navigation.ts`, `notices.ts`, `forms.ts` and `types.ts`. The browser
tests and their configuration were in the repository root, next to the tool configuration. Sprint 2 adds
tasks, availability and planning, so the structure had to make clear where new code goes.

Options considered:

1. **Keep the flat structure.** No work, but no rule for where new files go.
2. **Feature folders** (`courses/`, `assignments/`, `planning/`, each with its rules, storage and
   components). Each feature is kept together, but the features share a lot (dates, effort, components),
   and SvelteKit's server-only `server/` folder would be split over many places.
3. **Three layers** (`domain/`, `server/`, `ui/`) with imports in one direction only. This matches the
   architecture already described, keeps SvelteKit's server-only code in one folder, and stays simple for
   a team of five.

## Decision

Option 3. `src/lib/domain` holds the pure rules and domain types, `src/lib/server` the storage and the
server-side operations, and `src/lib/ui` everything that is shown or runs in the browser. Routes may use
all three; `ui` and `server` may use `domain`; `domain` uses nothing outside itself. The browser tests
and their Playwright configuration move to `tests/e2e/`; unit and integration tests stay next to the code
they test. The Prettier configuration moves into `package.json`; configuration files that tools only look
for in the repository root stay there.

## Consequences

- New code has an obvious place, and the import direction can be checked in reviews.
- Imports change from `#lib/components/…` to `#lib/ui/components/…`. Behaviour, routes and data do not
  change, and all tests passed after the move.
- If a feature grows large (for example the Planner in Sprint 2), it can get its own sub-folder inside
  each layer (`domain/planning/`, `ui/components/planner/`) without changing the rule.
