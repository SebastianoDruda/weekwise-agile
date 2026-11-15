# Weekwise — Agile Practices and Processes

University project for planning academic work and lightweight student collaboration, developed
iteratively across three Scrum Sprints.

> **Status: Sprint 1 in progress (11–25 November 2026).** No application code has been merged yet.
> Everything below describes the *proposed* product and the team's working setup, not implemented
> features. This README will describe what actually works as soon as something does.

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

## Release roadmap (forecast)

| Release | Sprint | Proposed Sprint Goal | Stories | Story Points |
|---|---|---|---|---:|
| `v0.1.0` — Usable Foundation | Sprint 1 | Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface. | US-01 – US-05 | 16 (proposal) |
| `v0.2.2` — Academic Planning | Sprint 2 | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12 | 24 (forecast) |
| `v1.0.0` — Weekwise MVP | Sprint 3 | Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task. | US-13 – US-17 (+ US-18 candidate) | 16 (+5) |

Only the current Sprint's Goal and selection are agreed, during its Sprint Planning. Sprint 2 and 3 are
forecasts. US-19 and US-20 stay in the Product Backlog as optional items. No release has been published.

## Where things live

| What | Where |
|---|---|
| Live Product Backlog (single source of truth) | [GitHub Project — Weekwise \| Agile Development](https://github.com/users/SebastianoDruda/projects/4) and [Issues](https://github.com/SebastianoDruda/weekwise-agile/issues) |
| Product Vision (living document) | [docs/product/product-vision.md](docs/product/product-vision.md) |
| Backlog baseline as delivered (snapshot) | [docs/product/backlog-baseline.md](docs/product/backlog-baseline.md) |
| Release plans | [docs/plans/](docs/plans/) |
| Team agreements, Definition of Done, Sprint Goals | [docs/agile/](docs/agile/) |
| Sprint records (Sprint Backlog, meeting log, report) | [docs/sprints/](docs/sprints/README.md) |
| Architecture notes and decisions | [docs/architecture/](docs/architecture/README.md) |
| Original course deliveries (PDF) | [docs/deliveries/](docs/deliveries/README.md) |

## Course and team

| | |
|---|---|
| Course | Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027 |
| Team | **5Guys** — Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik |
| Administrator | Sebastiano Druda (project role; Scrum accountabilities are agreed by the team, see [team agreements](docs/agile/team-agreements.md)) |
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
npm run build
npm start           # http://127.0.0.1:3000 (only reachable from this computer)
```

`HOST` and `PORT` environment variables change the address, for example `PORT=4000 npm start`.

### Checks and tests

| Command | What it does |
|---|---|
| `npm run check` | Svelte and TypeScript type checks |
| `npm run lint` | Prettier formatting check and ESLint |
| `npm run format` | Formats the code with Prettier |
| `npm run test:unit` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end and accessibility tests (Playwright) on desktop and mobile viewports; run `npx playwright install chromium` once beforehand |
| `npm test` | Unit and end-to-end tests |

The same checks run in CI on every pull request (see [release process](docs/agile/release-process.md#ci-workflows-status)).

### What works today

- **Navigation (US-01):** Overview, My Work and Planner sections with a responsive header, skip link,
  visible keyboard focus and explanatory empty states. Nothing can be saved yet.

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

The initial repository scaffolding (folder structure, templates, workflow drafts and the import of the
Delivery 02 backlog into Issues) was prepared with an AI assistant (Claude Code) at the Administrator's
request. Commits made with AI assistance carry a `Co-Authored-By` trailer. Team members follow the
course rules on disclosing AI assistance; AI output never replaces a required human review.
