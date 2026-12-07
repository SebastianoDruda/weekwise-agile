# Sprint 3 — Meeting log

Log **every** team meeting and coordination check-in of Sprint 3 here, on the day it happens (or
the day after at the latest). Record only what actually happened: no backfilled meetings, invented
attendees or reconstructed decisions. Use the template of the
[Sprint 1 meeting log](../sprint-1/meeting-log.md#how-to-log-a-meeting).

- Sprint period: 3 – 16 December 2026 (official course schedule; corrected on the board on
  2 December 2026)
- Sprint Goal: see [Sprint Backlog](sprint-backlog.md#sprint-goal-delivery-02-unchanged)
- Board: [GitHub Project — 03 Sprint Board](https://github.com/users/SebastianoDruda/projects/4)

## Meeting overview

| Date | Type | Attendees (of 5) | Main outcome |
|---|---|---:|---|
| 2026-12-02 – 2026-12-03 | Shared implementation & PR `#80` review | 3 | US-13 – US-20, `#39` – `#42` and `#70` implemented, reviewed by Jacob Wieser and approved by Tom Springer |
| 2026-12-03 | Early `v1.0.0` release decision (Scrum Master) | 1 | `v1.0.0` published before Review (`#81`); Review/evaluation planned for rest of Sprint 3 |
| 2026-12-05 | Repository & GitHub Project audit (Tom Springer) | 1 | Closed completed Epics (`#21`, `#24`, `#25`, `#26`), fixed Release notes/milestones/labels, opened `#82`–`#86`, prepared fixes & Sprint 3 docs |
| 2026-12-06 | Lab #06 Continuous Experimentation integration & PR `#87` merge | 2 | Tom Springer added `#88` (`US-17` experiment), `experiment.md`, and updated `#82`/`report.md`; Sebastiano Druda reviewed/merged PR `#87` (closing `#83`–`#86`), restored Project `#4` views/README/assignees/milestones, and opened PR `#89` |
| 2026-12-07 | Post-`v1.0.0` PRs `#89`, `#90` & `revisions` (`PR #93`) | 2 | Tom Springer approved PR `#89` (Delivery 05); Sebastiano Druda & Tom Springer completed/merged PR `#90` (`366c701`), restored `revisions` after `#91`/`#92`, verified Windows/CSP/backup v2→v3, added `R-2`/`R-9` + docs sync in open PR `#93` (8/8 checks green) |
| *Pending (by 16 Dec)* | Sprint 3 check-ins & external student evaluation / experiment | *TBD* | Twice-weekly check-ins (`#71`) and 3–5+ external student sessions (`#82`, `#88`) |
| *Pending (by 16 Dec)* | Sprint 3 Review & Retrospective | *TBD* | Formal Review, Retrospective and `v1.0.1` / closure decision (`#82`) |

## Log

### 2026-12-02 to 2026-12-03 — Shared implementation session and PR `#80` review

- **Who:** Sebastiano Druda (Scrum Master), Jacob Wieser, Tom Springer (as recorded in commit
  co-authorship and PR `#80` reviews).
- **Outcomes:**
  - Single-story PRs `#74`–`#79` were superseded by consolidated branch `sprint-3` (`PR #80`).
  - Jacob Wieser reviewed the first six commits (`US-13`–`US-17` and `#70`) on 3 December (08:49 –
    08:59 CET).
  - Tom Springer ran checks on Windows (`npm run check`, `npm run lint`, 295 unit & integration tests
    passing), reviewed all remaining commits (`#39`–`#42`, `US-18`–`US-20`), recommended follow-ups
    **R-1**, **R-4**, **R-6** and **R-10**, and approved PR `#80` at 10:54 CET.
  - PR `#80` merged into `main` at 11:12 CET (`7406dc4`); hosted `CI`, `E2E` and `Repository checks`
    passed.

### 2026-12-03 — Early `v1.0.0` release decision

- **Who:** Sebastiano Druda (Scrum Master / repository administrator). An administrative decision, not
  a full team Review.
- **Outcomes:**
  - PR `#73` (Sprint dates correction) and PR `#81` (`v1.0.0` release notes) merged without teammate
    approval (recorded in [Definition of Done exceptions](../../agile/definition-of-done.md#exceptions)
    and [release process exceptions](../../agile/release-process.md#exceptions)).
  - Annotated tag `v1.0.0` created on `dd3dcc4` and published via `release.yml`.
  - On 2026-12-04, `README.md` was updated directly on `main` (`7ce9803`).

### 2026-12-05 — Repository and GitHub Project audit

- **Who:** Tom Springer (with Google Antigravity / Gemini for repository & GitHub QA).
- **Outcomes:**
  - Audited the entire `v1.0.0` (`7ce9803`) codebase, Git history, GitHub Actions, Releases, Tags,
    Issues, PRs and GitHub Project `#4`.
  - Closed the four completed Epic issues (`#21`, `#24`, `#25`, `#26`), which automatically moved
    them to *Done* on Project `#4`.
  - Removed stale `needs-refinement` labels from `#39`–`#41`, updated Milestone 1–3 descriptions,
    fixed broken relative links in GitHub Releases `v0.2.2`/`v1.0.0` and the Sprint 1 date in
    `v0.1.0`, and created Sprint 3 closure/follow-up issues `#82`–`#86`.
  - Prepared branch `chore/sprint-3-audit-cleanup` with dead-code cleanup, fixes `#83` (`R-1`),
    `#84` (`R-4`), `#85` (`R-6`), `#86` (`R-10`), documentation synchronization and Sprint 3 records
    for teammate review before merging into `main`.

### 2026-12-06 — Lab 6 Continuous Experimentation, PR `#87` merge and Project `#4` cleanup

- **Who:** Tom Springer (with Google Antigravity / Gemini for codebase/backlog analysis and doc authoring) and Sebastiano Druda.
- **Outcomes:**
  - Reviewed Sprint 1–3 features and codebase mechanics (`SUGGESTION_RULES` vs. `PRIORITY_RULES` on `/`, `suggestionTasks()` zero-task assignment omission in `sample-data.ts`, `minutesPerDay` vs. `plannedMinutes`) against unvalidated Product Vision hypotheses.
  - Created Spike [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) (`Validate explained task suggestions (US-17) with student experiment`, `type:spike`, `hci`, `0 SP`, Milestone `v1.0.0 — Weekwise MVP`) and modified [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) to include Learning Card inspection at the Sprint 3 Review.
  - Added [experiment.md](experiment.md) and integrated the Continuous Experimentation plan into `report.md`, `closure.md`, `sprint-backlog.md`, `product-vision.md`, `backlog-baseline.md`, and `reviews-and-retrospectives.md`.
  - Sebastiano Druda reviewed and merged [PR #87](https://github.com/SebastianoDruda/weekwise-agile/pull/87) (`b26df20`), closing `#83` (`R-1`), `#84` (`R-4`), `#85` (`R-6`), and `#86` (`R-10`), restored GitHub Project `#4` README/view `03`–`06` filters/fields/assignees/PR milestones, and opened [PR #89](https://github.com/SebastianoDruda/weekwise-agile/pull/89) (`docs/delivery-05-report`).

### 2026-12-07 — Post-`v1.0.0` lifecycle fixes (`PR #90`) and `revisions` (`PR #93`)

- **Who:** Sebastiano Druda and Tom Springer.
- **Outcomes:**
  - Tom Springer reviewed and approved [PR #89](https://github.com/SebastianoDruda/weekwise-agile/pull/89) (Delivery 05 PDF, merged `f740c03`).
  - Sebastiano Druda authored [PR #90](https://github.com/SebastianoDruda/weekwise-agile/pull/90) (`fix/lifecycle-gaps`: assignment & empty archived course deletion); Tom Springer reviewed it, pushed follow-up commit `366c701` (Overview archived empty state, cascade/invitation integration test, return-value guard), and it merged (`ddf76ca`).
  - Sebastiano Druda implemented the `revisions` hardening track (assignment completion & reopen, Migration 12 / backup v3, My Work course filter, Planner *Copy last week* / Undo / week `.ics` export, startup auto-backups, strict CSP, `R-3`, `R-5`, `R-7`, `R-8`, Dependabot + `npm audit` + `Tests on Windows` CI).
  - After premature merge PR `#91` / revert PR `#92`, Tom Springer restored `revisions` cleanly (`8a8ce7d`), verified `v1.0.0` format v2→v3 backup restore and all 23 live routes under CSP on Windows, implemented remaining proposals `R-2` (`d1d88d9`) and `R-9` (`7085d0a`) + full Markdown docs alignment, and kept [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93) open for teammate review with 8/8 hosted checks green.

### Upcoming check-ins, evaluation, Review and Retrospective (3 – 16 December 2026)

*To be logged on the day they take place by the participants (no backdating):*

- Check-ins for week 1 and week 2 of Sprint 3 (`#71`: blockers, availability, decisions).
- External student usability evaluation and `US-17` experiment (`#88`, 3–5+ participants; record in
  [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log) and
  [experiment.md](experiment.md#5-moderated-session-protocol--observation-log)).
- Sprint 3 Review and Sprint 3 Retrospective (`#82`).
