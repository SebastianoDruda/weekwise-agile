# Weekwise — Release Plan v0.2.2

**Release:** v0.2.2 — Academic Planning  
**Course:** Agile Practices and Processes · Free University of Bozen-Bolzano · 2026/2027  
**Team:** 5Guys  
**Sprint:** Sprint 2 of 3 (two weeks; actual dates to be confirmed)  
**Status:** Planned forecast — review against Sprint 1 results before commitment  
**Prerequisite:** Accepted v0.1.0 / US-01–US-05, or documented carryover and a revised plan  
**Sources:** Delivery 02 — *Product Vision and Initial Backlog*, Sprint 2 section

> **Naming note:** `v0.2.2` is the release identifier requested by the team. It does **not** imply that `v0.2.0` or `v0.2.1` were published. Under strict semantic versioning, a feature increment is usually a minor version; document the team's chosen convention before tagging. No tag is created during planning.

> **Execution boundary.** This document plans Sprint 2. It does not start development, create fake Issues or publish a release. The Product Backlog remains a living artifact and can change through legitimate refinement.

## 1. Purpose and outcome

**Sprint Goal (Delivery 02):** Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full.

Building on the course and assignment foundation, a student can break an assignment into tasks, mark progress, specify the time they have available, place work into their week, and see the difference between planned effort and available capacity. The result should be a usable planner, not just a set of editable data forms.

**Planned total:** 24 Story Points, currently higher than Sprint 1's 16-point proposal. These are not observed velocity figures. The team must re-estimate and select a realistic scope after Sprint 1; incomplete items must remain visible rather than being silently marked Done.

## 2. Setup actions — before Sprint 2 begins

- [ ] Verify Sprint 1 Review and Retrospective artifacts exist and distinguish observations from assumptions.
- [ ] Confirm accepted/incomplete US-01–05 and any technical debt or bugs that affect planning reliability.
- [ ] Retain the **same** `weekwise-agile` repository, GitHub Project and Product Backlog. Do **not** create another repo, board or duplicate story Issues for this release.
- [ ] Confirm GitHub Iteration `Sprint 2` has the correct two-week date range and Sprint Goal in the planning record.
- [ ] Review user feedback gathered in Sprint 1 and update the living Product Vision/backlog only if justified; log why priorities/estimates changed.
- [ ] Propose US-06–US-12 for Sprint 2. Check capacity, dependency readiness and WIP before assigning work; confirm the actual Sprint Backlog in Sprint Planning.
- [ ] Keep Milestone `v0.2.2 — Academic Planning` and the existing Project fields/labels. Assign each selected story to its current release milestone and iteration.
- [ ] Ensure required CI jobs are active now that application source and test scripts exist. Add an actual SQLite integration test job and appropriate browser checks; use the repository's real runtime version, lockfile and commands.
- [ ] Update `docs/agile/sprint-goals.md` with the **agreed** Sprint Goal and a dated Sprint Planning outcome; record team members' availability without equating story points with hours.

## 3. Sprint 2 Product Backlog (official Delivery 02 baseline)

| ID | User story | Priority | SP | Dependencies | Area |
|---|---|---|---:|---|---|
| US-06 | Break down an assignment | P0 | 5 | US-04 | Academic Work |
| US-07 | See task progress | P0 | 2 | US-06 | Academic Work |
| US-08 | Set available study time | P0 | 3 | US-02 | Planning |
| US-09 | Plan tasks for the week | P0 | 5 | US-06, US-08 | Planning |
| US-10 | Spot overloaded days | P0 | 3 | US-08, US-09 | Planning |
| US-11 | Understand basic priorities | P1 | 3 | US-05, US-06 | Planning |
| US-12 | Protect my saved work | P1 | 3 | US-02 | Foundation |
| | **Initial total** | | **24** | | |

*Area* uses the values of the GitHub Project's *Area* field. US-06 and US-07 belong to epic EP-03 *Task Management*; US-12 belongs to EP-01 *Application Foundation & Experience*.

### User story descriptions and acceptance criteria

**US-06 — Break down an assignment (5 SP).** As a student, I want to split assignments into smaller tasks so that I know where to start. **Acceptance:** Tasks can be added, changed, reordered and removed; each task stays linked to its assignment; deletion asks for confirmation.

**US-07 — See task progress (2 SP).** As a student, I want to mark tasks as complete so that I can see how much work remains. **Acceptance:** Tasks can be completed and reopened; assignment progress updates correctly; the status persists after restart.

**US-08 — Set available study time (3 SP).** As a student, I want to record my available study hours so that my plan fits my week. **Acceptance:** Availability can be entered for each day; negative values are rejected; zero hours and unknown availability are treated differently.

**US-09 — Plan tasks for the week (5 SP).** As a student, I want to place tasks on specific days so that I have a realistic weekly plan. **Acceptance:** A task can be planned for a date and duration; changes update the week; planned hours are saved and validated.

**US-10 — Spot overloaded days (3 SP).** As a student, I want to see when planned work exceeds my availability so that I can adjust my plan. **Acceptance:** Daily totals are compared with capacity; 20 hours planned versus 12 available shows 8 hours over; changes recalculate the warning.

> **Refinement question (raised 2026-11-15, not a change):** the acceptance criterion compares *daily* totals, but 20 planned hours in a single day is an unusual example. Before Sprint 2 Planning, confirm whether the example describes one day or a whole week, and record any clarification in the issue and in the backlog refinement log. The Delivery 02 wording stays unchanged until the team decides.

**US-11 — Understand basic priorities (3 SP).** As a student, I want a clear order of unfinished tasks so that I can decide what to do next. **Acceptance:** Upcoming and overdue tasks are ranked using visible rules; ties are consistent; no task is changed or completed automatically.

**US-12 — Protect my saved work (3 SP).** As a student, I want to back up and restore my information so that I do not lose my study plan. **Acceptance:** A backup can be exported; restore requires confirmation; invalid or incompatible data never overwrites current records.

### Suggested implementation sequence (not a fixed assignment of developers)

**Track A — Task Management:** US-06 → US-07. Introduce task identities, assignment relationships and completion rules, then the visible progress experience.  
**Track B — Time & Planning:** US-08 → US-09 → US-10. Distinguish unset capacity from zero, validate planned duration, compute overload as a pure/isolated rule and show clear corrections.  
**Track C — Guidance & Data Safety:** US-11 after US-06/US-05; US-12 after US-02. Keep backup import transactional and priority rules transparent.

These tracks may run in parallel where dependencies allow. Integrate frequently to `main`; no long-lived independent branches. Avoid designing a multiuser calendar, automatic rescheduling or predictive AI in this sprint.

## 4. Architecture, engineering and HCI checkpoints

**Architecture**

- [ ] Separate UI components and form handling from task/workload rules and server-only SQLite persistence.
- [ ] Use stable IDs and database foreign-key integrity for task → assignment and planned task relationships.
- [ ] Keep date-only planning data unambiguous and handle timezone boundaries consistently.
- [ ] Distinguish missing/unknown estimates and capacity from numeric zero in data, calculations and UI.
- [ ] Use deterministic calculations for progress, planned effort, available effort, overload and basic priority ordering.
- [ ] Use safe migrations and transaction boundaries for multi-record changes; retain the data created with `v0.1.0`.
- [ ] Record an Architecture Decision Record only for meaningful tradeoffs (e.g., allocation model or backup format), not every routine decision.

**Human-Computer Interaction**

- [ ] A student can move from assignment details to task breakdown and weekly plan without confusing navigation.
- [ ] Show remaining work and progress in accessible text, not color alone.
- [ ] Explain warnings with actionable wording and exact quantities; 20 h planned / 12 h available = 8 h overload in the defined scenario.
- [ ] Provide inline validation, clear units, keyboard-supported actions, visible focus and confirmation for destructive task changes.
- [ ] Differentiate warning from blocking: an overloaded plan can be visible and edited without being silently discarded.
- [ ] Verify narrow-screen layouts and empty states for users with no tasks or no availability entered.

**Testing and CI**

- [ ] Unit tests cover ordering, progress, capacity and overload calculation, empty values and ties.
- [ ] SQLite integration tests cover task state persistence, allocations, schema constraints and safe backup import failure.
- [ ] E2E checks cover create assignment → add/complete task → plan day → see overload → restart and retain state.
- [ ] CI runs check/lint/test/build and applicable E2E in required PR checks; keep the workflow runtime reproducible.
- [ ] Keep release gates meaningful: do not bypass failures to obtain a green badge.

## 5. Sprint planning and scope control

At Sprint Planning, prioritize **P0** items supporting a usable weekly plan: US-06, US-07, US-08, US-09 and US-10 (18 SP). P1 US-11 and US-12 (6 SP) remain important candidates, but may be deferred if observed capacity cannot support them. This is a **proposed contingency**, not a unilateral change to Delivery 02. Communicate any revision as a backlog refinement and revisit dependencies for Sprint 3 (particularly US-17, which depends on US-11).

Record actual selection and capacity, meaningful blockers, scope changes, and any work moved out of the Sprint. A carryover item is not partly counted as Done merely because effort was spent on it.

## 6. Definition of Done and release gate

Follow the shared `docs/agile/definition-of-done.md` from v0.1.0. For this increment, the gate also requires:

- [ ] Selected stories satisfy their testable acceptance criteria, with actual test evidence.
- [ ] Task and weekly planning workflows operate against persisted records.
- [ ] Overload calculations and warnings behave correctly for the specified scenario and edge cases.
- [ ] No data loss or regressions in the `v0.1.0` course, assignment or deadline functionality.
- [ ] Main PRs have traceable Issues, focused real commits, teammate review and passing required CI where supported.
- [ ] Basic keyboard, narrow-screen, form error and warning behavior have been checked.
- [ ] README, user/demo guide and architecture notes are accurate and updated.
- [ ] Sprint Review demonstrates the integrated student journey; stakeholder feedback and Retrospective improvements are recorded without invention.
- [ ] Only after the release passes review, create the **`v0.2.2`** Git tag and GitHub Release with actual scope, change summary, test results and known limitations.

**Next:** `03_Weekwise_v1.0.0_MVP.md`. Use the actual Sprint 2 result to refine Sprint 3, particularly the dependency chain for explained suggestions.
