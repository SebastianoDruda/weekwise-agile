# Architecture notes

This document describes the architecture that is **actually implemented**. The technology stack is
recorded in [ADR 0001](adr/0001-technology-stack.md) and the code organisation in
[ADR 0002](adr/0002-code-organisation.md). The [best-practices review](best-practices-review.md) checks
the implementation against 100 HCI and architecture practices.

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
| `src/lib/domain/` | Pure business rules and domain types: validation of courses, assignments and tasks, calendar dates and weeks, effort, deadline status and ordering, task progress, availability, planning limits, workload (overload), priority ranking and the backup format. No framework, browser or database code. | nothing outside `domain/` |
| `src/lib/server/` | Persistence and server-side use cases: the SQLite connection, migrations, data access for courses, assignments, tasks, availability, planned sessions, sample data and backup/restore, request helpers. Never sent to the browser (enforced by SvelteKit). | `domain/` |
| `src/lib/ui/` | Everything that renders or runs in the browser: components, design tokens and styles, assets, navigation model, confirmation messages, form enhancement. | `domain/` |
| `src/routes/` | Pages and form actions that connect the layers: load data through `server/`, render it with `ui/`. | all of the above |

Because the domain rules are shared, every screen derives the same result from the same data, and the
rules are unit tested without a browser or a database.

## Repository map

```text
.
├── src/
│   ├── routes/                 Pages and form actions
│   │   ├── +layout.svelte      App shell: skip link, sidebar, menu drawer, <main>
│   │   ├── +page.*             Overview (/) with next tasks and deadlines
│   │   ├── backup/             Backup download and restore (/backup)
│   │   ├── planner/            Week view, availability, planned sessions (/planner)
│   │   └── work/               My Work (/work), assignments and their tasks, sample-data removal
│   ├── lib/
│   │   ├── domain/             Rules and types (+ *.test.ts unit tests)
│   │   ├── server/             SQLite, migrations, data access (+ *.integration.test.ts)
│   │   │   └── testing/        Helpers for integration tests
│   │   └── ui/
│   │       ├── components/     Reusable Svelte components
│   │       ├── styles/         Design tokens (tokens.css)
│   │       ├── assets/         Logo
│   │       └── *.ts            Navigation model, messages, form enhancement
│   ├── app.css · app.html      Global styles and HTML template
│   └── hooks.server.ts         Prepares the database before the first request
├── tests/e2e/                  Playwright journeys, accessibility scans and their configuration
├── scripts/                    Production server start and the end-to-end test server
├── docs/                       Product, process, Sprint records, architecture, design, plans, releases
└── .github/                    Workflows, issue forms, pull request template, contributing guide
```

Configuration files that tools only discover in the repository root (`package.json`, `tsconfig.json`,
`vite.config.ts`, `eslint.config.js`, `.editorconfig`, `.npmrc`, `.nvmrc`, `.prettierignore`,
`.markdownlint-cli2.yaml`, `.yamllint.yaml`) stay there; the Prettier settings live in `package.json`.

### Naming and placement rules

- Unit tests sit next to the code they test (`dates.ts` → `dates.test.ts`); SQLite integration tests
  use the suffix `.integration.test.ts`; browser tests live in `tests/e2e/` as `*.e2e.ts`.
- Imports use the `#lib/...` alias with the file extension, for example `#lib/domain/dates.ts` or
  `#lib/ui/components/PageHeader.svelte`; inside a layer, relative imports are fine.
- A new feature adds its rules to `domain/`, its storage to `server/`, its components to
  `ui/components/` and its pages to `src/routes/`, following the dependency direction above.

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
| `assignments` | `id`, `course_id`, `title`, `due_date`, `effort_minutes`, `notes`, `is_sample` | Foreign key to `courses` (`ON DELETE RESTRICT`); title 1–120 characters; `due_date` a real `YYYY-MM-DD` date; `effort_minutes` `NULL` (not estimated) or a whole number 1–30000; notes ≤ 1000 characters. |

Deadlines are stored as dates without time or time zone, so they never shift by a day. Effort is
stored in whole minutes so workload sums are exact; it is entered in hours and always displayed in one
format (“2 h 30 min”). The application validates the same rules first and gives friendly messages; the
database constraints are a second line of defence. Schema changes are append-only, numbered
migrations tracked with `PRAGMA user_version`, each applied in a transaction
(`src/lib/server/migrations.ts`). Sprint 2 added tasks (with their order and completion), availability
per date and planned sessions (schema version 7); see
[ADR 0003](adr/0003-weekly-planning-model.md) for the planning model and
[ADR 0004](adr/0004-backup-format.md) for backups.

## Runtime and security

- `scripts/start.js` serves the production build on `127.0.0.1:3000`, tells SvelteKit that requests
  arrive over plain HTTP so its CSRF protection works, and rejects requests addressed to foreign host
  names (DNS rebinding).
- `src/hooks.server.ts` opens the database and applies migrations before the first request; startup
  never resets or re-seeds data.
- `scripts/e2e-server.js` is test-only: it starts the build with a fresh database inside `data/e2e/`
  and refuses any other path.

## Principles

- Domain rules are pure and deterministic; nothing is presented as artificial intelligence.
- Unknown values are `null`, never zero; records are archived rather than deleted where the stories
  ask for it.
- Multi-record changes run in a transaction; constraints protect the data even if the application has
  a bug.
- Pages work without client-side JavaScript; enhancement adds comfort, not functionality.
- Complexity is added only when a story needs it: no ORM, no state library, no generic repository
  layer.
