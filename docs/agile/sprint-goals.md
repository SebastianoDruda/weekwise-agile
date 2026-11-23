# Sprint Goals and Sprint Planning records

Each Sprint lasts two weeks. The Sprint Goals start as the **proposals from Delivery 02**; a Sprint
Goal becomes agreed only during that Sprint's Planning (Sprint 1: agreed on 2026-11-15). Record the real outcome below; do not backfill or
invent dates, capacity or results.

> **Iteration dates in the GitHub Project.** Sprint 1 follows the course schedule: **11–25 November
> 2026** (set on 2026-11-15; the items assigned to each iteration were kept). Sprint 2 (from
> 26 November) and Sprint 3 (from 10 December) are two-week placeholders until the course or the team
> confirms their dates; change them in the web UI (Project → ⋯ → Settings → *Iteration*).

## Overview

| Sprint | Release | Sprint Goal | Selection | Status |
|---|---|---|---|---|
| Sprint 1 | `v0.1.0` — Usable Foundation | Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface. | US-01 – US-05 (16 SP), agreed | **Closed 23 Nov 2026.** 16 of 16 SP Done; `v0.1.0` released 15 Nov; Review and Retrospective held |
| Sprint 2 | `v0.2.2` — Academic Planning | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12 (24 SP), selected 23 Nov; #39 – #42 not selected | **In progress** — increment merged into `main` on 23 Nov after Tom Springer's review; Sprint Review pending |
| Sprint 3 | `v1.0.0` — Weekwise MVP | Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task. | US-13 – US-17 (16 SP forecast); US-18 candidate (5 SP) | Forecast |

## Sprint 1

Sprint Backlog and task breakdown: [Sprint 1 Sprint Backlog](../sprints/sprint-1/sprint-backlog.md).
Meetings: [Sprint 1 meeting log](../sprints/sprint-1/meeting-log.md).

- **Sprint period:** 11–25 November 2026 (course schedule, Deliverable 3); report deadline 18 November 2026, 23:55
- **Planning date and attendees:** 2026-11-15 — Sebastiano Druda (Scrum Master), Jacob Wieser, Tom
  Springer. Prince Kennedy and Mikias Eyob Woldetsadik were absent and are asked to confirm the outcome.
  The Planning took place four days after the Sprint period started (11 November). **Open
  clarification:** the reason is not documented; the team records it at the Retrospective.
- **Agreed Sprint Goal:** Students can open Weekwise, create courses and assignments, and reliably find
  their upcoming deadlines in a clear responsive interface. (Unchanged from Delivery 02.)
- **Selected stories and total SP:** US-01 – US-05, **16 SP**, broken into tasks T1.1 – T5.6 plus
  sprint-level work S1 – S7.
- **Definition of Done:** the [detailed checklist](definition-of-done.md) was agreed unchanged as the
  initial Definition of Done.
- **Technology stack:** [ADR 0001](../architecture/adr/0001-technology-stack.md) (SvelteKit + SQLite)
  accepted.
- **Capacity / availability notes:** not recorded at Planning. Add availability per member if the team
  wants it for Sprint 2 planning (never convert story points into hours).
- **Changes compared to the proposal and why:** none.
- **Added during the Sprint:** design system applied to the existing screens (#38, no story points),
  decided by the Scrum Master on 2026-11-15 after reviewing the running app; no new features.
- **Story acceptance:** US-01 – US-05 accepted on 2026-11-15 by Sebastiano Druda (Scrum Master), on
  behalf of the team, after the Planning session; acceptance criteria verified by automated tests. The
  teammate review required by the Definition of Done had not been done (PRs merged without it); this is
  recorded as a deviation in the [Sprint 1 report](../sprints/sprint-1/report.md#6-impediments-and-changes).
  The review followed on 2026-11-16: the story pull requests #29 – #33 were approved on GitHub by Jacob
  Wieser, which completed the Definition of Done for US-01 – US-05.
- **Sprint closure:** **closed on 2026-11-23** by the Scrum Master after the Sprint Review, the student
  evaluation and the Retrospective had taken place; nothing carried over
  ([report, section 10](../sprints/sprint-1/report.md#10-final-sprint-1-closure),
  [#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37)).

## Sprint 2

Sprint Backlog and task breakdown: [Sprint 2 Sprint Backlog](../sprints/sprint-2/sprint-backlog.md).
Meetings: [Sprint 2 meeting log](../sprints/sprint-2/meeting-log.md).

- **Sprint period:** 26 November – 9 December 2026 (placeholder iteration dates, unchanged).
- **Selection date:** 2026-11-23, by the Scrum Master, Sebastiano Druda, after the closure of Sprint 1.
  Attendees of a team Planning meeting are added to the meeting log if one is held.
- **Sprint Goal:** Students can turn assignments into smaller tasks, place work in their week, and
  recognize when the plan is too full. (Unchanged from Delivery 02.)
- **Selected stories and total SP:** US-06 – US-12, **24 SP** (P0: US-06 – US-10, 18 SP). Contingency:
  US-11, then US-12 move out first. Quality candidates #39 – #42 not selected.
- **Definition of Done:** unchanged, with the **pre-merge review gate** now explicit: Tom Springer
  approves every pull request before it is merged ([Definition of Done](definition-of-done.md)).
- **Capacity / availability notes:** to be added per member in the Sprint Backlog.
- **Changes compared to the proposal and why:** none to scope; refinement decisions for US-08 – US-12
  (including the US-10 example, read per day) are in the
  [Sprint Backlog](../sprints/sprint-2/sprint-backlog.md#refinement-decisions).
- **Deviation:** development started on 23 November, before the first day of the iteration
  (26 November), because Sprint 1 had no work left.

### Before Sprint 2 Planning (checklist prepared in Sprint 1)

Sprint 1 Planning was held four days after the Sprint period started and without recorded capacity.
To avoid repeating this, the following is prepared **before** the first day of Sprint 2:

- [ ] Sprint 2 dates confirmed by the course (placeholder iteration dates kept).
- [x] Product Owner accountability agreed (confirmed by the Scrum Master on 23 November; name to be
      recorded in the [team agreements](team-agreements.md)).
- [ ] Availability of each member collected for the Sprint (story points are not converted into hours).
- [x] Sprint 1 Retrospective action reflected: pre-merge review gate.
- [x] Selection made before the first day of the Sprint (23 November).
- [x] Sprint Goal, selection, dependencies and risks recorded here and in the Sprint Backlog;
      Definition of Done confirmed, including the pre-merge review decision.

## Sprint 3

Planned after the Sprint 2 Review and Retrospective. See
[release plan v1.0.0](../product/release-plans/v1.0.0-mvp.md).
