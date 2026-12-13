# Sprint 2 — Closure

Everything the team used to close Sprint 2: the check of the increment after the merge, the agendas and
outcomes of the Review and the Retrospective, the student usability protocol prepared for Sprint 3, and the
release checklist. **Sprint 2 was closed with 24 of 24 SP Done and nothing carried over.** The Scrum Master,
Sebastiano Druda, confirmed on 1 December 2026 that the Review and the Retrospective were held, as stated in
the Delivery 04 report; their date, channel and attendees were not written down. The meeting records are in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) and the
[meeting log](meeting-log.md).

The board first showed placeholder dates for Sprint 2 (26 November – 9 December). They were corrected to the
course dates, 19 November – 2 December, in the documents on 1 December and on the board on 2 December.

## Status

| Activity | Result | Who | When |
|---|---|---|---|
| Review of the Sprint 2 pull requests #56 – #65 before the merge | Done | Tom Springer | 23 November |
| Story pull requests #58 – #64 merged into `main` | Done | Sebastiano Druda, after Tom Springer's approval | 23 November |
| Pull requests #67 – #69 (UI clarity, repository structure, README) merged | Done, **without approval** ([exception](../../agile/definition-of-done.md#exceptions)) | Sebastiano Druda | 24 November, 00:06 – 00:17 |
| Checks run locally while GitHub Actions was down | Done | Sebastiano Druda (macOS), Tom Springer (Windows) | 23 – 24 and 29 November |
| Checks run again on GitHub after the reset (CI, E2E, Repository checks) | All green on `7fdce0f` | GitHub Actions | 1 December |
| Team testing of the merged increment ([section 1](#1-post-merge-check-and-team-testing-of-the-increment)) | Done | All five members | 24 November – 1 December |
| Student usability evaluation ([section 4](#4-student-usability-evaluation)) | Moved to Sprint 3, for the complete MVP | Team | Sprint 3 |
| Sprint Review ([sections 2 – 3](#2-sprint-review-agenda-30-minutes)) | Held; 24 SP accepted; no external stakeholder | Team, led by the Scrum Master | By 1 December (confirmed that day) |
| Sprint Retrospective ([sections 5 – 7](#5-retrospective-agenda-30-minutes)) | Held; three actions agreed (#70, #71) | Team, led by the Scrum Master | By 1 December (confirmed that day) |
| Individual contributions confirmed | Done, by each member (reported by the Scrum Master on 1 December) | Whole team | [Report, section 8](report.md#8-individual-contributions) |
| Release `v0.2.2` ([section 8](#8-final-release-and-closure-checklist)) | Published after the Review record and green checks | Sebastiano Druda | 1 December |

## 1. Post-merge check and team testing of the increment

Tom Springer approved the seven story pull requests (#58 – #64, US-06 – US-12, 24 SP), and they were merged
into `main` on 23 November 2026 (approvals 17:18 – 20:27, merges 18:22 – 22:38). On 24 November three more
pull requests followed, merged without approval: the clearer UI and week timeline (#67), the section folders
(#68) and the README (#69), at `104019a`.

Between 24 November and 1 December **all five members** (Sebastiano Druda, Jacob Wieser, Tom Springer, Prince
Kennedy and Mikias Eyob Woldetsadik) ran the merged `main` on their own computers and followed the same
12-step walkthrough ([demo script](demo-script.md)) and the acceptance criteria. This was internal testing by
the developers. It is not the same as writing code, reviewing pull requests or getting feedback from outside
the team; there was no outside feedback in Sprint 2 (see [section 4](#4-student-usability-evaluation)). Each
member's focus is in the [report, section 8](report.md#8-individual-contributions).

| Step | Story | Result |
|---|---|---|
| Loading sample data in an empty app adds courses, assignments and sample tasks | US-02, US-06 | As expected |
| A task with optional effort is saved; empty effort shows "Not estimated", never zero | US-06 | As expected |
| Moving a task with the keyboard keeps focus on it and announces its new place | US-06 | As expected |
| Removing a task asks first; Cancel keeps it, Remove deletes it | US-06 | As expected |
| Marking a task done updates "1 of 3 tasks done", the progress bar and the remaining effort; Reopen undoes it | US-07 | As expected |
| Study hours tell empty ("Not set") apart from `0` ("No study time") and reject `-1` or `25` with an error summary | US-08 | As expected |
| A planned task appears on the week's hour scale; sessions can be moved, resized or removed without changing the task | US-09 | As expected |
| Planning more than the available hours shows exact warnings per day (for example "8 h over: 20 h planned, 12 h available.") and names the overloaded days in the week summary | US-10 | As expected |
| *Next tasks* lists overdue work first, then the earliest due date and the task order; *How this order is made* explains it; finished tasks leave the list | US-11 | As expected |
| Exporting downloads `weekwise-backup-YYYY-MM-DD.json`; restoring checks the whole file first and replaces the data in one transaction after confirmation | US-12 | As expected |
| A foreign or broken `.json` file is rejected with a clear message, and the stored data is untouched | US-12 | As expected |
| After a server restart, all courses, assignments, tasks, availability and sessions are still there | US-02, US-07, US-09 | As expected |

**Automated checks on `main`** (`104019a`, run on macOS on 23 – 24 November and again on Windows on
29 November while GitHub Actions was down until 1 December):

- `npm run check`: no TypeScript or Svelte errors or warnings.
- ESLint and Prettier: no errors, including the layer and section boundaries. Windows checkouts with
  `core.autocrlf=true` turned files into `CRLF` until `.gitattributes` was added in Sprint 3.
- **129 unit tests**, **79 SQLite integration tests** (including the upgrade of a `v0.1.0` database to schema
  version 7 and rollbacks) and **110 end-to-end tests** (desktop and Pixel 7 sizes, 320 px layout, a version
  without JavaScript, and accessibility scans for WCAG 2.2 A/AA).
- Links between Markdown files: 42 files checked, none broken.
- Screenshots of `v0.2.2`: [docs/images/ at the
  tag](https://github.com/SebastianoDruda/weekwise-agile/tree/v0.2.2/docs/images).

## 2. Sprint Review agenda (30 minutes)

Start the app with a separate demo database first (`WEEKWISE_DB_PATH=data/demo.db npm start`), as in the
[demo script](demo-script.md#before-the-demo).

1. **Sprint Goal (2 min).** Read it out and ask: was it met?
2. **Demo (12 min).** Steps 1 – 12 of the [demo script](demo-script.md) in the live app.
3. **Accepted work (3 min).** US-06 – US-12, 24 of 24 SP. Every Sprint 2 pull request was approved before the
   merge (#56 – #65, including the story pull requests #58 – #64); #67 – #69 were merged without approval;
   checks were run locally while GitHub Actions was down
   ([exceptions](../../agile/definition-of-done.md#exceptions)).
4. **Feedback (8 min).** What the five members found in their testing, any student feedback (section 4) and
   comments from those present. For each, decide: accept, postpone or reject, and why.
5. **Backlog and Sprint 3 (5 min).** Does the Sprint 3 forecast (`v1.0.0`, US-13 – US-17, 16 SP across Study
   Invitations, Saved Opportunities and Explained Suggestions) still fit? Which feedback becomes an Issue?

## 3. Sprint Review record

Held by 1 December 2026, as the Scrum Master confirmed that day; the date, channel and attendees were not
written down. The Sprint Goal was met, US-06 – US-12 (24 SP) were accepted and nothing was carried over. No
outside stakeholder took part; internal UI feedback had already led to #67. Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026).

## 4. Student usability evaluation

**No outside student or stakeholder took part in Sprint 2.** Instead, all five members tested the merged
increment (section 1). The outside evaluation was moved on purpose to Sprint 3, when the complete MVP could
be tested end to end. The protocol below was prepared for that, with two or three university students,
about 10 – 12 minutes each.

Use a fresh demo database (`WEEKWISE_DB_PATH=data/demo.db npm start`). Tell participants the app is being
tested, not them; ask for consent to take anonymous notes and write only P1, P2, P3. Do not help unless they
are stuck for more than a minute, and note where that happened.

| # | Task (read it out) | Success when |
|---:|---|---|
| 1 | "Load the sample data, open *Requirements document*, add a task of your own and move it to the top." | The task is saved and moved to the top without help. |
| 2 | "Mark one task as done. How much work is left on this assignment?" | They read the progress count and the remaining effort. |
| 3 | "Open the Planner. Set 2 hours for today and 0 for tomorrow, then plan a 3-hour session today." | The hours are saved and the 3-hour block appears today. |
| 4 | "What does Weekwise tell you about today's plan, and how would you fix it?" | They spot "1 h over" and change the session or the day. |
| 5 | "Check *Next tasks* on the Overview and save a backup of your data." | They find *How this order is made* and download the backup. |

Follow-up questions are in the [demo script](demo-script.md#questions-for-stakeholders).

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Everyone speaks; we talk about the process and how we work together, not about
   people.
2. **Check the Sprint 1 action (5 min).** Did the review gate work for every Sprint 2 pull request? Did we
   avoid releasing before the Review? Where did workload sharing improve (all five members tested; reviews
   went to Tom), and where did it fall short (code still came from one member)?
3. **Gather data (12 min).** What went well, technically and for users? Why did the board still show
   placeholder dates (26 November – 9 December) while Sprint 2 really ran 19 November – 2 December? How did
   the burst of pull requests on 23 – 24 November affect the reviewer and the Actions minutes? Is 24 SP
   realistic without one member's AI-assisted bursts, or is 16 SP right for Sprint 3?
4. **Decide (10 min).** Agree two or three actions for Sprint 3 (3 – 16 December), each with an owner and a
   check for the Sprint 3 Retrospective.

## 6. Improvement actions

Proposed before the Retrospective and agreed there, with these owners.

| # | Action | Owner | How we check it at the Sprint 3 Retrospective |
|---:|---|---|---|
| 1 | **Member-owned feature tracks.** Give Sprint 3's three independent tracks — Study Invitations (US-13, US-14), Saved Opportunities (US-15, US-16) and Explained Suggestions (US-17) — to different developers, and spread the pull requests over the two weeks. | Whole team, led by the Scrum Master | At least three members author implementation pull requests or record reviews before the merge. |
| 2 | **Correct dates, capacity and check-ins.** Put the real Sprint 3 dates (3 – 16 December) on the board by Day 1, record every member's availability and the Product Owner's name, and log short check-ins twice a week. | Sebastiano Druda and the whole team | Dates and five availability rows in place by 3 December, and regular check-ins in the Sprint 3 meeting log. |
| 3 | **Clean lint and CI on every platform.** Add `.gitattributes` (`* text=auto eol=lf`) so `npm run lint` passes on Windows, mark ADR 0005 as accepted, and run GitHub Actions again on `main` after the reset. | Tom Springer, Sebastiano Druda | `npm run lint` passes on fresh Windows and macOS clones, and CI, E2E and Repository checks are green on GitHub. |

## 7. Retrospective record

Held by 1 December 2026, as the Scrum Master confirmed that day. The three actions in section 6 were agreed
and are tracked in #70 (line endings) and #71 (tracks, dates and check-ins). Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026).

## 8. Final release and closure checklist

Following the [release process](../../agile/release-process.md), before the end of Sprint 2 (2 December):

- [x] Every selected story meets the Definition of Done: US-06 – US-12, 24 of 24 SP, approved by Tom
      Springer on #58 – #64.
- [x] All five members tested the merged increment after 24 November.
- [x] The full local checks passed: Vitest (208 tests) and Playwright with WCAG 2.2 scans (110 tests).
- [x] GitHub Actions ran again on `main` after the reset: CI, E2E and Repository checks green on `7fdce0f`
      on 1 December.
- [x] Sprint Review recorded (held; confirmed by the Scrum Master on 1 December; no outside feedback).
- [x] Retrospective recorded (actions in #70 and #71).
- [x] [Release notes](../../releases/v0.2.2.md) finished and `CHANGELOG.md` moved to `[0.2.2]` in the
      Sprint 2 alignment pull request; tag `v0.2.2` pushed from the merged `main` and published by the
      release workflow.
- [x] Board up to date (Sprint 2 dates, `v0.2.2` milestone) and closure issue #66 closed.
