# Sprint 2 — Sprint Backlog

**Release:** `v0.2.2 — Academic Planning` · **Plan:** [v0.2.2-academic-planning.md](../../product/release-plans/v0.2.2-academic-planning.md)
**Sprint period:** 19 November – 2 December 2026 (official course schedule). The GitHub Project
iteration *Sprint 2* first carried provisional dates (26 November – 9 December 2026); the documents were
aligned with the course dates on 1 December and the board on 2 December 2026 (see
[Impediments and changes](#impediments-and-changes)).

> **Status: closed — 24 of 24 SP Done, nothing carried over.** The selection was set on 2026-11-23 by
> the Scrum Master, Sebastiano Druda, following the release plan v0.2.2 unchanged, after the closure of
> Sprint 1. The course Sprint had already started on 19 November, so Sprint 1 closure and the start of
> Sprint 2 overlapped (recorded under [Impediments and changes](#impediments-and-changes)). Closure
> records: [closure.md](closure.md) and the [Sprint 2 report](report.md). The live status of every item
> is on the [Sprint Board](https://github.com/users/SebastianoDruda/projects/4).

## Sprint Goal (Delivery 02, unchanged)

> Students can turn assignments into smaller tasks, place work in their week, and recognize when the
> plan is too full.

## Selection

All seven stories of the release plan, in dependency order. Every story is delivered as one pull
request; the pull requests form a stack and are merged in this order after review.

| Order | Issue | Story | Priority | SP | Depends on | Track |
|---:|---|---|---|---:|---|---|
| 1 | [#6](https://github.com/SebastianoDruda/weekwise-agile/issues/6) | US-06 Break down an assignment | P0 | 5 | US-04 | A — Task Management |
| 2 | [#7](https://github.com/SebastianoDruda/weekwise-agile/issues/7) | US-07 See task progress | P0 | 2 | US-06 | A — Task Management |
| 3 | [#8](https://github.com/SebastianoDruda/weekwise-agile/issues/8) | US-08 Set available study time | P0 | 3 | US-02 | B — Time & Planning |
| 4 | [#9](https://github.com/SebastianoDruda/weekwise-agile/issues/9) | US-09 Plan tasks for the week | P0 | 5 | US-06, US-08 | B — Time & Planning |
| 5 | [#10](https://github.com/SebastianoDruda/weekwise-agile/issues/10) | US-10 Spot overloaded days | P0 | 3 | US-08, US-09 | B — Time & Planning |
| 6 | [#11](https://github.com/SebastianoDruda/weekwise-agile/issues/11) | US-11 Understand basic priorities | P1 | 3 | US-05, US-06 | C — Guidance & Data Safety |
| 7 | [#12](https://github.com/SebastianoDruda/weekwise-agile/issues/12) | US-12 Protect my saved work | P1 | 3 | US-02 | C — Guidance & Data Safety |
| | | **Planned total** | | **24** | | |

**Contingency (release plan, section 5).** The P0 stories US-06 – US-10 (18 SP) carry the Sprint Goal.
If capacity runs short, US-11 and then US-12 move out first and stay visible in the Product Backlog. The
quality candidates #39 – #42 (7 SP) are **not** selected; they stay in the Product Backlog for
refinement.

### Capacity

Sprint 1 completed 16 SP, mostly implemented by one member with AI assistance, so it is not a reliable
velocity. The team therefore planned with a **capacity contingency** instead of a capacity number: the
18 P0 points carry the Sprint Goal, and the P1 stories US-11 and US-12 are postponed first if capacity
runs short. Story points are never converted into hours or used to compare members.

| Member | Availability for Sprint 2 |
|---|---|
| Sebastiano Druda | Not recorded as hours — Scrum Master, implementation and integration |
| Jacob Wieser | Not recorded as hours |
| Tom Springer | Not recorded as hours — reviewer of the Sprint 2 pull requests |
| Prince Kennedy | Not recorded as hours |
| Mikias Eyob Woldetsadik | Not recorded as hours |

Individual availability was **not recorded** during Sprint 2. This is a known planning gap (Sprint 2
Retrospective, action 2) and is not backfilled here.

## Review and merge rule for this Sprint

Every pull request — stories and documents — is **approved by Tom Springer (`tom-spri`) before it is
merged**, and every required check is green. The review request is sent automatically when the pull
request is opened. Branch protection is not available on the current GitHub plan, so the person who
merges checks the approval on the pull request page ([Definition of Done](../../agile/definition-of-done.md#how-the-review-is-checked)).
A story counts as Done only after its pull request is approved and merged.

## Refinement decisions

| Story | Question | Decision | Why |
|---|---|---|---|
| US-10 | Does “20 hours planned versus 12 available shows 8 hours over” describe one day or a week? | **Per day**, as the acceptance criterion says (*daily totals are compared with capacity*). A day can hold at most 24 planned hours, so the example is a valid, if extreme, single day. The week view additionally shows weekly totals as information. | Keeps the Delivery 02 wording; the weekly total answers the other reading without a second rule. |
| US-08 | Weekly template or individual dates? | Availability is entered **per calendar date**, one week at a time. Empty means *not set*; `0` means *no study time*. | Matches the week-by-week planning of US-09; no recurring rules needed yet. |
| US-09 | Can a task be planned on more than one day? | Yes: a task can have several planned sessions, each with a date and a duration. | Large tasks rarely fit into one day. |
| US-11 | Which visible rules? | Unfinished tasks only; overdue assignments first, then earliest due date, then the task order within the assignment; ties by assignment title and id. | Transparent, deterministic, no automatic changes. |
| US-12 | Backup format? | One JSON file with a format version; restore validates the whole file first and replaces the data in one transaction after confirmation. | Human-readable, versioned, safe; recorded in an ADR. |

## Task breakdown

Tasks are engineering steps of a story and have no story points of their own.

### US-06 — Break down an assignment (5 SP)

| Task | Description |
|---|---|
| T6.1 | Migration 4: `tasks` table linked to assignments (foreign key, position, title, optional effort, sample flag). |
| T6.2 | Task validation (title, optional effort) with unit tests. |
| T6.3 | Task storage: add, rename/change, move up/down, remove; integration tests including order and cascade. |
| T6.4 | Tasks section on the assignment page: add form, rename, keyboard-accessible reordering, remove with a confirmation page. |
| T6.5 | Sample data with tasks; sample removal counts tasks. |
| T6.6 | End-to-end tests: add, change, reorder, remove with confirmation, accessibility scan. |

### US-07 — See task progress (2 SP)

| Task | Description |
|---|---|
| T7.1 | Migration 5: completion timestamp on tasks. |
| T7.2 | Progress rules (done / total, remaining estimated effort, unknown estimates) with unit tests. |
| T7.3 | Mark done / reopen; progress in text and bar on the assignment page and in My Work. |
| T7.4 | Tests: completion persists after restart (integration), end-to-end journey. |

### US-08 — Set available study time (3 SP)

| Task | Description |
|---|---|
| T8.1 | Week rules (Monday-based weeks, week navigation) with unit tests. |
| T8.2 | Availability parsing: hours with decimals, `0` allowed, negative and more than 24 rejected, empty = not set; unit tests. |
| T8.3 | Migration 6: `availability` per date; storage saves a whole week in one transaction. |
| T8.4 | Planner page: week navigation and the availability form with inline errors. |
| T8.5 | Tests: zero versus not set, validation, persistence; end-to-end with accessibility scan. |

### US-09 — Plan tasks for the week (5 SP)

| Task | Description |
|---|---|
| T9.1 | Migration 7: `planned_sessions` (task, date, minutes). |
| T9.2 | Session validation: existing unfinished task, real date, duration more than 0 and at most 24 hours, a day never above 24 planned hours. |
| T9.3 | Storage: plan, change, remove; integration tests. |
| T9.4 | Planner week view with planned work per day; plan form; change and remove; planned sessions shown on the assignment page. |
| T9.5 | End-to-end tests: plan, move to another day, remove, restart keeps the plan. |

### US-10 — Spot overloaded days (3 SP)

| Task | Description |
|---|---|
| T10.1 | Pure workload rule per day: within capacity, over by N, planned without availability, no plan; unit tests including 20 h vs 12 h = 8 h over. |
| T10.2 | Warnings in words and numbers on each day and a week summary; never blocking. |
| T10.3 | End-to-end: warning appears, changes recalculate it, accessibility scan. |

### US-11 — Understand basic priorities (3 SP)

| Task | Description |
|---|---|
| T11.1 | Priority ordering rule with stable ties; unit tests. |
| T11.2 | “Next tasks” on the Overview with the reason for each position and the rules in words. |
| T11.3 | End-to-end: order follows the rules, completing a task removes it, nothing changes automatically. |

### US-12 — Protect my saved work (3 SP)

| Task | Description |
|---|---|
| T12.1 | ADR for the backup format. |
| T12.2 | Export: download a complete JSON backup. |
| T12.3 | Validation of a backup file: format, version, every record, references; unit and integration tests. |
| T12.4 | Restore: upload, summary and confirmation, replacement in one transaction; invalid files change nothing. |
| T12.5 | End-to-end: export, restore after confirmation, invalid file rejected. |

### Sprint-level work (no story points)

| Task | Description | Where |
|---|---|---|
| S1 | Sprint Planning record: selection, availability, risks. | This file, [sprint-goals.md](../../agile/sprint-goals.md#sprint-2) |
| S2 | Keep the Sprint Board current. | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| S3 | Log every team meeting. | [meeting-log.md](meeting-log.md) |
| S4 | Pre-merge review of every pull request by Tom Springer. | Pull requests |
| S5 | Sprint Review with a demonstration of the integrated journey. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S6 | Sprint Retrospective, including the check of the pre-merge review gate. | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S7 | Release `v0.2.2` after the Review accepts the increment. | [release process](../../agile/release-process.md) |

## Impediments and changes

- **Sprint dates misaligned (historical planning issue).** The course defines Sprint 2 as
  **19 November – 2 December 2026**, while the GitHub Project iteration and several documents used the
  provisional dates 26 November – 9 December 2026. Sprint 1 was formally closed on 23 November and the
  Sprint 2 selection is recorded on the same day, so the closure of Sprint 1 and the first days of the
  course Sprint 2 overlapped (19 – 23 November). No Planning event took place on 19 November and none is
  recorded for that date. The documents were aligned with the course dates on 1 December 2026 and the
  board on 2 December 2026, when Sprint 1 was also corrected to 11–18 November (the course Sprint
  periods themselves do not overlap); Git timestamps are unchanged.
- **GitHub Actions unavailable until 1 December (temporary).** The account's free Actions minutes were
  used up, so the CI checks did not start. The same commands were run locally and attached to each pull
  request; the exception is recorded in the [Definition of Done](../../agile/definition-of-done.md#exceptions).
  After the quota reset, `CI`, `E2E` and `Repository checks` passed on GitHub on `main` on 1 December
  2026 (commit `4467a916`).
- **Single reviewer.** All approvals depend on one teammate. If Tom Springer is unavailable for more than
  two working days, the team agrees a substitute in the meeting log. The story pull requests #56 – #65
  were approved before merge; #67 – #69 were merged on 24 November without an approval (recorded in the
  [Definition of Done exceptions](../../agile/definition-of-done.md#exceptions)).

## Risks and dependencies

| Risk | Mitigation |
|---|---|
| Long dependency chain (US-06 → US-07 → US-09 → US-10). | Stacked pull requests in dependency order; each one is small enough to review on its own. |
| Schema changes on existing `v0.1.0` databases. | Append-only migrations in transactions; integration tests open a `v0.1.0` database and check that nothing is lost. |
| Restoring a backup could destroy current data. | Validate everything first, confirm, replace in one transaction; invalid files never change anything. |
| 24 SP is more than the 16 SP observed in Sprint 1. | Contingency: US-11, then US-12 move out first. |
