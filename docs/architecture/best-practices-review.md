# HCI and software architecture best-practices review

This review compares the repository with 100 HCI and software architecture practices
([list](references/weekwise-100-hci-sa-best-practices.md)). It describes the code on **15 November 2026**:
Sprint 1, with US-01 – US-05 in the stacked pull requests #29 – #33. For each practice it says whether it
is in place, partly in place, or planned with a later story, so the team can decide what to improve. It
adds no features outside the backlog. The tables are a record of that date and are not updated; practices
101 – 300 are reviewed in the [second review](best-practices-review-101-300.md).

**Status:** ✅ in place · ◐ partly in place · ✗ missing · ⏳ planned with a later story · — does not apply
to the product.

## Summary

| Area | ✅ | ◐ | ✗ | ⏳ | — |
|---|---:|---:|---:|---:|---:|
| A. Information architecture and navigation (1–10) | 6 | 4 | 0 | 0 | 0 |
| B. Forms, feedback and error prevention (11–20) | 8 | 2 | 0 | 0 | 0 |
| C. Task breakdown and weekly planner (21–30) | 0 | 0 | 0 | 10 | 0 |
| D. Recommendations, networking, opportunities (31–40) | 2 | 1 | 0 | 7 | 0 |
| E. Accessibility, responsiveness, usability (41–50) | 8 | 0 | 0 | 1 | 1 |
| F. Architecture, modularity, domain logic (51–60) | 10 | 0 | 0 | 0 | 0 |
| G. Database and data integrity (61–70) | 7 | 1 | 0 | 2 | 0 |
| H. Security, privacy, reliability (71–80) | 6 | 3 | 0 | 1 | 0 |
| I. Testing, CI and quality (81–90) | 9 | 1 | 0 | 0 | 0 |
| J. Performance, maintainability, delivery (91–100) | 10 | 0 | 0 | 0 | 0 |
| **Total** | **66** | **12** | **0** | **21** | **1** |

## Part 1 — Human-Computer Interaction

### A. Information architecture and navigation

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 1 | Task-focused navigation | ◐ | Overview, My Work and Planner exist (`src/lib/ui/navigation.ts`). *Connect* arrives with US-13 – US-16 (Sprint 3); an empty Connect section now would be navigation to nothing. |
| 2 | Current location visibility | ✅ | `aria-current="page"` with weight and underline; breadcrumbs on assignment pages. |
| 3 | Primary action hierarchy | ✅ | One primary button per screen (*Add assignment*, *Save changes*, *Edit assignment*); other actions are secondary. |
| 4 | Progressive disclosure | ✅ | Rename in a disclosure; optional fields marked; Archived courses appear only when they exist. |
| 5 | Context preservation | ◐ | Edits return to the assignment; course rows preselect the course. The selected week applies once the Planner exists (US-09). |
| 6 | Consistent interaction patterns | ✅ | Shared field, notice, badge, empty-state and button components; same wording for the same actions. |
| 7 | Information hierarchy | ◐ | Deadlines are prioritized (overdue first; Assignments first in My Work). Workload and next action come with US-10 and US-17. |
| 8 | Actionable empty states | ✅ | Every empty state names the next step (add a course, load sample data, add an assignment). |
| 9 | Contextual navigation | ◐ | Overview → assignment → course context; tasks and recommendations are not built yet (US-06, US-17). |
| 10 | Minimal dashboard complexity | ✅ | Overview has two lists and no decorative metrics. |

### B. Forms, feedback and error prevention

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 11 | Inline form validation | ✅ | Server-validated messages next to each field, linked with `aria-describedby`; error summary for multi-field forms. |
| 12 | Explicit save feedback | ✅ | Status messages after every change; `aria-busy` while saving; failures stay on the form. |
| 13 | Destructive action confirmation | ✅ | The only deletion (sample data) has a confirmation page listing what will be removed. |
| 14 | Reversible interactions | ◐ | Archive is reversible with Restore; no one-click *Undo* in the confirmation message (see improvement I-1). |
| 15 | Draft preservation | ✅ | Failed submissions keep every typed value (unit, integration and E2E tests). |
| 16 | Meaningful default values | ✅ | No default effort or due date; empty effort stays unknown. |
| 17 | Unambiguous date formats | ✅ | Deadlines show weekday and month in words; planned study dates will need their own label (US-09). |
| 18 | Consistent time units | ✅ | Effort is always “2 h 30 min” / “Not estimated” (`formatEffort`). |
| 19 | Duplicate submission prevention | ◐ | Submit buttons are disabled while saving and actions redirect (Post/Redirect/Get). Without JavaScript a very fast double click can still post twice. |
| 20 | Explicit missing values | ✅ | `NULL` effort ≠ 0 in the database, rules and UI; zero effort is rejected with a hint. |

### C. Task breakdown and weekly planner

All ten practices (21 – 30) are **⏳ planned** with the Sprint 2 stories: splitting assignments into tasks and
showing progress (US-06, US-07), availability where unknown is not zero (US-08), planning without
drag-and-drop with weeks from Monday to Sunday (US-09), clear workload and overload warnings that update at
once (US-10); a preview of changes (US-18) is a Sprint 3 candidate. Two foundations are already there: effort
is stored in whole minutes, so totals are exact (26, 27), and dates have no time, so weeks cannot move across
time zones (28).

### D. Recommendations, networking and opportunities

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 31 | Explainable recommendations | ⏳ | US-17. |
| 32 | Honest automation language | ✅ | No feature claims AI; the deadline status is a stated rule (“2 days overdue”). |
| 33 | User-controlled decisions | ✅ | Nothing is changed automatically; overdue items are only shown. |
| 34 | Non-destructive what-if planning | ⏳ | US-18. |
| 35 – 37 | Invitation status, privacy, sharing fallback | ⏳ | US-13, US-14. |
| 38 | Transparent opportunity sources | ◐ | Demo records are labelled “Sample” everywhere; opportunities themselves come with US-15. |
| 39 | Explainable opportunity matching | ⏳ | US-20 (optional). |
| 40 | Clear external navigation | ⏳ | US-16; there are no external links in the app yet. |

### E. Accessibility, responsiveness and usability

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 41 | Keyboard accessibility | ✅ | Native controls only; E2E tests for skip link, Tab/Enter navigation and keyboard-only entry. |
| 42 | Visible focus indicators | ✅ | One 3 px high-contrast `:focus-visible` outline for all controls. |
| 43 | Semantic HTML | ✅ | Landmarks, lists, `dl`, native `button`, `details`/`summary`, forms that work without JavaScript. |
| 44 | Accessible form labels | ✅ | Every input has a visible label, optional marker, hint and linked error. |
| 45 | Screen reader feedback | ✅ | Persistent `role="status"` region for confirmations; focus moves to the error summary or field. |
| 46 | Contrast and non-color communication | ✅ | axe scan with WCAG 2.2 A/AA rules on every page; status is always given in words. |
| 47 | Accessible touch targets | ✅ | Buttons and navigation links are at least 44 × 44 px. |
| 48 | Responsive reflow | ✅ | E2E checks for no horizontal scrolling at 320 px on all pages, with data and in error states. |
| 49 | Persistent theme preferences | — | Weekwise offers one light theme and no theme choice; nothing to persist. Applies if a dark mode is added. |
| 50 | Real-world usability testing | ⏳ | Planned in Sprint 1 (task S4, [demo script](../sprints/sprint-1/demo-script.md) questions); not carried out yet. |

## Part 2 — Software architecture

### F. Architecture, modularity and domain logic

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 51 | Modular monolith | ✅ | One SvelteKit app, one SQLite file ([ADR 0001](adr/0001-technology-stack.md)). |
| 52 | Separation of concerns | ✅ | `src/lib/domain` (rules), `src/lib/server` (data), `src/routes` and `src/lib/components` (UI). |
| 53 | Server-only database access | ✅ | All `node:sqlite` code lives in `src/lib/server/`, which SvelteKit refuses to bundle for the browser. |
| 54 | Explicit application use cases | ✅ | One form action per student operation (`addCourse`, `archiveCourse`, `restoreCourse`, …). |
| 55 | Clear module boundaries | ✅ | `courses.ts`, `assignments.ts`, `sample-data.ts`; tasks, planning and opportunities will get their own modules. |
| 56 | Strict TypeScript | ✅ | `strict: true`, no `any`; row types are cast once at the database boundary. |
| 57 | Boundary validation | ✅ | Form input, route ids and database constraints; backup import validation comes with US-12. |
| 58 | Pure domain functions | ✅ | Validation, dates, effort and deadline rules are pure and unit tested. |
| 59 | Stable entity identifiers | ✅ | Integer primary keys; edits and archiving never change ids. |
| 60 | Avoid premature abstraction | ✅ | No ORM, no generic repository layer; plain SQL modules. |

### G. Database and data integrity

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 61 | Versioned migrations | ✅ | Numbered, append-only migrations with `PRAGMA user_version`. |
| 62 | Foreign key enforcement | ✅ | `PRAGMA foreign_keys = ON` on every connection (tested). |
| 63 | Database-level validation | ◐ | CHECKs for blank names, assignment lengths, real dates and effort range; unique active course names. The 80-character course name limit is only checked by the application (SQLite cannot add a CHECK without rebuilding the table). |
| 64 | Transactional operations | ✅ | Every change and every migration runs in a transaction; rollback tested. |
| 65 | Parameterized SQL | ✅ | All values are bound parameters; only constants are interpolated. |
| 66 | Idempotent demo initialization | ✅ | Startup never seeds; sample data only on request into an empty database. |
| 67 | Non-destructive schema evolution | ✅ | Regression test upgrades a version-1 database and keeps all rows. |
| 68 – 69 | Versioned, atomic backup and restore | ⏳ | US-12. |
| 70 | Date and duration modeling | ✅ | Deadlines as `YYYY-MM-DD` dates; effort as integer minutes. |

### H. Security, privacy and reliability

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 71 | Local-first independence | ✅ | No external service, account or network call. |
| 72 | Sensitive file exclusion | ✅ | `.gitignore` covers `data/`, databases, backups and `.env`. |
| 73 | Privacy-safe logging | ✅ | Only the database path is logged. |
| 74 | External URL validation | ⏳ | US-15/US-16 (no user links yet). |
| 75 | Safe rendering | ✅ | Svelte escapes all text; no `{@html}`. |
| 76 | Protected state-changing requests | ✅ | SvelteKit CSRF check kept; local server rejects foreign `Host` headers (tested). |
| 77 | Input and resource limits | ✅ | Length limits in rules and database; request body limit of adapter-node. Import size limit with US-12. |
| 78 | Defined concurrency behavior | ◐ | One connection, `busy_timeout` and transactions; two tabs editing the same assignment follow last-write-wins (see I-3). |
| 79 | Graceful error recovery | ◐ | Validation and missing records are handled; an unexpected database failure shows a generic error page (see I-2). |
| 80 | Safe demo reset | ◐ | Sample removal is separate from startup and confirmed; there is no backup before removal yet (US-12). |

### I. Testing, continuous integration and quality

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 81 | Domain unit testing | ✅ | 85 unit tests (validation, dates, effort, deadlines). |
| 82 | Boundary and edge cases | ✅ | Leap years, year ends, DST, unknown vs zero effort, limits; zero capacity comes with US-08. |
| 83 | Database integration testing | ✅ | 48 tests on real SQLite files: constraints, transactions, restarts. |
| 84 | Migration regression testing | ✅ | `migrations.integration.test.ts`. |
| 85 | End-to-end journeys | ✅ | Course → assignment → Overview → details, on desktop and mobile. |
| 86 | Accessibility testing | ◐ | Automated axe scans and automated keyboard tests; a manual screen-reader check is still to be done by the team (see I-4). |
| 87 | Isolated test databases | ✅ | Tests use temporary or `data/e2e/` files; the reset script refuses other paths. |
| 88 | CI quality gates | ✅ | Repository checks, CI and E2E on every pull request. |
| 89 | Reproducible CI | ✅ | `.nvmrc`, lockfile, `npm ci`; actions pinned to major versions. |
| 90 | No quality-gate bypasses | ✅ | Guard jobs fail when scripts are missing; no skipped required checks. |

### J. Performance, maintainability and delivery

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 91 | Evidence-based optimization | ✅ | No caches or optimizations without a measured need. |
| 92 | Efficient queries | ✅ | Indexes on `due_date` and `course_id`; one joined query per list. |
| 93 | Minimal client JavaScript | ✅ | Server-rendered pages that work without JavaScript; enhancement only. |
| 94 | Single source of derived truth | ✅ | `formatEffort`, `deadlineStatus` and `compareByDueDate` are reused by every screen. |
| 95 | Cohesive reusable components | ✅ | Components extracted only when reused (fields, notices, badges, breadcrumbs). |
| 96 | Architecture Decision Records | ✅ | ADR 0001 (accepted at Sprint 1 Planning). |
| 97 | Small, traceable pull requests | ✅ | One stacked pull request per story, each linked to its Issue and criteria. |
| 98 | Meaningful Conventional Commits | ✅ | Focused commits with explanations. |
| 99 | Executable README | ✅ | The documented commands (`npm ci`, `npm run build`, `npm start`, tests) are the ones CI runs. |
| 100 | Verified incremental releases | ✅ | `release.yml` re-verifies the tag and refuses draft notes; no release before Review acceptance. |

## Improvements

Changes made during this review (Sprint 1):

| Practice | Change | Components | Verification |
|---|---|---|---|
| 18, 70 | Effort stored as integer minutes and shown in one format. | `domain/effort.ts`, migration 3, assignment UI | Unit and integration tests; database CHECK rejects non-integer minutes. |
| 19 | Disable submit buttons and mark the form busy while saving. | `src/lib/ui/forms.ts` | E2E suite (forms still submit and reset). |
| 46 | Scan WCAG 2.2 A/AA rules, not only 2.1. | `tests/e2e/support/accessibility.ts` | All axe scans pass. |
| 48 | Check 320 px reflow on pages with data and errors. | `tests/e2e/reflow.e2e.ts` | New E2E test passes. |
| 63, 84 | Unique active course names at database level; migration regression tests. | migration 2, `migrations.integration.test.ts` | Integration tests. |
| 1 – 3, 6, 41 – 48 | Weekwise design system applied: sidebar and accessible menu drawer, tokens, Inter Tight, one primary action per page header ([design notes](../design/README.md), #38). | `+layout.svelte`, `tokens.css`, `PageHeader.svelte` | `tests/e2e/sidebar.e2e.ts`, axe WCAG 2.2 scans, reflow tests. |

Proposals for the team, not built at the time of the review and adding no features:

| ID | Practice | Proposal | Reason | Components | Impact | Verification |
|---|---|---|---|---|---|---|
| I-1 | 14 | Add an *Undo* button to the “Course archived” message. | Restoring now means finding the course in another section. | `routes/work` | Faster recovery from a mistaken archive. | E2E: archive → Undo → course active. |
| I-2 | 79 | A `handleError` hook with a friendly message and a hint to check `data/weekwise.db`, without logging personal data. | Database failures (for example a database from a newer version) currently show a generic page. | `src/hooks.server.ts`, `+error.svelte` | Clear recovery steps. | Integration test that forces an open failure. |
| I-3 | 78 | Detect concurrent edits with `updated_at` and ask before overwriting. | Two open tabs can overwrite each other silently. | `server/assignments.ts`, edit page | Prevents silent loss in a rare case. | Integration test with two updates. |
| I-4 | 86, 50 | Manual check with VoiceOver/NVDA and the student observations from the demo script during the Sprint Review. | Automated checks find only part of all issues. | Process (research log) | Real evidence for the report. | Entries in the research log. |
| I-5 | 1 | Add *Connect* to the navigation when the first Connect story (US-13) starts. | Keeps the navigation honest. | `src/lib/ui/navigation.ts` | Completes the planned information architecture. | Navigation E2E test. |

**What happened next.** I-1, I-2 and I-3 became the backlog items #39, #40 and #41 and were built in
Sprint 3 (PR #80, `v1.0.0`). I-5 was done when Connect was added to the navigation in Sprint 3. For I-4,
the student observations of Sprint 3 are in the
[research log](../agile/reviews-and-retrospectives.md#research-log); a manual screen-reader check has not
been recorded.
