# Product Backlog baseline — Delivery 02

This is a **versioned snapshot** of the initial Product Backlog exactly as delivered in Delivery 02 —
*Product Vision and Initial Backlog* ([PDF](../deliveries/02-delivery-product-vision-and-initial-backlog.pdf)).
It is not the live backlog: the live, ordered Product Backlog is the
[GitHub Project](https://github.com/users/SebastianoDruda/projects/4), where each story is one Issue with
the same `US-xx` ID. Refinements (split stories, new estimates, changed priorities) happen there and are
logged in the [refinement log](#refinement-log) below; this snapshot itself is not rewritten.

- Estimates use the 1, 2, 3, 5, 8 story-point scale and are **relative sizes, not hours**.
- Priorities: **P0** essential, **P1** important, **P2** optional.
- Sprint groupings are proposals/forecasts. Only the current Sprint is agreed, at its Sprint Planning.
- Epics are a **proposed organizational grouping** added during repository setup; they are not User
  Stories and carry no Story Points.

## Overview

| ID | User story | Priority | SP | Dependencies | Epic (proposed) | Indicative sprint |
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

## Sprint 1 — proposed 16 SP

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

## Sprint 2 — indicative 24 SP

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

## Sprint 3 — indicative 16 + 5 SP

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

A story is Done when its acceptance criteria are met, the change works in the running application,
relevant tests pass, the code is integrated, and any necessary documentation is updated. The team's
detailed, current version lives in [definition-of-done.md](../agile/definition-of-done.md).

## Refinement log

Record every change made to the live backlog relative to this baseline.

| Date | Story | Change | Reason / evidence | Decided in |
|---|---|---|---|---|
| 2026-11-09 | US-01 – US-20 | Imported as GitHub Issues; no content changes. | Repository setup. | — |
| 2026-11-15 | US-01 – US-05 | Selected for Sprint 1 unchanged (16 SP); task breakdown added to each issue. | Sprint 1 Planning. | Sprint 1 Planning (2026-11-15) |
| 2026-11-15 | US-01 – US-05 | Accepted (16 SP Done); released in `v0.1.0`. | Acceptance criteria verified by automated tests. | Scrum Master, on behalf of the team |
| 2026-11-15 | US-18, US-19, US-20 | Placed in Sprint 3 and milestone `v1.0.0` as **P2 candidates** (US-19 and US-20 previously had no iteration). Not committed; selected only if Sprint 3 capacity allows. | Every backlog item gets an indicative Sprint and release on the board. | Scrum Master (2026-11-15) |
| 2026-11-23 | US-06 – US-12 | Selected for Sprint 2 unchanged (24 SP); task breakdown in the Sprint 2 Sprint Backlog. US-10 example read **per day** (daily totals, as the criterion states); availability per calendar date (US-08); several planned sessions per task (US-09); visible priority rules (US-11); JSON backup format (US-12). Wording of the stories unchanged. | [Sprint 2 Sprint Backlog — refinement decisions](../sprints/sprint-2/sprint-backlog.md#refinement-decisions). | Scrum Master (2026-11-23) |
| 2026-11-15 | #39 – #42 (new) | Quality items from the best-practices review added: Undo after archiving (1 SP), friendly database error page (2 SP), concurrent edit detection (3 SP), review of practices 101–300 (spike, 1 SP); forecast for Sprint 2 / `v0.2.2`, epic EP-01. | [Best-practices review](../architecture/best-practices-review.md). | Scrum Master (2026-11-15) |
| 2026-11-24 | #39 – #42 | Not selected for Sprint 2 (Sprint 2 Planning, 2026-11-23): moved from Sprint 2 / `v0.2.2` to Sprint 3 / `v1.0.0` as **candidates**, not committed, following the rule that every backlog item has an indicative Sprint and release. Estimates and priorities unchanged. | [Sprint 2 Sprint Backlog](../sprints/sprint-2/sprint-backlog.md). | Scrum Master (2026-11-24) |
| 2026-11-24 | EP-01 – EP-06 | Epics get the Sprint and milestone of their last planned story (EP-02 Sprint 1 / `v0.1.0`, EP-03 Sprint 2 / `v0.2.2`, the others Sprint 3 / `v1.0.0`); EP-03 closed because US-06 and US-07 are Done. Epics keep no story points. | [Backlog and board guide](../agile/backlog-management.md#current-values). | Scrum Master (2026-11-24) |
| 2026-12-06 | `#88` (new, 0 SP), `#82` (modified), reprioritization | **Added** Spike `#88` (`Validate explained task suggestions (US-17) with student experiment`, `type:spike`, `hci`, Milestone `v1.0.0`); **modified** `#82` and Sprint 3 closure to inspect the `US-17` Learning Card at the Review; **reprioritized** external validation ahead of optional Sprint 4 enhancements (`R-2`/`R-3`/`R-5`/`R-7`–`R-9`). | Strong technical tests (`295` Vitest + `148` E2E) alongside zero external student evidence on `US-17` Desirability/Value (`SUGGESTION_RULES` vs. `PRIORITY_RULES`, zero-task overdue omission in `sample-data.ts`); [experiment.md](../sprints/sprint-3/experiment.md). | Lab #06 Continuous Experimentation review (Tom Springer, pending Sprint 3 Review confirmation) |
| 2026-12-07 | Post-`v1.0.0` hardening (`#87`, `#90`, `#93`) | Merged `#87` (`#83`–`#86` closed) and `#90` (lifecycle deletions); completed remaining review refinements (`R-2`, `R-3`, `R-5`, `R-7`–`R-9`) and `v1.0.1` candidate improvements, approved and merged into `main` in PR `#93` (`dd6f331`). | Closes all 10 proposals from `best-practices-review-101-300.md` cleanly while keeping external student validation (`#88`) and Review/Retrospective (`#82`) as the final Sprint 3 focus before any Sprint 4 work. | Sebastiano Druda & Tom Springer (PR `#93` approved & merged 2026-12-07) |
| 2026-12-08 | `#88` (`US-17` experiment, PR `#96`) | Added moderator preparation & synthetic risk analysis ([simulated-feedback.md](../sprints/sprint-3/simulated-feedback.md)), reduced actual `US-17` target cohort from `5–8` to `3–5` external students, and recorded preliminary observations from the first two sessions (`P1`–`P2`, `2 of 3–5`; `P3`–`P5` pending). | Sprint 3 time constraints before 16 December; `P1`–`P2` show `2/2` unassisted comprehension (incl. Probe 2 + Probe 3A in `P2`), `2/2` reasoned override (`O`), `0/2` blockers, and a recurring `2/2` **Candidate B** signal (zero-task omission missing from *How this suggestion is made*), plus UX feedback — kept preliminary (`n < 3`) until `P3`–`P5` finish before opening follow-up issues. | Sprint 3 Lab #06 execution (Tom Springer, PR `#96`, pending Sprint 3 Review `#82`) |
| 2026-12-08 | `#88` (`US-17` Learning Card), `US-17` refinements, future refinements | Recorded the third external session (`P3`, `3 of 3–5`, `n = 3`) and completed the Learning Card with the decision **`Tune`**: keep the `SUGGESTION_RULES` ranking; (B) state in *How this suggestion is made* that only assignments with an open task can be suggested and add an Overview note listing overdue / due-within-2-days assignments with no open tasks, each linked to its page; (C) show known estimated effort not yet planned (`max(0, estimated − planned)`) without changing `minutesPerDay`; plus `P2` ergonomics (clickable *Overview* stat cards, overdue/due status in *My Work*, `h:mm` effort input). Implemented in the follow-up `US-17` refinement PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) (see [`CHANGELOG.md` `[Unreleased]`](../../CHANGELOG.md#unreleased)). **Added as future refinements (not implemented now):** dark mode (`P1`), more visual customization and recurring weekly availability in the Planner (`P3`). Candidate A (relabel the two Overview sections) not pursued. | `P1`–`P3` meet all Test Card thresholds (`3/3` comprehension, `3/3` informed override, `0/3` blockers, `0/3` ranking confusion; Probe 3 Part A `2/2`, Part B `1/1` `Correct`) with repeated specific friction around zero-task urgent assignments (`3/3`); [experiment.md](../sprints/sprint-3/experiment.md#6-learning-card--known-limitations-n--3-tune). | Recorded by the team (PR `#96`) for inspection at the Sprint 3 Review (`#82`) |
