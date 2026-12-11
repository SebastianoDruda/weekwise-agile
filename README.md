<div align="center">

<img src="src/lib/ui/assets/favicon.svg" alt="" width="64" height="64">

# Weekwise

**A calm, local study planner that helps university students turn academic commitments into
manageable work.**

[![Release](https://img.shields.io/badge/release-v1.0.1-b12b38)](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1)
[![CI](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/ci.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/ci.yml)
[![E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/e2e.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/e2e.yml)
[![Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/repository-checks.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/repository-checks.yml)

[Getting started](#getting-started) · [Features](#features) · [Roadmap](docs/product/roadmap.md) ·
[Task board](https://github.com/users/SebastianoDruda/projects/4) · [Contributing](.github/CONTRIBUTING.md)

</div>

![The Weekwise Overview on a laptop: a sidebar with Overview, My Work, Planner and Connect; counts of overdue assignments, assignments due in the next 7 days and open tasks; Suggested next with its reasons and, below it, the overdue or soon-due assignments that have no open task; and the next tasks in order.](docs/images/overview-desktop.png)

Weekwise is a responsive web application that runs entirely on the student's own computer. It keeps
courses, assignments and deadlines in one place and shows, at a glance, what is overdue and what comes
next. It is developed by a five-person team in three Scrum Sprints for the course *Agile Practices and
Processes* (MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027).

> [!NOTE]
> **Current state — Sprint 3 of 3, `v1.0.1` released.** Release [`v0.1.0` *Usable Foundation*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0)
> (15 November 2026) contains navigation, local storage, courses, assignments and the deadline
> overview. Release [`v0.2.2` *Academic Planning*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2)
> (Sprint 2, 19 November – 2 December 2026, 24 of 24 SP) adds tasks and progress, weekly planning
> with overload warnings, priorities and backup; it was published after the Sprint 2 Review
> ([Sprint 2 report](docs/sprints/sprint-2/report.md)). Release
> [`v1.0.0` *Weekwise MVP*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)
> (Sprint 3, 3 – 16 December 2026, 33 of 33 SP, published on 3 December before the Sprint 3 Review)
> adds study invitations, saved opportunities with filters, calendar files and interest matches, an
> explained suggestion and a plan preview ([release notes](docs/releases/v1.0.0.md)). Patch release
> [`v1.0.1`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1) (8 December 2026,
> the evening after the Sprint 3 Review) adds assignment completion, lifecycle deletions, Planner and My Work
> ergonomics, the student-tested US-17 refinements, automatic startup backups, CSP, Windows CI and an
> optional dark mode ([release notes](docs/releases/v1.0.1.md)). Since then, `main` has a theme button
> with a sun and moon icon in place of the switch (PR `#110`) and a keyboard-order fix for editing
> tasks (PR `#109`); neither is released yet ([changelog](CHANGELOG.md#unreleased)).

## Contents

- [About the project](#about-the-project)
- [Features](#features)
- [Getting started](#getting-started)
- [Configuration and data](#configuration-and-data)
- [Development](#development)
- [Architecture and design](#architecture-and-design)
- [Roadmap](#roadmap)
- [How the team works](#how-the-team-works)
- [Documentation](#documentation)
- [Team](#team)
- [Contributing](#contributing)
- [AI assistance](#ai-assistance)
- [License and acknowledgements](#license-and-acknowledgements)

## About the project

Students often follow several courses at once, each with its own assignments and deadlines. Large
assignments are hard to start, remaining work is easy to underestimate, and study time is limited by
other commitments. Weekwise aims to make the next step obvious: what is due, what is late, how the
work fits into the week, and which task to do next and why.

The product follows a few deliberate principles, taken from the
[Product Vision](docs/product/product-vision.md):

- **Local and private.** Data is stored in a single file on the student's computer. There are no
  accounts, no cloud services and no tracking; the app works offline.
- **Honest about what it knows.** An unknown estimate is shown as “Not estimated”, never as zero.
  Rules are explained in plain words, and nothing is presented as artificial intelligence.
- **Calm and accessible.** A restrained interface with one primary action per page, full keyboard
  support, visible focus, readable status labels that never rely on colour alone, and layouts that work
  from 320 px phones to large screens.
- **Safe with data.** Startup never resets saved information, schema changes are versioned migrations,
  and destructive actions ask for confirmation and say exactly what will change.

Out of scope for the first version: student accounts, live messaging, automatic imports from university
systems, and a public directory of people or opportunities.

## Features

### Available in `v0.1.0`

**Navigation.** The Overview, My Work and Planner sections are always one click away: in a sidebar on
large screens, and behind a Menu button that opens an accessible drawer on small screens. A skip link,
visible keyboard focus and explanatory empty states make the app usable without a mouse and without
prior knowledge. *(US-01)*

**Local storage and sample data.** Everything is saved immediately in a local SQLite database and
survives restarts. Students who want to look around first can load a small set of fictional sample
courses and assignments, clearly labelled “Sample”, and remove them again after a confirmation that
lists exactly what will be deleted. *(US-02)*

**Courses.** Courses can be added, renamed, archived and restored. Names are required, limited to 80
characters and unique among active courses; problems are explained next to the field. Archiving never
deletes anything: archived courses keep their assignments and can be restored at any time. An
archived course with no assignments can be permanently deleted after a confirmation. *(US-03)*

**Assignments.** Each assignment has a title, a course and a due date; an effort estimate in hours and
notes are optional. Assignments can be opened, edited and permanently deleted after a confirmation
that lists affected tasks, planned sessions and invitations; every error is listed in a summary at
the top of the form and next to the field concerned, without losing what was typed. *(US-04)*

**Deadlines.** The Overview lists overdue assignments first and then everything due today or later, in
date order. Each item states its status in words — “Due today”, “Due tomorrow”, “2 days overdue” — and
opens its details. *(US-05)*

### New in `v0.2.2` (Sprint 2)

**Tasks.** On an assignment's page, the work can be broken down into tasks with an optional effort
estimate. Tasks can be changed, moved up and down with buttons that keep keyboard focus, and removed
after a confirmation. *(US-06)*

**Progress.** Each task can be marked as done and reopened. The assignment shows “1 of 3 tasks done”,
a progress bar and the estimated remaining effort; My Work shows the progress of every assignment.
*(US-07)*

**Available study time.** The Planner shows one week at a time, one row per day on a shared hour
scale. The student enters the hours they can study for a single day or for the whole week at once; an
empty day means *not set*, `0` means *no study time*, and the two are never confused. Negative values
and more than 24 hours are rejected. *(US-08)*

**Weekly plan.** Clicking a day opens it: open tasks are planned there for a number of hours, on one or
several days. Each planned session can be moved, resized or removed without touching the task; a day
never holds more than 24 planned hours. *(US-09)*

**Overload warnings.** Every day compares its planned work with its available time and says so in
words and numbers — for example “8 h over: 20 h planned, 12 h available.” The week summary names the
overloaded days. Warnings never block or change the plan. *(US-10)*

**Next tasks.** The Overview ranks unfinished tasks by visible rules: overdue assignments first, then
the earliest due date, then the order of tasks within an assignment. Each task says why it is in its
place. *(US-11)*

**Backup and restore.** *Backup and restore* (in the sidebar) downloads all data as one JSON file.
Restoring checks the whole file first, shows what it contains and what will be replaced, and replaces
the data in one step only after confirmation; invalid files never change anything. *(US-12)*

### New in `v1.0.0` (Sprint 3)

**Study invitations.** The new *Connect* section keeps drafts of invitations to study with classmates.
An invitation starts from an assignment (*Invite classmates* on its page, which suggests the topic and
a message) or from any topic. Date, time, place and message are optional and can be edited at any
time; the page shows the exact text classmates will read. Drafts are stored only on this device;
Weekwise never sends anything and asks for no contact details. *(US-13)*

**Sharing an invitation.** *Copy text* puts the invitation on the clipboard, *Share…* opens the
device's own share menu where the browser offers one, and *Open in e-mail app* starts an e-mail with
the text and no recipient. Without these features the text can be selected and copied by hand. The
invitation shows what the student did last — *Draft*, *Copied* or *Passed to your share menu* — and
always says that Weekwise cannot know whether a message was sent or read. *(US-14)*

**Saved opportunities.** *Connect* also keeps a personal list of workshops, internships, events,
scholarships and competitions. Title and category are required; a deadline, a link (only `http` or
`https` addresses are accepted), tags and notes are optional. The list shows each deadline in words,
and opportunities can be edited or deleted after a confirmation. The sample data includes three
fictional opportunities marked “Sample”, removed together with the other sample records. *(US-15)*

**Finding opportunities.** The saved opportunities can be filtered by category, by deadline (next 7 or
30 days, not passed yet, already passed, no deadline) and by tag; the filter is part of the page
address, so it works without JavaScript and can be bookmarked. Each opportunity shows its tags, and a
tag leads to all opportunities with that tag. When nothing matches, the page names the active filters
and offers to clear them. Links open in a new tab without access to Weekwise (`noopener`,
`noreferrer`), and the site's name is shown before the link is followed. *(US-16)*

**Opportunities in your calendar.** An opportunity's page can download a calendar file (`.ics`) with
the opportunity as an all-day entry on its deadline or on another date the student picks. Any
calendar app can open it, with no online account. The file contains no alarm, and the page says
that Weekwise sends no reminders. *(US-19)*

**Matches with your interests.** Under *Saved opportunities* the student can enter a few interests
(for example `ai, career`). Every opportunity is compared with them on this device. A match names
the shared tags (“Matches your interest “ai”.”), and an opportunity without a match says so and why,
including when it has no tags to compare. A summary counts the matches. No recommendation service
is used, and the interests are part of the backup. *(US-20)*

**Explained suggestion.** The Overview suggests one task to do next and says why: how far away the
deadline is, how much estimated work is left, how much that is per day until the deadline, and how
much of it is already planned. Overdue assignments come first, then those due within two days, then
the one that needs the most estimated work per day. Tasks without an estimate are never counted as
zero: the reasons say that their work is unknown, and assignments whose work is entirely unknown
come after those with estimates. The rules are listed under *How this suggestion is made*. The
suggestion is only shown; Weekwise never plans, moves or completes anything on its own. *(US-17)*

**Preview a different plan.** In *Set hours for the week*, *Preview the effect* shows what other
available hours would change, before anything is saved: for each changed day, its status now and
with the new hours ("1 h over" → "Fits"), and the week before and after. *Apply these hours* saves
them; *Cancel* keeps the saved hours and the plan exactly as they were. *(US-18)*

**Undo after archiving.** The confirmation shown after archiving a course offers *Undo*, which
restores the course at once; it is still available under *Archived courses* later. *(#39)*

**Recovery page for database problems.** If the local database cannot be opened (a damaged file, a
locked file, or data saved by a newer Weekwise), every page names the data file and lists what to
do instead of showing a generic error; a newer database is never changed. The server log records
the cause without request data or record contents. *(#40)*

**Edits from two tabs.** If an assignment is saved in another tab after its edit form was opened,
saving does not silently overwrite it: Weekwise lists the fields that differ (saved now and yours)
and asks whether to save anyway or to discard the change. Nothing is lost while deciding. *(#41)*

### New in `v1.0.1` (Sprint 3 patch)

- **Completing and reopening assignments.** An assignment can be marked as done and reopened at any
  time; completed assignments move to a collapsible *Completed* section in My Work and drop out of
  overdue/upcoming counters, *Suggested next*, and planning choices while staying in backups (schema
  version 12 / backup format version 3).
- **Student-tested suggestion refinements (`US-17`, `#88`).** After three external student
  sessions (`P1`–`P3`, see [experiment.md](docs/sprints/sprint-3/experiment.md)), *How this
  suggestion is made* states that only assignments with an open task can be suggested, and the
  card names overdue or soon-due assignments without open tasks, each linked to its page. When time
  is planned, the reasons also say how much estimated work is not planned yet (the ranking and the
  daily amount are unchanged). The Overview counts jump to the lists they count, My Work shows how
  close each open deadline is, and hours can be typed as `2:30` as well as `2.5`.
- **Deletion lifecycle (`#90`).** Assignments can be permanently deleted after a confirmation naming
  their tasks, planned sessions and linked invitations, and empty archived courses can be deleted.
  Overview hides *Add assignment* when every course is archived.
- **My Work & Planner ergonomics.** My Work can filter assignments by course (`?course=`). The Planner
  adds *Copy last week* (copying available hours into the shown week), *Undo* after removing a
  planned session, and downloading the shown week as an `.ics` calendar file.
- **Automatic startup backups & UX hardening (`R-1`–`R-10`).** Every app start saves a JSON backup
  copy in `data/backups/` (keeping the newest 7); dialogs guard unsaved edits across backdrop clicks
  and repeated `Escape` presses; touch controls reach 44 px on coarse pointers; and a formal
  typography scale (`--ww-text-*`) and semantic color tokens govern all screens.
- **Optional dark mode.** A *Dark mode* switch at the bottom of the sidebar (inside the menu on a
  phone); light stays the default and the choice is kept in this browser.

### On `main` since `v1.0.1` (not released yet)

- **Sun and moon theme button (`#110`).** The dark mode switch is now a button in line with the
  other sidebar items: a moon icon with *Dark mode* in the light theme, a sun icon with *Light mode*
  in the dark theme. The theme colours, the saved choice and the behaviour without JavaScript (the
  button is hidden) are unchanged.
- **Keyboard order when changing a task (`#109`).** After *Change* opens a task's editor, Tab moves
  to *Remove* and then into the task's fields, in the same order as they appear on screen.

### Screenshots

The screenshots show the current `main` with the fictional sample data.

![My Work: active assignments with a course filter, due dates, effort, task progress and a deadline status for each (“2 days overdue”, “Due today”, “Due in 5 days”), the overdue one marked with a bar.](docs/images/work-desktop.png)

*My Work: course filtering, task progress, and collapsible Completed assignments.*

![The Planner for one week: each day is a row on a shared hour scale with its planned tasks, its available time and a status such as “Fits” or “1 h over”, below a week summary that names the overloaded day and controls for copying hours or exporting the week calendar (.ics).](docs/images/planner-desktop.png)

*Planner: weekly capacity, planned task bars, overload warnings, and `.ics` calendar export.*

![The Connect section: local study invitation drafts at the top and saved opportunities with category/deadline/tag filters and interest matches below.](docs/images/connect-desktop.png)

*Connect: local study invitation drafts, saved opportunities with URL filters, and exact-tag interest matches.*

![The Overview in the dark theme: dark sidebar and cards, the overdue count on a dark amber card, Suggested next with its reasons, and a sun icon with “Light mode” at the bottom of the sidebar.](docs/images/overview-dark-desktop.png)

*Dark theme: the sun icon with* Light mode *switches back; light stays the default.*

<p align="center">
  <img src="docs/images/overview-mobile.png" alt="The Overview on a phone, with the counts and Suggested next stacked in a single column." width="280">
  &nbsp;&nbsp;
  <img src="docs/images/navigation-mobile.png" alt="The navigation drawer open on a phone, showing Overview, My Work, Planner, Connect, the Dark mode button with a moon icon, and Backup and restore." width="280">
</p>

### Known limitations

- An assignment marked as done leaves the deadlines, suggestions and Planner; it stays in My Work
  under *Completed* and can be reopened. Assignments and empty archived courses can be deleted
  after a confirmation.
- Available time is entered week by week; there is no recurring weekly template yet.
- Planned sessions have a day and a duration, not a clock time.
- Restoring a backup replaces all data; merging two sets of data is not supported.
- Invitations are never sent by Weekwise: the student copies or shares the text, and nothing confirms
  that a classmate received it.
- Interests match a tag only when the words are the same; there are no synonyms.
- A calendar file has no reminder, and an imported entry does not follow later edits of the
  opportunity until the file is downloaded and imported again.
- External student evaluation (`US-17` & full MVP) is a small qualitative sample (`3 of 3–5`
  sessions completed: `P1`–`P3` on 8 December 2026, `n = 3`); the `US-17` Learning Card decision
  `Tune` was confirmed at the Sprint 3 Review on 8 December.

## Getting started

### Prerequisites

- **Node.js 24** and npm. The version is pinned in [`.nvmrc`](.nvmrc); with
  [nvm](https://github.com/nvm-sh/nvm), run `nvm use` in the project folder.
- Git, and a terminal on macOS, Linux or Windows.

No database server, account or internet connection is needed to run the app.

### Install and run

```sh
git clone https://github.com/SebastianoDruda/weekwise-agile.git
cd weekwise-agile
npm ci          # installs the exact dependency versions from package-lock.json
npm run demo    # builds the app and starts it
```

To run exactly the latest release instead of the newest `main`, check out its tag first:
`git checkout v1.0.1`.

Open **<http://localhost:3000>**. Stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd>; your data stays in
`data/weekwise.db` and is there again at the next start.

For development with live reload, use `npm run dev` instead and open <http://localhost:5173>.

> [!TIP]
> Keep the repository in a normal local folder such as `~/Developer/weekwise-agile`. Folders synced by
> iCloud Drive, OneDrive or Dropbox create duplicate files (for example `index 2.ts`) that confuse the
> tools and can damage the Git repository.

### First steps

1. Open **My Work** and choose **Load sample data** to explore with fictional records, or add your first
   course with **Add course**.
2. Choose **Add assignment**, enter a title, pick the course and set the due date.
3. On the assignment's page, add a few **tasks**.
4. In the **Planner**, enter your available hours for the week, then plan tasks on its days and watch
   for overload warnings.
5. Go back to the **Overview** to see the suggested next task with its reasons, your next tasks and
   your upcoming or overdue deadlines.
6. In **Connect**, draft an invitation to study with classmates, save opportunities such as events or
   internships, and enter a few interests to see which opportunities match them.
7. Save a backup now and then under **Backup and restore**.

Guided walkthroughs for the Sprint Reviews: [Sprint 1 demo script](docs/sprints/sprint-1/demo-script.md)
· [Sprint 2 demo script](docs/sprints/sprint-2/demo-script.md) ·
[Sprint 3 demo script](docs/sprints/sprint-3/demo-script.md).

## Configuration and data

Weekwise works without any configuration. The following environment variables change its defaults:

| Variable | Default | Effect |
|---|---|---|
| `PORT` | `3000` | Port of the production server (`npm start`, `npm run demo`). |
| `HOST` | `127.0.0.1` | Network interface. The default keeps the app reachable from this computer only. |
| `WEEKWISE_DB_PATH` | `data/weekwise.db` | Location of the SQLite database file. |
| `ORIGIN` | derived from the request | Public address, only needed behind a proxy. |

Example: `PORT=4000 npm start`.

**Where the data lives.** All records are stored in one SQLite file, `data/weekwise.db`, created on
first launch in the folder from which the app is started. The `data/` folder is excluded from Git, so
personal information is never committed. Schema changes are applied automatically as versioned,
transactional migrations; a database created by a newer version of Weekwise is refused rather than
modified. Release `v1.0.0` uses schema version 11 (backup format version 2); release `v1.0.1`
(PR `#93`) upgrades the database to **schema version 12** (`assignments.completed_at`) and
**backup format version 3** while continuing to restore version 1 and 2 backup files. Earlier
releases (`v0.1.0`, `v0.2.2`, `v1.0.0`) refuse to open a schema version 12 database, so try new
versions with a separate `WEEKWISE_DB_PATH` (see below) if you want to keep an older database intact.

**Backups and moving data.** *Backup and restore* downloads a JSON file with every record
([format: ADR 0004](docs/architecture/adr/0004-backup-format.md)). Keep backups outside the project
folder; uploads larger than 5 MB are refused. In addition, every start of the app writes an automatic
copy to `data/backups/` and keeps the newest 7; any of them can be restored the same way. To move
your data to another machine, either export and restore a backup file, or stop Weekwise completely and
copy `data/weekwise.db` together with its `-wal` and `-shm` files.

**Starting over.** Stop the app and delete `data/weekwise.db` together with the `-wal` and `-shm` files
next to it; this removes all your records. Sample data alone can be removed from within the app (My
Work → *Remove sample data…*). To try Weekwise without touching your data, for example for a demo, start
it with a separate file instead: `WEEKWISE_DB_PATH=data/demo.db npm start`.

**Security.** While it listens on `127.0.0.1`, the server only accepts requests addressed to
`localhost`, `127.0.0.1` or `[::1]`, which protects against DNS-rebinding attacks from malicious web
pages; SvelteKit's cross-site request forgery protection stays enabled, and `vite.config.ts` applies
a strict Content Security Policy (`script-src 'self'` with per-request nonce in `src/app.html`,
`object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`).

## Development

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server with live reload on port 5173. |
| `npm run demo` | Production build and start, as used for demonstrations. |
| `npm run build` / `npm start` | The two steps of `demo`, separately. |
| `npm run check` | Svelte and TypeScript type checks. |
| `npm run lint` | Prettier formatting check and ESLint (`npm run format` fixes formatting). |
| `npm run test:unit` | Unit tests of the domain rules (Vitest). |
| `npm run test:integration` | Integration tests against real SQLite files (Vitest). |
| `npm run test:e2e` | Builds the app and runs browser tests and accessibility scans (Playwright). Run `npx playwright install chromium` once beforehand. |
| `npm test` | Unit, integration and end-to-end tests in sequence. |

### Testing strategy

The tests follow the layers of the application. **Unit tests** (**210** tests across 21 files) cover
the pure domain rules — validation, calendar dates, effort, deadline status and ordering, weeks,
availability, planning limits, overload, priorities, explained suggestions, study invitations, saved
opportunities, calendar export, interest matching and backup validation — including leap years, year
ends and daylight-saving changes. **Integration tests** (**113** tests across 15 files) run every
storage operation against real SQLite files and check constraints, transactions, restarts, automatic
backups, upgrade migrations and a seeded realistic workload (`100` courses, `1,000` assignments,
`5,000` tasks) with `EXPLAIN QUERY PLAN` index checks. **End-to-end tests** (**19** Playwright test
files) drive the production build in Chromium on a desktop and a phone viewport, starting from empty
databases (restore tests have a server of their own, because restoring replaces all data), and cover
each story's acceptance criteria, keyboard navigation including a full keyboard-only student journey
(`tests/e2e/keyboard-journey.e2e.ts`), unsaved-edit modal protection, coarse-pointer tap targets, the
navigation drawer, behaviour without JavaScript and the absence of horizontal scrolling at 320 px.
Every page and key dialog state is also scanned with
[axe](https://github.com/dequelabs/axe-core) against WCAG 2.2 A/AA rules, and the five main pages are
scanned again in the dark theme (`tests/e2e/theme.e2e.ts`). Automated checks find only
part of all accessibility problems; manual keyboard and screen-reader checks complement them.

### Continuous integration

Three GitHub Actions workflows run on every pull request and on `main`: **Repository checks**
(Markdown, links, YAML), **CI** (type checks, lint, `npm audit`, unit and integration tests and build
on Ubuntu plus **`Tests on Windows`**) and **E2E** (fail-fast type/lint gate followed by Playwright
browser journeys and accessibility). Dependabot checks npm dependencies weekly. A fourth workflow,
**Release**, runs when a version tag is pushed: it checks out history (`fetch-depth: 0`), verifies
that the tagged commit is an ancestor of `origin/main`, repeats every check on it and publishes the
GitHub Release from `docs/releases/<version>.md`. Guard jobs make sure that no workflow can report
success for checks that do not exist.

## Architecture and design

Weekwise is a **modular monolith**: one SvelteKit application in strict TypeScript, served by
Node.js 24, with one SQLite database file accessed through Node's built-in `node:sqlite` module.
There is no separate API server, no client-side state library and no external service. Pages are
rendered on the server and enhanced in the browser when JavaScript is available. The choice and its
alternatives are recorded in [ADR 0001](docs/architecture/adr/0001-technology-stack.md); the full
details are in the [architecture notes](docs/architecture/README.md).

### Tech stack

| Area | Technology |
|---|---|
| Runtime | Node.js 24 (pinned in `.nvmrc`), production server through `@sveltejs/adapter-node` |
| Framework | SvelteKit 3 with Svelte 5, server-side rendering and form actions |
| Language | TypeScript 6 in strict mode, checked with `svelte-check` |
| Database | SQLite through `node:sqlite`: one file, WAL journal, foreign keys on, versioned migrations |
| Interface | Plain CSS on design tokens (`tokens.css`), light and dark theme, Inter Tight typeface, Lucide icons |
| Build | Vite 8 |
| Tests | Vitest 5 (unit and SQLite integration), Playwright with axe-core (browser journeys and accessibility) |
| Code quality | ESLint 10 with layer import rules, Prettier 3, markdownlint, yamllint, lychee link checks |
| Automation | GitHub Actions on Ubuntu and Windows, release workflow on version tags, Dependabot |

### Layers

The code in `src/lib` is split into three layers with one-way dependencies, recorded in
[ADR 0002](docs/architecture/adr/0002-code-organisation.md) and enforced by ESLint:

```mermaid
flowchart LR
  routes["src/routes<br/>pages, form actions,<br/>file downloads"]
  ui["src/lib/ui<br/>components, tokens,<br/>browser helpers"]
  server["src/lib/server<br/>SQLite access,<br/>use cases, migrations"]
  domain["src/lib/domain<br/>pure rules and types"]
  db[("data/weekwise.db<br/>SQLite")]
  routes --> ui
  routes --> server
  ui --> domain
  server --> domain
  server --> db
```

| Layer | Responsibility | May import |
|---|---|---|
| `src/lib/domain/` | Pure business rules and types: validation, dates and weeks, effort, deadline status, progress, availability, planning limits, workload, priorities, explained suggestions, invitations, opportunities, interests, `.ics` export and the backup format. No framework, browser or database code. | nothing outside `domain/` |
| `src/lib/server/` | The SQLite connection, migrations, data access and server-side use cases for every section, sample data, backup and restore, startup backups. Never sent to the browser (enforced by SvelteKit). | `domain/` |
| `src/lib/ui/` | Everything that renders or runs in the browser: components, design tokens, assets, navigation, notices, dialogs, theme and form enhancement. | `domain/` |
| `src/routes/` | Pages, form actions and download endpoints that connect the layers. | all of the above |

Because the domain rules are shared, every screen derives the same result from the same data, and the
rules are unit tested without a browser or a database.

### Code structure

```text
weekwise-agile/
├── src/
│   ├── routes/                       Pages and form actions, one folder per app section
│   │   ├── +layout.svelte            App shell: skip link, sidebar, menu drawer, theme button
│   │   ├── +page.*                   Overview (/): counts, suggested next task, next tasks, deadlines
│   │   ├── work/                     My Work: courses, assignments, tasks, removals, sample data
│   │   ├── planner/                  Week timeline, availability, planned sessions, week .ics file
│   │   ├── connect/                  Study invitations, saved opportunities, interests, .ics files
│   │   └── backup/                   Backup download and restore
│   ├── lib/
│   │   ├── domain/                   Pure rules and types, with unit tests (*.test.ts)
│   │   │   ├── shared/               Dates, weeks, effort, text, shared types
│   │   │   ├── work/                 Courses, assignments, deadlines, tasks, progress
│   │   │   ├── planner/              Availability, planning, workload, priorities, suggestion
│   │   │   ├── connect/              Invitations, opportunities, interests, calendar export
│   │   │   └── backup/               Backup file format and validation
│   │   ├── server/                   SQLite access, with integration tests (*.integration.test.ts)
│   │   │   ├── shared/               Connection, migrations, recovery errors, route parameters
│   │   │   ├── work/                 Courses, assignments, tasks, sample data
│   │   │   ├── planner/              Availability, planned sessions, suggestions
│   │   │   ├── connect/              Invitations, opportunities, interests
│   │   │   └── backup/               Export, restore and the automatic startup backup
│   │   └── ui/
│   │       ├── components/           forms/, layout/ (header, dialog, theme button), status/
│   │       ├── styles/tokens.css     Design tokens for the light and the dark theme
│   │       ├── assets/               Logo
│   │       └── *.ts                  Navigation, notices, dialogs, theme, form enhancement
│   ├── app.html · app.css            HTML template (CSP nonce, theme before first paint), global styles
│   └── hooks.server.ts               Opens the database, runs migrations and the startup backup
├── tests/e2e/                        Playwright journeys, keyboard journey, axe scans, test server
├── scripts/start.js                  Production server start (HOST, PORT, ORIGIN)
├── docs/                             Product, way of working, Sprint records, architecture, design, releases
├── .github/                          Workflows, issue forms, pull request template, contributing guide
└── data/                             Local database and backups, created at first start (not in Git)
```

The same section names (`work`, `planner`, `connect`, `backup`) are used in the routes and inside
every layer, so the code for one part of the app sits in the same place at every level; code used by
more than one section lives in `shared/`
([ADR 0005](docs/architecture/adr/0005-feature-folders-inside-layers.md)). Imports use the `#lib/...`
alias with the file extension. The [repository map](docs/architecture/README.md#repository-map) lists
the placement rules, and the [documentation index](docs/README.md) explains the `docs/` folder.

**Pages and endpoints**

| Address | Purpose |
|---|---|
| `/` | Overview: counts, *Suggested next* with its reasons, next tasks, deadlines |
| `/work` | My Work: courses, assignments (filter `?course=`), completed assignments, sample data |
| `/work/assignments/new`, `/work/assignments/[id]` (`/edit`, `/remove`) | Create, view, edit and delete an assignment; its tasks and progress |
| `/work/assignments/[id]/tasks/[taskId]/remove`, `/work/courses/[id]/remove` | Confirmation pages for deleting a task or an empty archived course |
| `/planner` (`?week=`) | Week timeline, available hours, planned sessions, plan preview |
| `/planner/sessions/[id]` | Change the day or length of a planned session, or remove it |
| `/planner/calendar` | Download the shown week as an `.ics` calendar file |
| `/connect`, `/connect/invitations/…`, `/connect/opportunities/…` | Study invitations, saved opportunities with filters, interests |
| `/connect/opportunities/[id]/calendar` | Download an opportunity as an all-day `.ics` entry |
| `/backup`, `/backup/download` | Restore a backup file; download all data as JSON |

### Database structure

All data lives in one SQLite file (`data/weekwise.db`, configurable with `WEEKWISE_DB_PATH`). The
connection turns on foreign keys, uses the WAL journal and waits up to 5 s for a locked file.

```mermaid
erDiagram
  courses ||--o{ assignments : "has"
  assignments ||--o{ tasks : "is split into"
  tasks ||--o{ planned_sessions : "is planned in"
  assignments |o--o{ invitations : "can start"

  courses {
    INTEGER id PK
    TEXT name "not blank, unique among active courses"
    TEXT archived_at "NULL while active"
    INTEGER is_sample "0 or 1"
  }
  assignments {
    INTEGER id PK
    INTEGER course_id FK "ON DELETE RESTRICT"
    TEXT title "1-120 characters"
    TEXT due_date "YYYY-MM-DD"
    INTEGER effort_minutes "NULL = not estimated"
    TEXT notes "up to 1000 characters"
    TEXT completed_at "NULL while open"
    INTEGER is_sample "0 or 1"
  }
  tasks {
    INTEGER id PK
    INTEGER assignment_id FK "ON DELETE CASCADE"
    TEXT title "1-120 characters"
    INTEGER position "order within the assignment"
    INTEGER effort_minutes "NULL = not estimated"
    TEXT completed_at "NULL while open"
    INTEGER is_sample "0 or 1"
  }
  planned_sessions {
    INTEGER id PK
    INTEGER task_id FK "ON DELETE CASCADE"
    TEXT date "YYYY-MM-DD"
    INTEGER minutes "1-1440"
  }
  availability {
    TEXT date PK "YYYY-MM-DD"
    INTEGER minutes "0-1440, no row = not set"
  }
  invitations {
    INTEGER id PK
    INTEGER assignment_id FK "optional, ON DELETE SET NULL"
    TEXT topic "1-120 characters"
    TEXT date "optional"
    TEXT time "HH:MM, needs a date"
    TEXT place
    TEXT message
    TEXT copied_at
    TEXT shared_at
  }
  opportunities {
    INTEGER id PK
    TEXT title "1-120 characters"
    TEXT category "workshop, internship, event, ..."
    TEXT deadline "optional YYYY-MM-DD"
    TEXT link "empty or http(s), up to 500"
    TEXT tags "lower case, comma separated"
    TEXT notes
    INTEGER is_sample "0 or 1"
  }
  interests {
    TEXT tag PK "1-30 characters, lower case"
    INTEGER position
  }
```

| Table | Holds | Indexes |
|---|---|---|
| `courses` | Courses, archived or active | Unique `lower(trim(name))` among active courses |
| `assignments` | Assignments with due date, effort estimate and completion | `due_date`, `course_id` |
| `tasks` | Ordered tasks of an assignment, with estimate and completion | `(assignment_id, position)` |
| `planned_sessions` | A task planned on a date for a number of minutes | `date`, `task_id` |
| `availability` | Minutes available for studying on a date | Primary key `date` |
| `invitations` | Study invitation drafts and what was done with them | `assignment_id` |
| `opportunities` | Saved workshops, internships, events, scholarships, competitions | `deadline` |
| `interests` | The student's interests, compared with opportunity tags | Primary key `tag` |

Courses, assignments, tasks and opportunities also have `created_at` and `updated_at`. Dates are
stored without time or time zone, so a deadline never shifts by a day; effort is stored in whole
minutes, so workload sums are exact. The application validates every rule first and explains
problems next to the field; the `CHECK` constraints and foreign keys above are a second line of
defence. Schema changes are append-only, numbered migrations tracked with `PRAGMA user_version` and
applied in one transaction each (`src/lib/server/shared/migrations.ts`, currently **version 12**); a
database from a newer version is refused, never changed. Backups are JSON files in **format
version 3** ([ADR 0004](docs/architecture/adr/0004-backup-format.md)); the weekly planning model is
recorded in [ADR 0003](docs/architecture/adr/0003-weekly-planning-model.md).

### Request flow

1. A page's `+page.server.ts` load function reads data through `src/lib/server/` and returns plain
   objects.
2. The page renders them with components from `src/lib/ui/`.
3. A form posts to a form action, which validates the input with `src/lib/domain/`, writes inside a
   transaction and redirects (Post/Redirect/Get), so refreshing a page never repeats a change.
4. With JavaScript, `enhanceWithFocus` (`src/lib/ui/forms.ts`) submits without a page reload, prevents
   double submissions and moves focus to the first error; without JavaScript the same form still
   works.

### Design system

The interface follows the [Weekwise design system](docs/design/README.md): a light palette, with an
optional dark theme that maps every colour token, and semantic tint/status tokens in which the brand
red `#B12B38` is reserved for primary actions and the current navigation item; the Inter Tight
typeface, bundled with the app without external requests; a token-based type scale (`--ww-text-xs`
through `--ww-text-3xl`); a 4 px spacing scale; 44 px controls (extended to small controls on coarse
pointers); and unsaved-edit confirmation in modal dialogs. Deviations from the design system are
recorded there. The [best-practices review](docs/architecture/best-practices-review.md) checks the
implementation against 100 HCI and architecture practices, and its
[continuation](docs/architecture/best-practices-review-101-300.md) against 200 more.

## Roadmap

| Release | Sprint | Focus | Status |
|---|---|---|---|
| [`v0.1.0` Usable Foundation](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0) | Sprint 1, 11–18 Nov 2026 | Navigation, storage, courses, assignments, deadlines (US-01 – US-05, 16 SP) | Released 15 Nov 2026; Sprint 1 closed 23 Nov 2026 |
| [`v0.2.2` Academic Planning](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) | Sprint 2, 19 Nov – 2 Dec 2026 | Task breakdown and progress, weekly availability and planning, overload warnings, priorities, backup (US-06 – US-12, 24 SP) | 24 of 24 SP Done (#58 – #64); released after the Sprint 2 Review; Sprint 2 closed |
| [`v1.0.0` Weekwise MVP](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) | Sprint 3, 3–16 Dec 2026 | Study invitations, saved opportunities, explained suggestions, plan preview, calendar files, interest matches (US-13 – US-20, #39 – #42, 33 SP) | 33 of 33 SP Done (#80); released 3 Dec 2026 before the Sprint 3 Review |
| [`v1.0.1` Weekwise MVP patch](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1) | Sprint 3, 3–16 Dec 2026 | Assignment completion, deletions, Planner and My Work ergonomics, US-17 refinements from the student experiment, startup backups, CSP, dark mode (#87, #89, #90, #93, #96 – #98) | Released 8 Dec 2026, after the Sprint 3 Review the same day |

Only the current Sprint is agreed at its Planning; later Sprints are forecasts and change with what the
team learns. The [roadmap timeline](docs/product/roadmap.md) shows the dates, and the detailed scope of
each release is in its [release plan](docs/product/release-plans/).

## How the team works

Weekwise is developed with Scrum in three two-week Sprints. The live Product Backlog and the Sprint
Board are the [GitHub Project](https://github.com/users/SebastianoDruda/projects/4); every story is an
Issue with acceptance criteria, an estimate in story points and a link to its epic. Each Sprint starts
with a Planning that fixes the Sprint Goal and selection, and ends with a Sprint Review, a Retrospective
and one release. A story counts as Done only when it meets the
[Definition of Done](docs/agile/definition-of-done.md): acceptance criteria verified in the running
app, automated tests, green checks, a teammate review, accessibility and responsiveness checked, data
safety and up-to-date documentation.

The records of each Sprint — Sprint Backlog, meeting log, demo script and report — are kept in
[`docs/sprints/`](docs/sprints/README.md); Sprint Goals and Planning outcomes in
[`docs/agile/sprint-goals.md`](docs/agile/sprint-goals.md); Reviews, Retrospectives and research with
students in [`docs/agile/reviews-and-retrospectives.md`](docs/agile/reviews-and-retrospectives.md).

## Documentation

- **Product:** [Product Vision](docs/product/product-vision.md) ·
  [Product Backlog baseline and refinement log](docs/product/backlog-baseline.md) ·
  [roadmap](docs/product/roadmap.md) · [release plans](docs/product/release-plans/)
- **Process:** [team agreements](docs/agile/team-agreements.md) ·
  [Definition of Done](docs/agile/definition-of-done.md) ·
  [backlog and board guide](docs/agile/backlog-management.md) ·
  [release process](docs/agile/release-process.md)
- **Sprints:** [Sprint records](docs/sprints/README.md) · [Sprint Goals](docs/agile/sprint-goals.md) ·
  [Reviews and Retrospectives](docs/agile/reviews-and-retrospectives.md)
- **Index of all documentation:** [docs/README.md](docs/README.md)
- **Engineering:** [architecture notes](docs/architecture/README.md) ·
  [decision records](docs/architecture/adr/README.md) ·
  [best-practices review](docs/architecture/best-practices-review.md) ·
  [review 101–300](docs/architecture/best-practices-review-101-300.md) ·
  [design notes](docs/design/README.md)
- **Releases:** [release notes](docs/releases/) · [changelog](CHANGELOG.md)
- **Course deliveries:** [original PDFs](docs/deliveries/README.md)

## Team

Weekwise is built by team *5Guys*:

| Member | GitHub | Role | Background |
|---|---|---|---|
| Sebastiano Druda | [@SebastianoDruda](https://github.com/SebastianoDruda) | Scrum Master, repository administrator, developer | Design, project management and communication |
| Jacob Wieser | [@wieserjac](https://github.com/wieserjac) | Developer | Database and application logic |
| Tom Springer | [@tom-spri](https://github.com/tom-spri) | Developer | Hardware programming and planning |
| Prince Kennedy | — | Developer | Frontend and responsive interfaces |
| Mikias Eyob Woldetsadik | — | Developer | Database and backend |

The Product Owner is Usman Rafiq, the course professor. What each member contributed in a
Sprint is recorded in that Sprint's report: [Sprint 1](docs/sprints/sprint-1/report.md#8-individual-contributions) ·
[Sprint 2](docs/sprints/sprint-2/report.md#8-individual-contributions) ·
[Sprint 3](docs/sprints/sprint-3/report.md#8-individual-contributions). Shared product testing (all
five members tested the Sprint 2 increment, see the
[post-merge record](docs/sprints/sprint-2/closure.md#1-post-merge-check-and-team-testing-of-the-increment))
is recorded separately from code authorship and peer review. The commit
history, pull requests and reviews on GitHub are the primary evidence.

## Contributing

Contributions follow the process in [CONTRIBUTING.md](.github/CONTRIBUTING.md): work starts from an Issue on
the board, happens on a short-lived branch, and reaches `main` through a reviewed pull request with
green checks. Bugs, stories and research questions are proposed through the
[issue forms](https://github.com/SebastianoDruda/weekwise-agile/issues/new/choose).

## AI assistance

At the request of Sebastiano Druda, an AI assistant (Claude Code, Anthropic) prepared the repository
scaffolding and, in Sprints 1 to 3, drafted Sprint records and implemented increments — code, tests,
refactoring, debugging, continuous integration, post-`v1.0.0` `revisions` hardening and technical
documentation — under the Scrum Master's direction. In Sprint 3 the core increment was implemented in
a shared Claude Code session with Tom Springer and Jacob Wieser, who are co-authors of its commits;
Tom Springer reviewed and approved it. In Sprints 2 and 3, Tom Springer used Google Antigravity
(Gemini) for repository QA, cross-platform verification, Sprint 3 closure and Lab #06 documentation,
PR `#90` lifecycle follow-ups, `R-2`/`R-9` implementation, Windows verification (backup restore and
live CSP checks) and documentation synchronization; the team also used ChatGPT (OpenAI) for academic
report structure and Delivery 05 PDF LaTeX formatting
([Sprint 3 report, section 10](docs/sprints/sprint-3/report.md#10-acknowledgement-of-ai-use)). Product
priorities, requirements, UX decisions, acceptance criteria and verification remain human
responsibilities. Weekwise itself does not use a generative AI model: its scheduling, workload and
priority rules are deterministic. Commits carry no AI co-author trailer: the `Co-Authored-By`
trailers of the commits made with AI assistance up to 23 November 2026 were removed from the history
on 11 December 2026, and this section is the disclosure. AI output never replaces the teammate review required by the Definition of Done.

## License and acknowledgements

Copyright © 2026 Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy and Mikias Eyob
Woldetsadik (team 5Guys).

Weekwise is **source-available for noncommercial use** under the
[PolyForm Noncommercial License 1.0.0](LICENSE)
([official text](https://polyformproject.org/licenses/noncommercial/1.0.0)). In short, and without
replacing the license text:

| You may | You may not |
|---|---|
| Use, study, run and change Weekwise for personal study, teaching, research and other noncommercial purposes | Use it, or software based on it, for a commercial purpose: selling it, offering it as a paid service, or using it in a business for profit |
| Share copies and changed versions, if they keep the license and the `Required Notice` lines in [LICENSE](LICENSE) | Remove the copyright notice or present the work as your own |
| Use it in schools, universities, public research bodies, charities and other noncommercial organizations | Hold the authors liable: the software is provided as is, without any warranty |

For any commercial use, contact the authors for a separate license. Because commercial use is
excluded, this is a *source-available* license, not an open-source license in the sense of the Open
Source Initiative; the team chose it instead of MIT, which would allow commercial use.

Weekwise uses the [Inter Tight](https://github.com/rsms/inter) typeface (SIL Open Font License 1.1) and
icons from [Lucide](https://lucide.dev) (ISC License). It was created for the course *Agile Practices and
Processes* at the Free University of Bozen-Bolzano. An earlier, separate prototype repository
(`SebastianoDruda/weekwise`) was retired and deleted on 16 November 2026; none of its code or issues
are part of this project.
