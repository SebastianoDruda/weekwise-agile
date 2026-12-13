# Sprint 2 — Sprint Backlog

**Period:** 19 November – 2 December 2026 · **Release:** `v0.2.2 — Academic Planning`
([release plan](../../product/release-plans/v0.2.2-academic-planning.md))

The Scrum Master, Sebastiano Druda, selected this backlog on 23 November 2026, after closing Sprint 1,
following the release plan unchanged. All seven stories (24 SP) were Done and nothing was carried over. The
Sprint had officially started on 19 November, so the end of Sprint 1 and the start of Sprint 2 overlapped
(see [Impediments and changes](#impediments-and-changes)). Closure: [closure.md](closure.md) and the
[report](report.md).

## Sprint Goal

> Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is
> too full.

Unchanged from Delivery 02.

## Selection

All seven stories of the release plan, in dependency order. Each story is one pull request; the pull
requests form a stack and are merged in this order after review.

| Order | Story | Priority | SP | Depends on | Track | Pull request | Result |
|---:|---|---|---:|---|---|---|---|
| 1 | US-06 Break down an assignment (#6) | P0 | 5 | US-04 | A — Tasks | #58 | Done |
| 2 | US-07 See task progress (#7) | P0 | 2 | US-06 | A — Tasks | #59 | Done |
| 3 | US-08 Set available study time (#8) | P0 | 3 | US-02 | B — Time and planning | #60 | Done |
| 4 | US-09 Plan tasks for the week (#9) | P0 | 5 | US-06, US-08 | B — Time and planning | #61 | Done |
| 5 | US-10 Spot overloaded days (#10) | P0 | 3 | US-08, US-09 | B — Time and planning | #62 | Done |
| 6 | US-11 Understand basic priorities (#11) | P1 | 3 | US-05, US-06 | C — Guidance and data safety | #63 | Done |
| 7 | US-12 Protect my saved work (#12) | P1 | 3 | US-02 | C — Guidance and data safety | #64 | Done |
| | **Total** | | **24** | | | | **24** |

**Contingency.** The P0 stories US-06 – US-10 (18 SP) carry the Sprint Goal. If time ran short, US-11 and
then US-12 would move out first and stay visible in the Product Backlog. The quality items #39 – #42 (7 SP)
were not selected.

### Capacity

Sprint 1 delivered 16 SP, mostly through one member with AI assistance, so it was not a reliable velocity.
Instead of a capacity number, the team planned with the contingency above. Member availability was not
recorded in Sprint 2; this became a Retrospective action and is not filled in afterwards. Roles in the
Sprint: Sebastiano Druda as Scrum Master and for implementation and integration, Tom Springer as reviewer of
the pull requests.

## Review and merge

Every pull request, stories and documents alike, is approved by Tom Springer (`tom-spri`) before it is
merged, and every required check is green. The review request is sent when the pull request is opened.
GitHub cannot enforce this on our plan, so the person merging checks the approval by hand
([how the review is checked](../../agile/definition-of-done.md#how-the-review-is-checked)). A story is Done
only after its pull request has been approved and merged.

The Sprint 2 pull requests #56 – #65 (the seven stories #58 – #64 and three documentation pull
requests) were approved before the merge. The pull requests #67 – #69 were merged on
24 November without approval ([exception](../../agile/definition-of-done.md#exceptions)).

## Refinement decisions

| Story | Question | Decision | Why |
|---|---|---|---|
| US-10 | Does "20 hours planned against 12 available shows 8 hours over" describe a day or a week? | **A day**, as the acceptance criterion says. A day can hold up to 24 planned hours, so the example is a valid, if extreme, day. The week view also shows weekly totals as information. | Keeps the Delivery 02 wording; the weekly total covers the other reading without a second rule. |
| US-08 | A weekly template or single dates? | Availability is entered **per date**, one week at a time. Empty means *not set*; `0` means *no study time*. | Matches the week-by-week planning of US-09; no repeating rules needed yet. |
| US-09 | Can a task be planned on more than one day? | Yes: a task can have several sessions, each with a date and a length. | Large tasks rarely fit into one day. |
| US-11 | Which rules decide the order? | Unfinished tasks only: overdue assignments first, then the earliest due date, then the task order inside the assignment; ties by assignment title and id. | Clear, predictable, and nothing changes on its own. |
| US-12 | Which backup format? | One JSON file with a format version. Restoring checks the whole file first and replaces the data in one transaction, after confirmation. | Readable, versioned and safe; recorded in an ADR. |

## Task breakdown

Tasks are the engineering steps of a story. They have no story points of their own.

**US-06 — Break down an assignment (5 SP)**

- T6.1 Migration 4: a `tasks` table linked to assignments (position, title, optional effort, sample flag).
- T6.2 Task rules (title, optional effort) with unit tests.
- T6.3 Task storage: add, change, move up or down, remove; integration tests for order and cascade.
- T6.4 Tasks on the assignment page: add, rename, reorder with the keyboard, remove after confirmation.
- T6.5 Sample data with tasks; removing samples counts the tasks.
- T6.6 End-to-end tests: add, change, reorder, remove, accessibility scan.

**US-07 — See task progress (2 SP)**

- T7.1 Migration 5: a completion time on tasks.
- T7.2 Progress rules (done of total, remaining estimated effort, unknown estimates) with unit tests.
- T7.3 Mark done and reopen; progress as text and bar on the assignment page and in My Work.
- T7.4 Tests: completion kept after restart, and the end-to-end journey.

**US-08 — Set available study time (3 SP)**

- T8.1 Week rules (weeks start on Monday, week navigation) with unit tests.
- T8.2 Reading hours: decimals allowed, `0` allowed, negative or above 24 rejected, empty means not set.
- T8.3 Migration 6: availability per date; a whole week is saved in one transaction.
- T8.4 Planner page: week navigation and the availability form, with errors next to the fields.
- T8.5 Tests: zero against not set, validation, persistence; end-to-end with an accessibility scan.

**US-09 — Plan tasks for the week (5 SP)**

- T9.1 Migration 7: planned sessions (task, date, minutes).
- T9.2 Session rules: an existing unfinished task, a real date, more than 0 and at most 24 hours, and never
  more than 24 planned hours in a day.
- T9.3 Storage: plan, change, remove; integration tests.
- T9.4 Planner week view with the work planned per day; plan, change and remove; sessions shown on the
  assignment page.
- T9.5 End-to-end tests: plan, move to another day, remove, plan kept after restart.

**US-10 — Spot overloaded days (3 SP)**

- T10.1 Workload rule per day: within capacity, over by N, planned without availability, nothing planned;
  unit tests including 20 h against 12 h = 8 h over.
- T10.2 Warnings in words and numbers on each day and in a week summary; never blocking.
- T10.3 End-to-end: the warning appears and is recalculated after changes; accessibility scan.

**US-11 — Understand basic priorities (3 SP)**

- T11.1 Ordering rule with stable ties; unit tests.
- T11.2 *Next tasks* on the Overview, with the reason for each position and the rules in words.
- T11.3 End-to-end: the order follows the rules, a finished task leaves the list, nothing changes on its own.

**US-12 — Protect my saved work (3 SP)**

- T12.1 ADR for the backup format.
- T12.2 Export: download a complete JSON backup.
- T12.3 Checking a backup file: format, version, every record and every reference; unit and integration tests.
- T12.4 Restore: upload, summary and confirmation, replacement in one transaction; a bad file changes nothing.
- T12.5 End-to-end: export, restore after confirmation, bad file rejected.

**Sprint-level work (no story points)**

| Task | What | Where |
|---|---|---|
| S1 | Planning record: selection, availability, risks | This file and [Sprint Goals](../../agile/sprint-goals.md#sprint-2) |
| S2 | Keep the board up to date | GitHub Project |
| S3 | Log every team meeting | [meeting-log.md](meeting-log.md) |
| S4 | Tom Springer reviews every pull request before the merge | Pull requests |
| S5 | Sprint Review with a demo of the full journey | [Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) |
| S6 | Retrospective, including a check of the review gate | [Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) |
| S7 | Release `v0.2.2` after the Review accepts the increment | [Release process](../../agile/release-process.md) |

## Impediments and changes

- **Sprint dates out of line.** The course defines Sprint 2 as 19 November – 2 December 2026, but the board
  and some documents used the provisional dates 26 November – 9 December. Sprint 1 was closed and the Sprint 2
  selection made on 23 November, so the closure of Sprint 1 overlapped the first days of Sprint 2 (19 – 23
  November). No Planning took place on 19 November. The documents were corrected on 1 December and the board on
  2 December, when Sprint 1 was also corrected to 11 – 18 November (the course periods themselves do not
  overlap).
- **GitHub Actions unavailable until 1 December.** The free monthly minutes were used up, so the checks did
  not start on GitHub. The same commands were run locally and attached to each pull request
  ([exception](../../agile/definition-of-done.md#exceptions)). After the reset, CI, E2E and Repository checks
  passed on GitHub on `main` on 1 December (`7fdce0f`).
- **One reviewer.** Every approval depended on Tom Springer. For an absence of more than two working days,
  the team would agree a substitute in the meeting log.

## Risks and dependencies

| Risk | What we did about it |
|---|---|
| A long chain of stories (US-06 → US-07 → US-09 → US-10). | Stacked pull requests in order, each small enough to review on its own. |
| Schema changes on existing `v0.1.0` databases. | Migrations that only add, run in transactions; integration tests open a `v0.1.0` database and check that nothing is lost. |
| Restoring a backup could destroy current data. | Check everything first, ask for confirmation, replace in one transaction; a bad file never changes anything. |
| 24 SP is more than the 16 SP of Sprint 1. | Contingency: US-11, then US-12 move out first. |
