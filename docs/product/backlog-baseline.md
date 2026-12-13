# Product Backlog baseline — Delivery 02

This is a fixed copy of the first Product Backlog, as submitted in Delivery 02, *Product Vision and Initial
Backlog* ([PDF](../deliveries/02-delivery-product-vision-and-initial-backlog.pdf)). It is not the live
backlog. The live, ordered Product Backlog is the
[GitHub Project](https://github.com/users/SebastianoDruda/projects/4), where each story is one issue with the
same `US-xx` ID. Changes such as split stories, new estimates or new priorities are made there and listed in
the [refinement log](#refinement-log) at the end; the copy itself is not rewritten.

- Estimates use the scale 1, 2, 3, 5, 8 story points. They are relative sizes, not hours.
- Priorities: **P0** essential, **P1** important, **P2** optional.
- The Sprint for each story is a forecast. Only the current Sprint is agreed, at its Sprint Planning.
- The epics were added when the repository was set up, to group the stories. They are not user stories and
  have no story points.

## Overview

| ID | User story | Priority | SP | Dependencies | Epic | Forecast Sprint |
|---|---|---|---:|---|---|---|
| US-01 | Find my way around | P0 | 2 | — | EP-01 | Sprint 1 |
| US-02 | Keep my information | P0 | 3 | US-01 | EP-01 | Sprint 1 |
| US-03 | Organize courses | P0 | 3 | US-02 | EP-02 | Sprint 1 |
| US-04 | Track assignments | P0 | 5 | US-03 | EP-02 | Sprint 1 |
| US-05 | See approaching deadlines | P0 | 3 | US-04 | EP-02 | Sprint 1 |
| US-06 | Break down an assignment | P0 | 5 | US-04 | EP-03 | Sprint 2 |
| US-07 | See task progress | P0 | 2 | US-06 | EP-03 | Sprint 2 |
| US-08 | Set available study time | P0 | 3 | US-02 | EP-04 | Sprint 2 |
| US-09 | Plan tasks for the week | P0 | 5 | US-06, US-08 | EP-04 | Sprint 2 |
| US-10 | Spot overloaded days | P0 | 3 | US-08, US-09 | EP-04 | Sprint 2 |
| US-11 | Understand basic priorities | P1 | 3 | US-05, US-06 | EP-04 | Sprint 2 |
| US-12 | Protect my saved work | P1 | 3 | US-02 | EP-01 | Sprint 2 |
| US-13 | Draft a study invitation | P1 | 3 | US-04 | EP-05 | Sprint 3 |
| US-14 | Share an invitation | P1 | 2 | US-13 | EP-05 | Sprint 3 |
| US-15 | Save useful opportunities | P1 | 3 | US-02 | EP-06 | Sprint 3 |
| US-16 | Find relevant saved opportunities | P1 | 3 | US-15 | EP-06 | Sprint 3 |
| US-17 | Get an explained suggestion | P1 | 5 | US-10, US-11 | EP-04 | Sprint 3 |
| US-18 | Preview a different plan | P2 | 5 | US-09, US-10 | EP-04 | Sprint 3 (candidate) |
| US-19 | Save an opportunity to my calendar | P2 | 2 | US-15 | EP-06 | — |
| US-20 | See interest-based matches | P2 | 3 | US-16, US-17 | EP-06 | — |

| Grouping | Story Points |
|---|---:|
| Sprint 1 (US-01 – US-05) | 16 |
| Sprint 2 (US-06 – US-12) | 24 |
| Sprint 3 focus (US-13 – US-17) | 16 |
| **Core total** | **56** |
| Optional (US-18 5, US-19 2, US-20 3) | 10 |

## Sprint 1 — proposed, 16 SP

**Goal (Delivery 02):** Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface.

### US-01 — Find my way around

**P0 · 2 SP · Depends on:** none

As a student, I want clear navigation so that I can easily find my study information.

**Acceptance:** Overview, My Work and Planner are visible; layouts remain usable on narrow screens; keyboard navigation and empty states are understandable.

### US-02 — Keep my information

**P0 · 3 SP · Depends on:** US-01

As a student, I want my data to be stored locally so that I can continue after closing the app.

**Acceptance:** First launch prepares local storage; records survive restart; normal startup does not replace saved data; sample data is labeled as such.

### US-03 — Organize courses

**P0 · 3 SP · Depends on:** US-02

As a student, I want to add and maintain my courses so that assignments stay organized.

**Acceptance:** Courses can be added, renamed and archived; blank course names show an error; archiving does not delete related assignments.

### US-04 — Track assignments

**P0 · 5 SP · Depends on:** US-03

As a student, I want to record assignments with deadlines so that I know what each course requires.

**Acceptance:** Assignment has a title, course and valid due date; it can be edited; effort is optional and unknown effort is clearly shown.

### US-05 — See approaching deadlines

**P0 · 3 SP · Depends on:** US-04

As a student, I want to see upcoming and overdue assignments so that I can plan ahead.

**Acceptance:** Items appear in date order; overdue work is distinguishable; selecting an item opens its details; empty lists have a helpful message.

## Sprint 2 — forecast, 24 SP

**Goal (Delivery 02):** Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is too full.

### US-06 — Break down an assignment

**P0 · 5 SP · Depends on:** US-04

As a student, I want to split assignments into smaller tasks so that I know where to start.

**Acceptance:** Tasks can be added, changed, reordered and removed; each task stays linked to its assignment; deletion asks for confirmation.

### US-07 — See task progress

**P0 · 2 SP · Depends on:** US-06

As a student, I want to mark tasks as complete so that I can see how much work remains.

**Acceptance:** Tasks can be completed and reopened; assignment progress updates correctly; the status persists after restart.

### US-08 — Set available study time

**P0 · 3 SP · Depends on:** US-02

As a student, I want to record my available study hours so that my plan fits my week.

**Acceptance:** Availability can be entered for each day; negative values are rejected; zero hours and unknown availability are treated differently.

### US-09 — Plan tasks for the week

**P0 · 5 SP · Depends on:** US-06, US-08

As a student, I want to place tasks on specific days so that I have a realistic weekly plan.

**Acceptance:** A task can be planned for a date and duration; changes update the week; planned hours are saved and validated.

### US-10 — Spot overloaded days

**P0 · 3 SP · Depends on:** US-08, US-09

As a student, I want to see when planned work exceeds my availability so that I can adjust my plan.

**Acceptance:** Daily totals are compared with capacity; 20 hours planned versus 12 available shows 8 hours over; changes recalculate the warning.

### US-11 — Understand basic priorities

**P1 · 3 SP · Depends on:** US-05, US-06

As a student, I want a clear order of unfinished tasks so that I can decide what to do next.

**Acceptance:** Upcoming and overdue tasks are ranked using visible rules; ties are consistent; no task is changed or completed automatically.

### US-12 — Protect my saved work

**P1 · 3 SP · Depends on:** US-02

As a student, I want to back up and restore my information so that I do not lose my study plan.

**Acceptance:** A backup can be exported; restore requires confirmation; invalid or incompatible data never overwrites current records.

## Sprint 3 — forecast, 16 + 5 SP

**Goal (Delivery 02):** Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task.

### US-13 — Draft a study invitation

**P1 · 3 SP · Depends on:** US-04

As a student, I want to prepare an invitation so that I can ask classmates to study together.

**Acceptance:** An invitation can start from an assignment or a topic; date, place and message are editable; drafts can be saved locally.

### US-14 — Share an invitation

**P1 · 2 SP · Depends on:** US-13

As a student, I want to copy or share my invitation so that I can send it using a familiar channel.

**Acceptance:** Text can be copied; system sharing is optional; the app never reports that a message was delivered automatically.

### US-15 — Save useful opportunities

**P1 · 3 SP · Depends on:** US-02

As a student, I want to save workshops, internships or events so that I can revisit them later.

**Acceptance:** Title and category are required; an optional deadline or link can be stored; records persist and sample entries are clearly fictional.

### US-16 — Find relevant saved opportunities

**P1 · 3 SP · Depends on:** US-15

As a student, I want to filter saved opportunities so that I can focus on what interests me.

**Acceptance:** Results can be filtered by category and date; tags can be viewed; empty results are clear; links open safely.

### US-17 — Get an explained suggestion

**P1 · 5 SP · Depends on:** US-10, US-11

As a student, I want to understand which task to do next so that I can make a better decision.

**Acceptance:** Suggestions consider deadlines and remaining effort; reasons are shown; missing estimates are not silently treated as zero.

### US-18 — Preview a different plan

**P2 · 5 SP · Depends on:** US-09, US-10

As a student, I want to test a change to my available time so that I can see its effect before saving.

**Acceptance:** Preview updates workload without changing saved data; Cancel keeps the original plan; Apply requires an explicit choice.

## Optional backlog — not part of an initial Sprint Goal

### US-19 — Save an opportunity to my calendar

**P2 · 2 SP · Depends on:** US-15

As a student, I want to export a saved opportunity date so that I can add it to my calendar.

**Acceptance:** The calendar file includes the selected event date; it works without an online account; no notification delivery is promised.

### US-20 — See interest-based matches

**P2 · 3 SP · Depends on:** US-16, US-17

As a student, I want opportunities to be compared with my interests so that I can notice relevant items.

**Acceptance:** Match reasons identify overlapping tags; a missing match is stated honestly; no external recommendation service is required.

## Proposed epics

| Epic | Title | Stories |
|---|---|---|
| EP-01 | Application Foundation & Experience | US-01, US-02, US-12 |
| EP-02 | Courses & Assignments | US-03, US-04, US-05 |
| EP-03 | Task Management | US-06, US-07 |
| EP-04 | Weekly Planning & Guidance | US-08, US-09, US-10, US-11, US-17, US-18 |
| EP-05 | Study Collaboration | US-13, US-14 |
| EP-06 | Academic Opportunities | US-15, US-16, US-19, US-20 |

## Baseline Definition of Done (Delivery 02)

From Delivery 02: a story is Done when its acceptance criteria are met, the change works in the running
application, relevant tests pass, the code is integrated, and any necessary documentation is updated. The
team's current, more detailed version is in [definition-of-done.md](../agile/definition-of-done.md).

## Refinement log

Every change to the live backlog compared with this baseline, in date order.

| Date | Items | Change | Reason | Decided in |
|---|---|---|---|---|
| 2026-11-09 | US-01 – US-20 | Created as GitHub issues, without changes. | Repository setup. | — |
| 2026-11-15 | US-01 – US-05 | Selected for Sprint 1 unchanged (16 SP); a task breakdown was added to each issue. | Sprint 1 Planning. | Sprint 1 Planning (2026-11-15) |
| 2026-11-15 | US-01 – US-05 | Accepted (16 SP done) and released in `v0.1.0`. | Acceptance criteria checked by automated tests. | Scrum Master, for the team |
| 2026-11-15 | US-18, US-19, US-20 | Placed in Sprint 3 and the `v1.0.0` milestone as **P2 candidates**; before, US-19 and US-20 had no Sprint. Not committed: selected only if Sprint 3 has room. | Every backlog item gets a forecast Sprint and release on the board. | Scrum Master (2026-11-15) |
| 2026-11-15 | #39 – #42 (new) | Quality items from the best-practices review added: Undo after archiving (1 SP), a friendly database error page (2 SP), detecting edits made at the same time (3 SP), and a spike to review practices 101 – 300 (1 SP). Forecast for Sprint 2 and `v0.2.2`, epic EP-01. | [Best-practices review](../architecture/best-practices-review.md). | Scrum Master (2026-11-15) |
| 2026-11-23 | US-06 – US-12 | Selected for Sprint 2 unchanged (24 SP), with the task breakdown in the Sprint 2 Sprint Backlog. Clarified: the US-10 example is read **per day**, as the criterion says; hours are set per calendar date (US-08); a task can have several planned sessions (US-09); the priority rules are visible (US-11); backups use JSON (US-12). The wording of the stories is unchanged. | [Sprint 2 refinement decisions](../sprints/sprint-2/sprint-backlog.md#refinement-decisions). | Scrum Master (2026-11-23) |
| 2026-11-24 | #39 – #42 | Not selected at Sprint 2 Planning (23 November). Moved from Sprint 2 and `v0.2.2` to Sprint 3 and `v1.0.0` as **candidates**, not committed, so that every item keeps a forecast Sprint and release. Estimates and priorities unchanged. | [Sprint 2 Sprint Backlog](../sprints/sprint-2/sprint-backlog.md). | Scrum Master (2026-11-24) |
| 2026-11-24 | EP-01 – EP-06 | Each epic gets the Sprint and milestone of its last planned story (EP-02 Sprint 1 and `v0.1.0`, EP-03 Sprint 2 and `v0.2.2`, the others Sprint 3 and `v1.0.0`). EP-03 is closed because US-06 and US-07 are done. Epics still have no story points. | [Backlog and board guide](../agile/backlog-management.md#current-values). | Scrum Master (2026-11-24) |
| 2026-12-06 | #88 (new, 0 SP), #82 (changed), order | **Added** spike #88, *Validate explained task suggestions (US-17) with student experiment* (`type:spike`, `hci`, milestone `v1.0.0`). **Changed** #82 and the Sprint 3 closure, so the Review would look at the US-17 Learning Card. **Moved** the test with students ahead of further improvements (R-2, R-3, R-5, R-7 – R-9). | Strong technical tests (295 Vitest and 148 end-to-end tests on `main` after PR #87) but no evidence from students on whether US-17 is valuable: the two lists use different rules, and overdue assignments without tasks are left out of the suggestion. See the [experiment](../sprints/sprint-3/experiment.md). | Lab 6 review (Tom Springer), to be confirmed at the Sprint 3 Review |
| 2026-12-07 | Work after `v1.0.0` (#87, #90, #93) | Merged #87 (closing #83 – #86) and #90 (deleting assignments and courses). The remaining best-practice items (R-2, R-3, R-5, R-7 – R-9) and other improvements for `v1.0.1` were approved and merged in PR #93 (`dd6f331`). | Finishes all ten proposals of the review of practices 101 – 300, and leaves the test with students (#88) and the Review and Retrospective (#82) as the last focus of Sprint 3. | Sebastiano Druda and Tom Springer (PR #93, merged 2026-12-07) |
| 2026-12-08 | #88 (US-17 experiment, PR #96) | Added the [moderator preparation](../sprints/sprint-3/simulated-feedback.md), reduced the US-17 target from five to eight external students to three to five (decided on 7 December), and recorded the first two sessions (P1, P2) as preliminary. | Not enough time in Sprint 3 before 16 December. P1 and P2: 2 of 2 understood without help, 2 of 2 made an informed choice, nobody got stuck, and both asked the same thing (candidate B: say that assignments without tasks are left out). Kept preliminary until at least three sessions. | Lab 6 sessions (Tom Springer, PR #96), for the Sprint 3 Review (#82) |
| 2026-12-08 | #88 (US-17 Learning Card), US-17 refinements, ideas for later | Recorded the third session (P3) and completed the Learning Card with the decision **`Tune`**. The ranking stays. (B) *How this suggestion is made* says that only assignments with an open task can be suggested, and a note on the Overview lists overdue or nearly-due assignments without open tasks, each linked to its page. (C) The estimated work not yet planned is shown, without changing the work per day. P2's requests are added: clickable Overview counters, overdue and due status in My Work, and `h:mm` input. Built in PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) and released in [`v1.0.1`](../releases/v1.0.1.md). **Kept for later:** more visual options and recurring weekly availability (P3). Dark mode (P1) was first kept for later too, then built the same evening in PR [#98](https://github.com/SebastianoDruda/weekwise-agile/pull/98) and released in `v1.0.1`. Candidate A (renaming the two Overview sections) was not needed. | P1 – P3 met every Test Card threshold (3 of 3 understood, 3 of 3 informed choices, nobody stuck, nobody confused the two lists; probe 3 part A 2 of 2 and part B 1 of 1 correct), and all three asked about urgent assignments without tasks. See the [Learning Card](../sprints/sprint-3/experiment.md#6-learning-card--known-limitations-n--3-tune). | Recorded by the team (PR #96) for the Sprint 3 Review (#82) |
