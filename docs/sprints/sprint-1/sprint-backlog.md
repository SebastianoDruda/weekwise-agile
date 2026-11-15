# Sprint 1 — Sprint Backlog

**Release:** `v0.1.0 — Usable Foundation` · **Plan:** [01_Weekwise_v0.1.0_Foundation.md](../../plans/01_Weekwise_v0.1.0_Foundation.md)
**Sprint period (course schedule):** 11–25 November 2026 · **Report deadline (course):** 18 November 2026, 23:55

> **Status: proposal prepared for Sprint Planning.** The Sprint Goal, selection, task breakdown and
> Definition of Done below are a *prepared proposal* based on Delivery 02 and release plan v0.1.0. They
> become the agreed Sprint Backlog only when the team confirms or changes them at Sprint Planning.
> Record the confirmation (date, attendees, changes) in [sprint-goals.md](../../agile/sprint-goals.md#sprint-1)
> and in the [meeting log](meeting-log.md). The live status of every item is on the
> [Sprint Board](https://github.com/users/SebastianoDruda/projects/4), not in this file.

## Sprint Goal (proposed, Delivery 02)

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming
> deadlines in a clear responsive interface.

## Selection

The five stories form one dependency chain, so they are ordered and integrated in sequence. Estimates
are relative sizes, not hours.

| Order | Issue | Story | Priority | SP | Depends on | Release |
|---:|---|---|---|---:|---|---|
| 1 | [#1](https://github.com/SebastianoDruda/weekwise-agile/issues/1) | US-01 Find my way around | P0 | 2 | — | `v0.1.0` |
| 2 | [#2](https://github.com/SebastianoDruda/weekwise-agile/issues/2) | US-02 Keep my information | P0 | 3 | US-01 | `v0.1.0` |
| 3 | [#3](https://github.com/SebastianoDruda/weekwise-agile/issues/3) | US-03 Organize courses | P0 | 3 | US-02 | `v0.1.0` |
| 4 | [#4](https://github.com/SebastianoDruda/weekwise-agile/issues/4) | US-04 Track assignments | P0 | 5 | US-03 | `v0.1.0` |
| 5 | [#5](https://github.com/SebastianoDruda/weekwise-agile/issues/5) | US-05 See approaching deadlines | P0 | 3 | US-04 | `v0.1.0` |
| | | **Planned total** | | **16** | | |

### Why this selection is considered realistic

- It is the smallest slice that gives a demonstrable journey: open the app → add a course → add an
  assignment → see it among upcoming or overdue deadlines → close and reopen with data preserved.
- All five stories are P0 and form a strict dependency chain; leaving one out would break the journey.
- The team has no observed velocity yet. 16 SP is the Delivery 02 proposal, not a measured capacity.
  At Planning, check availability of each member for the Sprint period and reduce the selection if
  needed (US-05 is the last item in the chain and the first candidate to move out).
- Tasks without story points (planning records, research, review, retrospective) also consume
  capacity and are listed below.

### Capacity (to be recorded at Sprint Planning)

Record availability per member in [sprint-goals.md](../../agile/sprint-goals.md#sprint-1). Do not
convert story points into hours and do not use them to compare individuals.

## Task breakdown (proposed)

Tasks are engineering steps of a story. They have **no story points of their own**; the story's points
are not counted twice. Tick a task only when it is merged into `main`. A story is Done only when the
whole [Definition of Done](../../agile/definition-of-done.md) is met.

### US-01 — Find my way around (2 SP)

| Task | Description |
|---|---|
| T1.1 | Agree the technology stack and record it as an ADR (status *proposed* until the team accepts it). |
| T1.2 | Scaffold the application with type checks, linting, formatting and test runners. |
| T1.3 | App shell: header, main navigation with Overview, My Work and Planner, skip link, current-page indication. |
| T1.4 | Responsive layout (usable from 320 px wide) and visible keyboard focus. |
| T1.5 | Understandable empty states for the three sections. |
| T1.6 | End-to-end tests: navigation with mouse and keyboard, narrow viewport, automated accessibility scan. |
| T1.7 | Activate the application CI workflows with real checks only. |

### US-02 — Keep my information (3 SP)

| Task | Description |
|---|---|
| T2.1 | Local SQLite storage in a git-ignored data folder, with a configurable path. |
| T2.2 | Versioned schema migrations applied in a transaction at startup; startup never resets data. |
| T2.3 | Sample data loaded only on explicit request, clearly labeled, removable; refused when real data exists. |
| T2.4 | Data integration tests: first launch, data survives restart, startup does not replace data, sample labels. |
| T2.5 | README: where data is stored, how to start, how to reset local data. |

### US-03 — Organize courses (3 SP)

| Task | Description |
|---|---|
| T3.1 | Course name validation (blank, too long, duplicate active name) with unit tests. |
| T3.2 | Course storage: add, rename, archive, restore, with integration tests. |
| T3.3 | My Work — Courses UI with inline errors and archived-course section. |
| T3.4 | End-to-end tests: add, rename, blank-name error, archive and restore. |

### US-04 — Track assignments (5 SP)

| Task | Description |
|---|---|
| T4.1 | Schema migration adding assignments linked to courses (existing courses must survive). |
| T4.2 | Assignment validation: title, existing course, real calendar due date, optional positive effort; unit tests. |
| T4.3 | Assignment storage: create, read, update, list; integration tests. |
| T4.4 | New-assignment form and assignment details/edit page with inline errors. |
| T4.5 | Show unknown effort as "Not estimated", never as zero. |
| T4.6 | Extend the labeled sample data with assignments. |
| T4.7 | End-to-end tests: create, edit, validation errors, archiving a course keeps its assignments. |

### US-05 — See approaching deadlines (3 SP)

| Task | Description |
|---|---|
| T5.1 | Deadline rules: overdue / due today / upcoming, date order with stable ties; unit tests. |
| T5.2 | Overview lists with text labels and relative dates (status not conveyed by color alone). |
| T5.3 | Selecting an item opens the assignment details. |
| T5.4 | Helpful empty states (no courses yet, no deadlines). |
| T5.5 | End-to-end tests: order, overdue label, open details, empty state. |
| T5.6 | Demo script and README updated for the increment. |

### Sprint-level work (no story points)

| Task | Description | Where |
|---|---|---|
| S1 | Sprint Planning: confirm goal, selection, tasks, capacity and Definition of Done. | [sprint-goals.md](../../agile/sprint-goals.md#sprint-1) |
| S2 | Keep the Sprint Board current during the Sprint (not reconstructed at the end). | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| S3 | Log every team meeting (Planning, Daily Scrums, Review, Retrospective). | [meeting-log.md](meeting-log.md) |
| S4 | Early validation: ask a few students how they track assignments; observe whether they can create and find an assignment without guidance. | [research log](../../agile/reviews-and-retrospectives.md#research-log) |
| S5 | Sprint Review with a demonstration and stakeholder feedback. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S6 | Sprint Retrospective with at least one improvement action for Sprint 2. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S7 | Sprint 1 report. | [report.md](report.md) |

## Definition of Done for Sprint 1

The initial Definition of Done is the [detailed checklist](../../agile/definition-of-done.md) proposed
during repository setup. Confirm or adjust it at Sprint Planning and record the decision in its change
log. Partially completed stories are never counted as Done.

## Explicitly out of scope for Sprint 1

Task breakdown, weekly availability and planning, overload warnings, priorities, backup/restore,
invitations, opportunities and suggestions (Sprint 2 and 3 forecasts). The Planner section exists only
as a navigation target with an honest empty state.

## Risks and dependencies

| Risk | Mitigation |
|---|---|
| Strict dependency chain US-01 → US-05: a delay early in the chain delays everything after it. | Integrate small pull requests early; pair on US-02 storage, which unblocks the rest. |
| Technology stack not yet agreed by the whole team. | ADR with status *proposed*; confirm at Planning before more code is merged. |
| No observed velocity. | Treat 16 SP as a forecast; move US-05 out first if capacity is lower. |
| Branch protection unavailable on the current GitHub plan. | Review and green checks enforced by team agreement (see [backlog management](../../agile/backlog-management.md#repository-rules)). |
| Course report deadline (18 Nov) is before the end of the Sprint period (25 Nov). | Clarify with the lecturer; until then report the state at the deadline honestly and update afterwards. |
