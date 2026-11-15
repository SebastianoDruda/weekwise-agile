# Weekwise — Agile Practices and Processes

University project for planning academic work and lightweight student collaboration, developed
iteratively across three Scrum Sprints.

> **Status: Sprint 1 (11–25 November 2026).** Planned on 15 November; the whole Sprint 1 increment
> (US-01 – US-05, 16 SP) is merged into `main`, CI is green and the stories were accepted on
> 15 November, and released as [`v0.1.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0).
> [What works today](#what-works-today) lists exactly what runs. Still to come in Sprint 1: teammate
> reviews, student feedback, the Sprint Review and the Retrospective.

## Proposed product

> *Weekwise helps university students turn academic commitments into manageable work, plan their
> time realistically, and find simple ways to collaborate.* — Product Vision, Delivery 02

Weekwise is planned as a responsive, local, single-user web application. The intended MVP covers:

- **Core planning:** courses and assignments, smaller tasks and progress, weekly study availability,
  planned work and overload warnings, and a clear overview of what comes next.
- **Connected features:** editable study invitations that are copied or shared through tools students
  already use, and a personal collection of saved academic opportunities.
- **Decision support:** simple, explained task suggestions based on deadlines, remaining work and
  available time, with no external AI service.

Out of scope for the first version: student accounts, live messaging, automatic university data
imports, and a public directory of people or opportunities. See the
[living Product Vision](docs/product/product-vision.md).

## Release roadmap

Timeline view: [docs/plans/roadmap.md](docs/plans/roadmap.md).

| Release | Sprint | Dates | Sprint Goal | Stories | Story Points | Status |
|---|---|---|---|---|---:|---|
| `v0.1.0` — Usable Foundation | Sprint 1 | 11–25 Nov 2026 | Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface. | US-01 – US-05 | 16 (agreed) | 16 SP Done; released 15 Nov |
| `v0.2.2` — Academic Planning | Sprint 2 | to be confirmed | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12 (+ quality candidates #39 – #42) | 24 (+7) forecast | Forecast |
| `v1.0.0` — Weekwise MVP | Sprint 3 | to be confirmed | Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task. | US-13 – US-17 (+ US-18 – US-20 candidates) | 16 (+10) | Forecast |

The Sprint 1 Goal and selection were agreed at Sprint Planning on 15 November 2026
([record](docs/agile/sprint-goals.md#sprint-1)). Sprint 2 and 3 are forecasts until their Planning.
US-18 – US-20 are optional P2 candidates for Sprint 3. Each Sprint ends with one release,
published once its increment is accepted ([release process](docs/agile/release-process.md),
[changelog](CHANGELOG.md)).

## Where things live

| What | Where |
|---|---|
| Live Product Backlog (single source of truth) | [GitHub Project — Weekwise \| Agile Development](https://github.com/users/SebastianoDruda/projects/4) and [Issues](https://github.com/SebastianoDruda/weekwise-agile/issues) |
| Product Vision (living document) | [docs/product/product-vision.md](docs/product/product-vision.md) |
| Backlog baseline as delivered (snapshot) | [docs/product/backlog-baseline.md](docs/product/backlog-baseline.md) |
| Roadmap (timeline) and release plans | [docs/plans/roadmap.md](docs/plans/roadmap.md), [docs/plans/](docs/plans/) |
| Team agreements, Definition of Done, Sprint Goals | [docs/agile/](docs/agile/) |
| Sprint records (Sprint Backlog, meeting log, report) | [docs/sprints/](docs/sprints/README.md) |
| Architecture notes, decisions and best-practices review | [docs/architecture/](docs/architecture/README.md) |
| Design system and design notes | [docs/design/](docs/design/README.md) |
| Release notes and changelog | [docs/releases/](docs/releases/), [CHANGELOG.md](CHANGELOG.md) |
| Original course deliveries (PDF) | [docs/deliveries/](docs/deliveries/README.md) |

## Course and team

| | |
|---|---|
| Course | Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027 |
| Team | Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (team name: 5Guys) — see [Contributors](#contributors) |
| Scrum roles | Scrum Master: Sebastiano Druda (agreed 2026-11-15) · Product Owner: to be agreed · Developers: all members ([team agreements](docs/agile/team-agreements.md)) |
| Administrator | Sebastiano Druda (repository and tool administration) |
| Communication | Discord channel for team coordination; GitHub for backlog, Sprints, pull requests and version control |

## Local setup

**Prerequisites:** [Node.js 24](https://nodejs.org/) (see `.nvmrc`; with nvm run `nvm use`) and npm.
No accounts, external services or native build tools are needed.

```sh
npm ci              # install the exact dependency versions from package-lock.json
npm run dev         # development server with live reload: http://localhost:5173
```

Run the production build locally, as used for demos:

```sh
npm run demo        # builds and starts: http://localhost:3000 (only reachable from this computer)
```

`npm run demo` is the same as `npm run build` followed by `npm start`.

`HOST` and `PORT` environment variables change the address, for example `PORT=4000 npm start`.
While it listens on this computer only, the app accepts requests to `localhost`, `127.0.0.1` or
`[::1]` and rejects other host names.

### Your data

- Weekwise stores everything in one SQLite file, `data/weekwise.db`, created on first launch in the
  folder you start it from. Set `WEEKWISE_DB_PATH` to use another file. The `data/` folder is
  git-ignored: personal data is never committed.
- Starting the app never resets or replaces saved data. Schema changes are applied as versioned
  migrations in a transaction; a database created by a newer Weekwise is refused, not modified.
- **Sample data** is only added when you choose *Load sample data* in My Work on an empty database.
  Sample courses and assignments are fictional, marked “Sample”, and their due dates are relative to
  the day you load them. *Remove sample data…* lists what will be deleted and asks for confirmation.
- To start over, stop the app and delete `data/weekwise.db` (and the `-wal`/`-shm` files next to it).

### Checks and tests

| Command | What it does |
|---|---|
| `npm run check` | Svelte and TypeScript type checks |
| `npm run lint` | Prettier formatting check and ESLint |
| `npm run format` | Formats the code with Prettier |
| `npm run test:unit` | Unit tests (Vitest) |
| `npm run test:integration` | Data integration tests against real SQLite files (Vitest) |
| `npm run test:e2e` | Builds the app, then runs end-to-end and accessibility tests (Playwright) on desktop and mobile viewports against fresh databases in `data/e2e/`; run `npx playwright install chromium` once beforehand |
| `npm test` | Unit, integration and end-to-end tests |

The same checks run in CI on every pull request (see [release process](docs/agile/release-process.md#ci-workflows-status)).

### What works today

- **Navigation (US-01):** Overview, My Work and Planner in a sidebar on large screens and in an
  accessible menu drawer on small screens, with a skip link, visible keyboard focus and explanatory
  empty states. The interface follows the [Weekwise design system](docs/design/README.md) (light
  palette with brand red, Inter Tight).
- **Local storage (US-02):** data survives restarts in a local SQLite file; My Work lists saved
  courses; labeled sample data can be loaded and removed.
- **Courses (US-03):** add, rename, archive and restore courses in My Work. Names are required, at
  most 80 characters and unique among active courses; archiving never deletes anything.
- **Assignments (US-04):** add an assignment with title, course and due date; effort (in hours, stored
  as whole minutes) and notes are optional, and unknown effort is shown as “Not estimated”, never as
  zero. Assignments can be opened and edited; archiving a course keeps its assignments.
- **Deadlines (US-05):** the Overview lists overdue assignments first, then those due today or later,
  each in date order, with the status in words (“Due tomorrow”, “2 days overdue”); selecting an item
  opens its details. Assignments of archived courses are kept but not listed as deadlines.

**Known limitations:** assignments cannot be marked as finished or deleted yet; the Planner is a
placeholder; there is no backup and restore yet. A guided walkthrough is in the
[Sprint 1 demo script](docs/sprints/sprint-1/demo-script.md).

## Contributors

| Name | GitHub | Role | Strengths (Delivery 01) |
|---|---|---|---|
| Sebastiano Druda | [@SebastianoDruda](https://github.com/SebastianoDruda) | Scrum Master, repository administrator, developer | Design, project management and communication |
| Jacob Wieser | [@wieserjac](https://github.com/wieserjac) | Developer | Database and application logic |
| Tom Springer | [@tom-spri](https://github.com/tom-spri) | Developer | Hardware programming and planning |
| Prince Kennedy | to be added | Developer | Frontend and responsive interfaces |
| Mikias Eyob Woldetsadik | to be added | Developer | Database and backend |

### Sprint 1 contributions

From the Git history, pull requests, the board and the Planning record (15 November 2026). Each member
completes their own entry in the [Sprint 1 report](docs/sprints/sprint-1/report.md#8-individual-contributions).

- **Sebastiano Druda** — prepared the Sprint 1 records and facilitated the Sprint Planning; implemented
  US-01 – US-05 with tests, CI and the release preparation, with AI assistance (see below); maintains
  the repository and the GitHub Project.
- **Jacob Wieser** — took part in the Sprint 1 Planning and in accepting the technology stack
  (ADR 0001); further contributions to be added.
- **Tom Springer** — took part in the Sprint 1 Planning and in accepting the technology stack
  (ADR 0001); further contributions to be added.
- **Prince Kennedy**, **Mikias Eyob Woldetsadik** — to be added.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a branch or pull request. Work starts from an
Issue on the Sprint Board, never from a parallel to-do list.

## Previous prototype

The separate repository `SebastianoDruda/weekwise` is an earlier prototype. It is kept unchanged as a
historical reference only. Its `WKW-###` issues and code are **not** part of this backlog or of the
increments delivered here.

## License

No license has been chosen yet. Until the team decides explicitly, all rights are reserved by the
authors.

## AI assistance

An AI assistant (Claude Code) was used at the request of Sebastiano Druda to prepare the repository
scaffolding and the Delivery 02 backlog import, and in Sprint 1 to draft the Sprint records and to
implement the Sprint 1 increment (code, tests, CI and documentation) under his direction. Every commit
made with AI assistance carries a `Co-Authored-By` trailer. Team members follow the course rules on
disclosing AI assistance; AI output never replaces the teammate review required by the Definition of
Done.
