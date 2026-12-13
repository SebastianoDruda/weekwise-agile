# Architecture notes

This page describes the architecture as it is built today. The main decisions are recorded as
[architecture decision records](adr/README.md): the technology stack in [ADR 0001](adr/0001-technology-stack.md)
and the code organisation in [ADR 0002](adr/0002-code-organisation.md). Two reviews compare the code with
lists of HCI and architecture practices: the [first review](best-practices-review.md) covers practices
1 – 100, and the [second](best-practices-review-101-300.md) practices 101 – 300.

## Constraints from the Product Vision

- A web app that works on laptops and phones.
- Local and for one user: no accounts and no external services; data is kept between sessions.
- Starts with a few commands and has clearly labelled sample data for demos.
- Fixed, explainable rules for planning, overload and suggestions; no external AI service.

## Overview

Weekwise is a **modular monolith**: one SvelteKit 3 application in strict TypeScript, run by Node.js 24,
with one SQLite database file read and written through Node's built-in `node:sqlite` module. There is no
separate API server and no state library in the browser. Pages are built on the server and improved in the
browser when JavaScript is available.

## Layers

The code in `src/lib` is split into three layers, and imports go in one direction only:

```text
src/routes  ──►  src/lib/ui  ──►  src/lib/domain
     │                                 ▲
     └──────►  src/lib/server  ────────┘
```

| Layer | What it contains | May import |
|---|---|---|
| `src/lib/domain/` | Pure business rules and domain types: validation of courses, assignments, tasks, study invitations, saved opportunities and interests, calendar dates and weeks, `.ics` export, effort, deadline status and ordering, task progress, availability, planning limits, workload (overload), priority ranking, explained suggestions and the backup format. No framework, browser or database code. | nothing outside `domain/` |
| `src/lib/server/` | Persistence and server-side use cases: the SQLite connection, migrations, recovery error taxonomy, data access for courses, assignments, tasks, availability, planned sessions, invitations, opportunities, interests, sample data and backup/restore, request helpers. Never sent to the browser (enforced by SvelteKit). | `domain/` |
| `src/lib/ui/` | Everything that renders or runs in the browser: components, design tokens and styles, assets, navigation model, confirmation messages, dialogs, theme, form enhancement. | `domain/` |
| `src/routes/` | Pages and form actions that connect the layers: load data through `server/`, render it with `ui/`. | all of the above |

Because every screen uses the same domain rules, the same data always gives the same result, and the
rules can be unit tested without a browser or a database.

## Repository map

```text
.
├── src/
│   ├── routes/                     Pages and form actions, one folder per app section
│   │   ├── +layout.svelte          App shell: skip link, sidebar, menu drawer, theme button, <main>
│   │   ├── +page.*                 Overview (/): counts, suggested next task, next tasks, deadlines
│   │   ├── +error.svelte           Error page
│   │   ├── work/                   My Work (/work), assignments, tasks, course/assignment removal, sample data
│   │   ├── planner/                Week timeline, availability, planned sessions, week .ics export (/planner)
│   │   ├── connect/                Study invitations, saved opportunities and interests (/connect)
│   │   └── backup/                 Backup download and restore (/backup)
│   ├── lib/
│   │   ├── domain/                 Pure rules and types (+ *.test.ts unit tests)
│   │   │   ├── shared/             Dates, weeks, effort, text and the shared domain types
│   │   │   ├── work/               Courses, assignments, deadlines, tasks, progress
│   │   │   ├── planner/            Availability, planned sessions, workload, priorities, suggestion
│   │   │   ├── connect/            Invitations, opportunities, calendar (.ics), interests
│   │   │   └── backup/             Backup file format and validation
│   │   ├── server/                 SQLite access and server-side use cases (+ *.integration.test.ts)
│   │   │   ├── shared/             Database, migrations, recovery errors, route parameters, test helpers (testing/)
│   │   │   ├── work/               Courses, assignments, tasks, sample data
│   │   │   ├── planner/            Availability, planned sessions, suggestions, workload performance test
│   │   │   ├── connect/            Invitations, opportunities, interests
│   │   │   └── backup/             Backup export, restore and startup auto-backup (auto-backup.ts)
│   │   └── ui/
│   │       ├── components/
│   │       │   ├── forms/          Form fields, error summary, assignment, invitation & opportunity forms
│   │       │   ├── layout/         Page header, breadcrumbs, empty state, dialog, opening animation, theme button
│   │       │   └── status/         Notices, deadline status, sample badge
│   │       ├── styles/             Design tokens (tokens.css)
│   │       ├── assets/             Logo
│   │       └── *.ts                Navigation model, notices, dialogs, theme, form enhancement (+ *.test.ts)
│   ├── app.css · app.html          Global styles and HTML template
│   └── hooks.server.ts             Prepares DB migrations and startup auto-backup before the first request
├── tests/e2e/                      Playwright journeys, keyboard journey, accessibility scans, configuration
│   └── support/                    Shared helpers and the end-to-end test server
├── scripts/                        Production server start
├── docs/                           Product, way of working, Sprint records, architecture, design, releases
└── .github/                        CI/E2E/Release/repo workflows, dependabot.yml, templates, contributing guide
```

The four section names (`work`, `planner`, `connect`, `backup`) are the same in the routes and inside
every layer, so the code for one part of the app sits under the same name at each level. Code used by more
than one section goes in `shared/` ([ADR 0005](adr/0005-feature-folders-inside-layers.md)).

Configuration files that tools only look for in the repository root (`package.json`, `tsconfig.json`,
`vite.config.ts`, `eslint.config.js`, `.editorconfig`, `.npmrc`, `.nvmrc`, `.prettierignore`,
`.markdownlint-cli2.yaml`, `.yamllint.yaml`) stay there. The Prettier settings are in `package.json`.

### Naming and placement rules

- Unit tests sit next to the code they test (`dates.ts` → `dates.test.ts`). SQLite integration tests
  end in `.integration.test.ts`. Browser tests are in `tests/e2e/` and end in `.e2e.ts`.
- Imports use the `#lib/...` alias with the file extension, for example
  `#lib/domain/shared/dates.ts` or `#lib/ui/components/layout/PageHeader.svelte`; files in the same
  folder import each other with `./`.
- A new feature puts its rules in `domain/<section>/`, its storage in `server/<section>/`, its
  components in `ui/components/` and its pages in `src/routes/<section>/`, following the import
  direction above. A module moves to `shared/` only when a second section needs it.

## Request flow

1. The `load` function in a page's `+page.server.ts` reads data through `src/lib/server/` and returns
   plain objects.
2. The page shows them with components from `src/lib/ui/`.
3. A form is sent to a form action. The action checks the input with `src/lib/domain/`, writes inside a
   transaction and redirects (Post/Redirect/Get), so reloading the page never repeats a change.
4. With JavaScript, `enhanceWithFocus` (`src/lib/ui/forms.ts`) sends the form without reloading the page,
   blocks double submissions and moves the focus to the first error. Without JavaScript the same form
   still works.

## Data model

| Table | Main columns | Rules checked by the database |
|---|---|---|
| `courses` | `id`, `name`, `archived_at`, `is_sample` | Name not blank; unique among active courses (partial index). |
| `assignments` | `id`, `course_id`, `title`, `due_date`, `effort_minutes`, `notes`, `completed_at`, `is_sample` | Foreign key to `courses` (`ON DELETE RESTRICT`); title 1–120 characters; `due_date` a real `YYYY-MM-DD` date; `effort_minutes` `NULL` (not estimated) or a whole number 1–30000; notes ≤ 1000 characters. |
| `tasks` | `id`, `assignment_id`, `title`, `position`, `effort_minutes`, `completed_at`, `is_sample` | Foreign key to `assignments` (`ON DELETE CASCADE`); title 1–120 characters; positive integer `position`; `effort_minutes` `NULL` or integer 1–30000. |
| `availability` | `date`, `minutes` | Primary key `date` (`YYYY-MM-DD`); `minutes` integer `0`–`1440` (missing row = not set, `0` = no study time). |
| `planned_sessions` | `id`, `task_id`, `date`, `minutes` | Foreign key to `tasks` (`ON DELETE CASCADE`); `date` (`YYYY-MM-DD`); `minutes` integer `1`–`1440`. |
| `invitations` | `id`, `assignment_id`, `topic`, `date`, `time`, `place`, `message`, `copied_at`, `shared_at` | Optional foreign key to `assignments` (`ON DELETE SET NULL`); topic 1–120 chars; valid `HH:MM` time requires a date. |
| `opportunities` | `id`, `title`, `category`, `deadline`, `link`, `tags`, `notes`, `is_sample` | Title 1–120 chars; category in allowed set; `link` empty or `http://`/`https://` ≤ 500 chars; tags ≤ 300 chars. |
| `interests` | `tag`, `position` | Primary key `tag` (1–30 chars, trimmed lowercase); positive integer `position`. |

Deadlines are stored as dates without a time or time zone, so they never move by a day. Effort is stored in
whole minutes, so totals are exact; students enter it in hours, and the app always shows it the same way
(“2 h 30 min”; calendar files write “0 h 45 min” for less than an hour). The application checks the same
rules first and gives friendly messages; the database constraints are a second safety net.

The schema changes only through numbered migrations that are never edited once released. The current
version is kept in `PRAGMA user_version`, and each migration runs in a transaction
(`src/lib/server/shared/migrations.ts`). Sprint 2 added tasks, completion times, availability and
planned sessions (schema version 7). Sprint 3 added study invitations, sharing times, saved opportunities
and interests (schema version 11, `v1.0.0`). `v1.0.1` added `assignments.completed_at` (**schema version
12**) and backup format **version 3**; backup files of versions 1 and 2 are still accepted. The planning
model is described in [ADR 0003](adr/0003-weekly-planning-model.md) and the backups in
[ADR 0004](adr/0004-backup-format.md).

## Runtime and security

- `scripts/start.js` serves the production build on `127.0.0.1:3000`. It tells SvelteKit that requests
  come over plain HTTP, so its CSRF protection works, and it rejects requests for other host names
  (DNS rebinding).
- `vite.config.ts` turns on SvelteKit's `auto` Content Security Policy (`script-src 'self'` with the
  per-request nonce in `src/app.html`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`,
  `form-action 'self'`, `style-src 'self' 'unsafe-inline'` for Svelte style directives).
- Before the first request, `src/hooks.server.ts` opens the database, runs the migrations and saves an
  automatic JSON backup in a `backups/` folder next to the database (`data/backups/` by default), keeping the
  newest seven (`src/lib/server/backup/auto-backup.ts`). Starting the app never resets data or adds sample
  data.
- `tests/e2e/support/server.js` is only for tests: it starts the build with a fresh database in
  `data/e2e/` and refuses any other path.
- CI runs `npm audit` on the runtime dependencies (there are none yet, so it finds nothing), Dependabot
  proposes updates once a month (`.github/dependabot.yml`), and lint and the unit and integration tests run
  on both Ubuntu and Windows (`Tests on Windows`). E2E runs the type checks and lint before the browser tests.

## Principles

- Domain rules are pure and always give the same result; nothing is presented as artificial
  intelligence.
- Unknown values are `null`, never zero. Where the stories ask for it, records are archived instead of
  deleted.
- Changes to several records run in one transaction, and database constraints protect the data even if
  the application has a bug.
- Pages work without JavaScript in the browser; JavaScript adds comfort, not features.
- Complexity is added only when a story needs it: no ORM, no state library, no generic repository layer.
