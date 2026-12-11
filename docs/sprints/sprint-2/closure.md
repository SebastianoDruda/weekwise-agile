# Sprint 2 — Closure: Review, team and student validation, and Retrospective

Closure of Sprint 2 (**19 November – 2 December 2026**): post-merge verification records, the Review and
Retrospective agendas and outcomes, the prepared student usability protocol (Sprint 3) and the release
checklist. Note on dates: the GitHub Project iteration *Sprint 2* initially carried placeholder dates
(`26 November – 9 December 2026`); it was aligned with the official course schedule
(`19 November – 2 December 2026`) in the documents on 1 December and on the board on 2 December 2026.
The final records of the Review and the
Retrospective are in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) and the
[meeting log](meeting-log.md); the academic report is [report.md](report.md).

> **Sprint 2 closed.** 24 of 24 SP Done, nothing carried over. The Scrum Master, Sebastiano Druda,
> confirmed on 2026-12-01 that the Sprint Review and the Sprint Retrospective were held, as reported in
> the Delivery 04 report. Their exact date, channel and attendance were not written down at the time and
> are not reconstructed here.

## Status

| Activity | Status | Who | When |
|---|---|---|---|
| Pre-merge teammate review of Sprint 2 pull requests #56 – #65 | Done (approved before each merge) | Tom Springer (`tom-spri`) | 23 November 2026 |
| Story pull requests #58 – #64 merged into `main` | Done | Sebastiano Druda (after Tom Springer's approval) | 23 November 2026 |
| UI clarity, repo structure and README pull requests #67 – #69 merged (`104019a`) | Done — **merged without a recorded approval** ([DoD exception](../../agile/definition-of-done.md#exceptions)) | Sebastiano Druda | 24 November 2026 (00:06 – 00:17 CET) |
| Local CI, unit, integration and E2E/WCAG 2.2 checks (while Actions minutes were exhausted) | Done | Sebastiano Druda (macOS), Tom Springer (Windows) | 23 – 24 Nov & 29 Nov 2026 |
| Hosted GitHub Actions re-run on `main` after the quota reset (`CI`, `E2E`, `Repository checks`) | Done — all green on `7fdce0f5` ([CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743496093), [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495909), [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495932)) | GitHub Actions | 1 December 2026 |
| Post-merge testing of the integrated increment by every team member ([section 1](#1-post-merge-check-and-team-testing-of-the-increment)) | Done | Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik | After 24 November 2026 (24 Nov – 1 Dec) |
| Student usability evaluation ([section 4](#4-student-usability-evaluation)) | Scheduled for Sprint 3 (`v1.0.0` complete MVP) | Team | Record in the research log in Sprint 3 |
| Sprint 2 Review ([sections 2 – 3](#2-sprint-review-agenda-30-minutes)) | Held — 24 SP accepted; no external stakeholder present | Team; Scrum Master facilitated | By 1 December 2026 (confirmed 2026-12-01; exact date not recorded) — [record](../../agile/reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026) |
| Sprint 2 Retrospective ([sections 5 – 7](#5-retrospective-agenda-30-minutes)) | Held — three improvement actions agreed (#70, #71) | Team; Scrum Master facilitated | By 1 December 2026 (confirmed 2026-12-01; exact date not recorded) — [record](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026) |
| Individual contributions confirmed | Done — confirmed by each member (reported by the Scrum Master on 2026-12-01) | Whole team | [Sprint 2 report, section 8](report.md#8-individual-contributions) |
| Tag and publish release `v0.2.2` ([section 8](#8-final-release-and-closure-checklist)) | Done after the Review record and green checks | Sebastiano Druda (repository administrator) | [Release `v0.2.2`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) |

## 1. Post-merge check and team testing of the increment

All seven Sprint 2 story pull requests (#58 – #64, covering US-06 – US-12, 24 SP) were approved by Tom
Springer and merged into `main` on **23 November 2026** (approvals 17:18 – 20:27 CET, merges 18:22 –
22:38 CET), followed by the UI visual-hierarchy and week-timeline improvements (#67), internal
section-folder modularisation (#68) and README refresh (#69) on **24 November 2026** (`104019a`), which
were merged without a recorded approval.

After the final merge on **24 November 2026** (between 24 November and 1 December 2026), **every member
of Team 5Guys** — Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy and Mikias Eyob
Woldetsadik — ran and tested the merged `main` increment locally against the common 12-step Sprint 2
walkthrough ([demo-script.md](demo-script.md)) and the story acceptance criteria. This is **shared
internal product testing** by the developers: it is distinct from code authorship, from the pre-merge
peer review, and from **independent external user feedback**, of which there was none in Sprint 2
(see [section 4](#4-student-usability-evaluation)). The individual focus areas are in the
[Sprint 2 report, section 8](report.md#8-individual-contributions).

| Step | Story | Result |
|---|---|---|
| Loading sample data in an empty app populates courses, assignments and sample tasks | US-02, US-06 | As expected |
| Adding a task with optional effort saves it; empty effort shows “Not estimated”, never zero | US-06 | As expected |
| Moving a task up/down with the keyboard keeps focus on the moved task and announces its place | US-06 | As expected |
| Removing a task opens a confirmation first; Cancel keeps the task, Remove deletes it | US-06 | As expected |
| Ticking a task as done updates “1 of 3 tasks done”, the progress bar and remaining effort in Assignment details and My Work, and Reopen restores it | US-07 | As expected |
| Entering daily/weekly study hours distinguishes empty (“Not set”) from `0` (“No study time”) and rejects `-1` or `25` with an error summary | US-08 | As expected |
| Planning an open task on a day places it on the shared week hour scale; sessions can be moved, resized or removed without altering the task | US-09 | As expected |
| Planning more hours than available shows exact non-blocking warnings per day (e.g. “8 h over: 20 h planned, 12 h available.”) and names overloaded days in the week summary | US-10 | As expected |
| Overview *Next tasks* orders open tasks by overdue first, earliest due date and task order, explains the rules in *How this order is made*, and removes completed tasks | US-11 | As expected |
| Exporting a backup downloads `weekwise-backup-YYYY-MM-DD.json`; restoring checks the whole file first and replaces data in one transaction only after confirmation | US-12 | As expected |
| Uploading a foreign or broken `.json` file is rejected with a clear message and leaves stored data untouched | US-12 | As expected |
| Stopping and restarting the server preserves all courses, assignments, tasks, availability and planned sessions | US-02, US-07, US-09 | As expected |

Automated evidence on `main` (`104019a`, verified on 23 – 24 November on macOS and independently re-run
on Windows on 29 November 2026 while GitHub Actions free minutes were exhausted until 1 December):

- `npm run check`: 0 TypeScript / Svelte errors and 0 warnings.
- `npx eslint .` and Prettier: 0 ESLint errors (including layer and section boundaries); 100 % LF
  Prettier conformance in the Git index (note: Windows checkouts with `core.autocrlf=true` convert
  working files to `CRLF` until `.gitattributes` is added in Sprint 3).
- Automated tests: **129 unit tests** (15 files), **79 SQLite integration tests** (9 files, including
  upgrading a `v0.1.0` database to schema version 7 and transaction rollbacks) and **110 passed
  end-to-end tests** (desktop and Pixel 7 mobile viewports, 320 px reflow, no-JavaScript fallback, and
  `axe-core` WCAG 2.2 A/AA scans).
- Relative Markdown links: 42 Markdown files checked offline, 0 broken links.
- Screenshots of the increment: [`docs/images/`](../../images/).

## 2. Sprint Review agenda (30 minutes)

Before the meeting, start the app with a separate demo database, as described in the
[demo script](demo-script.md#before-the-demo): `WEEKWISE_DB_PATH=data/demo.db npm start`.

1. **Sprint Goal (2 min).** Read it aloud (*“Students can turn assignments into smaller tasks, place work
   in their week, and recognize when the plan is too full.”*) and ask: was it met?
2. **Demonstration (12 min).** Follow steps 1 – 12 of the [demo script](demo-script.md) with the live app.
3. **Accepted work (3 min).** US-06 – US-12 (24 of 24 SP Done); pre-merge review gate met on every story PR
   (#56 – #65 approved by Tom Springer before merge; #67 – #69 merged without approval); local CI execution exception during the GitHub Actions
   suspension ([Definition of Done](../../agile/definition-of-done.md#exceptions)).
4. **Feedback (8 min).** Insights from the post-merge testing by all five team members, results of any
   student usability walkthrough (section 4), and comments from stakeholders present. Decide for each
   observation: accept, postpone or reject, and why.
5. **Product Backlog & Sprint 3 preview (5 min).** Does the Sprint 3 forecast (`v1.0.0`, US-13 – US-17,
   16 SP across Study Invitations, Saved Opportunities and Explained Suggestions) still fit? Which
   feedback becomes a new or refined Issue?

## 3. Sprint Review record

Recorded in
[reviews-and-retrospectives.md — Sprint 2 Review](../../agile/reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026)
and in the [meeting log](meeting-log.md). Summary: held by 1 December 2026 (confirmed by the Scrum
Master on 2026-12-01; exact date, channel and attendance not recorded); Sprint Goal met; US-06 – US-12
(24 SP) accepted; nothing carried over; no independent stakeholder present; internal UI feedback had
already led to #67.

## 4. Student usability evaluation

**Scheduled for Sprint 3 (`v1.0.0` complete product).** No external student or external stakeholder
evaluation took place in Sprint 2; instead, all five team members evaluated the merged increment locally
after 24 November 2026 (section 1), and external usability evaluation is intentionally scheduled for
**Sprint 3 (`v1.0.0 — Weekwise MVP`)** once the complete product can be tested end to end. The task
protocol below is prepared as a starting point for that Sprint 3 evaluation with **two or three
university students** (about 10 – 12 minutes each).

**Before you start.** Use a fresh demo database (`WEEKWISE_DB_PATH=data/demo.db npm start`). Explain that
the app is being tested, not the person; ask for consent to take anonymous notes; record no names, only
P1, P2, P3. Do not help unless the participant is stuck for more than a minute, and note where that
happened.

| # | Task (read it aloud) | Success when |
|---:|---|---|
| 1 | “Load the sample data, open *Requirements document*, add a task of your own, and move it to the top.” | The task is saved and moved to position 1 without help. |
| 2 | “Mark one task as done. How much work is left on this assignment?” | The participant reads the progress count and remaining effort. |
| 3 | “Open the Planner. Set 2 hours available for today and 0 hours for tomorrow, then plan a 3-hour study session today.” | Availability is saved and the 3-hour block appears on today's row. |
| 4 | “What does Weekwise tell you about today's plan, and how would you fix it?” | The participant spots “1 h over” and adjusts the session or day. |
| 5 | “Check *Next tasks* on the Overview and save a backup of your data.” | The participant finds *How this order is made* and downloads the `.json` backup. |

Follow-up questions (from the [demo script](demo-script.md#questions-for-stakeholders)): is breaking an
assignment into tasks worth the effort; would a weekly availability template help; is the overload
warning clear and actionable; does the *Next tasks* order match what you would do next; would you make
backups regularly?

**Feedback record.** Copy completed rows to the
[research log](../../agile/reviews-and-retrospectives.md#research-log).

| Participant | Date | Task | Observation | Problem or suggestion | Proposed backlog action | Decision (accept / postpone / reject) |
|---|---|---|---|---|---|---|
| P1 | | | | | | |
| P2 | | | | | | |
| P3 | | | | | | |

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Everyone speaks; focus on our process and collaboration, not individuals.
2. **Check Sprint 1 actions (5 min).**
   - Did the **pre-merge review gate** (`tom-spri`) work across every Sprint 2 pull request?
   - Did we avoid premature release tagging before the Sprint Review?
   - Where did capacity recording and workload sharing improve (all 5 members tested the merged
     increment; review rotated to Tom), and where did they fall short (code commits still on 1 member)?
3. **Gather data & compare with Sprint 1 (12 min).**
   - What went well technically and in UX?
   - Why did the GitHub Project still show placeholder dates (`26 Nov – 9 Dec`) while the real course
     Sprint 2 ran `19 Nov – 2 Dec`, causing a second 4-day overlap at the start (`19 – 23 Nov`)?
   - How did the concentrated coding burst on 23 – 24 November affect reviewer load and GitHub Actions
     minutes?
   - Is 24 SP a realistic forecast without single-developer AI bursts, or is 16 SP right for Sprint 3?
4. **Decide (10 min).** Agree **two or three concrete improvement actions** for Sprint 3 (`3 – 16 December
   2026`), each with a named owner and an observable check for the Sprint 3 Retrospective.

## 6. Improvement actions for Sprint 3 (proposed, then agreed at the Retrospective)

| # | Action | Proposed owner | How we check it at the Sprint 3 Retrospective |
|---:|---|---|---|
| 1 | **Parallel, member-owned feature tracks.** Assign Sprint 3's three independent tracks — Study Invitations (US-13/14), Saved Opportunities (US-15/16) and Explained Suggestions (US-17) — across different developers and pace pull requests across the two weeks instead of one burst. | Whole team, facilitated by the Scrum Master | At least three team members have authored implementation pull requests or recorded pre-merge reviews on GitHub in Sprint 3. |
| 2 | **Day-1 iteration alignment, capacity check and meeting log.** Set Sprint 3 on the GitHub Project to the real course dates (`3 – 16 December 2026`) on or before Day 1, record all five members' availability and the Product Owner name, and log brief coordination check-ins twice a week. | Sebastiano Druda (Scrum Master) with the whole team | Sprint 3 dates and all five availability rows are committed by 3 December, and `sprint-3/meeting-log.md` records regular team check-ins. |
| 3 | **Cross-platform lint & CI hygiene.** Add `.gitattributes` (`* text=auto eol=lf`) so `npm run lint` passes natively on Windows checkouts without `CRLF` warnings, update ADR 0005 status from `proposed` to `accepted`, and re-run GitHub Actions on `main` after the 1 December quota reset. | Tom Springer & Sebastiano Druda | `npm run lint` exits `0` on fresh Windows and macOS clones, and `CI`, `E2E` and `Repository checks` are green on `main` on GitHub. |

## 7. Retrospective record

Recorded in
[reviews-and-retrospectives.md — Sprint 2 Retrospective](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026)
and in the [meeting log](meeting-log.md). The three actions proposed in section 6 were agreed with the
owners shown there and are tracked in
[#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70) (LF line endings) and
[#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) (member-owned tracks, Day-1
alignment and check-ins).

## 8. Final release and closure checklist

Follow the [release process](../../agile/release-process.md) before closing Sprint 2 (by **2 December
2026**):

- [x] All selected stories meet the Definition of Done (US-06 – US-12, 24 of 24 SP Done; pre-merge
      reviews by Tom Springer recorded on #58 – #64).
- [x] Post-merge walkthrough and testing completed by all five team members after 24 November 2026.
- [x] Full local CI, Vitest (208 tests) and Playwright/WCAG 2.2 (110 passed tests) suites verified.
- [x] Re-run the GitHub Actions workflows (`CI`, `E2E`, `Repository checks`) on `main` after the
      monthly quota reset: all green on `7fdce0f5` on 1 December 2026 (links in the status table).
- [x] Sprint 2 Review recorded in
      [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-reviews)
      (held; confirmed by the Scrum Master on 2026-12-01; no external stakeholder feedback).
- [x] Sprint 2 Retrospective recorded in
      [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#retrospectives)
      (actions in #70 and #71).
- [x] [docs/releases/v0.2.2.md](../../releases/v0.2.2.md) finalized and `CHANGELOG.md` moved to
      `[0.2.2]` through the Sprint 2 alignment pull request; annotated tag `v0.2.2` pushed from the merged
      `main` and published by the release workflow.
- [x] GitHub Project synchronized (Sprint 2 iteration dates, `v0.2.2` milestone) and the Sprint 2
      closure issue [#66](https://github.com/SebastianoDruda/weekwise-agile/issues/66) closed.
