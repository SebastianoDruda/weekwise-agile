# Sprint 1 — Sprint Backlog

**Release:** `v0.1.0 — Usable Foundation` · **Plan:** [v0.1.0-usable-foundation.md](../../product/release-plans/v0.1.0-usable-foundation.md)
**Sprint period (course schedule):** 11–18 November 2026 · **Report deadline (course):** 18 November 2026, 23:55

> **Date correction (2026-12-02).** The course period of Sprint 1 is **11–18 November 2026**, not
> 11–25 November as this document first recorded; the board iteration and the `v0.1.0` milestone were
> corrected on 2 December 2026. Statements below that rely on the 25 November end (an interim report,
> a closure before the last day, an overlap with Sprint 2) are kept as written at the time: the Sprint
> period ended on 18 November, and the Review, Retrospective and closure (23 November) took place after
> it, during Sprint 2.

> **Status: agreed at Sprint Planning on 2026-11-15** (Sebastiano Druda, Jacob Wieser, Tom Springer;
> see [sprint-goals.md](../../agile/sprint-goals.md#sprint-1) and the [meeting log](meeting-log.md)),
> unchanged from the prepared proposal. Progress as of 2026-11-16: all five stories are implemented,
> merged into `main` and **accepted** by the Scrum Master on behalf of the team (15 November). The
> teammate review required by the Definition of Done was given on GitHub on 16 November, after the
> merge (see the [report](report.md#6-impediments-and-changes)), so all five stories (16 SP) now meet
> the Definition of Done. The live status of every item is on the
> [Sprint Board](https://github.com/users/SebastianoDruda/projects/4).

## Sprint Goal (agreed, unchanged from Delivery 02)

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming
> deadlines in a clear responsive interface.

## Selection

The five stories form one dependency chain, so they are ordered and integrated in sequence. Estimates
are relative sizes, not hours.

| Order | Issue | Story | Priority | SP | Depends on | Pull request | Status (2026-11-16) |
|---:|---|---|---|---:|---|---|---|
| 1 | [#1](https://github.com/SebastianoDruda/weekwise-agile/issues/1) | US-01 Find my way around | P0 | 2 | — | [#29](https://github.com/SebastianoDruda/weekwise-agile/pull/29) | Done — accepted 15 Nov; approved by a teammate 16 Nov |
| 2 | [#2](https://github.com/SebastianoDruda/weekwise-agile/issues/2) | US-02 Keep my information | P0 | 3 | US-01 | [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30) | Done — accepted 15 Nov; approved by a teammate 16 Nov |
| 3 | [#3](https://github.com/SebastianoDruda/weekwise-agile/issues/3) | US-03 Organize courses | P0 | 3 | US-02 | [#31](https://github.com/SebastianoDruda/weekwise-agile/pull/31) | Done — accepted 15 Nov; approved by a teammate 16 Nov |
| 4 | [#4](https://github.com/SebastianoDruda/weekwise-agile/issues/4) | US-04 Track assignments | P0 | 5 | US-03 | [#32](https://github.com/SebastianoDruda/weekwise-agile/pull/32) | Done — accepted 15 Nov; approved by a teammate 16 Nov |
| 5 | [#5](https://github.com/SebastianoDruda/weekwise-agile/issues/5) | US-05 See approaching deadlines | P0 | 3 | US-04 | [#33](https://github.com/SebastianoDruda/weekwise-agile/pull/33) | Done — accepted 15 Nov; approved by a teammate 16 Nov |
| | | **Planned total** | | **16** | | | |

### Why this selection is considered realistic

- It is the smallest slice that gives a demonstrable journey: open the app → add a course → add an
  assignment → see it among upcoming or overdue deadlines → close and reopen with data preserved.
- All five stories are P0 and form a strict dependency chain; leaving one out would break the journey.
- The team has no observed velocity yet. 16 SP is the Delivery 02 estimate, not a measured capacity;
  US-05, the last item in the chain, was the agreed first candidate to move out if time ran short.
- Tasks without story points (planning records, research, review, retrospective) also consume
  capacity and are listed below.

### Capacity

Availability per member was not recorded at Planning (see
[sprint-goals.md](../../agile/sprint-goals.md#sprint-1)). Story points are not converted into hours and
are not used to compare individuals.

### Added during the Sprint

| Issue | Item | Why | Status (2026-11-15) |
|---|---|---|---|
| [#38](https://github.com/SebastianoDruda/weekwise-agile/issues/38) | Chore: apply the Weekwise design system (sidebar, drawer, palette, typography); no story points | Review of the running app by the Scrum Master on 15 November: the interface looked plain and the top navigation did not scale. Supports the Sprint Goal (*clear responsive interface*). No new features. | Done ([#43](https://github.com/SebastianoDruda/weekwise-agile/pull/43)) |
| [#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37) | Chore: Sprint 1 Review, Retrospective and report (split from #27, which covers the planning records) | Keeps the board honest: planning is done, the remaining events have not started. | Ready |

## Task breakdown

Tasks are engineering steps of a story. They have **no story points of their own**; the story's points
are not counted twice. The same tasks are checklists in each story issue; a task is ticked when it is
merged into `main`. A story is Done only when the whole
[Definition of Done](../../agile/definition-of-done.md) is met. As of 2026-11-15 every engineering task
below is merged (✓).

### US-01 — Find my way around (2 SP)

| Task | Description |
|---|---|
| ✓ T1.1 | Agree the technology stack and record it as an ADR ([ADR 0001](../../architecture/adr/0001-technology-stack.md), accepted). |
| ✓ T1.2 | Scaffold the application with type checks, linting, formatting and test runners. |
| ✓ T1.3 | App shell: header, main navigation with Overview, My Work and Planner, skip link, current-page indication. |
| ✓ T1.4 | Responsive layout (usable from 320 px wide) and visible keyboard focus. |
| ✓ T1.5 | Understandable empty states for the three sections. |
| ✓ T1.6 | End-to-end tests: navigation with mouse and keyboard, narrow viewport, automated accessibility scan. |
| ✓ T1.7 | Activate the application CI workflows with real checks only. |

### US-02 — Keep my information (3 SP)

| Task | Description |
|---|---|
| ✓ T2.1 | Local SQLite storage in a git-ignored data folder, with a configurable path. |
| ✓ T2.2 | Versioned schema migrations applied in a transaction at startup; startup never resets data. |
| ✓ T2.3 | Sample data loaded only on explicit request, clearly labeled, removable; refused when real data exists. |
| ✓ T2.4 | Data integration tests: first launch, data survives restart, startup does not replace data, sample labels. |
| ✓ T2.5 | README: where data is stored, how to start, how to reset local data. |

### US-03 — Organize courses (3 SP)

| Task | Description |
|---|---|
| ✓ T3.1 | Course name validation (blank, too long, duplicate active name) with unit tests. |
| ✓ T3.2 | Course storage: add, rename, archive, restore, with integration tests. |
| ✓ T3.3 | My Work — Courses UI with inline errors and archived-course section. |
| ✓ T3.4 | End-to-end tests: add, rename, blank-name error, archive and restore. |

### US-04 — Track assignments (5 SP)

| Task | Description |
|---|---|
| ✓ T4.1 | Schema migration adding assignments linked to courses (existing courses must survive). |
| ✓ T4.2 | Assignment validation: title, existing course, real calendar due date, optional positive effort; unit tests. |
| ✓ T4.3 | Assignment storage: create, read, update, list; integration tests. |
| ✓ T4.4 | New-assignment form and assignment details/edit page with inline errors. |
| ✓ T4.5 | Show unknown effort as "Not estimated", never as zero. |
| ✓ T4.6 | Extend the labeled sample data with assignments. |
| ✓ T4.7 | End-to-end tests: create, edit, validation errors, archiving a course keeps its assignments. |

### US-05 — See approaching deadlines (3 SP)

| Task | Description |
|---|---|
| ✓ T5.1 | Deadline rules: overdue / due today / upcoming, date order with stable ties; unit tests. |
| ✓ T5.2 | Overview lists with text labels and relative dates (status not conveyed by color alone). |
| ✓ T5.3 | Selecting an item opens the assignment details. |
| ✓ T5.4 | Helpful empty states (no courses yet, no deadlines). |
| ✓ T5.5 | End-to-end tests: order, overdue label, open details, empty state. |
| ✓ T5.6 | Demo script and README updated for the increment. |

### Sprint-level work (no story points)

| Task | Description | Where | Status (2026-11-15) |
|---|---|---|---|
| S1 | Sprint Planning: confirm goal, selection, tasks, capacity and Definition of Done. | [sprint-goals.md](../../agile/sprint-goals.md#sprint-1) | Done (2026-11-15) |
| S2 | Keep the Sprint Board current during the Sprint (not reconstructed at the end). | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) | Ongoing |
| S3 | Log every team meeting (Planning, Daily Scrums, Review, Retrospective). | [meeting-log.md](meeting-log.md) | Done (23 Nov); event details added by the participants |
| S4 | Early validation: ask a few students how they track assignments; observe whether they can create and find an assignment without guidance. | [research log](../../agile/reviews-and-retrospectives.md#research-log) | Done (confirmed 23 Nov) |
| S5 | Sprint Review with a demonstration and stakeholder feedback. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) | Done (confirmed 23 Nov) |
| S6 | Sprint Retrospective with at least one improvement action for Sprint 2. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) | Done (confirmed 23 Nov) |
| S7 | Sprint 1 report. | [report.md](report.md) | Final (Sprint 1 closed 23 Nov) |

## Definition of Done for Sprint 1

The initial Definition of Done is the [detailed checklist](../../agile/definition-of-done.md), agreed
unchanged at Sprint Planning on 2026-11-15. Partially completed stories are never counted as Done.

## Explicitly out of scope for Sprint 1

Task breakdown, weekly availability and planning, overload warnings, priorities, backup/restore,
invitations, opportunities and suggestions (Sprint 2 and 3 forecasts). The Planner section exists only
as a navigation target with an honest empty state.

## Risks and dependencies

| Risk | Mitigation |
|---|---|
| Strict dependency chain US-01 → US-05: a delay early in the chain delays everything after it. | Integrate small pull requests early; pair on US-02 storage, which unblocks the rest. |
| Technology stack new to part of the team (SvelteKit 3 was released in October 2026). | ADR 0001 accepted at Planning; architecture notes and tests document the conventions. |
| No observed velocity. | Treat 16 SP as a forecast; move US-05 out first if capacity is lower. |
| Branch protection unavailable on the current GitHub plan. | Review and green checks enforced by team agreement (see [backlog management](../../agile/backlog-management.md#repository-rules)). |
| Course report deadline (18 Nov) is before the end of the Sprint period (25 Nov). | Clarify with the lecturer; until then report the state at the deadline honestly and update afterwards. |
