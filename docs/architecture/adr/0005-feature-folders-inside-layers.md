# 0005 — Section folders inside each layer

- Status: accepted (implemented in PR #68 on 2026-11-24 and extended with `connect/` in PR #80 on 2026-12-03)
- Date: 2026-11-23
- Deciders: Sebastiano Druda (Scrum Master), to be reviewed by Tom Springer. Tom Springer approved PR #80,
  which extended the structure with `connect/`; no separate review of this ADR is recorded.

## Context

[ADR 0002](0002-code-organisation.md) split `src/lib` into three layers and noted that a layer could
get sub-folders once a feature grew. After Sprint 2 the layers had grown flat: 28 files in
`src/lib/domain`, 20 in `src/lib/server` and 13 components in one folder. Code for one part of the app
was spread over long alphabetical lists, so changing a feature meant searching through every layer.

The Software Architecture course shows two ways to group code, by part of the domain or by
architectural role. It also asks to keep together what changes for the same reason (Common Closure
Principle) without creating import cycles (Acyclic Dependencies Principle).

Options considered:

1. **Keep the flat layers.** No change, but the lists keep growing with each Sprint.
2. **Feature folders at the top** (`features/planner/{domain,server,ui}`). This gives the strongest
   cohesion per feature, but the planner, the work list and backup share dates, effort and
   assignments. Cross-feature imports would make cycles likely, and the ESLint layer rules would have
   to match many folders.
3. **Section folders inside each layer.** Keep the three layers and their one-way rule. Inside
   `domain/` and `server/`, group modules by the app section they serve (`work/`, `planner/`,
   `backup/`), and put modules used by more than one section in `shared/`. Group components by role
   (`forms/`, `layout/`, `status/`).

## Decision

Option 3. The section names match the routes (`src/routes/work`, `src/routes/planner`,
`src/routes/backup`) and the navigation labels, so one part of the app sits under the same name at
every level. Inside a layer, dependencies point one way only: `backup/` → `planner/` → `work/` →
`shared/` (backup copies everything, the planner schedules tasks, tasks belong to assignments).
`shared/` uses no section, and ESLint rejects imports against this direction. Imports use the `#lib/...`
alias, except between files in the same folder.

## Consequences

- Behaviour, routes, data and tests are unchanged. Only file locations and import paths change, and the
  whole test suite passed after the move.
- The ESLint layer rules still apply: they match whole layers, and their patterns now also catch
  relative imports from deeper folders. New rules keep the section graph free of cycles.
- A new module goes into the section that uses it and moves to `shared/` only when a second section
  needs it.
- Historical Sprint records keep the file paths that were true when they were written.

## Update — `connect/` section (Sprint 3, 2026-12-02)

The *Connect* section (study invitations, later saved opportunities) gets its own `connect/` folder in
`domain/` and `server/`, matching `src/routes/connect`. It may use `work/`, `planner/` and `shared/`;
`backup/` copies it. The order is now `backup/` → `connect/` → `planner/` → `work/` → `shared/`, enforced
by the same ESLint rules.
