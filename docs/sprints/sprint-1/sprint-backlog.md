# Sprint 1 — Sprint Backlog

**Period:** 11 – 18 November 2026 · **Release:** `v0.1.0 — Usable Foundation`
([release plan](../../product/release-plans/v0.1.0-usable-foundation.md))

The team agreed this backlog at Sprint Planning on 15 November 2026, unchanged from the proposal. All five
stories (16 SP) were merged and accepted on 15 November and met the Definition of Done on 16 November, when
a teammate approved them. The Sprint was closed on 23 November with nothing carried over.

This file first recorded the Sprint as 11 – 25 November. The course period is 11 – 18 November; the board
and the milestone were corrected on 2 December 2026. The Review, the Retrospective and the closure therefore
took place after the Sprint period, during Sprint 2.

## Sprint Goal

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in
> a clear responsive interface.

Agreed at Sprint Planning, unchanged from Delivery 02.

## Selection

The five stories form one chain, so they were built and merged in this order. Story points are relative
sizes, not hours.

| Order | Story | Priority | SP | Depends on | Pull request | Result |
|---:|---|---|---:|---|---|---|
| 1 | US-01 Find my way around (#1) | P0 | 2 | — | #29 | Done |
| 2 | US-02 Keep my information (#2) | P0 | 3 | US-01 | #30 | Done |
| 3 | US-03 Organize courses (#3) | P0 | 3 | US-02 | #31 | Done |
| 4 | US-04 Track assignments (#4) | P0 | 5 | US-03 | #32 | Done |
| 5 | US-05 See approaching deadlines (#5) | P0 | 3 | US-04 | #33 | Done |
| | **Total** | | **16** | | | **16** |

Each story was accepted on 15 November and approved by Jacob Wieser on 16 November.

**Why this selection.** It is the smallest slice that gives a full journey: open the app, add a course, add
an assignment, see it among the deadlines, close the app and find everything again. All five stories are
P0 and depend on each other, so leaving one out would break the journey. The team had no velocity yet: the
16 SP came from Delivery 02, and US-05 was the first story to drop if time ran short.

**Added during the Sprint.** Two chores without story points:

- #38: apply the Weekwise design system (sidebar, drawer, colours, typography). The Scrum Master decided it
  on 15 November after looking at the running app, because the interface looked plain and the top
  navigation did not scale. No new features. Done in PR #43.
- #37: the Sprint 1 Review, Retrospective and report, split from #27 (the planning records).

**Not in this Sprint:** task breakdown, weekly planning, overload warnings, priorities, backup and restore,
invitations, opportunities and suggestions. The Planner page exists only as an empty section.

### Capacity

Member availability was not recorded at Planning. Story points are never turned into hours or used to
compare people.

## Review and merge

The [Definition of Done](../../agile/definition-of-done.md) asks for a teammate's approval before a merge.
In Sprint 1 the story pull requests were merged on 15 November before that approval, and Jacob Wieser
approved them on 16 November. This is recorded as an
[exception](../../agile/definition-of-done.md#exceptions).

## Refinement decisions

Two decisions were made inside the stories, following the
[best-practices review](../../architecture/best-practices-review.md): effort is stored in whole minutes, and
the accessibility checks use WCAG 2.2.

## Task breakdown

Tasks are the engineering steps of a story. They have no story points of their own. Every task below was
merged by 15 November.

**US-01 — Find my way around (2 SP)**

- T1.1 Agree the technology stack and record it ([ADR 0001](../../architecture/adr/0001-technology-stack.md)).
- T1.2 Set up the app with type checks, linting, formatting and test runners.
- T1.3 App shell: header, navigation (Overview, My Work, Planner), skip link, current page marked.
- T1.4 Responsive layout from 320 px wide, with visible keyboard focus.
- T1.5 Clear empty states for the three sections.
- T1.6 End-to-end tests: navigation by mouse and keyboard, narrow screen, accessibility scan.
- T1.7 Turn on the CI workflows, with real checks only.

**US-02 — Keep my information (3 SP)**

- T2.1 Local SQLite storage in a git-ignored folder, with a configurable path.
- T2.2 Versioned migrations at startup, in a transaction; startup never resets data.
- T2.3 Sample data only on request, clearly labelled and removable; refused when real data exists.
- T2.4 Integration tests: first launch, data kept after restart, startup does not replace data, sample labels.
- T2.5 README: where data is stored, how to start, how to reset.

**US-03 — Organize courses (3 SP)**

- T3.1 Course name rules (empty, too long, duplicate active name) with unit tests.
- T3.2 Course storage: add, rename, archive, restore, with integration tests.
- T3.3 Courses in My Work, with errors next to the field and an archived section.
- T3.4 End-to-end tests: add, rename, empty-name error, archive and restore.

**US-04 — Track assignments (5 SP)**

- T4.1 Migration that adds assignments linked to courses, keeping existing courses.
- T4.2 Assignment rules: title, existing course, real due date, optional positive effort; unit tests.
- T4.3 Assignment storage: create, read, update, list; integration tests.
- T4.4 New-assignment form and details page, with errors next to the fields.
- T4.5 Unknown effort shown as "Not estimated", never as zero.
- T4.6 Sample data with assignments.
- T4.7 End-to-end tests: create, edit, errors, archiving a course keeps its assignments.

**US-05 — See approaching deadlines (3 SP)**

- T5.1 Deadline rules: overdue, due today, upcoming, in date order with stable ties; unit tests.
- T5.2 Overview lists with text labels and relative dates, not colour alone.
- T5.3 Selecting an item opens the assignment.
- T5.4 Helpful empty states (no courses, no deadlines).
- T5.5 End-to-end tests: order, overdue label, open details, empty state.
- T5.6 Demo script and README updated.

**Sprint-level work (no story points)**

| Task | What | Result |
|---|---|---|
| S1 | Sprint Planning: goal, selection, tasks, Definition of Done (capacity not recorded) | Done, 15 November ([Sprint Goals](../../agile/sprint-goals.md#sprint-1)) |
| S2 | Keep the board up to date during the Sprint | Done |
| S3 | Log every team meeting | Done, 23 November ([meeting log](meeting-log.md)) |
| S4 | Ask a few students how they track assignments, and watch them use the app | Done (confirmed 23 November) |
| S5 | Sprint Review with a demo | Done (confirmed 23 November) |
| S6 | Retrospective with at least one action for Sprint 2 | Done (confirmed 23 November) |
| S7 | Sprint 1 report | Done ([report](report.md)) |

## Impediments and changes

See [section 5 of the report](report.md#5-impediments-and-challenges).

## Risks and dependencies

| Risk | What we did about it |
|---|---|
| One chain of stories: a delay early on delays everything after it. | Small pull requests merged early; US-01 (the app shell) and US-02 (storage) first, because they unblock the rest. |
| The stack was new to part of the team (SvelteKit 3, released in October 2026). | ADR 0001 accepted at Planning; conventions written down in the architecture notes and tests. |
| No velocity yet. | 16 SP treated as a forecast; US-05 first to drop. |
| GitHub cannot enforce reviews on this plan. | Reviews and green checks kept by team agreement ([repository rules](../../agile/backlog-management.md#repository-rules)). |
| The report deadline (18 November) came before the end of the Sprint as recorded then (25 November). | Report the state at the deadline honestly and update it afterwards. |
