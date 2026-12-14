# Sprint 3 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 5 — Sprint 3 · **Period:** 3 – 16 December 2026
**Release:** `v1.0.0 — Weekwise MVP`, patch `v1.0.1`

This is the repository version of the Sprint 3 report (Delivery 05). It uses the same ten sections as the
Sprint 1 and Sprint 2 reports. The submitted PDF, verified on 11 December 2026, is in
[docs/deliveries/](../../deliveries/05-delivery-sprint-3-report.pdf).

**State on 14 December 2026.** All twelve estimated items (**33 of 33 SP**) were merged in PR #80 on
3 December and released early as `v1.0.0`, before the Sprint Review, at the Scrum Master's decision. Then:

- **PR #87** (6 December) closed the audit follow-ups #83 (R-1), #84 (R-4), #85 (R-6) and #86 (R-10) and added
  the Sprint 3 kit. The same day Sebastiano Druda restored the GitHub Project's README, views 03 – 06, fields,
  assignees and milestones.
- **PR #89** (the Delivery 05 PDF) and **PR #90** (deleting assignments and courses, and an Overview fix) were
  merged on 7 December.
- **PR #93** (`revisions`), approved by Sebastiano Druda and merged on 7 December (`dd6f331`), finished the
  remaining best-practice items (R-2, R-3, R-5, R-7, R-8, R-9) and added schema 12 and backup format 3,
  finishing assignments, automatic backups at startup, a Content Security Policy, Dependabot, *Tests on
  Windows*, Planner and My Work improvements, documentation updates and six new screenshots.
- **PR #96** (merged on 8 December, `cacca30`) added the [moderator preparation](simulated-feedback.md) and
  set the US-17 target to three to five students. On 8 December three external students (P1 – P3) were tested,
  the minimum planned, and the US-17 Learning Card was completed with the decision **`Tune`**, confirmed at
  the Sprint 3 Review that day.
- **PR #97** (merged on 8 December) built the `Tune` refinements: the suggestion now says that only
  assignments with an open task can be suggested and names urgent assignments without open tasks
  (candidate B), shows the estimated work not yet planned (candidate C), and adds P2's requests (clickable
  Overview counters, deadline status in My Work, `h:mm` input). Dependabot now skips major updates of
  `@types/node` and `typescript`; its pull requests #94 (failing `npm ci`) and #95 were closed.
- **PR #98** (merged on 8 December) added the optional dark mode. PRs #96 – #98 were merged without a
  teammate's approval ([exceptions](../../agile/definition-of-done.md#exceptions)).

The Retrospective and the Review were held on 8 December with all five members, and #71, #82 and spike #88
were closed that day. The `v1.0.0` milestone was closed on 9 December. Prince Kennedy (10 December) and Mikias
Eyob Woldetsadik (14 December, #128) confirmed their rows in section 8; the remaining rows were written or
reviewed by their authors.

**Main records:** [Sprint Backlog](sprint-backlog.md) · [meeting log](meeting-log.md) ·
[demo script](demo-script.md) · [closure](closure.md) · [experiment](experiment.md) ·
[Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) · the task board on the GitHub
Project · release notes [`v1.0.0`](../../releases/v1.0.0.md) and [`v1.0.1`](../../releases/v1.0.1.md).

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal** (unchanged from Delivery 02):

> Students can invite classmates to study, keep a simple list of opportunities, and receive explained
> suggestions for their next task.

Sprint 1 built courses, assignments, deadlines and local storage; Sprint 2 added tasks, weekly hours,
overload warnings, priorities and backup. Sprint 3 completes the MVP by linking personal planning with light
collaboration, a personal list of opportunities and clear task guidance.

The scope was the **16 SP core forecast** (US-13 – US-17: study invitations, saved opportunities and explained
suggestions), plus **10 SP of optional stories** (US-18 – US-20: plan preview, calendar files, interest
matches) and **7 SP of quality work** carried over from Sprint 2 (#39 – #42: Undo after archiving, a recovery
page for database failures, detecting edits made at the same time, and the review of best practices 101 –
300). **33 SP in total** ([Sprint Backlog](sprint-backlog.md)). The chores #70 (line endings) and #71
(coordination) have no story points, so velocity counts only product and engineering work.

Refinement kept the MVP local and honest: invitations never send messages or store contacts, opportunity
links accept only `http` and `https` and show the host, calendar files have no reminders, interest matches
use exact local tag overlap, and *Suggested next* treats missing estimates as *Not estimated*, never as zero.

## 2. Planned versus completed work

All twelve estimated items (**33 of 33 SP**) were built, reviewed in PR #80 and merged into `main` on
3 December 2026. Nothing is unfinished or carried over.

| Item | What it does | Priority | Planned | Done | Commit in PR #80 |
|---|---|---|---:|---:|---|
| US-13 | Draft a study invitation | P1 | 3 | 3 | `d866ef2` |
| US-14 | Share an invitation | P1 | 2 | 2 | `a747956` |
| US-15 | Save useful opportunities | P1 | 3 | 3 | `023c91e` |
| US-16 | Find relevant saved opportunities | P1 | 3 | 3 | `0e37f3f` |
| US-17 | Get an explained suggestion | P1 | 5 | 5 | `a0a5846` |
| US-18 | Preview a different plan | P2 | 5 | 5 | `d4db79d` |
| US-19 | Save an opportunity to my calendar | P2 | 2 | 2 | `edcc11c` |
| US-20 | See interest-based matches | P2 | 3 | 3 | `fa9ee14` |
| #39 | Undo after archiving a course | P2 | 1 | 1 | `50158c8` |
| #40 | Friendly recovery page for database failures | P2 | 2 | 2 | `81f0b3f` |
| #41 | Detect concurrent edits of an assignment | P2 | 3 | 3 | `a6aa33f` |
| #42 | Spike: review best practices 101 – 300 | P1 | 1 | 1 | `272ab8c` |
| **Total** | | | **33** | **33** | Merged 3 December |

**Follow-ups after the audit (6 – 7 December):** #83 – #86 and the Lab 6 kit in PR #87; the Delivery 05 PDF in
PR #89; the deletion gaps in PR #90; and the remaining best-practice items (R-2, R-3, R-5, R-7, R-8, R-9), the
`v1.0.1` improvements, documentation and screenshots in PR #93 (`dd6f331`).

**Work without story points (state on 9 December):**

- **#71, Sprint 3 coordination:** closed on 8 December after the Retrospective rated it partly effective.
  Availability and the twice-weekly check-ins were not recorded, and they are not filled in afterwards.
- **#82, Review, evaluation and Retrospective:** the Retrospective (10:00 – 13:00) and the Review (14:00 –
  15:00) were held on 8 December with all five members; the Review confirmed the US-17 decision `Tune`
  ([record](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08)). The Product Owner's name
  (Usman Rafiq, course professor) was recorded on 9 December. #82 was closed on 8 December and the milestone on
  9 December; Prince Kennedy (10 December) and Mikias Eyob Woldetsadik (14 December, #128) confirmed their rows
  in section 8.
- **#88, the US-17 experiment:** three of three to five sessions held (P1 – P3, 8 December), Learning Card
  complete (`Tune`); closed on 8 December after PRs #96 and #97.

## 3. Product increment

Sprint 3 delivers the complete local **Weekwise MVP (`v1.0.0`)**:

- **Connect (US-13 – US-16, US-19, US-20).** Students write study invitations from an assignment or any
  topic, see the exact text first, and copy it, pass it to the share menu or open an email draft; the app
  says *Copied* or *Passed to your share menu* and never claims it was delivered. They also keep a personal
  list of workshops, internships, events, scholarships and competitions, with checked `http` and `https`
  links, filters in the URL that work without JavaScript, calendar files (all-day, no reminders), and
  interest matches with the reason in plain words. The sample data includes three *Sample* opportunities.
- **Explained guidance and plan preview (US-17, US-18).** The *Overview* shows one *Suggested next* task with
  clear reasons (how close the deadline is, the remaining estimated work, the work per day, the time already
  planned, and what happens with unknown estimates). In the *Planner*, *Preview the effect* shows how new
  study hours would change each day and the week before anything is saved.
- **Safety, recovery and conflicts (#39 – #41).** Archiving a course offers *Undo* at once. An unreadable,
  locked or newer database shows a recovery page that names the file, without changing newer data or logging
  personal records. Editing the same assignment in two tabs shows a conflict (409) and a field-by-field
  comparison instead of silently overwriting.
- **Database and backups.** Migrations 8 – 11 bring the schema to version 11 (invitations, sharing times,
  opportunities, interests). Backup format 2 exports all eight collections and still restores format 1
  backups from `v0.2.2`.
- **Hardening for `v1.0.1` (PR #90 and PR #93, on `main` at `dd6f331`).** Permanently deleting assignments
  and empty archived courses, with an Overview fix (#90); finishing and reopening assignments (a *Completed*
  section in My Work); a course filter in My Work; *Copy last week*, *Undo* after removing a session and a
  week `.ics` export in the Planner. Migration 12 adds the completion date (**schema 12**), and exports move
  to **backup format 3** while formats 1 and 2 still restore. At startup the app keeps automatic copies in
  `data/backups/` (the newest seven). A strict Content Security Policy is set. All remaining best-practice
  items are in: R-2 type scale and aligned numbers, R-3 colour tokens, R-4 a guard against losing unsaved
  edits with repeated *Escape*, R-5 44 px touch targets, R-7 a read transaction for exports and notes on
  moving data, R-8 a load test with 100 courses, 1,000 assignments and 5,000 tasks (under one second), R-9 a
  keyboard journey and a 409 draft test. Dependabot, `npm audit` and *Tests on Windows* run in CI.

**Evidence:**

- **Local checks.** On `v1.0.0` (`d4db79d` on macOS, `d063889` on Windows): 191 unit, 104 SQLite integration
  and 143 end-to-end tests. On PR #93 before the merge (`b10bdb8`, clean macOS by Sebastiano Druda and Windows
  by Tom Springer): 540 files type-checked without errors or warnings, **193 unit tests**, **112 integration
  tests** (including backup exports in a transaction, automatic backups, migration 12 and a load test with
  1,000 assignments) and **160 end-to-end tests**, none failing. Also checked by hand on Windows: restoring a
  `v1.0.0` backup (format 2) into format 3, and 23 pages without CSP or console errors.
- **GitHub Actions** on `main` (`dd6f331`): CI (including *Tests on Windows*), E2E, Repository checks and
  Dependabot all green; the release workflow passed for `v1.0.0`; all 8 checks green on PRs #96 and #97 before
  the merge.
- **After the US-17 refinements (PR #97, 8 December):** 206 unit, 113 integration and 162 end-to-end tests
  (two new journeys: Overview counters and deadline status in My Work) pass on macOS; `npm run check` and
  `npm run lint` are clean.

Screenshots: [Overview](../../images/overview-desktop.png) · [My Work](../../images/work-desktop.png) ·
[Planner](../../images/planner-desktop.png).

## 4. Stakeholder feedback

On 8 December 2026 Tom Springer ran moderated sessions with **three external students (P1 – P3)**, the minimum
set in the Test Card, on `dd6f331` with the demo database. The protocol is in
[closure, section 4](closure.md#4-student-usability-evaluation) and the US-17 experiment in
[experiment.md](experiment.md).

**P1.** Found the app clear, simple, well organised and fully logical: the overdue markers, the relative
deadlines, the effort shown, the course filter, the progress bars, where *Add assignment* sits, the Planner,
Connect and the *How this suggestion is made* toggle. Nobody was blocked. P1 noted that new users may need a
moment to find everything, missed a dark mode, would use the app professionally if it fitted their needs, and
hesitated briefly on how to get from *My Work* to the *Planner* (and solved it alone). Without the suggestion,
P1 chose the overdue and due-today work first. On the Overview, P1 understood why *Solve exercises 1–4* was
suggested (the other two assignments had no tasks) and, in probe 2, why the heavier assignment due later came
first ("it needs more work and is better split"). P1 still preferred to do the overdue and due-today work
first — an informed choice — and noted that *How this suggestion is made* does not say that assignments
without tasks are left out. Probe 3 was not tested.

**P2.** Found the app clear and well organised, clear about what to do, and adding assignments sensible; not
blocked. Understood that tasks come first and that assignments without tasks are left out of *Next tasks* and
*Suggested next*, and was the **second participant (2 of 2)** to ask that *How this suggestion is made* say
so. In probe 1, P2 would still do the overdue and due-today work first. In probe 2, P2 agreed that suggesting
the larger assignment first helps to spread the work. In probe 3 part A, P2 understood that one task has no
estimate, so the real work may take longer; part B was not tested. Suggestions: make deadlines easier to spot
and highlight overdue items in *My Work*; make the *Overview* counters for overdue and next-7-days items
clickable; accept `h:mm` (for example `3:30`) as well as decimal hours.

**P3.** Found the course, assignment and task grouping clear, the interface clean and organised, the
*Overview* useful and the progress visible, valued the link between assignments and the *Planner*, and would
use Weekwise in exam periods or weeks with several deadlines; not blocked. Without the suggestion, P3 started
with the overdue *Sprint retrospective notes* and then the due-today *Normalization quiz*, deadlines first
while also weighing the time needed. On the Overview, P3 explained without help that *Solve exercises 1–4* is
suggested because it is an open task due within two days, and understood why the two urgent assignments
without tasks are not eligible. In probe 2, P3 saw the workload suggestion and the deadline list as
complementary and agreed with the heavier pick. P3 saw the suggestion as advice, valued keeping control, and
still put the overdue and due-today assignments first. Probe 3 part A was correct (3 h 30 min is a minimum,
because *Review with the team* has no estimate), and part B was correct (after planning 120 minutes the work
per day stays 35 minutes, because planned is not done; the 2 h planned is shown apart; 90 minutes of known work
is not planned yet; unknown work comes on top). Suggestions: a small reminder next to the suggestion for urgent
assignments not yet split into tasks — the **third such request (3 of 3)**; a *not yet planned* figure; and,
as ideas for later, more visual options and recurring weekly availability in the *Planner*.

**Internal review and quality work:**

- **Review of PR #80 (3 December).** Jacob Wieser reviewed the first six commits (US-13 – US-17, #70). Tom
  Springer checked the Windows tests and picked four follow-ups from spike #42 (which rated 200 practices: 122
  met, 65 partly, 4 not met): R-1 (a drawer `inert` bug on resize), R-4 (a guard for unsaved edits in dialogs),
  R-6 (a warning about planned sessions when removing a task) and R-10 (CI fail-fast and checking that tags are
  on `main`).
- **Audit (5 December).** Found four completed epics still open (#21, #24, #25, #26, closed that day), old
  `needs-refinement` labels (#39 – #41), outdated milestone descriptions, broken links in the `v0.2.2` and
  `v1.0.0` releases, empty view filters and an old README on the Project, missing Sprint 3 records and some
  dead code. This led to #82 – #86 and the cleanup for `v1.0.1`.

### Continuous Experimentation (Lab 6)

Looking back at all the items of Sprints 1 – 3 showed strong **technical feedback** (305 Vitest and 160
Playwright tests passing) but no **product feedback from outside the team**: none of the hypotheses in the
[Product Vision](../../product/product-vision.md#hypotheses-to-validate) had been tested before P1 – P3. Ranking
the untested assumptions by importance and evidence pointed to **US-17, *Suggested next* on the Overview**, as
the riskiest, mainly for desirability and the core value. Feasibility is shown by the tests, and the running
cost is nil because Weekwise is local and uses no AI service. The code showed three questions to test: the
Overview shows two lists with different rules that disagree when the work per day outweighs the due date;
assignments without tasks never appear in the suggestion, including the overdue *Sprint retrospective notes*
in the sample data; and the work per day does not subtract the time already planned.

- **Method and Test Card.** An online A/B test does not fit Weekwise: there are too few users, the app is local
  with no accounts or tracking by design, we need to understand *why*, and classmates would compare screens.
  Instead we ran a **moderated test of one feature** with three to five external students (reduced from five
  to eight for lack of time) before 16 December, on the demo database. Each participant first picks a task from
  the plain deadlines, then looks at *Suggested next*, explains the rule and the *Not estimated* note in their
  own words, and acts on it or chooses differently for a reason. Thresholds: **at least 75 %** understand
  without help, **at least 75 %** make an informed choice without mixing up the two lists, and **at most one**
  gets stuck.
- **Backlog changes (6 December).** **Added** spike #88 (0 SP), **changed** #82 and the [closure](closure.md) so
  the Review would look at the Learning Card, and **moved** this test ahead of further improvements, as recorded
  in the [backlog baseline](../../product/backlog-baseline.md#refinement-log) and the
  [Product Vision](../../product/product-vision.md#hypotheses-to-validate).
- **Results and decision (three students).** P1 – P3 met every threshold: 3 of 3 understood without help
  (including probe 2 every time), 3 of 3 made an informed choice (all chose the overdue and due-today work
  first), 0 of 3 mixed up the lists and 0 of 3 got stuck. Probe 3 part A was correct 2 of 2 (P2, P3) and part B
  1 of 1 (P3). The repeated finding, **3 of 3**, is that every participant asked the suggestion to mention or
  remind them of urgent assignments without open tasks (candidate B). P3 also asked for a *not yet planned*
  figure (candidate C). Renaming the two Overview sections (candidate A) is not needed. Following the
  [decision rules](experiment.md#7-backlog-impact--decision-rules-persevere--tune--pivot), the team chose
  **`Tune`** ([Learning Card](experiment.md#6-learning-card--known-limitations-n--3-tune)), confirmed at the
  Sprint 3 Review on 8 December: the ranking stays; *How this suggestion is made* says that only assignments
  with an open task can be suggested; a note on the Overview lists overdue or nearly-due assignments without
  open tasks, each linked to its page; and the known work not yet planned is shown without changing the work
  per day. P2's small requests (clickable counters, overdue status in *My Work*, `h:mm` input) are included.
  All of this is in PR #97, released in `v1.0.1`. Dark mode (P1), more visual options and recurring
  availability (P3) were kept as future backlog ideas; dark mode was then built the same evening (PR #98)
  and released in `v1.0.1`. The Review also noted the limits: a small group chosen
  without randomness (three students: direction, not statistics), a short session on demo data rather than a
  real semester, the effect of being observed, a fixed order of the steps, and no measured decision times.

## 5. Impediments and challenges

- **One pull request instead of tracks.** The three tracks were meant to be independent, but the work went
  into one combined pull request (#80) instead of separate ones spread over the Sprint. This made the review
  bigger and left the single-story pull requests #74 – #79 closed without merging.
- **Early release and documents merged without review.** `v1.0.0` was tagged on 3 December, before the Review,
  and #73, #81 and commit `d063889` reached `main` without an approval
  ([exceptions](../../agile/definition-of-done.md#exceptions)).
- **Board and documents out of date (fixed 6 – 7 December).** Project views 03 – 06 were missing their filters,
  four finished epics were still in *Backlog*, and the documents lagged behind the new Connect section until
  the 5 December audit. Sebastiano Druda restored the views, README, assignees and milestones on 6 December,
  and the documents were brought up to date in PRs #87 and #93.
- **Line endings across platforms (#70).** `.gitattributes` fixed the Prettier checks on fresh Windows clones
  (#80), though existing Windows copies needed a one-time refresh. PR #93 added a *Tests on Windows* job to CI
  so Windows problems are caught on GitHub.

## 6. Process improvement

Three actions from the Sprint 2 Retrospective (#70, #71) were carried into Sprint 3:

1. **LF line endings (#70) — worked.** `.gitattributes` (`* text=auto eol=lf`) and working GitHub Actions kept
   CI, E2E and Repository checks green on macOS, Linux and Windows.
2. **Share the development work (#71, action 1) — partly met.** Three members contributed through the shared
   implementation and recorded reviews (Sebastiano Druda, Jacob Wieser, Tom Springer, plus Tom's audit and the
   fixes for #83 – #86), which meets the check of at least three members. But the single pull request #80 and
   the missing assignees on Sprint 3 issues fell short of independent member-owned tracks.
3. **Make coordination visible (#71, action 2) — partly met.** The Sprint 3 dates were correct before Day 1
   (2 December), but individual availability, the twice-weekly check-ins and the Product Owner's name were still
   missing on 5 December.

| Area | Sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|
| Peer review | Approvals after the merge | Approval before the merge on #56 – #65; #67 – #69 without | Two reviewers on #80; #73, #81, `d063889` and later merges without ([exceptions](../../agile/definition-of-done.md#exceptions)) |
| Planning and board | Late Planning, wrong dates | Selection recorded; dates fixed late; no availability | Dates right on Day 1; epics, views and assignees drifted until the 5 December audit |
| Participation | Implementation by one member | All five tested; coding by one member | Three members wrote or reviewed #80 and the audit fixes; two not recorded |
| Release and checks | Released before the Review | Held for the Review; workaround for the Actions limit | `v1.0.0` released before the Review; Actions green and R-10 hardening |

## 7. Sprint 3 Retrospective

**Held on 8 December 2026, 10:00 – 13:00, with all five members** (Sebastiano Druda, Tom Springer, Jacob
Wieser, Prince Kennedy, Mikias Eyob Woldetsadik), before the Sprint 3 Review. Full record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08).

- **Sprint 2 actions:** #70 (line endings) worked; #71 member-owned tracks partly worked (one combined pull
  request, #80, and, as of 8 December, no recorded implementation pull requests by Prince Kennedy and Mikias
  Eyob Woldetsadik, who wrote #109 and #110 on 11 December); #71 dates, availability and check-ins partly
  worked (dates right from Day 1, availability and check-ins not recorded, written coordination from 5
  December).
- **What helped:** the layered architecture (ADR 0005); spike #42 turned into ten concrete fixes (R-1 – R-10);
  CI working again on Linux and Windows, with local checks on macOS; the Lab 6 Test Card and Learning Card for
  US-17 (P1 – P3, improvements in #97); Tom Springer's audit on 5 December.
- **What slowed us down:** releasing `v1.0.0` on Day 1, before the Review; one large pull request instead of
  tracks; merges without approval (#73, #81 and later ones); testing with students after the release; late
  coordination records.
- **Communication challenge (follow-up note, 14 December, #128):** confirming Sprint 1 contributions revealed
  that Mikias Eyob Woldetsadik had built an independent local proof of concept for US-01 – US-05 (React,
  FastAPI and SQLite) that never reached the shared repository and fell by the wayside due to less-than-ideal
  team communication. Strengthening regular, transparent communication across all five members so parallel
  work is visible early and never gets lost remains a key area to improve.

**Actions agreed (for any continuation of the project):**

1. **One pull request per member-owned track, with the board and documents updated in the same pull
   request.** Owners: Sebastiano Druda and Tom Springer. Check: no Definition of Done exceptions on `main`, and
   at least three different pull request authors.
2. **Test with students in the middle of the Sprint, before tagging a release.** Owners: Tom Springer and Jacob
   Wieser. Check: the Learning Card and the Review notes are on `main` before a release is tagged.

## 8. Individual contributions

The team discussed product priorities, scope and design choices together; Git history, pull request reviews
and issue activity are the main traceable record. The contributions below are based on evidence up to **8
December 2026**, with the later pull requests and checks added up to 14 December. Prince Kennedy confirmed his
row on 10 December 2026 and Mikias Eyob Woldetsadik confirmed his row on 14 December 2026 (#128).

- **Sebastiano Druda** — Scrum Master and repository administrator: led the Sprint 3 implementation in a shared
  Claude Code session (US-13 – US-20 and #39 – #42 in PR #80), updated the Sprint dates (#73), prepared and
  published `v1.0.0` (#81), updated the README (`d063889`), reviewed and merged PR #87 (6 December), restored
  the GitHub Project's README, views, assignees and milestones (6 December), prepared Delivery 05 (PR #89),
  wrote PR #90 (lifecycle deletions), built the `revisions` hardening (R-3, R-5, R-7, R-8, finishing
  assignments, CSP, automatic backups at startup, Windows CI, Dependabot, Planner and My Work improvements), and
  checked and approved PR #93 on macOS (160 end-to-end tests passed). On 8 December: attended the
  Retrospective and the Review, built the `Tune` refinements (PR #97) and the optional dark mode (PR #98),
  published `v1.0.1` (PR #99) and added the license (PR #100).
- **Tom Springer** — checked Sprint 3 on Windows (295 Vitest tests, `check`, `lint`), reviewed and approved PR
  #80 and recommended R-1, R-4, R-6 and R-10, co-wrote Sprint 3 commits, ran the full repository and board audit
  on 5 December, closed the completed epics (#21, #24, #25, #26), fixed the release notes, milestones and
  labels, built #83 – #86 and the dead-code cleanup (PR #87), drafted the Sprint 3 documents and report and the
  Lab 6 experiment (`experiment.md`, #88), reviewed and approved PR #89, reviewed PR #90 and added the Overview
  and cascade fixes (`5112815`), checked `revisions` on Windows (including restoring a `v1.0.0` backup from
  format 2 to 3, and CSP on 23 pages), built R-2 and R-9, updated the Markdown documents, refreshed six README
  screenshots (adding `work-desktop.png`), merged PR #93 (`dd6f331`), wrote the US-17 moderator preparation
  (`simulated-feedback.md`, PR #96) and moderated the three student sessions (P1 – P3, 8 December). Attended
  the Retrospective and the Review on 8 December, and approved PRs #105 (9 December) and #106 (10 December).
- **Jacob Wieser** — co-wrote Sprint 3 commits in the shared session and reviewed the first six commits of PR #80
  (US-13 – US-17, #70), checking the migrations, the link rules and the sharing times. Commented on PR #90 (7
  December), attended the Retrospective and the Review on 8 December, and on 13 December ran the full checks
  on Windows on `9fcfc47` (lint, 210 unit and 113 integration tests passed, #127).
- **Prince Kennedy** — On 10 December 2026, tested the running app on macOS (`http://localhost:3000`, a separate
  demo database): sample data, Overview, My Work, Planner, Connect and a backup download. Every one of those
  checks worked. Was not at the student sessions on 8 December. The same day, opened #108 and fixed the
  task-row keyboard order in #109, so Tab goes from Change to Remove and then into the editor. Drafted with AI
  assistance (Cursor).
- **Mikias Eyob Woldetsadik** — attended the Sprint 3 Retrospective and Review on 8 December. On 11 December
  improved the theme control UX by implementing the sun/moon sidebar theme button in PR #110 (approved by
  Sebastiano Druda), updated the related end-to-end tests (`tests/e2e/theme.e2e.ts`), and merged the README
  and documentation updates in PRs #111 – #113. Confirmed by Mikias Eyob Woldetsadik on 14 December 2026
  (#128). *Sprint 1 addendum (#128):* Mikias also clarified that during Sprint 1 he built an independent local
  proof of concept for US-01 – US-05 (React, FastAPI and SQLite: initial navigation and UI, course and
  assignment management, local data persistence, and deadlines) to explore the requirements; because of
  less-than-ideal team communication at the time, this work was not integrated into the shared SvelteKit
  repository and fell by the wayside ([Sprint 1 report](../sprint-1/report.md#8-individual-contributions)).

## 9. Next Sprint direction

If Weekwise went on into a **Sprint 4**, four priorities stand out after `v1.0.0` and the `v1.0.1` hardening:

1. **Check the US-17 `Tune` refinements in `v1.0.1`.** They were merged in PR #97 after the Review that
   confirmed `Tune`, and released in `v1.0.1` (see the [changelog](../../../CHANGELOG.md)): the note that only
   assignments with an open task can be suggested, the reminder for urgent assignments without tasks
   (candidate B, 3 of 3), the *not yet planned* figure (candidate C) and P2's requests (clickable counters,
   deadline status in *My Work*, `h:mm` input). Next: check them with optional sessions P4 – P5, and consider
   a link from *My Work* to the *Planner* (P1).
2. **Planning comfort after the MVP.** Recurring weekly availability, so students do not enter the same hours
   every week (also asked by P3), and optional calendar improvements, keeping Weekwise local, private and
   rule-based.
3. **Design and accessibility.** A dark theme using the existing colour tokens (asked by P1; later shipped in
   `v1.0.1`), more visual options (P3), other languages, and formal manual tests with a screen reader and at
   200 % zoom on every page.
4. **Team communication and visibility of work.** Improve regular check-ins and alignment on the shared
   architecture and active tasks across all five members from Day 1 of a Sprint, so parallel work—such as
   Mikias Eyob Woldetsadik's Sprint 1 proof of concept (#128)—is surfaced early, discussed with the team and
   never falls by the wayside.

## 10. Acknowledgement of AI use

- **Tools:** Claude Code (Anthropic), Google Antigravity (Gemini), ChatGPT (OpenAI) and Cursor.
- **What for.** **Claude Code**: building the Sprint 3 features (US-13 – US-20, #39 – #41), migrations 8 – 12,
  backup formats 2 and 3, automated tests, the review of 200 best practices (#42), the lifecycle deletions
  (PR #90) and the `revisions` hardening (R-3, R-5, R-7, R-8, CSP, automatic backups, Windows CI). **Google
  Antigravity**: the repository and board audit, the follow-up fixes (#83 R-1, #84 R-4, #85 R-6, #86 R-10),
  dead-code removal, the Lab 6 assumption review and US-17 experiment plan (`experiment.md`, #88) with the
  [moderator preparation](simulated-feedback.md), the PR #90 fixes (`5112815`), the R-2 typography tokens, the
  R-9 keyboard and 409 tests, the Windows checks and screenshot scripts, documentation updates, and turning the
  moderator's notes of P1 – P3 into the logs. **ChatGPT**: editing and formatting the submitted PDF of this
  report (Delivery 05, PR #89) in LaTeX. **Cursor**: used on 10 December by Prince Kennedy to draft the task-row
  keyboard-order fix (#109) and his confirmed contribution.
- **How much.** AI contributed a lot to the Sprint 3 code, tests, CI hardening and documents, including the
  made-up preparation examples SIM-01 – SIM-08, which are kept out of every participant result. **Weekwise
  itself does not use any generative AI:** invitations, filters, interest matches, overload checks and task
  suggestions all run on fixed, explainable rules.
- **Human checks.** **Sebastiano Druda** directed the Sprint 3 and `revisions` work, merged PR #80, reviewed and
  merged PR #87, restored the Project, prepared PRs #89 and #90, and checked and approved PR #93 on macOS (160
  end-to-end tests passed). **Jacob Wieser** reviewed the first six commits of PR #80 (Connect migrations, rules,
  sharing and filters). **Tom Springer** ran the Windows checks, reviewed and approved PRs #80 and #89, audited
  the repository and the board, reviewed PR #90, checked `revisions` on Windows (backup restore from format 2 to
  3, CSP on 23 pages, R-2 and R-9, screenshots) and merged PR #93, cross-checked `experiment.md` and
  `simulated-feedback.md`, moderated P1 – P3 (8 December) and reviewed this report for accuracy. All team
  members remain responsible for the requirements, the acceptance decisions and the accuracy of the report.
