# Sprint Reviews, Retrospectives and research log

This file records only what actually happened. When something was not written down at the time, it says
so and is not reconstructed afterwards.

## Sprint Reviews

### Sprint 1 Review — held before 23 November 2026

The Scrum Master, Sebastiano Druda, confirmed on 23 November that the Review took place. The team showed
`v0.1.0` from `main`, following the [demo script](../sprints/sprint-1/demo-script.md). US-01 – US-05
(16 SP) were accepted; they met the Definition of Done on 16 November, and nothing was carried over.

The date, attendees, feedback and backlog decisions were not written down. The participants can still add
them.

### Sprint 2 Review — held by 1 December 2026

The Scrum Master confirmed on 1 December that the Review took place, as stated in the
[Sprint 2 report](../sprints/sprint-2/report.md). The exact date, channel and attendees were not written
down. No external stakeholder took part; the team reviewed the increment itself.

- **Sprint Goal:** met. Students can break assignments into tasks, place work in their week, and see when
  a day is too full.
- **Shown:** the full journey on `main`, following the 12-step
  [demo script](../sprints/sprint-2/demo-script.md): US-06 – US-12, data kept after a restart, and backup
  and restore.
- **Accepted:** US-06 – US-12, 24 of 24 SP. Each story was merged on 23 November after Tom Springer's
  approval (PRs #58 – #64), and the Scrum Master accepted them for the team on 1 December. Nothing was
  carried over.
- **Feedback:**
  - An internal UI review found the inline forms dense and the day cards hard to scan. Accepted: focused
    dialogs and a shared week timeline came in PR #67.
  - All five members tested the merged increment, and the 12 steps worked as expected.
  - On Windows, Tom Springer saw `CRLF` line-ending warnings from `npm run lint` (29 November). Accepted:
    chore #70 for Sprint 3.
- **Backlog changes:** no change in scope. The Sprint 3 forecast stayed at US-13 – US-17 (16 SP), a
  student evaluation of the full MVP was planned for Sprint 3, and #70 and #71 were added.
- **Evidence:** the screenshots of that time
  ([`v0.2.2`](https://github.com/SebastianoDruda/weekwise-agile/tree/v0.2.2/docs/images)) and the green checks
  on `main` on 1 December.

### Sprint 3 Review — 2026-12-08

Held on Tuesday 8 December 2026, 14:00 – 15:00, after the Retrospective of the same morning. All five
members attended: Sebastiano Druda, Tom Springer, Jacob Wieser, Prince Kennedy and Mikias Eyob
Woldetsadik. No external stakeholder is recorded. Issue: #82.

The team inspected `main` at `dd6f331`: `v1.0.0` (US-13 – US-20 and #39 – #42, 33 of 33 SP, merged in
PR #80 and released on 3 December) plus PRs #87, #89, #90 and #93. The team confirmed the `Tune` decision
of the `US-17` Learning Card (#88), based on the three student sessions (P1 – P3) held earlier that day
before the Review (exact start times were not recorded; confirmed on 13 December, #131). Nothing else
was recorded at the meeting; all 33 SP had already met the Definition of Done in PR #80.

This record was written in the evening. Everything merged or published that evening came after the
meeting and was not inspected: the `P3` record and Learning Card (#96, 21:18), the `Tune` refinements
(#97, 21:29), dark mode (#98, 22:04), release `v1.0.1` (22:18) and the license (#100, 22:20).

## Retrospectives

### Sprint 1 Retrospective — held before 23 November 2026

The Scrum Master confirmed on 23 November that the Retrospective took place. Its input was the reflection
in the [Sprint 1 report](../sprints/sprint-1/report.md#7-sprint-retrospective). The date, attendees and
other outcomes were not written down.

The action carried into Sprint 2 was a **pre-merge review gate**: every pull request is approved by a
teammate other than its author (Tom Springer) and has green checks before it is merged. Sebastiano Druda
and Tom Springer owned it, to be checked at the next Retrospective.

### Sprint 2 Retrospective — held by 1 December 2026

The Scrum Master confirmed on 1 December that the Retrospective took place, as stated in the Delivery 04
report. The exact date and attendees were not written down.

**The Sprint 1 action:** the review gate held for the pull requests #56 – #65, each approved by Tom
Springer before its merge. It did not hold for #67 – #69, merged on 24 November without approval (see the
[exceptions](definition-of-done.md#exceptions)). Release `v0.2.2` waited until after the Review.

**What helped:** the increment built on Sprint 1 without losing saved data; reviews before merging; a
single integrated user journey; and repeatable local checks while GitHub Actions was unavailable.

**What slowed us down:** the Sprint dates on the board did not match the course; many stacked pull
requests arrived at once for review; most coding and integration was done by one member with AI
assistance; written coordination was irregular; and Windows line endings caused lint warnings.

**Forecast:** the 24 SP were done mostly through one member's AI-assisted work, so the team did not treat
them as a sustainable velocity and kept the 16 SP core forecast for Sprint 3.

**Actions for Sprint 3:**

| Action | Owner | How we check it |
|---|---|---|
| Member-owned feature tracks (Study Invitations, Saved Opportunities, Explained Suggestions), with pull requests spread across the Sprint (#71) | Whole team, led by Sebastiano Druda | At least three members author implementation pull requests or record reviews before the merge |
| Correct Sprint 3 dates on the board from Day 1, availability per member, and two short check-ins per week (#71) | Sebastiano Druda and the whole team | Two check-ins per week and the availability recorded in the Sprint 3 meeting log |
| Stable LF line endings, clean lint on Windows and macOS, and green hosted checks before every merge (#70) | Tom Springer, Sebastiano Druda | `npm run lint` passes on fresh Windows and macOS clones; all checks green |

### Sprint 3 Retrospective — 2026-12-08

Held on Tuesday 8 December 2026, 10:00 – 13:00, with all five members: Sebastiano Druda, Tom Springer,
Jacob Wieser, Prince Kennedy and Mikias Eyob Woldetsadik. Issue: #82. It covered the 33 of 33 SP of
Sprint 3, released as `v1.0.0` on 3 December. It took place before the Sprint Review.

The record was written later that day. A few facts from after 13:00 were added while writing it and were
not part of the discussion: the merges of #96 – #100 and release `v1.0.1`.

**The Sprint 2 actions:**

| Action | Result | What happened |
|---|---|---|
| Stable line endings (#70) | Worked | Line endings stayed clean on Windows and macOS, and PR #93 added a *Tests on Windows* job to CI. |
| Member-owned tracks (#71) | Partly worked | Sebastiano Druda, Tom Springer and Jacob Wieser authored or reviewed PR #80, but putting all 33 SP into that one pull request on 3 December meant closing the track pull requests #74 – #79. Prince Kennedy and Mikias Eyob Woldetsadik have no recorded implementation pull requests (later, on 11 December, they wrote #109 and #110). |
| Dates, availability and check-ins (#71) | Partly worked | The board dates were correct from Day 1. Availability and the twice-weekly check-ins were not recorded, and written daily coordination started only on 5 December. |

**What helped:**

- **The layered architecture** ([ADR 0005](../architecture/adr/0005-feature-folders-inside-layers.md)).
  Separate domain, server and UI layers, checked by ESLint, let the team add *Connect* and *Suggested
  next* (migrations 8 – 11) and later assignment completion (schema version 12, backup format 3) without
  breaking existing data.
- **A spike with a concrete result.** Spike #42 turned quality work into ten specific fixes, R-1 – R-10.
- **Working CI again.** With GitHub Actions back, type checks, lint, unit and integration tests, and
  end-to-end tests with accessibility scans ran on every change, with the unit and integration tests also
  on Windows. This kept regressions out of `main`.
- **Structured testing with students.** The Test Card and Learning Card from Lab 6 made US-17 testable
  with three external students (P1 – P3) and led directly to the improvements in #97.
- **The mid-Sprint audit.** Tom Springer's audit of the repository and board on 5 December (#82 – #86,
  fixed in #87) caught drifting epics, broken board views, old release notes and UI and CI issues in
  time.

**What slowed us down:**

- **Releasing on Day 1.** Tagging `v1.0.0` on 3 December left little time for review and documentation,
  and the release came before the Sprint Review.
- **One large pull request instead of tracks.** Putting all 33 SP into PR #80 replaced the member-owned
  tracks (#74 – #79), and as a result Prince Kennedy's and Mikias Eyob Woldetsadik's Sprint 3 work did
  not appear in the repository records (until #109 and #110 on 11 December).
- **Merges without approval.** PR #80 was reviewed by Jacob Wieser and approved by Tom Springer, but #73
  and #81 were merged without approval, and later #90 – #92 and #96 – #103 too (see the
  [exceptions](definition-of-done.md#exceptions)).
- **Testing with students after the release.** The student sessions ran after `v1.0.0`, so their
  findings needed a patch release instead of being part of the MVP.
- **Late coordination records.** Availability and check-ins were not logged up front, and written
  coordination started only on 5 December.

**Actions:**

| Action | Owner | How we check it |
|---|---|---|
| One pull request per member-owned track, each with an assignee and a reviewer before the merge. The board and `docs/` are updated in the same pull request as the code. | Sebastiano Druda, Tom Springer | No Definition of Done exceptions on `main`, and at least three different pull request authors. |
| Test with students in the first half of the Sprint, so their findings and fixes land before the Review and the release tag. | Tom Springer, Jacob Wieser | The Learning Card and the Review notes are on `main` before a release is tagged. |

Sprint 3 was the last Sprint of the course, so these actions apply to any future continuation of the
project.

## Research log

The plan from Delivery 02 was to ask a few students how they track assignments today, and to watch
whether they can create and find an assignment in Weekwise without help.

**Sprint 1.** A student usability check took place before 23 November (confirmed by the Scrum Master on
23 November). Its observations were never written down here and are not reconstructed.

**Sprint 2.** No external student or stakeholder took part. The five team members tested the merged
increment after 24 November ([Sprint 2 closure](../sprints/sprint-2/closure.md)). As developers they
count as internal testers, not independent stakeholders.

**Sprint 3.** On 8 December 2026 (before the 14:00 Sprint 3 Review; exact start times were not recorded)
Tom Springer ran moderated sessions with three external university students, P1 – P3, on the local MVP
with demo data (`main` at `dd6f331`). Each session had two parts: a
15-minute test of the explained suggestion (`US-17`, issue #88) and a short walkthrough of the app. The
method and the full results are in the [Sprint 3 experiment](../sprints/sprint-3/experiment.md). Three
sessions is the planned minimum (3 – 5). With all three done, the team chose **`Tune`** in the Learning
Card, and the Sprint 3 Review confirmed it the same day.

| Participant | What we observed | Decision |
|---|---|---|
| P1 | Understood why *Solve exercises 1–4* was suggested, and in the second probe correctly explained why the larger assignment came first. Still preferred to start with the overdue and due-today items. Noted that *How this suggestion is made* does not say that assignments without tasks are left out. In the walkthrough: found the UI simple and clear, hesitated briefly on how to get from *My Work* to *Planner*, and missed a dark mode. | Feeds into `Tune`. Dark mode later shipped as an option in `v1.0.1`. |
| P2 | Understood that assignments without tasks are left out of *Next tasks* and *Suggested next*, and explained the suggestion correctly. Also understood that an unestimated task means the work may take longer. Still chose the overdue and due-today items first. Second participant to ask that *How this suggestion is made* mention assignments without tasks. In the walkthrough: suggested highlighting overdue items in *My Work*, making the *Overview* counters clickable, and accepting `h:mm` as well as decimal hours. | Feeds into `Tune`. |
| P3 | Started with the overdue and due-today items, then explained the suggestion correctly and saw it as advice next to the deadline list. Answered both effort questions correctly. Third participant to ask for a reminder about urgent assignments that have no tasks yet, and suggested showing the effort not yet planned. In the walkthrough: found the app clean and well organized and would use it in exam periods. Also suggested more visual options and recurring weekly availability in *Planner*. | `Tune` accepted: the ranking stays, the explanation and the Overview reminder improve, implemented in PR #97. The visual options and recurring availability are kept for the future backlog. |

All three participants understood the suggestion, made an informed choice of their own, and were never
blocked. All three also asked, independently, for clearer handling of urgent assignments without tasks;
that is what the `Tune` decision addressed.
