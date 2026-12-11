# Changelog

All notable changes to Weekwise are recorded here, one section per release (one release per Sprint).
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Detailed release notes live
in [docs/releases/](docs/releases/). Version numbers are agreed by the team (see the
[release process](docs/agile/release-process.md)).

## [Unreleased]

### Added

- `LICENSE`: PolyForm Noncommercial License 1.0.0, copyright of the five team members; noncommercial
  use only (`package.json` `license` field and README section updated).

### Changed

- The dark mode switch is now a theme button with a moon icon (*Dark mode*) or a sun icon
  (*Light mode*), aligned with the other sidebar items; theme colours and the saved choice are
  unchanged (`#110`).
- README brought up to date with `main`: refreshed screenshots, a dark theme screenshot, current
  test counts and the latest release tag.

### Fixed

- Changing a task keeps the keyboard order: Tab goes from *Change* to *Remove* and then into the
  task's fields (`#108`, `#109`).

## [1.0.1] — 2026-12-08 — Sprint 3: Weekwise MVP patch

Released on the evening of the Sprint 3 Review ([release notes](docs/releases/v1.0.1.md)).

### Added

- Mark an assignment as done and reopen it; done assignments leave deadlines, suggestions and the
  Planner and are listed under *Completed* in My Work (migration 12, backup format version 3).
- Planner: copy last week's hours into empty days, Undo after removing a planned session, and a
  week calendar file (`.ics`) with planned sessions and deadlines.
- My Work: filter assignments by course.
- Automatic backup copy at every start in `data/backups/` (newest 7 kept).
- Delete an assignment (with its tasks and planned sessions) and delete an empty archived course,
  each after a confirmation page.
- Warn about planned sessions on the task-removal confirmation page and document archived-course
  planning rules in ADR 0003 (`#85`, R-6).
- Sprint 3 records, Sprint 3 report, Sprint 1–3 audit alignment and updated `v1.0.0` screenshots
  (`#71`, `#82`).
- Lab #06 Continuous Experimentation dossier for `US-17` (`docs/sprints/sprint-3/experiment.md`,
  `#88`), moderator preparation & synthetic risk analysis (`docs/sprints/sprint-3/simulated-feedback.md`,
  `3–5` external student cohort target), `P1`–`P3` (`3 of 3–5`, `n = 3`) external student feedback
  logs across Sprint 3 docs and the research log, and the completed `US-17` Learning Card (decision
  `Tune`) (`#82`, `Refs #88`).
- US-17 refinements from the student experiment (`#88`, Learning Card decision *Tune*): *How
  this suggestion is made* states that only assignments with an open task can be suggested, and the
  *Suggested next* card lists overdue or soon-due assignments without open tasks with a link to each
  (Candidate B); the reasons say how much estimated work is not planned yet when time is planned,
  without changing the ranking or the daily amount (Candidate C).
- Overview counts link to the lists they count; My Work shows each open assignment's deadline
  status and marks overdue ones; effort, planned hours and availability accept `h:mm` (for example
  `2:30`) as well as decimal hours (student feedback `P2`).
- Optional dark mode with a switch at the bottom of the sidebar; light stays the default and the
  choice is kept in this browser.
- Delivery 05 PDF (Sprint 3 report) in `docs/deliveries/`; the report's AI acknowledgement now lists
  ChatGPT, matching the PDF (`#82`).

### Changed

- Content Security Policy on every page; `npm audit` and a Windows test job in CI; Dependabot.
- Dependabot no longer proposes major updates of `@types/node` (kept in line with the Node 24
  runtime) and `typescript` (kept to what `svelte-check` supports); superseded PRs `#94` and `#95`.
- Semantic colour tokens instead of literal colours (R-3); typography scale tokens (`--ww-text-*` with
  1–2 px step rounding on secondary headings/controls) and tabular numbers (R-2); 44 px small
  controls on touch screens (R-5); backup export reads all data in one transaction (R-7); load test
  with 1,000 assignments (R-8); keyboard-only end-to-end journey and 409 form-preservation test
  (R-9).
- Verify pushed release tags are ancestors of `main`, rewrite relative `../` links in published
  GitHub Releases, and run type/lint fail-fast checks before Playwright browser setup in `e2e.yml`
  (`#86`, R-10).
- Sync `package.json` version with `1.0.0`, update `README.md`, `docs/architecture/README.md`,
  `docs/design/README.md`, and mark ADR 0005 as accepted.

### Fixed

- A second Escape no longer closes an edit dialog with unsaved input.
- Overview offers *Add assignment* only when an active course exists.
- Close the mobile navigation drawer automatically when widening past the 900 px breakpoint (`#83`,
  R-1).
- Guard unsaved edits inside `RouteModal` dialogs against accidental backdrop dismissal or silent
  Escape loss, and return focus to the trigger element on close (`#84`, R-4).
- Remove dead code (`insertSampleOpportunity`, `countTasksByAssignment`, `.chip--warning`) and apply
  `--ww-font-mono` on the recovery page.

## [1.0.0] — 2026-12-03 — Sprint 3: Weekwise MVP

Release notes: [docs/releases/v1.0.0.md](docs/releases/v1.0.0.md). US-13 – US-20 and #39 – #42, 33 of
33 SP, released before the Sprint 3 Review by the Scrum Master's decision.

### Added

- *Connect* section with study invitations: draft from an assignment or a topic, with optional date,
  time, place and message; edit, preview the text and delete after a confirmation (US-13).
- Share an invitation: copy the text, pass it to the device's share menu where available, or open an
  e-mail draft; the invitation records *Copied* or *Passed to your share menu* and never claims
  delivery (US-14). Migration 9 adds the two timestamps.
- Saved opportunities in Connect: title and category required; optional deadline, safe
  http(s) link, tags and notes; edit and delete after a confirmation; three fictional sample
  opportunities in the sample data (US-15). Migration 10 creates `opportunities`.
- Filter saved opportunities by category, deadline and tag; tags shown on each opportunity; a clear
  message when nothing matches; links open safely in a new tab with the site named (US-16).
- Download a saved opportunity as a calendar file (`.ics`) on its deadline or a chosen date; no account needed and no reminder promised (US-19).
- Interests in Connect: each saved opportunity says whether it matches them and names the shared tags, or states why not; migration 11 creates `interests`, which the backup includes (US-20).
- *Suggested next* on the Overview: one task with the reasons (deadline, remaining estimated work,
  work per day, planned time) and the rules it follows; missing estimates are named, never counted
  as zero; nothing is changed automatically (US-17).
- *Preview the effect* of other available hours on each day and on the week before saving; *Apply these hours* saves, *Cancel* keeps everything (US-18).
- *Undo* in the confirmation after archiving a course (#39).
- A recovery page when the local database cannot be opened, naming the file and the steps to take (#40).
- Editing an assignment that was saved meanwhile in another tab asks before overwriting it and lists the differences (#41).
- Review of best practices 101–300 with evidence per practice and ten proposed follow-ups (spike #42).
- Database migrations 8 – 11 (`invitations`, sharing timestamps, `opportunities`, `interests`);
  backup format version 2 includes invitations, opportunities and interests and still restores
  version 1 files.

### Changed

- `.gitattributes` keeps LF line endings on every platform, so lint passes on Windows checkouts (#70).
- Sprint dates in the documents corrected to the course schedule (#73).

## [0.2.2] — 2026-12-01 — Sprint 2: Academic Planning

Release notes: [docs/releases/v0.2.2.md](docs/releases/v0.2.2.md). US-06 – US-12, 24 of 24 SP, released
after the Sprint 2 Review.

### Added

- Tasks for each assignment: add, change, reorder with keyboard-friendly buttons, remove after a
  confirmation (US-06).
- Mark tasks as done or reopen them; progress and estimated remaining effort per assignment, also in
  My Work (US-07).
- Planner with week navigation and available study time per day; *not set* and *0* kept apart (US-08).
- Plan tasks on days for a number of hours; move, resize or remove planned sessions; at most 24 planned
  hours per day (US-09).
- Overload warnings per day with exact quantities and a week summary (US-10).
- *Next tasks* on the Overview, ranked by visible rules (US-11).
- Backup download and restore with full validation and confirmation (US-12).
- ADR 0003 (weekly planning model) and ADR 0004 (backup format).

### Changed

- Database schema version 7 (migrations 4 – 7); `v0.1.0` cannot open a database upgraded by this
  version.
- Sample data includes tasks; the sample removal page counts them.
- The local server accepts request bodies up to 10 MB (backup upload).
- Clearer layout, focused dialogs and a shared week timeline after an internal UI review (#67).
- Code grouped by app section (#68, ADR 0005); README refreshed (#69).

## [0.1.0] — 2026-11-15 — Sprint 1: Usable Foundation

Release notes: [docs/releases/v0.1.0.md](docs/releases/v0.1.0.md).

### Added

- Navigation with Overview, My Work and Planner: sidebar on large screens, accessible menu drawer on
  small screens, skip link, visible focus, empty states (US-01).
- Local SQLite storage with versioned migrations; labeled sample data that can be loaded and removed
  (US-02).
- Course management: add, rename, archive, restore (US-03).
- Assignments with title, course, due date, optional effort and notes; details and editing (US-04).
- Overview of overdue and upcoming deadlines in date order (US-05).
- Weekwise design system: tokens, light palette with brand red, Inter Tight (#38).
- `npm run demo`; CI with type checks, lint, unit, integration, end-to-end and accessibility tests;
  tag-triggered release workflow.

[Unreleased]: https://github.com/SebastianoDruda/weekwise-agile/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/SebastianoDruda/weekwise-agile/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/SebastianoDruda/weekwise-agile/compare/v0.2.2...v1.0.0
[0.2.2]: https://github.com/SebastianoDruda/weekwise-agile/compare/v0.1.0...v0.2.2
[0.1.0]: https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0
