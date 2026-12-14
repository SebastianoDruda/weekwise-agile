# Sprint Goals and Sprint Planning

The Sprints follow the course schedule: Sprint 1 from 11 to 18 November 2026 (one week), Sprint 2 from
19 November to 2 December, and Sprint 3 from 3 to 16 December (two weeks each). Each Sprint Goal started as
a proposal in Delivery 02 and became agreed at that Sprint's Planning. This file records what really
happened; dates, capacity and results are never filled in afterwards.

The GitHub Project showed other dates for a while. Sprint 1 was set to 11 – 25 November, and Sprints 2
and 3 kept provisional dates (26 November – 9 December and 10 – 23 December). The board was corrected on
2 December 2026, and every item kept its Sprint.

## Overview

| Sprint | Release | Sprint Goal | Scope | Result |
|---|---|---|---|---|
| Sprint 1 | `v0.1.0` *Usable Foundation* | Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface. | US-01 – US-05, 16 SP | Closed on 23 November. 16 of 16 SP Done, released on 15 November, Review and Retrospective held. |
| Sprint 2 | `v0.2.2` *Academic Planning* | Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full. | US-06 – US-12, 24 SP | Closed on 1 December. 24 of 24 SP Done, Review and Retrospective held, released after the Review. |
| Sprint 3 | `v1.0.0` *Weekwise MVP* | Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task. | US-13 – US-20 and #39 – #42, 33 SP | 33 of 33 SP Done. Released on 3 December, before the Review; Review and Retrospective held on 8 December; `v1.0.1` released the same evening. Sprint 1 and Sprint 3 member contribution rows are confirmed (#128, #130, #131). |

## Sprint 1

Details: [Sprint Backlog](../sprints/sprint-1/sprint-backlog.md) and
[meeting log](../sprints/sprint-1/meeting-log.md).

The Planning took place on 15 November 2026, four days after the Sprint started; the reason was not
written down. Sebastiano Druda (Scrum Master), Jacob Wieser and Tom Springer attended. Prince Kennedy and
Mikias Eyob Woldetsadik were absent and were asked to confirm the outcome.

The team agreed the Sprint Goal as proposed and selected US-01 – US-05 (16 SP), split into tasks
T1.1 – T5.6 plus Sprint-level work S1 – S7. It also agreed the [Definition of Done](definition-of-done.md)
and accepted [ADR 0001](../architecture/adr/0001-technology-stack.md) for the technology stack (SvelteKit
and SQLite). Capacity was not recorded. The only product addition during the Sprint was applying the design
system to the existing screens (#38, no story points), decided by the Scrum Master on 15 November; #37
(the Sprint 1 records) was split from #27.

The Scrum Master accepted US-01 – US-05 for the team on 15 November, after the Planning, based on the
automated tests. The pull requests #29 – #33 had been merged without the teammate review that the
Definition of Done requires; Jacob Wieser approved them on 16 November, which completed the Definition of
Done. This is recorded as a deviation in the [Sprint 1 report](../sprints/sprint-1/report.md).

The Scrum Master closed the Sprint on 23 November, after the Review, the student check and the
Retrospective. Nothing was carried over.

## Sprint 2

Details: [Sprint Backlog](../sprints/sprint-2/sprint-backlog.md) and
[meeting log](../sprints/sprint-2/meeting-log.md).

The Scrum Master selected the work on 23 November, after closing Sprint 1. There was no separate team
Planning meeting; the selection followed the release plan unchanged. The Sprint had officially started on
19 November, and the board kept the provisional dates until 2 December. This is recorded as a planning
issue.

The Sprint Goal stayed as proposed. The selection was US-06 – US-12 (24 SP), of which US-06 – US-10 were
essential (18 SP); if time ran short, US-11 and then US-12 would move out first. The quality
items #39 – #42 were not selected. Capacity per member was not recorded. The Definition of Done gained an explicit
pre-merge review gate: Tom Springer approves every pull request before it is merged. The refinement
decisions for US-08 – US-12 are in the Sprint Backlog.

**Result:** 24 of 24 SP Done and nothing carried over. The Review and the Retrospective were held, and
`v0.2.2` was released after the Review ([Sprint 2 report](../sprints/sprint-2/report.md)).

### Before Sprint 2 Planning

Before Sprint 2 the team had prepared a short checklist, because Sprint 1 Planning came late and without
capacity. The dates were confirmed (though the board was only corrected later), the Product Owner role was
agreed (Usman Rafiq, name recorded on 9 December), the Sprint 1 action was applied, and the selection was
made before work started. Member availability was **not** collected, so it became a Sprint 2 Retrospective
action.

## Sprint 3

Details: [Sprint Backlog](../sprints/sprint-3/sprint-backlog.md) and
[meeting log](../sprints/sprint-3/meeting-log.md).

The Sprint Goal stayed as proposed, and the board had the right dates from Day 1. The whole scope was
delivered: the core stories US-13 – US-17 (16 SP), the optional stories US-18 – US-20 (10 SP) and the
quality items and spike #39 – #42 (7 SP), **33 of 33 SP** in PR #80. It was merged on 3 December after a
review by Jacob Wieser and approval by Tom Springer. Line endings (#70) were also fixed. Member
availability and twice-weekly check-ins were not recorded.

**What happened next:**

- **3 December:** `v1.0.0` released, before the Sprint Review.
- **5 – 6 December:** four completed epics closed (#21, #24, #25, #26); audit follow-ups #83 – #86 fixed in
  PR #87; the GitHub Project restored.
- **7 December:** Delivery 05 (#89), lifecycle deletions (#90) and the hardening work (PR #93) merged.
- **8 December:** three external student sessions (P1 – P3) completed the `US-17` Learning Card with the
  decision `Tune`. The Retrospective (10:00 – 13:00) and the Review (14:00 – 15:00) took place with all five
  members, and the Review confirmed `Tune`. That evening PRs #96 – #98 were merged (#98: optional dark mode)
  and `v1.0.1` was released. Issues #71, #82 and #88 were closed.
- **9 December:** the `v1.0.0` milestone closed.

The pending member contribution confirmations for Sprint 1 and Sprint 3 were completed on 13 – 14 December
(#128, #130, #131; see [Sprint 3 report](../sprints/sprint-3/report.md#8-individual-contributions)).
