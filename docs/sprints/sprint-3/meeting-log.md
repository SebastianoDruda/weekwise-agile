# Sprint 3 — Meeting log

Every team meeting and check-in of the Sprint is logged here, on the day it happens or the day after, using
the [template in the Sprint 1 log](../sprint-1/meeting-log.md#how-to-log-a-meeting). Only what really happened
is written down: no meetings, attendees or decisions are added afterwards.

**Period:** 3 – 16 December 2026 (board corrected on 2 December 2026).
**Sprint Goal:** see the [Sprint Backlog](sprint-backlog.md#sprint-goal).

The twice-weekly check-ins agreed in #71 were not recorded; #71 was closed on 8 December as partly effective.

## Meeting overview

| Date | Meeting | Attendees (of 5) | Outcome |
|---|---|---:|---|
| 2 – 3 Dec | Shared implementation and review of PR #80 | 3 | US-13 – US-20, #39 – #42 and #70 built, reviewed by Jacob Wieser and approved by Tom Springer |
| 3 Dec | Early release of `v1.0.0` (Scrum Master) | 1 | `v1.0.0` published before the Review (#81) |
| 5 Dec | Repository and board audit (Tom Springer) | 1 | Completed epics closed, release notes, milestones and labels fixed, #82 – #86 opened |
| 6 Dec | Lab 6 experiment plan and merge of PR #87 | 2 | #88 and the [experiment](experiment.md) added; PR #87 merged (closing #83 – #86); board restored; PR #89 opened |
| 7 Dec | PRs #89, #90 and #93 merged; PR #96 opened | 2 | Delivery 05, lifecycle deletions and the `v1.0.1` hardening on `main` (`dd6f331`) |
| 8 Dec, 10:00 – 13:00 | Sprint 3 Retrospective | 5 | Sprint 2 actions checked; two actions agreed ([record](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08)) |
| 8 Dec (before the 14:00 Review; times not recorded) | Student sessions P1 and P2 | 1 (+ P1, P2) | Both understood the suggestion; both asked for a note about urgent assignments without tasks |
| 8 Dec (before the 14:00 Review; time not recorded) | Student session P3 | 1 (+ P3) | Third such request; minimum of three sessions reached; Learning Card completed with `Tune` |
| 8 Dec, 14:00 – 15:00 | Sprint 3 Review | 5 | Increment on `main` (`dd6f331`) inspected; Learning Card decision `Tune` confirmed ([record](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08)) |
| 8 Dec | US-17 refinements and merges (Sebastiano Druda) | 1 | PRs #96 – #98 merged without approval (#98: dark mode); #88 closed; `v1.0.1` released |

## Log

### 2026-12-02 to 2026-12-03 — Shared implementation and review of PR #80

- **Who:** Sebastiano Druda (Scrum Master), Jacob Wieser, Tom Springer (as shown by the commit co-authors and
  the reviews of PR #80).
- **Outcomes:**
  - The single-story pull requests #74 – #79 were replaced by one branch, `sprint-3` (PR #80).
  - Jacob Wieser reviewed the first six commits (US-13 – US-17 and #70) on 3 December, 08:49 – 08:59.
  - Tom Springer ran the checks on Windows (`npm run check`, `npm run lint`, 295 unit and integration tests
    passing), reviewed the remaining commits (#39 – #42, US-18 – US-20), recommended follow-ups R-1, R-4,
    R-6 and R-10, and approved PR #80 at 10:54.
  - PR #80 was merged into `main` at 11:12 (`09f1d84`); CI, E2E and Repository checks passed.

### 2026-12-03 — Early release of `v1.0.0`

- **Who:** Sebastiano Druda (Scrum Master and repository administrator). An administrative decision, not a
  team Review.
- **Outcomes:**
  - PR #73 (Sprint dates) and PR #81 (`v1.0.0` release notes) merged without approval
    ([Definition of Done](../../agile/definition-of-done.md#exceptions) and
    [release process](../../agile/release-process.md#exceptions) exceptions).
  - Tag `v1.0.0` created on `f807e53` and published by the release workflow.
  - On 4 December the README was updated directly on `main` (`d063889`).

### 2026-12-05 — Repository and board audit

- **Who:** Tom Springer, with Google Antigravity (Gemini) for the repository and GitHub checks.
- **Outcomes:**
  - Audited the whole `v1.0.0` code (`d063889`), Git history, GitHub Actions, releases, tags, Issues, pull
    requests and the GitHub Project.
  - Closed the four completed epics (#21, #24, #25, #26), which moved them to *Done* on the board.
  - Removed old `needs-refinement` labels from #39 – #41, updated the milestone descriptions, fixed broken
    links in the `v0.2.2` and `v1.0.0` releases and the Sprint 1 date in `v0.1.0`, and opened #82 – #86.
  - Prepared the branch `chore/sprint-3-audit-cleanup` with dead-code cleanup, the fixes for #83 – #86
    (R-1, R-4, R-6, R-10), documentation updates and the Sprint 3 records, for a teammate's review.

### 2026-12-06 — Lab 6 experiment plan, merge of PR #87, board cleanup

- **Who:** Tom Springer (with Google Antigravity for the code and backlog analysis and the documents) and
  Sebastiano Druda.
- **Outcomes:**
  - Compared the features of Sprints 1 – 3 with the product assumptions that had not been tested yet, and
    found three open questions in the suggestion code (see [experiment, section 2](experiment.md#why-us-17-is-the-highest-risk-assumption)).
  - Created spike #88 (test the explained suggestions with students, 0 SP) and changed #82 so the Review
    would look at the Learning Card.
  - Added the [experiment](experiment.md) and linked it from the report, the closure, the Sprint Backlog,
    the Product Vision, the backlog baseline and the research log.
  - Sebastiano Druda reviewed and merged PR #87 (`c746236`), closing #83 – #86, restored the Project's
    README, views 03 – 06, fields, assignees and milestones, and opened PR #89 (Delivery 05).

### 2026-12-07 — Lifecycle fixes (PR #90) and `v1.0.1` hardening (PR #93)

- **Who:** Sebastiano Druda and Tom Springer.
- **Outcomes:**
  - Tom Springer reviewed and approved PR #89 (Delivery 05, merged as `9c753e3`).
  - Sebastiano Druda wrote PR #90 (deleting assignments and empty archived courses). Tom Springer reviewed it
    and added commit `5112815` (Overview empty state for archived courses, an integration test for cascades
    and invitations, a return-value check); it was merged as `e5958d3`.
  - Sebastiano Druda built the hardening work on the `revisions` branch: finishing and reopening assignments,
    migration 12 and backup format 3, a course filter in My Work, *Copy last week*, *Undo* and a week `.ics`
    export in the Planner, automatic backups at startup, a strict Content Security Policy, R-3, R-5, R-7, R-8,
    Dependabot, `npm audit` and *Tests on Windows* in CI.
  - After PR #91 was merged too early and reverted in PR #92, Tom Springer restored `revisions` (`0229b5a`),
    checked on Windows that a `v1.0.0` backup (format 2) restores into format 3 and that 23 pages show no
    CSP errors, added R-2 (`0b49004`) and R-9 (`32996d2`), updated the documentation (`2c366e6`) and refreshed
    six README screenshots (`f400fab`, `b10bdb8`). Sebastiano Druda checked and approved PR #93 on macOS (160
    end-to-end tests passed), and it was merged into `main` (`dd6f331`).
  - Tom Springer opened PR #96 (`docs/88-user-test-experiment`, all 8 checks green) with the
    [moderator preparation](simulated-feedback.md) and a target of three to five students.

### 2026-12-08 — Sprint 3 Retrospective (10:00 – 13:00)

- **Who:** all five members.
- **Outcomes:** the Sprint 2 actions were checked and two actions agreed; full
  [record](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08).

### 2026-12-08 — Student sessions P1 and P2

- **When:** 8 December 2026, before the 14:00 Sprint 3 Review (exact start times were not recorded; confirmed by Tom Springer on 13 December, #131).
- **Who:** Tom Springer (moderator) and two external university students, P1 and P2 (anonymous; consent
  given).
- **Outcomes:**
  - Both sessions followed the [session script](experiment.md#52-15-minute-session-script) on the demo
    database at `dd6f331`. P2 also answered the first part of probe 3.
  - Both understood why *Solve exercises 1–4* was suggested and why the larger assignment came first in
    probe 2, and neither confused the two Overview lists. Both still chose to start with the overdue and
    due-today work. Nobody was blocked.
  - Both said that *How this suggestion is made* should mention that assignments without tasks are left out.
  - Other suggestions: P1 hesitated briefly on how to get from *My Work* to *Planner* and missed a dark mode;
    P2 asked for overdue items to stand out in *My Work*, clickable counters on the *Overview*, and `h:mm` as
    well as decimal hours.
  - Details in the [experiment](experiment.md#53-observation-record) and the
    [research log](../../agile/reviews-and-retrospectives.md#research-log).

### 2026-12-08 — Student session P3

- **When:** 8 December 2026, before the 14:00 Sprint 3 Review (exact start time was not recorded; confirmed by Tom Springer on 13 December, #131).
- **Who:** Tom Springer (moderator) and an external university student, P3 (anonymous; consent given).
  Moderator and consent recorded on 9 December.
- **Outcomes:**
  - The full session script, including both parts of probe 3, on the demo database at `dd6f331`.
  - P3 started with the overdue and due-today work, explained the suggestion correctly without help, saw the
    two Overview lists as complementary and answered both effort questions correctly. Nobody was blocked.
  - P3 was the third participant to ask for a reminder about urgent assignments that have no tasks yet, and
    suggested showing the effort not yet planned. P3 found the app clean and well organised and would use it
    in exam periods; more visual options and recurring weekly availability were raised as ideas.
  - With three sessions the team completed the Learning Card with the decision **`Tune`**, confirmed at the
    Sprint 3 Review the same day (#82). Dark mode, visual options and recurring availability were logged as
    future backlog ideas; dark mode was then built the same evening (PR #98) and released in `v1.0.1`.

### 2026-12-08 — Sprint 3 Review (14:00 – 15:00)

- **Who:** all five members.
- **Outcomes:** the increment on `main` (`dd6f331`) was inspected and the US-17 decision `Tune` confirmed;
  full [record](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08).

### 2026-12-08 — Evening merges and `v1.0.1`

- **Who:** Sebastiano Druda.
- **Outcomes:** PRs #96 (21:18), #97 (21:29) and #98 (22:04, dark mode) merged without approval; `v1.0.1`
  published at 22:18 (PR #99); the license merged at 22:20 (PR #100); #88 closed.

The exact start times of the student sessions P1 – P3 were not recorded. Tom Springer confirmed on
13 December (#131) that all three took place before the Sprint 3 Review (14:00 – 15:00); their exact
timing relative to the Retrospective (10:00 – 13:00) was not recorded.

### Optional sessions P4 – P5 (by 16 December 2026)

Not needed, because the minimum of three sessions was reached and #88 was closed on 8 December. If they take
place, they are logged on the day, in this log, the [experiment](experiment.md) and the
[research log](../../agile/reviews-and-retrospectives.md#research-log).
