# Sprint 1 — Closure

Everything the team prepared to close Sprint 1: a check of the increment, the agendas of the Review and the
Retrospective, the student usability check and the closure checklist. **Sprint 1 was closed on 23 November
2026.** The agendas are kept as they were prepared; they do not describe what was said at the meetings. The
records of the meetings are in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md)
and the [meeting log](meeting-log.md). The closure work was tracked in #37.

## Status

| Activity | Result | Who | When |
|---|---|---|---|
| Teammate review of the story pull requests #29 – #33 | Done, after the merge | Jacob Wieser | 16 November |
| Check of the increment ([section 1](#1-pre-review-check-of-the-increment)) | Done | Sebastiano Druda, with AI assistance | 17 November |
| Student usability check ([section 4](#4-student-usability-evaluation)) | Held (confirmed 23 November) | Team | Before 23 November |
| Sprint Review ([sections 2 – 3](#2-sprint-review-agenda-30-minutes)) | Held (confirmed 23 November) | Whole team, led by the Scrum Master | Before 23 November |
| Sprint Retrospective ([sections 5 – 7](#5-retrospective-agenda-30-minutes)) | Held (confirmed 23 November) | Whole team, led by the Scrum Master | Before 23 November |
| Product Owner agreed | Done (confirmed 23 November; name recorded on 9 December) | Whole team | — |
| Individual contributions confirmed | Partly: confirmed by the Scrum Master on 23 November; Prince Kennedy confirmed his row on 10 December; Jacob Wieser and Tom Springer confirmed their rows on 13 December; Mikias Eyob Woldetsadik's row still waits for his additions or confirmation (#128) | Each member, for their own row | — |
| **Sprint 1 closed** ([section 8](#8-final-release-and-closure-checklist)) | **Done** | Scrum Master | 23 November |

## 1. Pre-review check of the increment

On 17 November 2026 Sebastiano Druda ran `v0.1.0` from `main` on a temporary database and walked through
the demo in Chrome, with AI assistance (Claude Code). This was a technical check, not the Sprint Review: no
stakeholder took part.

| Step | Story | Result |
|---|---|---|
| The empty app shows a helpful empty state on the Overview | US-01, US-05 | As expected |
| A course with an empty name shows "Enter a course name." next to the field | US-03 | As expected |
| Adding a course works and shows "Course added." | US-03 | As expected |
| An empty assignment form lists 3 problems, each linked to its field | US-04 | As expected |
| An assignment without effort is saved and shown as "Not estimated" | US-04 | As expected |
| Effort `2,5` is shown as "2 h 30 min" | US-04 | As expected |
| The Overview shows the overdue item first ("2 days overdue"), then the upcoming one ("Due tomorrow") | US-05 | As expected |
| After a server restart, every record is still there | US-02 | As expected |
| Archiving keeps both assignments ("2 assignments kept"); Restore brings the course back | US-03 | As expected |
| Menu drawer on a phone-sized screen | US-01 | Not checked by hand (the window could not be made narrow enough); covered by the automated mobile tests |

**Automated tests on `main`:** 85 unit, 48 SQLite integration and 79 end-to-end tests passed, including
accessibility scans (WCAG 2.2 A/AA) and a 320 px layout check. Screenshots of that time:
[docs/images/ on 15 November](https://github.com/SebastianoDruda/weekwise-agile/tree/5cd4f13/docs/images).

## 2. Sprint Review agenda (30 minutes)

Start the app with a separate demo database first, as in the [demo script](demo-script.md#before-the-demo).

1. **Sprint Goal (2 min).** Read it out and ask: was it met?
2. **Demo (10 min).** Follow the [demo script](demo-script.md) in the real app.
3. **Accepted work (3 min).** US-01 – US-05, 16 SP, and the review given after the merge
   ([exception](../../agile/definition-of-done.md#exceptions)).
4. **Feedback (10 min).** The student observations (section 4) and comments from those present. For each,
   decide: accept, postpone or reject, and why.
5. **Backlog (5 min).** Does the Sprint 2 forecast (US-06 – US-12, 24 SP) still make sense? Which feedback
   becomes an Issue?

## 3. Sprint Review record

The Review was held before 23 November, as the Scrum Master confirmed that day. `v0.1.0` was shown, US-01 –
US-05 (16 SP) were accepted and nothing was carried over. The date, attendees and feedback were not written
down. Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-1-review--held-before-23-november-2026).

## 4. Student usability evaluation

A short observation with two or three university students, about 10 minutes each, in the demo database
(`WEEKWISE_DB_PATH=data/demo.db npm start`) so that each person starts from an empty app. Tell them the app
is being tested, not them; ask for consent to take anonymous notes and write only P1, P2, P3. Do not help
unless they are stuck for more than a minute, and note where that happened.

| # | Task (read it out) | Success when |
|---:|---|---|
| 1 | "Add a course you are taking this semester." | The course appears in My Work. |
| 2 | "Add an assignment for that course, due in three days." | It is saved without help. |
| 3 | "Where can you see when it is due?" | They find it on the Overview and read "Due in 3 days". |
| 4 | "Where would you plan your week? What do the three sections mean?" | They explain Overview, My Work and Planner in their own words. |
| 5 | "Was anything unclear or surprising?" | Free answer; note every hesitation. |

Follow-up questions: which step was unclear; did the deadline list match what you expected; was the optional
effort field clear; what would make you use this regularly; what should we leave out to keep it simple?

**Result:** the check took place before 23 November (confirmed by the Scrum Master). The observations were
never written down and are not reconstructed.

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Everyone can speak; we talk about the process, not about people.
2. **Gather data (10 min).** What went well? What slowed us down? Use the
   [reflection in the report](report.md#7-sprint-retrospective) only as a starting point.
3. **Discuss (10 min).** Was 16 SP realistic? How did we work together? Why was the Planning held on
   15 November instead of 11 November?
4. **Decide (7 min).** Pick one or two actions from section 6 (or others), each with an owner and a check
   for the Sprint 2 Retrospective.

## 6. Improvement actions

These were proposed for discussion. The Retrospective adopted the first one.

| # | Action | Owner | How we check it |
|---:|---|---|---|
| 1 | **Review before merging.** A teammate other than the author approves, and all checks are green, before a pull request is merged. | Repository administrator and the reviewer | Every Sprint 2 pull request shows an approval earlier than its merge, and green checks. |
| 2 | **Plan with capacity in mind.** Each member gives their availability, the selection is checked against it, and the Planning happens on or before the first day. | Scrum Master and the whole team | Availability and selection are recorded in [Sprint Goals](../../agile/sprint-goals.md#before-sprint-2-planning) before Sprint 2 starts. |
| 3 | **Share implementation and reviews.** Stories go to different members, and reviews rotate. | Whole team | In Sprint 2, at least three members have merged work or recorded reviews. |

## 7. Retrospective record

The Retrospective was held before 23 November, as the Scrum Master confirmed that day. The action carried
into Sprint 2 is the review before merging, with Tom Springer as the approving teammate. The date, attendees
and other outcomes were not written down. Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-1-retrospective--held-before-23-november-2026).

## 8. Final release and closure checklist

The Scrum Master, Sebastiano Druda, closed Sprint 1 on 23 November 2026, after confirming that every closure
activity was done.

- [x] Every planned story has a verified result: US-01 – US-05 Done, 16 SP.
- [x] Release `v0.1.0` published on 15 November, before the Review
      ([release exception](../../agile/release-process.md#exceptions)).
- [x] Sprint Review held (confirmed 23 November).
- [x] Student usability check held (confirmed 23 November).
- [x] Retrospective held; the review gate before merging applies in Sprint 2, with Tom Springer as approver.
- [ ] Each member's contribution confirmed: confirmed by the Scrum Master on 23 November, by Prince Kennedy
      on 10 December and by Jacob Wieser and Tom Springer on 13 December; Mikias Eyob Woldetsadik still to
      add or confirm (#128).
- [x] Board and documents up to date: Sprint 1 items Done, #37 closed, nothing carried over.

**Not written down at the time, and left to the participants:** the dates and attendees of the Review and
the Retrospective, the student observations and each member's own row in the report.
