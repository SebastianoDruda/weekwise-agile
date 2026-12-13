# Changelog

The main changes to Weekwise, one section per release. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The full release notes are in
[docs/releases/](docs/releases/), and version numbers are agreed by the team (see the
[release process](docs/agile/release-process.md)).

## [Unreleased]

### Added

- `LICENSE`: the PolyForm Noncommercial License 1.0.0, with the five team members as copyright holders;
  noncommercial use only (the `license` field in `package.json` and the README section are updated).

### Changed

- The dark mode switch is now a theme button in line with the other sidebar items: a moon icon with
  *Dark mode*, or a sun icon with *Light mode*. The theme colours and the saved choice do not change
  (#110).
- README updated to match `main`: new screenshots, a dark theme screenshot, current test counts and the
  latest release tag.

### Fixed

- Changing a task keeps the keyboard order: Tab goes from *Change* to *Remove* and then into the task's
  fields (#108, #109).

## [1.0.1] — 2026-12-08 — Sprint 3: Weekwise MVP patch

Released on the evening of the Sprint 3 Review ([release notes](docs/releases/v1.0.1.md)).

### Added

- Mark an assignment as done and reopen it. Done assignments leave the deadlines, the suggestions and the
  Planner's list of tasks to plan (sessions already planned stay), and are listed under *Completed* in My
  Work (migration 12, backup format version 3).
- Planner: copy last week's hours into empty days, Undo after removing a planned session, and a calendar
  file (`.ics`) for the week with the planned sessions and deadlines.
- My Work: filter assignments by course.
- An automatic backup copy in `data/backups/` every time the app starts (the newest seven are kept).
- Delete an assignment (with its tasks and planned sessions) or an empty archived course, each after a
  confirmation page.
- The confirmation for removing a task warns about its planned sessions, and ADR 0003 describes the
  planning rules for archived courses (#85, R-6).
- Sprint 3 records and report, alignment of the Sprint 1 – 3 records after the audit, and new `v1.0.0`
  screenshots (#71, #82).
- The US-17 experiment for Lab 6 ([experiment](docs/sprints/sprint-3/experiment.md), #88) with the
  moderator preparation ([simulated-feedback.md](docs/sprints/sprint-3/simulated-feedback.md)), the
  results of three external students (P1 – P3) in the Sprint 3 records and the research log, and the
  completed Learning Card with the decision `Tune` (#82, #88).
- US-17 changes from the student test (#88, decision *Tune*): *How this suggestion is made* says that
  only assignments with an open task can be suggested, and *Suggested next* lists overdue or nearly-due
  assignments without open tasks, each with a link (candidate B). When time is planned, the reasons say
  how much estimated work is not planned yet, without changing the ranking or the work per day
  (candidate C).
- The Overview counters link to the lists they count; My Work shows the deadline status of each open
  assignment and marks overdue ones; effort, planned hours and availability accept `h:mm` (for example
  `2:30`) as well as decimal hours (student feedback, P2).
- Optional dark mode, with a switch at the bottom of the sidebar; light stays the default and the choice
  is kept in this browser.
- The Delivery 05 PDF (Sprint 3 report) in `docs/deliveries/`; the report's AI acknowledgement now lists
  ChatGPT, as the PDF does (#82).

### Changed

- A Content Security Policy on every page; `npm audit` and a Windows test job in CI; Dependabot.
- Dependabot no longer proposes major updates of `@types/node` (kept in line with Node 24) and
  `typescript` (kept to what `svelte-check` supports); its pull requests #94 and #95 were closed.
- Colour tokens with meaningful names instead of literal colours (R-3); a type scale (`--ww-text-*`, with
  sizes rounded by 1 – 2 px on secondary headings and controls) and aligned numbers (R-2); 44 px small
  controls on touch screens (R-5); the backup export reads all data in one transaction (R-7); a load test
  with 1,000 assignments (R-8); a keyboard-only end-to-end journey and a test that keeps form input after
  a 409 conflict (R-9).
- The release workflow checks that a pushed tag is on `main` and rewrites relative `../` links in the
  published release; `e2e.yml` runs the type and lint checks before installing the browsers (#86, R-10).
- `package.json` version set to `1.0.0` (#87) and then to `1.0.1`; `README.md`, `docs/architecture/README.md`
  and `docs/design/README.md` updated; ADR 0005 marked as accepted.

### Fixed

- A second Escape no longer closes an edit dialog with unsaved input.
- The Overview offers *Add assignment* only when there is an active course.
- The mobile menu closes by itself when the window is widened past 900 px (#83, R-1).
- `RouteModal` dialogs protect unsaved edits from a stray backdrop click or Escape, and give the focus
  back to the element that opened them (#84, R-4).
- Unused code removed (`insertSampleOpportunity`, `countTasksByAssignment`, `.chip--warning`), and the
  recovery page uses `--ww-font-mono`.

## [1.0.0] — 2026-12-03 — Sprint 3: Weekwise MVP

Release notes: [docs/releases/v1.0.0.md](docs/releases/v1.0.0.md). US-13 – US-20 and #39 – #42, 33 of 33
SP, released before the Sprint 3 Review by decision of the Scrum Master.

### Added

- The *Connect* section with study invitations: start from an assignment or a topic, with an optional
  date, time, place and message; edit, preview the text, and delete after a confirmation (US-13).
- Share an invitation: copy the text, pass it to the device's share menu where available, or open an
  email draft. The invitation records *Copied* or *Passed to your share menu* and never claims it was
  delivered (US-14). Migration 9 adds the two times.
- Saved opportunities in Connect: title and category required; an optional deadline, a safe `http` or
  `https` link, tags and notes; edit, and delete after a confirmation; three made-up sample
  opportunities in the sample data (US-15). Migration 10 creates `opportunities`.
- Filter saved opportunities by category, deadline and tag; tags shown on each opportunity; a clear
  message when nothing matches; links open safely in a new tab and name the site (US-16).
- Download a saved opportunity as a calendar file (`.ics`) on its deadline or a chosen date; no account
  needed and no reminder promised (US-19).
- Interests in Connect: each saved opportunity says whether it matches them and names the shared tags,
  or says why not. Migration 11 creates `interests`, which the backup includes (US-20).
- *Suggested next* on the Overview: one task with its reasons (deadline, estimated work left, work per
  day, time planned) and the rules it follows. Missing estimates are named, never counted as zero, and
  nothing changes automatically (US-17).
- *Preview the effect* of other available hours on each day and on the week before saving; *Apply these
  hours* saves, *Cancel* keeps everything (US-18).
- *Undo* in the message after archiving a course (#39).
- A recovery page when the local database cannot be opened, naming the file and the steps to take (#40).
- Editing an assignment that was saved meanwhile in another tab asks before overwriting it and lists the
  differences (#41).
- Review of best practices 101 – 300, with evidence for each practice and ten proposed follow-ups (spike
  #42).
- Database migrations 8 – 11 (`invitations`, sharing times, `opportunities`, `interests`); backup format
  version 2 includes invitations, opportunities and interests and still restores version 1 files.

### Changed

- `.gitattributes` keeps LF line endings on every platform, so lint passes on Windows (#70).
- Sprint dates in the documents corrected to the course schedule (#73).

## [0.2.2] — 2026-12-01 — Sprint 2: Academic Planning

Release notes: [docs/releases/v0.2.2.md](docs/releases/v0.2.2.md). US-06 – US-12, 24 of 24 SP, released
after the Sprint 2 Review.

### Added

- Tasks for each assignment: add, change, reorder with keyboard-friendly buttons, and remove after a
  confirmation (US-06).
- Mark tasks as done or reopen them; progress and estimated work left for each assignment, also in My
  Work (US-07).
- Planner with week navigation and available study time per day; *not set* and *0* are kept apart
  (US-08).
- Plan tasks on days for a number of hours; move, change or remove planned sessions; at most 24 planned
  hours per day (US-09).
- Overload warnings per day with exact numbers, and a week summary (US-10).
- *Next tasks* on the Overview, ordered by rules shown on the page (US-11).
- Backup download and restore, with a full check of the file and a confirmation (US-12).
- ADR 0003 (weekly planning model) and ADR 0004 (backup format).

### Changed

- Database schema version 7 (migrations 4 – 7); `v0.1.0` cannot open a database upgraded by this
  version.
- The sample data includes tasks, and the page for removing sample data counts them.
- The local server accepts requests up to 10 MB (for backup uploads).
- A clearer layout, focused dialogs and a shared week timeline after an internal review of the interface
  (#67).
- Code grouped by app section (#68, ADR 0005); README updated (#69).

## [0.1.0] — 2026-11-15 — Sprint 1: Usable Foundation

Release notes: [docs/releases/v0.1.0.md](docs/releases/v0.1.0.md).

### Added

- Navigation with Overview, My Work and Planner: a sidebar on large screens, an accessible menu drawer on
  small screens, a skip link, a visible focus and empty states (US-01).
- Local SQLite storage with numbered migrations; labelled sample data that can be loaded and removed
  (US-02).
- Courses: add, rename, archive and restore (US-03).
- Assignments with a title, course, due date, and optional effort and notes; details and editing
  (US-04).
- An overview of overdue and upcoming deadlines in date order (US-05).
- The Weekwise design system: tokens, a light palette with the brand red, the Inter Tight font (#38).
- `npm run demo`; CI with type checks, lint, unit, integration, end-to-end and accessibility tests; a
  release workflow started by tags.

[Unreleased]: https://github.com/SebastianoDruda/weekwise-agile/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/SebastianoDruda/weekwise-agile/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/SebastianoDruda/weekwise-agile/compare/v0.2.2...v1.0.0
[0.2.2]: https://github.com/SebastianoDruda/weekwise-agile/compare/v0.1.0...v0.2.2
[0.1.0]: https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0
