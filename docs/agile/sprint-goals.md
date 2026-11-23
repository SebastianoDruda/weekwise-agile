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
| Sprint 2 | `v0.2.2` — Academic Planning | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12 (24 SP forecast); quality candidates #39 – #42 (7 SP) optional until refined | Forecast, not committed |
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

Planned after the Sprint 1 Review and Retrospective. See
[release plan v0.2.2](../plans/02_Weekwise_v0.2.2_Academic_Planning.md). The 24 SP are a forecast from
Delivery 02, not a commitment; the selection is made at Planning against the recorded availability.

### Before Sprint 2 Planning

Sprint 1 Planning was held four days after the Sprint period started and without recorded capacity.
To avoid repeating this, the following is prepared **before** the first day of Sprint 2:

- [ ] Sprint 2 dates confirmed (placeholder: 26 November – 9 December 2026).
- [ ] Product Owner accountability agreed and recorded in the [team agreements](team-agreements.md).
- [ ] Availability of each member collected for the Sprint (story points are not converted into hours).
- [ ] Sprint 1 Review feedback and Retrospective actions reflected in the Product Backlog.
- [ ] Planning date set on or before the first day of the Sprint, with all five members invited.
- [ ] At Planning: Sprint Goal, selection within capacity, dependencies and risks recorded here and in
      the meeting log; Definition of Done confirmed, including the pre-merge review decision.

## Sprint 3

Planned after the Sprint 2 Review and Retrospective. See
[release plan v1.0.0](../plans/03_Weekwise_v1.0.0_MVP.md).
