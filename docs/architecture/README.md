# Architecture notes

This document describes the architecture that is **actually implemented**. The technology stack is
recorded in [ADR 0001](adr/0001-technology-stack.md) and the code organisation in
[ADR 0002](adr/0002-code-organisation.md). The [best-practices review](best-practices-review.md) checks
the implementation against 100 HCI and architecture practices, and its
[continuation](best-practices-review-101-300.md) against 200 more (101–300).

## Constraints from the Product Vision

- Responsive web application, usable on laptops and phones.
- Local and single-user: no accounts, no external services; data persists between sessions.
- Starts with a small number of commands and offers clearly labelled sample data for demonstrations.
- Deterministic, explainable rules for planning, overload and suggestions; no external AI service.

## Overview

Weekwise is a **modular monolith**: one SvelteKit 3 application in strict TypeScript, served by
Node.js 24, with one SQLite database file accessed through Node's built-in `node:sqlite` module. There
is no separate API server and no client-side state library; pages are rendered on the server and
enhanced in the browser when JavaScript is available.

## Layers

The code in `src/lib` is split into three layers. Dependencies point in one direction only:

```text
src/routes  ──►  src/lib/ui  ──►  src/lib/domain
     │                                 ▲
     └──────►  src/lib/server  ────────┘
```

| Layer | Responsibility | May import |
|---|---|---|
| `src/lib/domain/` | Pure business rules and domain types: validation of courses, assignments, tasks, study invitations, saved opportunities and interests, calendar dates and weeks, `.ics` export, effort, deadline status and ordering, task progress, availability, planning limits, workload (overload), priority ranking, explained suggestions and the backup format. No framework, browser or database code. | nothing outside `domain/` |
| `src/lib/server/` | Persistence and server-side use cases: the SQLite connection, migrations, recovery error taxonomy, data access for courses, assignments, tasks, availability, planned sessions, invitations, opportunities, interests, sample data and backup/restore, request helpers. Never sent to the browser (enforced by SvelteKit). | `domain/` |
| `src/lib/ui/` | Everything that renders or runs in the browser: components, design tokens and styles, assets, navigation model, confirmation messages, form enhancement. | `domain/` |
| `src/routes/` | Pages and form actions that connect the layers: load data through `server/`, render it with `ui/`. | all of the above |

Because the domain rules are shared, every screen derives the same result from the same data, and the
rules are unit tested without a browser or a database.

## Repository map

```text
.
├── src/
│   ├── routes/                     Pages and form actions, one folder per app section
│   │   ├── +layout.svelte          App shell: skip link, sidebar, menu drawer, <main>
│   │   ├── +page.*                 Overview (/) with next tasks and deadlines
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
│   │       │   ├── layout/         Page header, breadcrumbs, empty state, dialog, opening animation
│   │       │   └── status/         Notices, deadline status, sample badge
│   │       ├── styles/             Design tokens (tokens.css)
│   │       ├── assets/             Logo
│   │       └── *.ts                Navigation model, notices, dialogs, form enhancement
│   ├── app.css · app.html          Global styles and HTML template
│   └── hooks.server.ts             Prepares DB migrations and startup auto-backup before the first request
├── tests/e2e/                      Playwright journeys, keyboard journey, accessibility scans, configuration
│   └── support/                    Shared helpers and the end-to-end test server
├── scripts/                        Production server start
├── docs/                           Product, way of working, Sprint records, architecture, design, releases
└── .github/                        CI/E2E/Release/repo workflows, dependabot.yml, templates, contributing guide
```

The same four section names (`work`, `planner`, `connect`, `backup`) are used in the routes and inside every
layer, so the code for one part of the app is found in the same place at each level; code used by more
than one section lives in `shared/` ([ADR 0005](adr/0005-feature-folders-inside-layers.md)).

Configuration files that tools only discover in the repository root (`package.json`, `tsconfig.json`,
`vite.config.ts`, `eslint.config.js`, `.editorconfig`, `.npmrc`, `.nvmrc`, `.prettierignore`,
`.markdownlint-cli2.yaml`, `.yamllint.yaml`) stay there; the Prettier settings live in `package.json`.

### Naming and placement rules

- Unit tests sit next to the code they test (`dates.ts` → `dates.test.ts`); SQLite integration tests
  use the suffix `.integration.test.ts`; browser tests live in `tests/e2e/` as `*.e2e.ts`.
- Imports use the `#lib/...` alias with the file extension, for example
  `#lib/domain/shared/dates.ts` or `#lib/ui/components/layout/PageHeader.svelte`; files in the same
  folder import each other with `./`.
- A new feature adds its rules to `domain/<section>/`, its storage to `server/<section>/`, its
  components to `ui/components/` and its pages to `src/routes/<section>/`, following the dependency
  direction above. A module moves to `shared/` only when a second section needs it.

## Request flow

1. A page's `+page.server.ts` load function reads data through `src/lib/server/` and returns plain
   objects.
2. The page renders them with components from `src/lib/ui/`.
3. A form posts to a form action, which validates the input with `src/lib/domain/`, writes inside a
   transaction and redirects (Post/Redirect/Get), so a refresh never repeats a change.
4. With JavaScript, `enhanceWithFocus` (`src/lib/ui/forms.ts`) submits without a page reload, prevents
   double submissions and moves focus to the first error; without JavaScript the same form still works.

## Data model

| Table | Key columns | Rules enforced by the database |
|---|---|---|
| `courses` | `id`, `name`, `archived_at`, `is_sample` | Name not blank; unique among active courses (partial index). |
| `assignments` | `id`, `course_id`, `title`, `due_date`, `effort_minutes`, `notes`, `completed_at`, `is_sample` | Foreign key to `courses` (`ON DELETE RESTRICT`); title 1–120 characters; `due_date` a real `YYYY-MM-DD` date; `effort_minutes` `NULL` (not estimated) or a whole number 1–30000; notes ≤ 1000 characters. |
| `tasks` | `id`, `assignment_id`, `title`, `position`, `effort_minutes`, `completed_at`, `is_sample` | Foreign key to `assignments` (`ON DELETE CASCADE`); title 1–120 characters; positive integer `position`; `effort_minutes` `NULL` or integer 1–30000. |
| `availability` | `date`, `minutes` | Primary key `date` (`YYYY-MM-DD`); `minutes` integer `0`–`1440` (missing row = not set, `0` = no study time). |
| `planned_sessions` | `id`, `task_id`, `date`, `minutes` | Foreign key to `tasks` (`ON DELETE CASCADE`); `date` (`YYYY-MM-DD`); `minutes` integer `1`–`1440`. |
| `invitations` | `id`, `assignment_id`, `topic`, `date`, `time`, `place`, `message`, `copied_at`, `shared_at` | Optional foreign key to `assignments` (`ON DELETE SET NULL`); topic 1–120 chars; valid `HH:MM` time requires a date. |
| `opportunities` | `id`, `title`, `category`, `deadline`, `link`, `tags`, `notes`, `is_sample` | Title 1–120 chars; category in allowed set; `link` empty or `http://`/`https://` ≤ 500 chars; tags ≤ 300 chars. |
| `interests` | `tag`, `position` | Primary key `tag` (1–30 chars, trimmed lowercase); positive integer `position`. |

Deadlines are stored as dates without time or time zone, so they never shift by a day. Effort is
stored in whole minutes so workload sums are exact; it is entered in hours and always displayed in one
format (“2 h 30 min”). The application validates the same rules first and gives friendly messages; the
database constraints are a second line of defence. Schema changes are append-only, numbered
migrations tracked with `PRAGMA user_version`, each applied in a transaction
(`src/lib/server/shared/migrations.ts`). Sprint 2 added tasks, completion timestamps, availability and
planned sessions (schema version 7); Sprint 3 added study invitations, sharing timestamps, saved
opportunities and interests (schema version 11 in `v1.0.0`); the merged post-`v1.0.0` hardening on `main` (PR `#93`)
adds `assignments.completed_at` (**schema version 12**, backup format **version 3**, while still
accepting version 1 and 2 backup files); see [ADR 0003](adr/0003-weekly-planning-model.md) for the
planning model and [ADR 0004](adr/0004-backup-format.md) for backups.

## Runtime and security

- `scripts/start.js` serves the production build on `127.0.0.1:3000`, tells SvelteKit that requests
  arrive over plain HTTP so its CSRF protection works, and rejects requests addressed to foreign host
  names (DNS rebinding).
- `vite.config.ts` enables SvelteKit's `auto` Content Security Policy (`script-src 'self'` with the
  per-request nonce in `src/app.html`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`,
  `form-action 'self'`, `style-src 'self' 'unsafe-inline'` for Svelte style directives).
- `src/hooks.server.ts` opens the database, applies migrations and writes an automatic startup JSON
  backup copy into `data/backups/` (keeping the newest 7 via `src/lib/server/backup/auto-backup.ts`)
  before the first request; startup never resets or re-seeds data.
- `tests/e2e/support/server.js` is test-only: it starts the build with a fresh database inside `data/e2e/`
  and refuses any other path.
- Continuous integration enforces `npm audit`, weekly Dependabot updates (`.github/dependabot.yml`),
  and cross-platform unit/integration checks on both Ubuntu and Windows (`Tests on Windows`).

## Principles

- Domain rules are pure and deterministic; nothing is presented as artificial intelligence.
- Unknown values are `null`, never zero; records are archived rather than deleted where the stories
  ask for it.
- Multi-record changes run in a transaction; constraints protect the data even if the application has
  a bug.
- Pages work without client-side JavaScript; enhancement adds comfort, not functionality.
- Complexity is added only when a story needs it: no ORM, no state library, no generic repository
  layer.
