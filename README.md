<div align="center">

<img src="src/lib/ui/assets/favicon.svg" alt="" width="64" height="64">

# Weekwise

**A calm study planner that runs on your own computer and helps university students turn their
courses and deadlines into work they can manage.**

[![Release](https://img.shields.io/github/v/release/SebastianoDruda/weekwise-agile?color=blue)](https://github.com/SebastianoDruda/weekwise-agile/releases/latest)
[![CI](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/ci.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/ci.yml)
[![E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/e2e.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/e2e.yml)
[![Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/repository-checks.yml/badge.svg)](https://github.com/SebastianoDruda/weekwise-agile/actions/workflows/repository-checks.yml)

[Getting started](#getting-started) · [Features](#features) · [Roadmap](docs/product/roadmap.md) ·
[Task board](https://github.com/users/SebastianoDruda/projects/4) · [Contributing](.github/CONTRIBUTING.md)

</div>

![The Weekwise Overview on a laptop: a sidebar with Overview, My Work, Planner and Connect; counts of overdue assignments, assignments due in the next 7 days and open tasks; Suggested next with its reasons and, below it, the overdue or soon-due assignments that have no open task; and the next tasks in order.](docs/images/overview-desktop.png)

Weekwise is a web app that runs entirely on the student's own computer, on a laptop or a phone screen.
It keeps courses, assignments and deadlines in one place and shows at a glance what is overdue and what
comes next. A team of five built it in three Scrum Sprints for the course *Agile Practices and Processes*
(MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027).

> [!NOTE]
> **Current state: Sprint 3 of 3, latest release `v1.0.1`.**
>
> - [`v0.1.0` *Usable Foundation*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0)
>   (15 November 2026): navigation, local storage, courses, assignments and the deadline overview.
> - [`v0.2.2` *Academic Planning*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2)
>   (Sprint 2, 24 of 24 SP, released after the Sprint 2 Review): tasks and progress, weekly planning with
>   overload warnings, priorities and backups ([Sprint 2 report](docs/sprints/sprint-2/report.md)).
> - [`v1.0.0` *Weekwise MVP*](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)
>   (Sprint 3, 33 of 33 SP, released on 3 December before the Sprint 3 Review): study invitations, saved
>   opportunities with filters, calendar files, interest matches, an explained suggestion and a plan
>   preview ([release notes](docs/releases/v1.0.0.md)).
> - [`v1.0.1`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1) (8 December 2026,
>   the evening after the Sprint 3 Review): finishing assignments, deleting assignments and courses,
>   Planner and My Work improvements, the US-17 changes tested with students, automatic backups at
>   startup, a Content Security Policy, tests on Windows and an optional dark mode
>   ([release notes](docs/releases/v1.0.1.md)).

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
assignments are hard to start, the work left is easy to underestimate, and study time is limited by other
commitments. Weekwise makes the next step clear: what is due, what is late, how the work fits into the
week, and which task to do next, and why.

The app follows a few principles from the [Product Vision](docs/product/product-vision.md):

- **Local and private.** The data is kept in one file on the student's computer. There are no accounts,
  no cloud services and no tracking, and the app works offline.
- **Honest about what it knows.** An unknown estimate is shown as “Not estimated”, never as zero. Rules
  are explained in plain words, and nothing is presented as artificial intelligence.
- **Calm and accessible.** A simple interface with one main action per page, full keyboard support, a
  visible focus, status labels that never rely on colour alone, and layouts that work from 320 px phones
  to large screens.
- **Careful with data.** Starting the app never resets saved data, the database changes only through
  numbered migrations, and anything that deletes data asks first and says exactly what will change.

Not part of the first version: student accounts, live messaging, automatic imports from university
systems, and a public directory of people or opportunities.

## Features

### Available in `v0.1.0`

**Navigation.** Overview, My Work and Planner are always one click away: in a sidebar on large screens,
and behind a Menu button that opens an accessible drawer on small screens. A skip link, a visible
keyboard focus and empty states that say what to do make the app usable without a mouse and without
prior knowledge. *(US-01)*

**Local storage and sample data.** Everything is saved at once in a local SQLite database and survives a
restart. To look around first, students can load a few made-up courses and assignments, clearly labelled
“Sample”, and remove them again after a confirmation that lists exactly what will be deleted. *(US-02)*

**Courses.** Courses can be added, renamed, archived and restored. A name is required, has at most 80
characters and must be unique among active courses; problems are explained next to the field. Archiving
never deletes anything: an archived course keeps its assignments and can be restored at any time. An
archived course without assignments can be deleted for good after a confirmation. *(US-03)*

**Assignments.** Each assignment has a title, a course and a due date; an effort estimate in hours and notes
are optional. Assignments can be opened, edited and deleted for good after a confirmation that lists the tasks
and planned sessions deleted with them; linked invitations are kept, without the link. Errors are listed at
the top of the form and next to each field, and nothing typed is lost. *(US-04)*

**Deadlines.** The Overview lists overdue assignments first, then everything due today or later, by date.
Each item says its status in words, such as “Due today”, “Due tomorrow” or “2 days overdue”, and opens its
details. *(US-05)*

### New in `v0.2.2` (Sprint 2)

**Tasks.** On an assignment's page, the work can be split into tasks with an optional effort estimate.
Tasks can be changed, moved up and down with buttons that keep the keyboard focus, and removed after a
confirmation. *(US-06)*

**Progress.** Each task can be marked as done and reopened. The assignment shows “1 of 3 tasks done”, a
progress bar and the estimated work left; My Work shows the progress of every assignment. *(US-07)*

**Available study time.** The Planner shows one week at a time, one row per day on the same hour scale.
The student enters the hours they can study for one day or for the whole week at once. An empty day means
*not set* and `0` means *no study time*; the two are never mixed up. Negative values and more than 24 hours
are refused. *(US-08)*

**Weekly plan.** Clicking a day opens it, and open tasks can be planned there for a number of hours, on
one or several days. Each planned session can be moved, made longer or shorter, or removed without
touching the task; a day never holds more than 24 planned hours. *(US-09)*

**Overload warnings.** Every day compares its planned work with its available time and says the result in
words and numbers, for example “8 h over: 20 h planned, 12 h available.” The week summary names the
overloaded days. Warnings never block or change the plan. *(US-10)*

**Next tasks.** The Overview orders unfinished tasks by rules shown on the page: overdue assignments first,
then the earliest due date, then the order of the tasks within an assignment. Each task shows its due status
and its number within the assignment, which explain its place. *(US-11)*

**Backup and restore.** *Backup and restore* (in the sidebar) downloads all data as one JSON file.
Restoring checks the whole file first, shows what it contains and what will be replaced, and only replaces
the data, in one step, after a confirmation. An invalid file never changes anything. *(US-12)*

### New in `v1.0.0` (Sprint 3)

**Study invitations.** The new *Connect* section keeps drafts of invitations to study with classmates. An
invitation starts from an assignment (*Invite classmates* on its page, which suggests a topic and a
message) or from any topic. The date, time, place and message are optional and can be changed at any time,
and the page shows the exact text classmates will read. Drafts stay on this device: Weekwise never sends
anything and asks for no contact details. *(US-13)*

**Sharing an invitation.** *Copy text* puts the invitation on the clipboard, *Share…* opens the device's
share menu where the browser has one, and *Open in e-mail app* starts an email with the text and no
recipient. Without these features the text can be selected and copied by hand. The invitation shows what
the student did last (*Draft*, *Copied* or *Passed to your share menu*) and always says that Weekwise
cannot know whether a message was sent or read. *(US-14)*

**Saved opportunities.** *Connect* also keeps a personal list of workshops, internships, events, scholarships,
competitions and other opportunities. Title and category are required; a deadline, a link (only `http` or
`https` addresses), tags and notes are optional. The list shows each deadline in words, and opportunities can
be edited, or deleted after a confirmation. The sample data has three made-up opportunities marked “Sample”,
which are removed together with the other sample records. *(US-15)*

**Finding opportunities.** Saved opportunities can be filtered by category, by deadline (next 7 or 30
days, not passed yet, already passed, no deadline) and by tag. The filter is part of the page address, so
it works without JavaScript and can be bookmarked. Each opportunity shows its tags, and a tag leads to all
opportunities with that tag. When nothing matches, the page names the active filters and offers to clear
them. Links open in a new tab without access to Weekwise (`noopener`, `noreferrer`), and the site's name is
shown before the link is followed. *(US-16)*

**Opportunities in your calendar.** An opportunity's page can download a calendar file (`.ics`) with the
opportunity as an all-day entry, on its deadline or on another date the student picks. Any calendar app
can open it, with no online account. The file has no alarm, and the page says that Weekwise sends no
reminders. *(US-19)*

**Matches with your interests.** Under *Saved opportunities* the student can enter a few interests (for
example `ai, career`), and every opportunity is compared with them on this device. A match names the
shared tags (“Matches your interest “ai”.”); an opportunity without a match says so and why, including
when it has no tags to compare. A summary counts the matches. No recommendation service is used, and the
interests are included in the backup. *(US-20)*

**Explained suggestion.** The Overview suggests one task to do next and says why: how far away the
deadline is, how much estimated work is left, how much that is per day until the deadline, and how much of
it is already planned. Overdue assignments come first, then those due within two days, then the one that
needs the most estimated work per day. Tasks without an estimate are never counted as zero: the reasons say
that their work is unknown, and assignments whose work is entirely unknown come after those with
estimates. The rules are listed under *How this suggestion is made*. The suggestion is only advice:
Weekwise never plans, moves or finishes anything by itself. *(US-17)*

**Preview a different plan.** In *Set hours for the week*, *Preview the effect* shows what other available
hours would change before anything is saved: for each changed day, its status now and with the new hours
(“1 h over” → “Fits”), and the week before and after. *Apply these hours* saves them; *Cancel* keeps the
saved hours and the plan exactly as they were. *(US-18)*

**Undo after archiving.** The message shown after archiving a course offers *Undo*, which restores the
course at once; it can also be restored later under *Archived courses*. *(#39)*

**Recovery page for database problems.** If the local database cannot be opened (a damaged or locked file,
or data saved by a newer Weekwise), every page names the data file and lists what to do, instead of showing
a general error. A newer database is never changed. The server log records the cause without any request
data or record contents. *(#40)*

**Edits from two tabs.** If an assignment is saved in another tab after its edit form was opened, saving
does not silently overwrite it. Weekwise lists the fields that differ (as saved now, and as you typed them)
and asks whether to save anyway or to drop the change. Nothing is lost while you decide. *(#41)*

### New in `v1.0.1` (Sprint 3 patch)

- **Finishing and reopening assignments.** An assignment can be marked as done and reopened at any time.
  Done assignments move to a *Completed* section in My Work and leave the overdue and
  upcoming counters, *Suggested next* and the Planner's list of tasks to plan (sessions already planned
  stay), but stay in backups (schema version 12, backup format version 3).
- **Suggestions improved with students (US-17, #88).** After sessions with three external students (P1 –
  P3, see the [experiment](docs/sprints/sprint-3/experiment.md)), *How this suggestion is made* says that
  only assignments with an open task can be suggested, and *Suggested next* names overdue or nearly-due
  assignments without open tasks, each linked to its page. When time is planned, the reasons also say how
  much estimated work is not planned yet; the ranking and the work per day do not change. The Overview
  counters lead to the lists they count, My Work shows how close each open deadline is, and hours can be
  typed as `2:30` as well as `2.5`.
- **Deleting (#90).** An assignment can be deleted for good after a confirmation that names its tasks,
  planned sessions and linked invitations, and an empty archived course can be deleted. The Overview hides
  *Add assignment* when every course is archived.
- **My Work and Planner.** My Work can filter assignments by course (`?course=`). The Planner adds *Copy last
  week's hours* (filling the empty days of the shown week from the week before), *Undo* after removing a
  planned session, and a download of the shown week as an `.ics` calendar file.
- **Automatic backups and safer dialogs (R-1 – R-10).** Every start of the app saves a JSON backup copy in a
  `backups/` folder next to the database (`data/backups/` by default) and keeps the newest seven. Dialogs
  protect unsaved edits from backdrop clicks and repeated Escape presses, small buttons on touch screens are
  44 px high, and one type scale (`--ww-text-*`) and named colour tokens are used on every screen.
- **Optional dark mode.** A *Dark mode* option at the bottom of the sidebar (inside the menu on a phone);
  light stays the default, and the choice is kept in this browser.

### Screenshots

The screenshots show the app with the made-up sample data.

![My Work: active assignments with a course filter, due dates, effort, task progress and a deadline status for each (“2 days overdue”, “Due today”, “Due in 5 days”), the overdue one marked with a bar.](docs/images/work-desktop.png)

*My Work: course filtering, task progress and deadline status.*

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

- An assignment marked as done leaves the deadlines, the suggestions and the Planner's list of tasks to
  plan (its sessions already planned stay); it stays in My Work under *Completed* and can be reopened.
- Available time is entered week by week; there is no repeating weekly template yet.
- Planned sessions have a day and a length, not a clock time.
- Restoring a backup replaces all data; two sets of data cannot be merged.
- Weekwise never sends invitations: the student copies or shares the text, and nothing confirms that a
  classmate received it.
- An interest matches a tag only when the words are exactly the same; there are no synonyms.
- A calendar file has no reminder, and an imported entry does not follow later changes to the opportunity
  until the file is downloaded and imported again.
- The test with external students is small: three sessions (P1 – P3) on 8 December 2026. It led to the
  US-17 decision `Tune`, confirmed at the Sprint 3 Review the same day.

## Getting started

### Prerequisites

- **Node.js 24** and npm. The version is pinned in [`.nvmrc`](.nvmrc); with
  [nvm](https://github.com/nvm-sh/nvm), run `nvm use` in the project folder.
- Git, and a terminal on macOS, Linux or Windows.

The app needs no database server, no account and no internet connection.

### Install and run

```sh
git clone https://github.com/SebastianoDruda/weekwise-agile.git
cd weekwise-agile
npm ci          # installs the exact versions listed in package-lock.json
npm run demo    # builds the app and starts it
```

To run exactly the latest release instead of the newest `main`, check out its tag first:
`git checkout v1.0.1`.

Open **<http://localhost:3000>**. Stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd>; your data stays in
`data/weekwise.db` and is there again the next time you start it.

While developing, use `npm run dev` instead, which reloads on every change, and open
<http://localhost:5173>.

> [!TIP]
> Keep the repository in a normal local folder such as `~/Developer/weekwise-agile`. Folders synced by
> iCloud Drive, OneDrive or Dropbox create duplicate files (for example `index 2.ts`) that confuse the
> tools and can damage the Git repository.

### First steps

1. Open **My Work** and choose **Load sample data** to look around with made-up records, or add your
   first course with **Add course**.
2. Choose **Add assignment**, enter a title, pick the course and set the due date.
3. On the assignment's page, add a few **tasks**.
4. In the **Planner**, enter the hours you have this week, then plan tasks on its days and look out for
   overload warnings.
5. Go back to the **Overview** to see the suggested next task with its reasons, your next tasks and
   your upcoming or overdue deadlines.
6. In **Connect**, draft an invitation to study with classmates, save opportunities such as events or
   internships, and enter a few interests to see which opportunities match them.
7. Save a backup now and then under **Backup and restore**.

Step-by-step demos used at the Sprint Reviews: [Sprint 1 demo script](docs/sprints/sprint-1/demo-script.md)
· [Sprint 2 demo script](docs/sprints/sprint-2/demo-script.md) ·
[Sprint 3 demo script](docs/sprints/sprint-3/demo-script.md).

## Configuration and data

Weekwise needs no configuration. These environment variables change its defaults:

| Variable | Default | Effect |
|---|---|---|
| `PORT` | `3000` | Port of the production server (`npm start`, `npm run demo`). |
| `HOST` | `127.0.0.1` | Network interface. The default keeps the app reachable from this computer only. |
| `WEEKWISE_DB_PATH` | `data/weekwise.db` | Location of the SQLite database file. |
| `ORIGIN` | taken from the request | Public address, only needed behind a proxy. |

Example: `PORT=4000 npm start`.

**Where the data lives.** All records are kept in one SQLite file, `data/weekwise.db`, created the first
time the app starts, in the folder it is started from. Git ignores the `data/` folder, so personal data is
never committed. Database changes are applied automatically through numbered migrations, each in a
transaction, and a database created by a newer Weekwise is refused rather than changed. `v1.0.0` uses
schema version 11 and backup format 2; `v1.0.1` upgrades the database to **schema version 12**
(`assignments.completed_at`) and writes **backup format 3**, and still restores backups in formats 1 and 2.
Earlier releases (`v0.1.0`, `v0.2.2`, `v1.0.0`) cannot open a schema version 12 database, so to keep an
older database as it is, try a new version with a separate `WEEKWISE_DB_PATH` (see below).

**Backups and moving data.** *Backup and restore* downloads a JSON file with every record ([format: ADR
0004](docs/architecture/adr/0004-backup-format.md)). Keep backups outside the project folder; uploads larger
than 5 MB are refused. Every start of the app also writes a copy to `data/backups/` (next to the database) and
keeps the newest seven, and each can be restored the same way. To move your data to another computer, either
download and restore a backup, or stop Weekwise completely and copy `data/weekwise.db` together with its
`-wal` and `-shm` files.

**Starting over.** Stop the app and delete `data/weekwise.db` together with the `-wal` and `-shm` files
next to it; this removes all your records. Sample data alone can be removed in the app (My Work →
*Remove sample data…*). To try Weekwise without touching your data, for example for a demo, start it with
a separate file: `WEEKWISE_DB_PATH=data/demo.db npm start`.

**Security.** While it listens on `127.0.0.1`, the server only accepts requests addressed to `localhost`,
`127.0.0.1` or `[::1]`, which protects against DNS-rebinding attacks from other web pages. SvelteKit's
protection against cross-site request forgery stays on, and `vite.config.ts` sets a strict Content Security
Policy (`script-src 'self'` with a nonce for each request in `src/app.html`, `object-src 'none'`,
`frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`).

## Development

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server on port 5173 that reloads on every change. |
| `npm run demo` | Builds the app and starts it, as used for demos. |
| `npm run build` / `npm start` | The two steps of `demo`, separately. |
| `npm run check` | Svelte and TypeScript type checks. |
| `npm run lint` | Prettier formatting check and ESLint (`npm run format` fixes formatting). |
| `npm run test:unit` | Unit tests of the domain rules (Vitest). |
| `npm run test:integration` | Integration tests against real SQLite files (Vitest). |
| `npm run test:e2e` | Builds the app and runs browser tests and accessibility scans (Playwright). Run `npx playwright install chromium` once beforehand. |
| `npm test` | Unit, integration and end-to-end tests in sequence. |

### Testing strategy

The tests follow the layers of the app.

- **Unit tests** (**210** tests in 21 files) cover the pure domain rules (18 files) and three browser
  helpers (navigation, notices, theme). The domain tests cover validation, calendar dates,
  effort, deadline status and order, weeks, availability, planning limits, overload, priorities, the
  explained suggestion, study invitations, saved opportunities, calendar files, interest matches and
  backup validation, including leap years, year ends and daylight-saving changes.
- **Integration tests** (**113** tests in 15 files) run every storage operation against real SQLite files.
  They check constraints, transactions, restarts, automatic backups, migrations from older versions, and a
  realistic load (100 courses, 1,000 assignments, 5,000 tasks) that must load in under a second.
- **End-to-end tests** (**19** Playwright files) drive the built app in Chromium, at a desktop and a phone
  size, starting from empty databases (the first-launch and restore tests have their own servers, because they
  need an empty database or replace all data). They cover each story's acceptance criteria, keyboard use
  including a full keyboard-only student journey (`tests/e2e/keyboard-journey.e2e.ts`), the protection of
  unsaved edits in dialogs, the navigation drawer, the app without JavaScript, and no sideways scrolling at
  320 px.

Every page and important dialog state is also scanned with [axe](https://github.com/dequelabs/axe-core)
against the WCAG 2.2 A and AA rules, and the five main pages are scanned again in the dark theme
(`tests/e2e/theme.e2e.ts`). Automated checks find only part of the accessibility problems; manual checks
with the keyboard and a screen reader are needed as well.

### Continuous integration

Three GitHub Actions workflows run on every pull request and on `main`:

- **Repository checks:** Markdown, links and YAML.
- **CI:** type checks, lint, `npm audit`, unit and integration tests and the build on Ubuntu, plus
  **Tests on Windows**.
- **E2E:** type and lint checks first, so it stops early on simple errors, then the Playwright journeys
  and accessibility scans.

Once a month, Dependabot proposes updates to the npm dependencies and the GitHub Actions. `npm audit`
checks only runtime dependencies, and Weekwise has none yet (all packages are needed only to build and
test it), so it reports nothing for now.

A fourth workflow, **Release**, runs when a version tag is pushed: it checks that the tagged commit is on
`main`, runs the type checks, lint, unit, integration and end-to-end tests again on it, and publishes the
GitHub release from `docs/releases/<version>.md`. Guard jobs in CI and E2E make sure that they cannot report
success for checks that do not exist.

## Architecture and design

Weekwise is a **modular monolith**: one SvelteKit application in strict TypeScript, run by Node.js 24,
with one SQLite database file read and written through Node's built-in `node:sqlite` module. There is no
separate API server, no state library in the browser and no external service. Pages are built on the
server and improved in the browser when JavaScript is available. The choice and the alternatives are
explained in [ADR 0001](docs/architecture/adr/0001-technology-stack.md), and the details are in the
[architecture notes](docs/architecture/README.md).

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

The code in `src/lib` is split into three layers, and imports go in one direction only. This is recorded
in [ADR 0002](docs/architecture/adr/0002-code-organisation.md) and checked by ESLint:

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

| Layer | What it contains | May import |
|---|---|---|
| `src/lib/domain/` | Pure business rules and types: validation, dates and weeks, effort, deadline status, progress, availability, planning limits, workload, priorities, explained suggestions, invitations, opportunities, interests, `.ics` export and the backup format. No framework, browser or database code. | nothing outside `domain/` |
| `src/lib/server/` | The SQLite connection, migrations, data access and server-side use cases for every section, sample data, backup and restore, startup backups. Never sent to the browser (enforced by SvelteKit). | `domain/` |
| `src/lib/ui/` | Everything that renders or runs in the browser: components, design tokens, assets, navigation, notices, dialogs, theme and form enhancement. | `domain/` |
| `src/routes/` | Pages, form actions and download endpoints that connect the layers. | all of the above |

Because every screen uses the same domain rules, the same data always gives the same result, and the
rules can be unit tested without a browser or a database.

### Code structure

```text
weekwise-agile/
├── src/
│   ├── routes/                       Pages and form actions, one folder per app section
│   │   ├── +layout.svelte            App shell: skip link, sidebar, menu drawer, theme button
│   │   ├── +page.*                   Overview (/): counts, suggested next task, next tasks, deadlines
│   │   ├── +error.svelte             Error page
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
│   │       └── *.ts                  Navigation, notices, dialogs, theme, form enhancement (+ *.test.ts)
│   ├── app.html · app.css            HTML template (CSP nonce, theme before first paint), global styles
│   └── hooks.server.ts               Opens the database, runs migrations and the startup backup
├── tests/e2e/                        Playwright journeys, keyboard journey, axe scans, test server
├── scripts/start.js                  Production server start (HOST, PORT, ORIGIN)
├── docs/                             Product, way of working, Sprint records, architecture, design, releases
├── .github/                          Workflows, issue forms, pull request template, contributing guide
└── data/                             Local database and backups, created at first start (not in Git)
```

The section names (`work`, `planner`, `connect`, `backup`) are the same in the routes and inside every
layer, so the code for one part of the app sits under the same name at every level. Code used by more than
one section goes in `shared/` ([ADR 0005](docs/architecture/adr/0005-feature-folders-inside-layers.md)).
Imports use the `#lib/...` alias with the file extension. The
[repository map](docs/architecture/README.md#repository-map) gives the rules for where files go, and the
[documentation index](docs/README.md) explains the `docs/` folder.

**Pages and endpoints**

| Address | Purpose |
|---|---|
| `/` | Overview: counts, *Suggested next* with its reasons, next tasks, deadlines |
| `/work` | My Work: courses, assignments (filter `?course=`), completed assignments, sample data |
| `/work/assignments/new`, `/work/assignments/[id]` (`/edit`, `/remove`) | Create, view, edit and delete an assignment; its tasks and progress |
| `/work/assignments/[id]/tasks/[taskId]/remove`, `/work/courses/[id]/remove` | Confirmation pages for deleting a task or an empty archived course |
| `/work/sample-data` | Remove the sample data |
| `/planner` (`?week=`) | Week timeline, available hours, planned sessions, plan preview |
| `/planner/sessions/[id]` | Change the day or length of a planned session (removing is done in the Planner's day dialog) |
| `/planner/calendar` | Download the shown week as an `.ics` calendar file |
| `/connect`, `/connect/invitations/…`, `/connect/opportunities/…` | Study invitations, saved opportunities with filters, interests |
| `/connect/opportunities/[id]/calendar` | Download an opportunity as an all-day `.ics` entry |
| `/backup`, `/backup/download` | Restore a backup file; download all data as JSON |

### Database structure

All data is in one SQLite file (`data/weekwise.db`, which `WEEKWISE_DB_PATH` can change). The connection
turns on foreign keys, uses the WAL journal and waits up to 5 s when the file is locked.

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
| `opportunities` | Saved workshops, internships, events, scholarships, competitions and others | `deadline` |
| `interests` | The student's interests, compared with opportunity tags | Primary key `tag` |

Courses, assignments, tasks, planned sessions, invitations and opportunities also have `created_at` and
`updated_at`; availability has `updated_at`. Dates are stored
without a time or time zone, so a deadline never moves by a day, and effort is stored in whole minutes, so
totals are exact. The app checks every rule first and explains problems next to the field; the `CHECK`
constraints and foreign keys above are a second safety net. The database changes only through numbered
migrations that are never edited once released, tracked with `PRAGMA user_version` and run one per
transaction (`src/lib/server/shared/migrations.ts`, now at **version 12**). A database from a newer version
is refused, never changed. Backups are JSON files in **format version 3**
([ADR 0004](docs/architecture/adr/0004-backup-format.md)); the weekly planning model is described in
[ADR 0003](docs/architecture/adr/0003-weekly-planning-model.md).

### Request flow

1. The `load` function in a page's `+page.server.ts` reads data through `src/lib/server/` and returns plain
   objects.
2. The page shows them with components from `src/lib/ui/`.
3. A form is sent to a form action. The action checks the input with `src/lib/domain/`, writes inside a
   transaction and redirects (Post/Redirect/Get), so reloading a page never repeats a change.
4. With JavaScript, `enhanceWithFocus` (`src/lib/ui/forms.ts`) sends the form without reloading the page,
   blocks double submissions and moves the focus to the first error. Without JavaScript the same form still
   works.

### Design system

The interface follows the [Weekwise design system](docs/design/README.md):

- a light palette, with an optional dark theme that gives every colour token a dark value;
- the brand red `#B12B38` only for primary actions and the current navigation item, with separate tokens
  for status colours and light backgrounds;
- the Inter Tight font, shipped with the app without loading anything from other sites;
- one type scale (`--ww-text-xs` to `--ww-text-3xl`) and a 4 px spacing scale;
- buttons at least 44 px high (small row buttons too on touch screens), other links and toggles at least
  24 px, and dialogs that ask before throwing away unsaved edits.

Where the app differs from the design system is recorded in the design notes. Two reviews compare the code
with lists of HCI and architecture practices: [practices 1 – 100](docs/architecture/best-practices-review.md)
and [practices 101 – 300](docs/architecture/best-practices-review-101-300.md).

## Roadmap

| Release | Sprint | Focus | Status |
|---|---|---|---|
| [`v0.1.0` Usable Foundation](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0) | Sprint 1, 11–18 Nov 2026 | Navigation, storage, courses, assignments, deadlines (US-01 – US-05, 16 SP) | Released 15 Nov 2026; Sprint 1 closed 23 Nov 2026 |
| [`v0.2.2` Academic Planning](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) | Sprint 2, 19 Nov – 2 Dec 2026 | Task breakdown and progress, weekly availability and planning, overload warnings, priorities, backup (US-06 – US-12, 24 SP) | 24 of 24 SP Done (#58 – #64); released after the Sprint 2 Review; Sprint 2 closed |
| [`v1.0.0` Weekwise MVP](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) | Sprint 3, 3–16 Dec 2026 | Study invitations, saved opportunities, explained suggestions, plan preview, calendar files, interest matches (US-13 – US-20, #39 – #42, 33 SP) | 33 of 33 SP Done (#80); released 3 Dec 2026 before the Sprint 3 Review |
| [`v1.0.1` Weekwise MVP patch](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1) | Sprint 3, 3–16 Dec 2026 | Assignment completion, deletions, Planner and My Work ergonomics, US-17 refinements from the student experiment, startup backups, CSP, dark mode (#87, #89, #90, #93, #96 – #98) | Released 8 Dec 2026, after the Sprint 3 Review the same day |

Only the current Sprint is agreed, at its Planning; later Sprints are forecasts and change with what the
team learns. The [roadmap](docs/product/roadmap.md) shows the dates, and each
[release plan](docs/product/release-plans/) the planned scope.

## How the team works

Weekwise is built with Scrum, in three Sprints: Sprint 1 lasted one week, Sprints 2 and 3 two weeks each. The
live Product Backlog and the Sprint board are on the [GitHub
Project](https://github.com/users/SebastianoDruda/projects/4); every story is an issue with acceptance
criteria, an estimate in story points and a link to its epic. Each Sprint starts with a Planning that sets the
Sprint Goal and the selected work, and ends with a Sprint Review, a Retrospective and a release. A story is
Done only when it meets the [Definition of Done](docs/agile/definition-of-done.md): acceptance criteria
checked in the running app, automated tests, green checks, a teammate's review, accessibility and small
screens checked, data kept safe and documentation up to date.

The records of each Sprint (Sprint Backlog, meeting log, demo script, closure and report) are in
[`docs/sprints/`](docs/sprints/README.md); the Sprint Goals and Planning results in
[`docs/agile/sprint-goals.md`](docs/agile/sprint-goals.md); the Reviews, Retrospectives and research with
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
  [review of practices 1 – 100](docs/architecture/best-practices-review.md) ·
  [review of practices 101 – 300](docs/architecture/best-practices-review-101-300.md) ·
  [design notes](docs/design/README.md)
- **Releases:** [release notes](docs/releases/) · [changelog](CHANGELOG.md)
- **Course deliveries:** [the five submitted PDFs](docs/deliveries/README.md)

## Team

Weekwise is built by team *5Guys*:

| Member | GitHub | Role | Background |
|---|---|---|---|
| Sebastiano Druda | [@SebastianoDruda](https://github.com/SebastianoDruda) | Scrum Master, repository administrator, developer | Design, project management and communication |
| Jacob Wieser | [@wieserjac](https://github.com/wieserjac) | Developer | Database and application logic |
| Tom Springer | [@tom-spri](https://github.com/tom-spri) | Developer | Hardware programming and planning |
| Prince Kennedy | [@emekss](https://github.com/emekss) | Developer | Frontend and responsive interfaces |
| Mikias Eyob Woldetsadik | [@micomiki](https://github.com/micomiki) | Developer | Database and backend |

The Product Owner is Usman Rafiq, the course professor. What each member contributed is recorded in each
Sprint's report: [Sprint 1](docs/sprints/sprint-1/report.md#8-individual-contributions) ·
[Sprint 2](docs/sprints/sprint-2/report.md#8-individual-contributions) ·
[Sprint 3](docs/sprints/sprint-3/report.md#8-individual-contributions). Testing the product together is
recorded separately from writing and reviewing code; for example, all five members tested the Sprint 2
version ([record](docs/sprints/sprint-2/closure.md#1-post-merge-check-and-team-testing-of-the-increment)).
The commit history, pull requests and reviews on GitHub are the main evidence.

## Contributing

Contributions follow [CONTRIBUTING.md](.github/CONTRIBUTING.md): work starts from an issue on the board,
is done on a short-lived branch, and reaches `main` through a reviewed pull request with green checks.
Bugs, stories and research questions are proposed through the
[issue forms](https://github.com/SebastianoDruda/weekwise-agile/issues/new/choose).

## AI assistance

The team used AI coding assistants to build Weekwise iteratively, for simplicity and speed of
implementation. All team members agreed on this. The details for each Sprint are in section 10 of the
Sprint reports ([Sprint 1](docs/sprints/sprint-1/report.md#10-acknowledgement-of-ai-use),
[Sprint 2](docs/sprints/sprint-2/report.md#10-acknowledgement-of-ai-use),
[Sprint 3](docs/sprints/sprint-3/report.md#10-acknowledgement-of-ai-use)).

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
| Use it in schools, universities, public research bodies, charities and other noncommercial organisations | Hold the authors liable: the software is provided as is, without any warranty |

For any commercial use, contact the authors for a separate license. Because commercial use is
excluded, this is a *source-available* license, not an open-source license in the sense of the Open
Source Initiative; the team chose it instead of MIT, which would allow commercial use.

Weekwise uses the [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) font (SIL Open Font License
1.1) and icons from [Lucide](https://lucide.dev) (ISC License). It was made for the course *Agile Practices
and Processes* at the Free University of Bozen-Bolzano. An earlier, separate prototype repository
(`SebastianoDruda/weekwise`) was retired and deleted on 16 November 2026; none of its code or issues are part
of this project.
