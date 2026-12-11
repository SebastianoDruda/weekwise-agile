# Sprint 3 — Sprint Backlog

**Release:** `v1.0.0 — Weekwise MVP` · **Plan:** [v1.0.0-mvp.md](../../product/release-plans/v1.0.0-mvp.md)
**Sprint period:** 3 – 16 December 2026 (official course schedule). The GitHub Project iteration
*Sprint 3* first carried placeholder dates (`10 – 23 December 2026`); it was aligned with the course
schedule (`3 – 16 December 2026`) on 2 December 2026.

> **Status: Review and Retrospective held on 8 December 2026; only Mikias Eyob Woldetsadik's
> contribution confirmation remains open until the Sprint ends on 16 December 2026.**
> All 12 estimated product and quality items (**33 of 33 SP**) were implemented, reviewed by
> Jacob Wieser and Tom Springer, and merged in pull request
> [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) on 3 December 2026, followed by
> release [`v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)
> (published early before the Sprint Review by the Scrum Master's decision). Review follow-ups
> (`#83`–`#86`) closed via PR [#87](https://github.com/SebastianoDruda/weekwise-agile/pull/87) (6 Dec),
> Delivery 05 merged in PR [#89](https://github.com/SebastianoDruda/weekwise-agile/pull/89) and
> deletion lifecycle fixes in PR [#90](https://github.com/SebastianoDruda/weekwise-agile/pull/90)
> (7 Dec), `v1.0.1` hardening (`revisions`, PR
> [#93](https://github.com/SebastianoDruda/weekwise-agile/pull/93)) merged into `main` on
> 7 December (`517f937`). External sessions `P1`–`P3` (`3 of 3–5`, minimum `n = 3` reached;
> Learning Card decision `Tune`) took place on 8 December; `US-17` records (PR
> [#96](https://github.com/SebastianoDruda/weekwise-agile/pull/96)) and refinements (PR
> [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97)) were merged that evening and
> released in [`v1.0.1`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1).
> Sprint-level coordination ([#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71),
> evaluated at the Retrospective as partly effective: availability and check-ins were not recorded),
> closure ([#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82)) and the Lab #06
> `US-17` spike ([#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88)) were closed on
> 8 December, and milestone `v1.0.0` was closed on 9 December. Between 9 and 11 December, PRs
> `#105` and `#106` synced closure/Review records, Prince Kennedy confirmed his contributions
> (`#107`) and fixed the task-row keyboard order (`#108`/`#109`), Mikias Eyob Woldetsadik replaced
> the dark-mode switch with a sun/moon theme button (`#110`), and PRs `#111`–`#112` refreshed the
> README/screenshots and logged the DoD exception. Only Mikias Eyob Woldetsadik's confirmation of
> [report.md section 8](report.md#8-individual-contributions) and hours below remains open.

## Sprint Goal (Delivery 02, unchanged)

> Students can invite classmates to study, keep a simple list of opportunities, and receive
> explained suggestions for their next task.

## Selection

Sprint 3 started with the **16 SP core forecast** (`US-13` – `US-17`) plus **10 SP optional P2
candidates** (`US-18` – `US-20`) and **7 SP quality/spike candidates** (`#39` – `#42`), totaling
**33 SP** across product and quality work.

| Order | Issue | Item | Priority | SP | Depends on | Track |
|---:|---|---|---|---:|---|---|
| 1 | [#13](https://github.com/SebastianoDruda/weekwise-agile/issues/13) | US-13 Draft a study invitation | P1 | 3 | US-04 | A — Study Invitations |
| 2 | [#14](https://github.com/SebastianoDruda/weekwise-agile/issues/14) | US-14 Share an invitation | P1 | 2 | US-13 | A — Study Invitations |
| 3 | [#15](https://github.com/SebastianoDruda/weekwise-agile/issues/15) | US-15 Save useful opportunities | P1 | 3 | US-02 | B — Saved Opportunities |
| 4 | [#16](https://github.com/SebastianoDruda/weekwise-agile/issues/16) | US-16 Find relevant saved opportunities | P1 | 3 | US-15 | B — Saved Opportunities |
| 5 | [#17](https://github.com/SebastianoDruda/weekwise-agile/issues/17) | US-17 Get an explained suggestion | P1 | 5 | US-10, US-11 | C — Explained Guidance |
| 6 | [#39](https://github.com/SebastianoDruda/weekwise-agile/issues/39) | Chore: Offer Undo after archiving a course | P2 | 1 | US-03 | D — Quality & Resilience |
| 7 | [#40](https://github.com/SebastianoDruda/weekwise-agile/issues/40) | Chore: Friendly recovery page for database failures | P2 | 2 | US-02 | D — Quality & Resilience |
| 8 | [#41](https://github.com/SebastianoDruda/weekwise-agile/issues/41) | Chore: Detect concurrent edits of the same assignment | P2 | 3 | US-04 | D — Quality & Resilience |
| 9 | [#19](https://github.com/SebastianoDruda/weekwise-agile/issues/19) | US-19 Save an opportunity to my calendar | P2 | 2 | US-15 | B — Saved Opportunities |
| 10 | [#20](https://github.com/SebastianoDruda/weekwise-agile/issues/20) | US-20 See interest-based matches | P2 | 3 | US-16, US-17 | B — Saved Opportunities |
| 11 | [#18](https://github.com/SebastianoDruda/weekwise-agile/issues/18) | US-18 Preview a different plan | P2 | 5 | US-09, US-10 | C — Explained Guidance |
| 12 | [#42](https://github.com/SebastianoDruda/weekwise-agile/issues/42) | Spike: Review the app against best practices 101–300 | P1 | 1 | — | D — Quality & Resilience |
| | | **Total estimated product & quality scope** | | **33** | | |

**Sprint-level, audit & experimentation items (no story points):**
`#70` (LF line endings via `.gitattributes`, closed 3 December), `#71` (Day-1 alignment, tracks &
check-ins, closed 8 December as partly effective; availability and check-ins not recorded), `#82`
(Sprint 3 Review, Retrospective & report, closed 8 December), review follow-ups `#83` (`R-1`),
`#84` (`R-4`), `#85` (`R-6`), `#86` (`R-10`) (all closed via PR `#87` on 6 December), and Lab #06
spike `#88` (`Validate explained task suggestions (US-17) with student experiment`, `type:spike`,
`hci`, closed 8 December after PRs `#96` and `#97` — see [experiment.md](experiment.md)).

### Capacity

Sprint 2 Retrospective Action 2 asked for every member's availability to be recorded by Day 1
(3 December 2026). As of the 5 December audit, individual hours had still not been entered; they
are kept openly marked below rather than backfilled, and remaining members should confirm them
before Sprint closure. Story points are never converted into hours or used to compare members.

| Member | Availability / role for Sprint 3 |
|---|---|
| Sebastiano Druda | Not recorded as hours — Scrum Master, repository administrator, integration & shared implementation |
| Tom Springer | Not recorded as hours — shared implementation co-author, Windows check, PR `#80` approver, 5 Dec audit |
| Jacob Wieser | Not recorded as hours — shared implementation co-author, commit review in PR `#80` |
| Prince Kennedy | About 1 h — manual testing on macOS and the task-row keyboard-order fix (10 December) |
| Mikias Eyob Woldetsadik | Not recorded as hours — authored PR `#110` (sun/moon theme button, 11 December, approved by Sebastiano Druda) and merged PRs `#111`–`#112`; *hours and full contribution summary to be confirmed by member* |

## Review and merge rule for this Sprint

Every pull request must be approved by at least one teammate other than the author, with green
`CI`, `E2E` and `Repository checks` before merge ([Definition of Done](../../agile/definition-of-done.md)).
In Sprint 3:

- PR `#80` (all 12 product/quality items + `#70`) was reviewed by Jacob Wieser (first six commits)
  and approved on the final commit by Tom Springer before merging on 3 December.
- PR `#73` (Sprint date correction) and PR `#81` (`v1.0.0` release notes) were merged without
  approval on 3 December; commit `7ce9803` (README refresh) was pushed directly to `main` on
  4 December. All are recorded in [Definition of Done exceptions](../../agile/definition-of-done.md#exceptions).
- Subsequent post-`v1.0.0` PRs restored teammate review: PR `#87` (`#83`–`#86` & Sprint 3 kit,
  reviewed/merged by Sebastiano Druda on 6 Dec), PR `#89` (Delivery 05 PDF, approved by Tom Springer
  on 7 Dec), PR `#90` (lifecycle deletions, reviewed and extended by Tom Springer with `366c701` before
  merge on 7 Dec), and PR `#93` (`revisions` `v1.0.1` candidate, verified & approved by Sebastiano
  Druda at `bdec9d5` and merged into `main` at `517f937` on 7 Dec). On 8–9 December, PR `#96`
  (`US-17` records & Learning Card), PR `#97` (`US-17` `Tune` refinements) and follow-up PRs
  `#98`–`#104` were merged without prior teammate approval and logged in
  [Definition of Done exceptions](../../agile/definition-of-done.md#exceptions). Between 9 and
  11 December, PR `#105` (reviewed, extended `d7a7690`, approved and merged by Tom Springer), PR
  `#106` (approved by Tom Springer, merged by Sebastiano Druda) and PR `#110` (Mikias Eyob
  Woldetsadik, approved and merged by Sebastiano Druda) followed the pre-merge review gate, while
  PRs `#107`, `#109`, `#111` and `#112` were merged without prior approval (`#111` logged in DoD
  exceptions).

## Refinement decisions

| Item | Question | Decision | Why |
|---|---|---|---|
| US-13 / US-14 | Should Weekwise send emails or store classmate contacts? | **No.** Draft locally; copy text, pass to system share menu, or open a `mailto:` draft without recipient; store only `copied_at` and `shared_at`. | Honest local tool: never claims delivery or stores third-party contact details. |
| US-15 / US-16 | How are links, tags and filters kept safe and progressive? | Only `http:`/`https:` links up to 500 chars (`noopener`, `noreferrer`, host named); tags lowercased comma-separated; filters live in URL query parameters. | Works without JavaScript, bookmarkable, and prevents `javascript:` links. |
| US-19 | Which calendar format and reminder behaviour? | Standard RFC 5545 `.ics` all-day `VEVENT` on deadline or chosen date, **without** `VALARM` reminders. | Works offline in any calendar app without promising notifications. |
| US-20 | How are interest matches computed? | Deterministic exact case-insensitive tag overlap between `interests` and opportunity `tags`; reasons name matching tags or explain why none matched. | Transparent, offline, no opaque AI/recommendation service. |
| US-17 | How are tasks ranked when estimates are missing? | Overdue first, then due within 2 days, then highest remaining estimated effort per day; tasks with unknown estimates follow estimated ones and state *Not estimated*. | Never treats missing estimates as zero and explains every reason in words. |
| US-18 | Should preview mutate saved data? | Preview computes `previewWeek` in memory on POST/query; saved `availability` changes only on explicit *Apply these hours*. | Reversible and safe against accidental overwrites. |

## Task breakdown

Tasks are engineering steps with no story points of their own:

- **US-13 & US-14 (`3276644`, `7a53451`):** Migrations 8–9 (`invitations`, `copied_at`, `shared_at`);
  domain rules in `src/lib/domain/connect/invitations.ts`; storage in
  `src/lib/server/connect/invitations.ts`; routes under `src/routes/connect/invitations/`; E2E
  coverage in `tests/e2e/invitations.e2e.ts` and `sharing.e2e.ts`.
- **US-15 & US-16 (`cbedb99`, `a3c4be7`):** Migration 10 (`opportunities`); URL filter and link
  validation in `src/lib/domain/connect/opportunities.ts`; sample opportunities in `sample-data.ts`;
  routes under `src/routes/connect/opportunities/`; E2E tests in `opportunities.e2e.ts` and
  `opportunity-filters.e2e.ts`.
- **US-19 & US-20 (`fa45510`, `e6c4834`):** RFC 5545 generator in `domain/connect/calendar.ts` and
  endpoint `routes/connect/opportunities/[id]/calendar/+server.ts`; Migration 11 (`interests`),
  `domain/connect/interests.ts`, `server/connect/interests.ts`, backup format v2 in `backup.ts`.
- **US-17 & US-18 (`ca59ba3`, `d5d30e6`):** Suggestion engine in `domain/planner/suggestion.ts` +
  `server/planner/suggestion.ts` surfaced on Overview; plan preview in `domain/planner/workload.ts`
  and `routes/planner/+page.svelte`.
- **Quality & Spike (`747a814`, `5854c7c`, `8d95736`, `dd93fd0`):** Undo banner after archiving a
  course (`#39`); database error recovery page (`#40`, `errors.ts`, `+error.svelte`); optimistic
  conflict comparison on assignment edits (`#41`); 200 additional best practices review (`#42`,
  `docs/architecture/best-practices-review-101-300.md`).

### Sprint-level work (no story points)

| Task | Description | Where |
|---|---|---|
| S1 | Sprint 3 Planning, track assignment & availability (`#71`) | This file, [sprint-goals.md](../../agile/sprint-goals.md#sprint-3) |
| S2 | Keep the Sprint Board, Epics and Milestones current | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| S3 | Log coordination check-ins and events | [meeting-log.md](meeting-log.md) |
| S4 | Teammate review & green hosted CI before merge | Pull requests (`#80`, audit follow-ups) |
| S5 | Sprint 3 Review & external student evaluation (`#82`) | [closure.md](closure.md), [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S5b | Lab #06 `US-17` student experiment & Learning Card (`#88`) | [experiment.md](experiment.md), [backlog-baseline.md](../../product/backlog-baseline.md#refinement-log) |
| S6 | Sprint 3 Retrospective & Sprint 4 outlook (`#82`) | [closure.md](closure.md), [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| S7 | `v1.0.0` release (3 Dec) & `v1.0.1` patch after Review (8 Dec) | [release process](../../agile/release-process.md) |

## Impediments and changes

- **Bundled implementation instead of separate feature tracks.** Sprint 2 Retrospective Action 1
  proposed three independent member-owned tracks paced over two weeks. Instead, PRs `#74`–`#79`
  were closed and all 12 items were delivered together in one shared implementation session and
  merged via PR `#80` on 3 December.
- **Premature `v1.0.0` release before Sprint Review.** `v1.0.0` was tagged on 3 December before the
  Sprint 3 Review and external student evaluation, leaving Sprint 3 closure (`#82`) and feedback
  collection for the remainder of the Sprint (`3 – 16 December`).
- **Repository & GitHub Project drift identified on 5 December.** An audit caught four unclosed
  Epics (`#21`, `#24`, `#25`, `#26` — closed on 5 December), broken relative links in GitHub Releases
  (`v0.2.2`, `v1.0.0`), outdated view filters/README on Project `#4`, missing `docs/sprints/sprint-3/`
  records, stale docs/README sections, small dead-code remnants, and uncreated review follow-ups
  (`#83`–`#86`).
- **Continuous Experimentation backlog refinement on 6 December (Lab #06).** Reviewing Sprints 1–3
  showed strong automated test coverage (`295` Vitest + `148` E2E) alongside zero external student
  evidence on core value hypotheses. The team **added** `#88` (`US-17` *Suggested next* experiment,
  `0 SP`), **modified** `#82` / [closure.md](closure.md) to review the Learning Card, and
  **reprioritized** this validation ahead of optional Sprint 4 feature additions ([experiment.md](experiment.md)).

## Risks and dependencies

| Risk | Mitigation |
|---|---|
| `v1.0.0` released before external student validation. | Conduct `3–5` student walkthroughs and complete the `US-17` Learning Card using `closure.md`, `experiment.md`, and `simulated-feedback.md` (`#88`) before 16 December (`P1`–`P3` completed 8 Dec, `n = 3` reached; Learning Card decision `Tune` confirmed at the Review; `P4`–`P5` optional). |
| Schema upgraded to version 11 (`v1.0.0`) / version 12 (`v1.0.1`). | Migrations run in transactions and are tested against prior release databases (`v0.2.2` / `v1.0.0`); backup v2 and v3 stay backwards-compatible with older backup files. |
| GitHub Project `#4` views/README drift resolved; Windows CI verified. | Project `#4` views `03`–`06`, README, assignees and milestones restored on 6 December; `Tests on Windows` runs automatically in hosted `ci.yml` (merged in PR `#93`). |
