# Sprint Goals and Sprint Planning records

Each Sprint lasts two weeks. The Sprint Goals start as the **proposals from Delivery 02**; a Sprint
Goal becomes agreed only during that Sprint's Planning (Sprint 1: agreed on 2026-11-15). Record the real outcome below; do not backfill or
invent dates, capacity or results.

> **Iteration dates in the GitHub Project.** All iterations follow the course schedule: Sprint 1
> **11–18 November 2026**, Sprint 2 **19 November – 2 December 2026** and Sprint 3 **3–16 December
> 2026**. The board was corrected on 2026-12-02: Sprint 1 had been set to 11–25 November (on
> 2026-11-15), Sprint 2 and 3 still carried the provisional dates 26 November – 9 December and
> 10 – 23 December. (The documents of 2026-12-01 already gave the course dates for Sprint 2 and 3, but
> the board itself had not been changed.) The items assigned to each iteration were kept. Change dates
> in the web UI (Project → ⋯ → Settings → *Iteration*) or through the API with the existing iteration
> IDs.

## Overview

| Sprint | Release | Sprint Goal | Selection | Status |
|---|---|---|---|---|
| Sprint 1 | `v0.1.0` — Usable Foundation | Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface. | US-01 – US-05 (16 SP), agreed | **Closed 23 Nov 2026.** 16 of 16 SP Done; `v0.1.0` released 15 Nov; Review and Retrospective held |
| Sprint 2 | `v0.2.2` — Academic Planning | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12 (24 SP), selected 23 Nov; #39 – #42 not selected | **Closed.** 24 of 24 SP Done (merged 23 Nov after Tom Springer's approval); Review and Retrospective held; `v0.2.2` released |
| Sprint 3 | `v1.0.0` — Weekwise MVP | Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task. | US-13 – US-20, `#39` – `#42` (33 SP), merged in `#80` | **33 of 33 SP Done (`#80`).** `v1.0.0` released 3 Dec (before Review); external evaluation reached `n = 3` (`3 of 3–5`: `P1`–`P3`; `US-17` Learning Card decision `Tune`); Review & Retrospective held 8 Dec; `v1.0.1` released 8 Dec (after Review); milestone `v1.0.0` closed 9 Dec; member confirmations of report section 8 open until 16 Dec |

## Sprint 1

Sprint Backlog and task breakdown: [Sprint 1 Sprint Backlog](../sprints/sprint-1/sprint-backlog.md).
Meetings: [Sprint 1 meeting log](../sprints/sprint-1/meeting-log.md).

- **Sprint period:** 11–18 November 2026 (course schedule, Deliverable 3; first recorded as 11–25 November,
  corrected on 2026-12-02); report deadline 18 November 2026, 23:55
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

- **Sprint period:** 19 November – 2 December 2026 (course schedule). The GitHub Project iteration first
  used the provisional dates 26 November – 9 December 2026; it was corrected on 2026-12-02.
- **Selection date:** 2026-11-23, by the Scrum Master, Sebastiano Druda, after the closure of Sprint 1.
  No separate team Planning meeting is recorded; the selection followed the release plan unchanged.
- **Sprint Goal:** Students can turn assignments into smaller tasks, place work in their week, and
  recognize when the plan is too full. (Unchanged from Delivery 02.)
- **Selected stories and total SP:** US-06 – US-12, **24 SP** (P0: US-06 – US-10, 18 SP). Contingency:
  US-11, then US-12 move out first. Quality candidates #39 – #42 not selected.
- **Definition of Done:** unchanged, with the **pre-merge review gate** now explicit: Tom Springer
  approves every pull request before it is merged ([Definition of Done](definition-of-done.md)).
- **Capacity / availability notes:** not recorded per member. The team used a capacity contingency
  instead: the 18 P0 points first, the P1 stories US-11 and US-12 postponed if needed. Story points are
  not hours.
- **Changes compared to the proposal and why:** none to scope; refinement decisions for US-08 – US-12
  (including the US-10 example, read per day) are in the
  [Sprint Backlog](../sprints/sprint-2/sprint-backlog.md#refinement-decisions).
- **Deviation:** the course Sprint started on 19 November while Sprint 1 was closed and the selection
  recorded on 23 November; the board showed provisional dates until 1 December. Recorded as a planning
  issue, not relabeled.
- **Outcome:** 24 of 24 SP Done, nothing carried over. Sprint Review and Retrospective held
  ([records](reviews-and-retrospectives.md)); release `v0.2.2` published after the Review
  ([report](../sprints/sprint-2/report.md), [closure](../sprints/sprint-2/closure.md)).

### Before Sprint 2 Planning (checklist prepared in Sprint 1)

Sprint 1 Planning was held four days after the Sprint period started and without recorded capacity.
To avoid repeating this, the following is prepared **before** the first day of Sprint 2:

- [x] Sprint 2 dates confirmed by the course: 19 November – 2 December 2026 (board corrected on
      1 December 2026, after the Sprint had started — see the deviation above).
- [x] Product Owner accountability agreed (confirmed by the Scrum Master on 23 November; the name,
      Usman Rafiq, was recorded in the [team agreements](team-agreements.md) on 9 December).
- [ ] Availability of each member collected for the Sprint (story points are not converted into hours).
      **Not done in Sprint 2**; carried into Sprint 3 as a Retrospective action.
- [x] Sprint 1 Retrospective action reflected: pre-merge review gate.
- [x] Selection made before the first day of the Sprint (23 November).
- [x] Sprint Goal, selection, dependencies and risks recorded here and in the Sprint Backlog;
      Definition of Done confirmed, including the pre-merge review decision.

## Sprint 3

Sprint Backlog and task breakdown: [Sprint 3 Sprint Backlog](../sprints/sprint-3/sprint-backlog.md).
Meetings: [Sprint 3 meeting log](../sprints/sprint-3/meeting-log.md).

- **Sprint period:** 3–16 December 2026 (course schedule; corrected on the GitHub Project on
  2 December 2026).
- **Sprint Goal:** Students can invite classmates to study, keep a simple list of opportunities, and
  receive explained suggestions for their next task. (Unchanged from Delivery 02.)
- **Delivered scope:** All core (`US-13`–`US-17`, 16 SP), optional (`US-18`–`US-20`, 10 SP) and
  quality/spike items (`#39`–`#42`, 7 SP) — **33 of 33 SP Done** in
  [PR #80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (merged 3 December after
  reviews by Jacob Wieser and approval by Tom Springer), plus `#70` (LF line endings).
- **Capacity / availability notes:** Not recorded per member and twice-weekly check-ins were not
  logged; `#71` was closed on 8 December after the Retrospective rated it partly effective.
- **Outcome (as of 9 December 2026):** `v1.0.0` released on 3 December before the Sprint Review;
  four completed Epics (`#21`, `#24`, `#25`, `#26`) closed on 5 December; audit follow-ups
  `#83`–`#86` closed in PR `#87` and Project `#4` restored on 6 December; Delivery 05 (`#89`),
  lifecycle deletions (`#90`), and `v1.0.1` hardening (`revisions`, PR `#93`, `517f937`) were
  approved and merged into `main` on 7 December; three external student sessions (`P1`–`P3`,
  `3 of 3–5`, 8 December) reached the minimum cohort and completed the `US-17` Learning Card
  (decision `Tune`), confirmed at the Sprint 3 Review (14:00 – 15:00, after the 10:00 – 13:00
  Retrospective, both held on 8 December 2026 with all five members). PR `#96` (experiment
  records, [simulated-feedback.md](../sprints/sprint-3/simulated-feedback.md)) and PR `#97`
  (`Tune` refinements) merged that evening and shipped in `v1.0.1` (8 December); `#71`, `#82`
  and `#88` closed on 8 December, milestone `v1.0.0` closed on 9 December, and only member
  confirmations of `report.md` section 8 remain open until 16 December
  ([closure](../sprints/sprint-3/closure.md), [report](../sprints/sprint-3/report.md)).
