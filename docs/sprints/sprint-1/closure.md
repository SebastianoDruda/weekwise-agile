# Sprint 1 — Closure: Review, student validation and Retrospective

Everything the team needed to close Sprint 1 (11–18 November 2026; first recorded as 11–25 November,
corrected on 2026-12-02): agendas, a usability evaluation
with students, and ready-to-fill records. **Sprint 1 was closed on 23 November 2026** (see the status
below). The agendas and templates below are kept as they were prepared; they do not describe what was
said at the events. Each record is filled in during or right after the real event, with its real date and
attendees, and then copied to [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md)
and the [meeting log](meeting-log.md). Progress is tracked in
[#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37).

## Status

| Activity | Status | Who | When |
|---|---|---|---|
| Teammate review of the story pull requests #29 – #33 | Done, 16 November (after the merge) | Jacob Wieser | — |
| Pre-Review check of the increment ([section 1](#1-pre-review-check-of-the-increment)) | Done, 17 November | Sebastiano Druda, with AI assistance | — |
| Student usability evaluation ([section 4](#4-student-usability-evaluation)) | Done (confirmed 23 November) | Team | Record in the research log |
| Sprint Review ([sections 2 – 3](#2-sprint-review-agenda-30-minutes)) | Done (confirmed 23 November) | Whole team; Scrum Master facilitated | Record in reviews-and-retrospectives.md |
| Sprint Retrospective ([sections 5 – 7](#5-retrospective-agenda-30-minutes)) | Done (confirmed 23 November) | Whole team; Scrum Master facilitated | Record in reviews-and-retrospectives.md |
| Product Owner accountability | Done (confirmed 23 November) | Whole team | Name to be added to the team agreements |
| Individual contributions confirmed | Done (confirmed 23 November) | Each member, for their own row | — |
| **Sprint 1 closure** | **Closed on 23 November 2026** | Scrum Master | [Report, section 10](report.md#10-final-sprint-1-closure) |

## 1. Pre-review check of the increment

On 17 November 2026 the `v0.1.0` increment was run locally from `main` on a **temporary database** and
the demonstration journey was walked through in Chrome (Sebastiano Druda, with AI assistance through
Claude Code). This is a technical check, not the Sprint Review: no stakeholder took part.

| Step | Story | Result |
|---|---|---|
| Empty app shows an explanatory empty state on the Overview | US-01, US-05 | As expected |
| Adding a course with an empty name shows “Enter a course name.” next to the field | US-03 | As expected |
| Adding a course succeeds and shows “Course added.” | US-03 | As expected |
| Submitting an empty assignment form lists 3 problems with links to the fields | US-04 | As expected |
| An assignment without effort is saved and shown as “Not estimated” | US-04 | As expected |
| Effort entered as `2,5` is shown as “2 h 30 min” | US-04 | As expected |
| The Overview lists the overdue item first (“2 days overdue”), then the upcoming one (“Due tomorrow”) | US-05 | As expected |
| After restarting the server, all records are still there | US-02 | As expected |
| Archiving keeps both assignments (“2 assignments kept”); Restore brings the course back | US-03 | As expected |
| Menu drawer on a phone-sized screen | US-01 | Not checked by hand (the browser window could not be narrowed); covered by the automated mobile tests in `tests/e2e/sidebar.e2e.ts` |

Automated evidence: 85 unit, 48 SQLite integration and 79 end-to-end tests pass on `main`, including axe
scans with WCAG 2.2 A/AA rules and a 320 px reflow check
([Actions](https://github.com/SebastianoDruda/weekwise-agile/actions?query=branch%3Amain)). Screenshots
of the increment are in [`docs/images/`](../../images/).

## 2. Sprint Review agenda (30 minutes)

Before the meeting, start the app with a separate demo database, as described in the
[demo script](demo-script.md#before-the-demo).

1. **Sprint Goal (2 min).** Read it aloud and ask: was it met?
2. **Demonstration (10 min).** Follow the [demo script](demo-script.md) with the real app.
3. **Accepted work (3 min).** US-01 – US-05, 16 SP; the review-after-merge exception
   ([Definition of Done](../../agile/definition-of-done.md#exceptions)).
4. **Feedback (10 min).** Results of the student evaluation (section 4) and comments from those present.
   For each item decide: accept, postpone or reject, and why.
5. **Backlog (5 min).** Does the Sprint 2 forecast (US-06 – US-12, 24 SP) still make sense? Which
   feedback becomes an Issue?

## 3. Sprint Review record (to fill in)

Copy this block to [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-reviews)
after the meeting and add a row to the [meeting log](meeting-log.md).

```markdown
### Sprint 1 Review — YYYY-MM-DD

- **Attendees:** … · **Absent:** … · **Stakeholders present:** … (anonymized if students)
- **Channel / duration:** …
- **Sprint Goal result:** met / partially met / not met, because …
- **Demonstrated (real increment):** demo script steps 1 – 12, `v0.1.0` from `main`
- **Accepted work:** US-01 – US-05 (16 SP); Definition of Done met on 16 November
- **Acceptance criteria:** confirmed in the running app / exceptions: …
- **Not done / carried over:** …
- **Feedback received:** (one line per observation; decisions in the research log)
- **Backlog changes decided:** (Issue links)
- **Evidence:** (recording or screenshots in `docs/sprints/sprint-1/evidence/`, only if captured)
```

## 4. Student usability evaluation

A short, task-based observation with **two or three university students**, about 10 minutes each.

**Before you start.** Use the demo database (`WEEKWISE_DB_PATH=data/demo.db npm start`) so that each
participant starts from an empty app. Explain that the app is being tested, not the person; ask for
consent to take anonymous notes; record no names, only P1, P2, P3. Do not help unless the participant
is stuck for more than a minute, and note where that happened.

| # | Task (read it aloud) | Success when |
|---:|---|---|
| 1 | “Add a course you are taking this semester.” | The course appears in My Work. |
| 2 | “Add an assignment for that course, due in three days.” | The assignment is saved without help. |
| 3 | “Where can you see when it is due?” | The participant finds it on the Overview and reads “Due in 3 days”. |
| 4 | “Where would you go to plan your week? What do the three sections mean?” | The participant explains Overview, My Work and Planner in their own words. |
| 5 | “Was anything unclear or surprising?” | Free answer; note every hesitation. |

Follow-up questions: which step was unclear; did the deadline list match your expectations; was the
optional effort field understandable; what would make you use this regularly; what should we postpone to
keep the planner simple?

**Feedback record.** One row per observation; copy the rows to the
[research log](../../agile/reviews-and-retrospectives.md#research-log).

| Participant | Date | Task | Observation | Problem or suggestion | Proposed backlog action | Decision (accept / postpone / reject) |
|---|---|---|---|---|---|---|
| P1 | | | | | | |
| P2 | | | | | | |
| P3 | | | | | | |

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Everyone may speak; we discuss the process, not people.
2. **Gather data (10 min).** What went well? What slowed us down? Use the
   [proposed reflection](report.md#7-sprint-retrospective) only as a starting point.
3. **Discuss (10 min).** Was the 16 SP plan realistic? How did we collaborate? Why was the Planning
   held on 15 November rather than on 11 November?
4. **Decide (7 min).** Choose **one or two** actions from section 6 (or others), each with an owner and
   a check for the Sprint 2 Retrospective.

## 6. Proposed improvement actions (for discussion, not agreed)

| # | Action | Proposed owner | How we check it |
|---:|---|---|---|
| 1 | **Mandatory review before merging.** A teammate other than the author approves, and all required checks are green, before a pull request is merged. | Repository administrator, with the reviewing teammate | Every merged Sprint 2 pull request shows an approval with a time before its merge time, and green checks. |
| 2 | **Capacity-aware Sprint Planning.** Each member states their availability for the Sprint; the selection is checked against it; the Planning is held on or before the first day. | Scrum Master, with the whole team | Availability and selection are recorded in [sprint-goals.md](../../agile/sprint-goals.md#before-sprint-2-planning) before Sprint 2 starts. |
| 3 | **Spread implementation and reviews.** Stories are assigned to different members; reviews rotate. | Whole team | In Sprint 2, at least three members have merged implementation work or reviews recorded on GitHub. |

## 7. Retrospective record (to fill in)

Copy this block to
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#retrospectives) after the
meeting, add a row to the [meeting log](meeting-log.md), and create an Issue for each agreed action.

```markdown
### Sprint 1 Retrospective — YYYY-MM-DD

- **Attendees:** … · **Absent:** …
- **What helped us:** …
- **What slowed us down:** …
- **Collaboration:** …
- **Was the Planning realistic?** …
- **Improvement actions (max 1–2):**

  | Action | Owner | Check at |
  |---|---|---|
  | … | … | Sprint 2 Retrospective |

- **Product Owner:** … (agreed on YYYY-MM-DD)
```

## 8. Short coordination meeting (Daily Scrum or check-in)

Use the template in the [meeting log](meeting-log.md#how-to-log-a-meeting). Agenda, about 15 minutes:
progress toward the Sprint Goal since the last meeting; what is next and who does it; impediments and
who removes them; changes to the board.
