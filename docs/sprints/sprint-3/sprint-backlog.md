# Sprint 3 — Sprint Backlog

**Period:** 3 – 16 December 2026 · **Release:** `v1.0.0 — Weekwise MVP`
([release plan](../../product/release-plans/v1.0.0-mvp.md))

All twelve estimated items (**33 of 33 SP**) were built, reviewed by Jacob Wieser and Tom Springer and merged
in PR #80 on 3 December 2026. `v1.0.0` was released the same day, before the Sprint Review, at the Scrum
Master's decision. The Review and the Retrospective were held on 8 December, and patch release `v1.0.1`
followed that evening. The pending member contribution confirmations in
[report section 8](report.md#8-individual-contributions) were completed on 13 – 14 December (#128, #130,
#131).

The board first showed placeholder dates (10 – 23 December); they were corrected on 2 December 2026.

## Sprint Goal

> Students can invite classmates to study, keep a simple list of opportunities, and receive explained
> suggestions for their next task.

Unchanged from Delivery 02.

## Selection

Sprint 3 started from the **16 SP core forecast** (US-13 – US-17), plus **10 SP of optional P2 stories**
(US-18 – US-20) and **7 SP of quality items and a spike** (#39 – #42): **33 SP** in total. All of it was
delivered in PR #80.

| Order | Item | Priority | SP | Depends on | Track | Result |
|---:|---|---|---:|---|---|---|
| 1 | US-13 Draft a study invitation (#13) | P1 | 3 | US-04 | A — Study Invitations | Done |
| 2 | US-14 Share an invitation (#14) | P1 | 2 | US-13 | A — Study Invitations | Done |
| 3 | US-15 Save useful opportunities (#15) | P1 | 3 | US-02 | B — Saved Opportunities | Done |
| 4 | US-16 Find relevant saved opportunities (#16) | P1 | 3 | US-15 | B — Saved Opportunities | Done |
| 5 | US-17 Get an explained suggestion (#17) | P1 | 5 | US-10, US-11 | C — Explained Guidance | Done |
| 6 | #39 Undo after archiving a course | P2 | 1 | US-03 | D — Quality | Done |
| 7 | #40 Friendly recovery page for database failures | P2 | 2 | US-02 | D — Quality | Done |
| 8 | #41 Detect concurrent edits of the same assignment | P2 | 3 | US-04 | D — Quality | Done |
| 9 | US-19 Save an opportunity to my calendar (#19) | P2 | 2 | US-15 | B — Saved Opportunities | Done |
| 10 | US-20 See interest-based matches (#20) | P2 | 3 | US-16, US-17 | B — Saved Opportunities | Done |
| 11 | US-18 Preview a different plan (#18) | P2 | 5 | US-09, US-10 | C — Explained Guidance | Done |
| 12 | #42 Spike: review the app against best practices 101 – 300 | P1 | 1 | — | D — Quality | Done |
| | **Total** | | **33** | | | **33** |

**Sprint-level, audit and experiment items (no story points):**

- #70 Stable LF line endings with `.gitattributes` — closed on 3 December.
- #71 Correct dates, member-owned tracks and check-ins — closed on 8 December as partly effective;
  availability and check-ins were not recorded.
- #82 Sprint 3 Review, Retrospective and report — closed on 8 December.
- #83 – #86 Review follow-ups R-1, R-4, R-6 and R-10 — closed by PR #87 on 6 December.
- #88 Spike: test the explained suggestions (US-17) with students — closed on 8 December after PRs #96 and
  #97 ([experiment](experiment.md)).

### Capacity

Sprint 2 Retrospective action 2 asked for every member's availability by Day 1 (3 December). It was still
missing at the 5 December audit, and it is not filled in afterwards; the only figure is Prince Kennedy's
own, for 10 December. Story points are never turned into hours
or used to compare people.

| Member | Availability and role in Sprint 3 |
|---|---|
| Sebastiano Druda | Not recorded as hours — Scrum Master, repository administrator, integration and shared implementation |
| Tom Springer | Not recorded as hours — co-author of the shared implementation, Windows checks, approver of PR #80, 5 December audit |
| Jacob Wieser | Not recorded as hours — co-author of the shared implementation, commit review in PR #80 |
| Prince Kennedy | About 1 h — manual testing on macOS and the task-row keyboard-order fix (10 December) |
| Mikias Eyob Woldetsadik | Not recorded as hours — theme button UX with sun/moon icons and E2E test updates (PR #110), documentation merges (PRs #111 – #113), Retrospective and Review (confirmed 14 December, #128) |

## Review and merge

Every pull request needs a teammate's approval (not the author's) and green CI, E2E and Repository checks
before the merge ([Definition of Done](../../agile/definition-of-done.md)). In Sprint 3:

- PR #80 (all twelve items and #70) was reviewed by Jacob Wieser (first six commits) and approved by Tom
  Springer on the final commit before the merge on 3 December.
- PR #73 (Sprint dates) and PR #81 (`v1.0.0` release notes) were merged without approval on 3 December, and
  commit `d063889` (README) was pushed straight to `main` on 4 December.
- After `v1.0.0`, reviews came back: PR #87 (#83 – #86 and the Sprint 3 kit, reviewed and merged by
  Sebastiano Druda on 6 December), PR #89 (Delivery 05, approved by Tom Springer on 7 December), PR #90
  (lifecycle deletions, reviewed and extended by Tom Springer before the merge on 7 December) and PR #93
  (`v1.0.1` hardening, checked and approved by Sebastiano Druda and merged at `dd6f331` on 7 December).
- On 8 – 9 December, PRs #96 (US-17 records), #97 (US-17 refinements) and #98 – #104 were merged without
  approval. Later merges without approval are listed in the
  [Definition of Done exceptions](../../agile/definition-of-done.md#exceptions).

Every merge without approval is recorded in the
[Definition of Done exceptions](../../agile/definition-of-done.md#exceptions).

## Refinement decisions

| Item | Question | Decision | Why |
|---|---|---|---|
| US-13, US-14 | Should Weekwise send emails or store classmates' contacts? | **No.** Drafts stay local; the text can be copied, passed to the system share menu or opened as an email draft without a recipient. Only `copied_at` and `shared_at` are stored. | An honest local tool: it never claims a message was delivered and never stores other people's contact details. |
| US-15, US-16 | How do we keep links, tags and filters safe and simple? | Only `http` and `https` links up to 500 characters, opened safely and with the host named; tags in lower case, separated by commas; filters in the URL. | Works without JavaScript, can be bookmarked, and blocks `javascript:` links. |
| US-19 | Which calendar format, and reminders? | A standard `.ics` all-day event on the deadline or a chosen date, **without** reminders. | Works offline in any calendar app without promising notifications. |
| US-20 | How are interest matches found? | Exact tag overlap between the student's interests and the opportunity's tags, ignoring case; each result says which tags match, or why none did. | Clear, offline, and no hidden recommendation service. |
| US-17 | How are tasks ranked when estimates are missing? | Overdue first, then due within 2 days, then the most remaining estimated work per day; tasks without estimates come after the estimated ones and say *Not estimated*. | Missing estimates never count as zero, and every reason is given in words. |
| US-18 | Should the preview change saved data? | No. The preview is calculated in memory; saved availability changes only on *Apply these hours*. | Reversible and safe against accidental overwrites. |

## Task breakdown

Tasks are the engineering steps of a story. They have no story points of their own.

- **US-13 and US-14** (`d866ef2`, `a747956`): migrations 8 – 9 (invitations, copy and share times); rules in
  `src/lib/domain/connect/invitations.ts`; storage in `src/lib/server/connect/invitations.ts`; pages under
  `src/routes/connect/invitations/`; end-to-end tests in `invitations.e2e.ts` and `sharing.e2e.ts`.
- **US-15 and US-16** (`023c91e`, `0e37f3f`): migration 10 (opportunities); filter and link rules in
  `src/lib/domain/connect/opportunities.ts`; sample opportunities; pages under
  `src/routes/connect/opportunities/`; tests in `opportunities.e2e.ts` and `opportunity-filters.e2e.ts`.
- **US-19 and US-20** (`edcc11c`, `fa9ee14`): `.ics` generator in `domain/connect/calendar.ts` and its
  download endpoint; migration 11 (interests) with `domain/connect/interests.ts` and
  `server/connect/interests.ts`; backup format 2.
- **US-17 and US-18** (`a0a5846`, `d4db79d`): the suggestion rules in `domain/planner/suggestion.ts` and
  `server/planner/suggestion.ts`, shown on the Overview; the plan preview in `domain/planner/workload.ts` and
  the Planner page.
- **Quality and spike** (`50158c8`, `81f0b3f`, `a6aa33f`, `272ab8c`): Undo after archiving (#39); the database
  recovery page (#40); conflict check on assignment edits (#41); the review of 200 more best practices (#42,
  [best-practices-review-101-300.md](../../architecture/best-practices-review-101-300.md)).

**Sprint-level work (no story points)**

| Task | What | Where |
|---|---|---|
| S1 | Planning, tracks and availability (#71) | This file and [Sprint Goals](../../agile/sprint-goals.md#sprint-3) |
| S2 | Keep the board, epics and milestones up to date | GitHub Project |
| S3 | Log check-ins and meetings | [meeting-log.md](meeting-log.md) |
| S4 | Teammate review and green checks before every merge | Pull requests |
| S5 | Sprint Review and student evaluation (#82) | [closure.md](closure.md), [Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) |
| S5b | Lab 6 experiment with students on US-17 and its Learning Card (#88) | [experiment.md](experiment.md) |
| S6 | Retrospective (#82) | [closure.md](closure.md), [Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) |
| S7 | Release `v1.0.0`, and an optional `v1.0.1` after the Review | [Release process](../../agile/release-process.md) |

## Impediments and changes

- **One large pull request instead of tracks.** The Sprint 2 Retrospective asked for three member-owned
  tracks spread over two weeks. Instead, the track pull requests #74 – #79 were closed, and all twelve items
  were built together in one shared session and merged in PR #80 on 3 December.
- **Released before the Review.** `v1.0.0` was tagged on 3 December, before the Sprint Review and the student
  evaluation, which left the closure (#82) and the feedback for the rest of the Sprint.
- **Board and repository out of date.** The 5 December audit found four completed epics still open (#21, #24,
  #25, #26, closed that day), broken links in the `v0.2.2` and `v1.0.0` releases, outdated Project views and
  README, missing Sprint 3 records, old documentation, some dead code, and review follow-ups not yet opened
  (#83 – #86).
- **Backlog change for Lab 6 (6 December).** Looking back at Sprints 1 – 3 showed many automated tests (295
  Vitest and 148 end-to-end, on `main` after PR #87) but no outside evidence for the main product assumptions.
  The team **added** #88 (the US-17 experiment, 0 SP), **changed** #82 and the [closure](closure.md) so the
  Review would look at the Learning Card, and **moved** this test ahead of further features
  ([experiment](experiment.md)).

## Risks and dependencies

| Risk | What we did about it |
|---|---|
| `v1.0.0` released before testing with students. | Sessions with three external students (P1 – P3) on 8 December reached the minimum; the Learning Card decision `Tune` was confirmed at the Review. P4 – P5 are optional. |
| Schema upgraded to version 11 (`v1.0.0`) and 12 (`v1.0.1`). | Migrations run in transactions and are tested against databases from earlier releases; backup formats 2 and 3 still read older backup files. |
| Board and README out of date; Windows not covered by CI. | Project views, README, assignees and milestones restored on 6 December; *Tests on Windows* runs in CI since PR #93. |
