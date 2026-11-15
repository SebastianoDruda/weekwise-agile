# Architecture notes

This file describes the architecture that is **actually implemented**. The stack is recorded in
[ADR 0001](adr/0001-technology-stack.md), accepted at Sprint 1 Planning. The
[best-practices review](best-practices-review.md) checks the implementation against 100 HCI and
architecture practices.

## Constraints from the Product Vision

- Responsive web application, usable on laptop and mobile widths.
- Local, single-user, no accounts and no external services required; data persists between sessions.
- Starts locally with a small number of commands; provides clearly labeled sample data for demos.
- Deterministic, explainable rules for planning, overload and suggestions (no external AI service).

## Current structure

| Path | Responsibility |
|---|---|
| `src/routes/` | SvelteKit pages: Overview with deadlines (`/`), My Work (`/work`), assignments (`/work/assignments/…`), sample data removal, Planner placeholder (`/planner`), error page. |
| `src/routes/+layout.svelte` | App shell: skip link, sidebar navigation (large screens), header with menu drawer (small screens), `<main>` landmark. |
| `src/lib/navigation.ts` | Main sections and the rule that marks the current section (pure, unit tested). |
| `src/lib/components/` | Reusable UI components (for example the empty state). |
| `src/lib/styles/tokens.css`, `src/app.css` | Design tokens (single source of truth, see [design notes](../design/README.md)), typography, buttons, fields and the shared focus style. |
| `src/lib/domain/` | Pure domain rules without framework or database imports, unit tested: course names, assignments, dates, effort, deadline status and ordering. Pages and server code reuse them, so every screen derives the same result. |
| `src/lib/forms.ts`, `src/lib/components/TextField.svelte` | Form conventions: labeled fields with hints, server errors linked via `aria-describedby`, focus moved to the first invalid field, forms cleared after success. |
| `src/lib/types.ts` | Domain types shared by server and UI (for example `Course`). |
| `src/lib/notices.ts` | Allow-listed confirmation messages shown after Post/Redirect/Get actions. |
| `src/lib/server/database.ts` | Opens the SQLite file (`node:sqlite`), enables foreign keys and WAL, runs migrations; one shared connection per server. |
| `src/lib/server/migrations.ts` | Append-only, numbered schema migrations tracked with `PRAGMA user_version`; each runs in a transaction. |
| `src/lib/server/courses.ts`, `assignments.ts`, `sample-data.ts` | Data access per module: courses, assignments and the labeled sample records. Each change validates with the domain rules inside a transaction and returns `saved`, `invalid` or `not-found`. |
| `src/routes/work/assignments/` | New, details and edit pages for assignments. |
| `src/hooks.server.ts` | Prepares storage before the first request. |
| `scripts/start.js` | Serves the production build on `127.0.0.1:3000`: plain-HTTP origin for the CSRF check, rejects foreign `Host` headers (DNS rebinding). |
| `scripts/e2e-server.js` | Test-only: starts the build with a fresh database inside `data/e2e/`. |
| `e2e/` | Playwright end-to-end and accessibility tests. |

Imports inside the application use the `#lib/...` alias (Node subpath imports, SvelteKit 3) with an
explicit file extension, for example `#lib/navigation.ts`.

## Principles

- Pure domain rules live in `src/lib/` modules without framework or database imports and have unit
  tests next to them (`*.test.ts`).
- Server-only code (database access) lives in `src/lib/server/` so it can never be bundled for the
  browser. Pages call it from `+page.server.ts` load functions and form actions.
- Data changes go through form actions that redirect afterwards (Post/Redirect/Get), so refreshing a
  page never repeats a change. Multi-record changes run in a transaction.
- The data model distinguishes unknown from zero and keeps records instead of deleting them where the
  stories ask for it (for example archived courses).
- Pages work without client-side JavaScript; SvelteKit enhances them when it is available.

## Data model

| Table | Key columns | Rules enforced by the database |
|---|---|---|
| `courses` | `id`, `name`, `archived_at`, `is_sample` | Name not blank; unique among active courses (partial index). |
| `assignments` | `id`, `course_id`, `title`, `due_date`, `effort_minutes`, `notes`, `is_sample` | Foreign key to `courses` (`ON DELETE RESTRICT`); title 1–120 characters; `due_date` a real `YYYY-MM-DD` date; `effort_minutes` `NULL` (not estimated) or a whole number 1–30000; notes ≤ 1000 characters. |

Deadlines are stored as dates without time or time zone, so they never shift by a day. Effort is
stored in whole minutes so later workload sums are exact; it is entered in hours and always displayed
in one format (“2 h 30 min”). The application validates the same rules first and gives friendly
messages; the database constraints are a second line of defense.
