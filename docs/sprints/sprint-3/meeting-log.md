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
| 2026-12-07 | Post-`v1.0.0` PRs `#89`, `#90`, `#93` merged & PR `#96` opened | 2 | Tom Springer approved PR `#89` (Delivery 05); PR `#90` (`366c701`) merged; Sebastiano Druda verified/approved PR `#93` on macOS (`160` E2E) and Tom Springer merged into `main` (`517f937`); Tom Springer opened PR `#96` (`simulated-feedback.md`, `3–5` target cohort) |
| 2026-12-08, 10:00 – 13:00 | Sprint 3 Retrospective | 5 | Sprint 2 actions reviewed (`#70` effective; `#71` partly effective on both points); what helped and what slowed us down; two actions agreed: one PR per member-owned track with board and docs in the same PR (Sebastiano Druda, Tom Springer) and mid-Sprint student testing before tagging (Tom Springer, Jacob Wieser). [Record](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08) |
| 2026-12-08, 14:00 – 15:00 | Sprint 3 Review | 5 | Increment on `main` (`517f937`: `v1.0.0` plus `#87`, `#89`, `#90`, `#93`) inspected; `US-17` Learning Card decision `Tune` confirmed. [Record](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08) |
| 2026-12-08 | First two external `US-17` & usability sessions (`P1`–`P2` of `3–5`) | 1 (+ `P1`, `P2`) | Moderated 15-min walkthroughs & `US-17` evaluation on `data/demo.db` (`517f937`): `2/2` unassisted comprehension (incl. Probe 2; Probe 3 Part A `1/1` in `P2`, Part B `N/T`), `2/2` reasoned override (`O`), `0/2` blockers, **`2/2` recurring Risk 2 / Candidate B signal** (zero-task omission missing from *How this suggestion is made*), plus `P1`–`P2` UX suggestions (My Work → Planner, My Work overdue highlight, clickable Overview KPIs, `hh:mm` time inputs, dark mode; preliminary at the time; `P3` followed the same day, `P4`–`P5` optional) |
| 2026-12-08 | Third external `US-17` & usability session (`P3` of `3–5`) | 1 — Tom Springer, moderator (+ `P3`) | Moderated walkthrough & `US-17` evaluation on `data/demo.db` (`517f937`): `Yes` comprehension, `O` reasoned override, `No` ranking confusion, `0` blockers, Probe 3 Part A & Part B `Correct`; **third independent Candidate B signal (`3/3`)** and a Candidate C request (*not yet planned* effort). Minimum `n = 3` reached; Learning Card completed with the team decision `Tune` (confirmed at the Sprint 3 Review the same day) |
| 2026-12-08 | `US-17` `Tune` refinements & merges (Sebastiano Druda) | 1 | Merged PR `#96` (`P1`–`P3` records, Learning Card) and PR `#97` (Candidates B and C, `P2` ergonomics, Dependabot major-update policy) without a teammate approval (recorded in the DoD exceptions); closed Dependabot PRs `#94`/`#95` and Spike `#88` |
| 2026-12-09 | Closure sync, PO record & milestone `v1.0.0` closure (`PR #104`, `PR #105`) | 2 | Sebastiano Druda recorded PO name & `P3` moderator (`#104`), closed milestone `v1.0.0`, and opened PR `#105`; Tom Springer reviewed, pushed cleanup commit `d7a7690`, approved, and merged PR `#105` (`8b2f1ca`) |
| 2026-12-10 – 2026-12-11 | Member contributions, `#108`/`#109` keyboard fix, `#110` sun/moon theme button & README refresh (`#106`, `#107`, `#109`–`#112`) | 4 | Tom Springer approved PR `#106` (merged 11 Dec); Prince Kennedy confirmed contributions (`#107`), reported `#108` and fixed task keyboard order (`#109`, merged 11 Dec); Mikias Eyob Woldetsadik implemented the sun/moon theme button (`#110`, approved & merged by Sebastiano Druda 11 Dec); Sebastiano Druda refreshed README/screenshots (`#111`) and logged DoD exception (`#112`, merged by Mikias 11 Dec) |
| *Optional (by 16 Dec)* | Further external student sessions (`P4`–`P5`) | *TBD* | Not required: the minimum `n = 3` was reached with `P1`–`P3`. Twice-weekly check-ins (`#71`) were not recorded; `#71` was closed at the Retrospective as partly effective |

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
  - After premature merge PR `#91` / revert PR `#92`, Tom Springer restored `revisions` (`8a8ce7d`), verified `v1.0.0` format v2→v3 backup restore and 23-route CSP on Windows, added `R-2` (`d1d88d9`) and `R-9` (`7085d0a`), aligned Markdown docs (`76921e9`), and refreshed 6 README screenshots (`29cefd3`, `bdec9d5`); Sebastiano Druda independently verified and approved [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93) on macOS (`160` E2E passed), and it merged into `main` (`517f937`).
  - Tom Springer opened [PR #96](https://github.com/SebastianoDruda/weekwise-agile/pull/96) (`docs/88-user-test-experiment` @ `26e849d`, 8/8 checks green) with [simulated-feedback.md](simulated-feedback.md) and the updated `3–5` target cohort.

### 2026-12-08 — First two external student usability & `US-17` experiment sessions (`P1`–`P2`)

- **Who:** Tom Springer (moderator) and external non-team university students **`P1`** and **`P2`** (anonymized; consent obtained).
- **Outcomes (preliminary at the time, `2 of 3–5` complete; `P3` followed the same day, `P4`–`P5` optional):**
  - Executed the baseline (`/work`), Overview (`/`), and Probe 1/2 (`+3d / 30 min` vs. `+4d / 300 min` divergence) walkthroughs on `data/demo.db` (`517f937`); `P2` also covered Probe 3 Part A (*Not estimated* caveat on `Requirements document`), while Probe 3 Part B (`2 h planned` vs. `35 min/day`) remains `N/T`.
  - **`P1`:** Understood why `Solve exercises 1–4` was suggested and why the heavier `+4d` assignment beat `+3d` in Probe 2 (`Yes` comprehension, `No` ranking confusion, `0` blockers `> 60 s`), while preferring overdue/due-today work first (`O` reasoned override) and noting that *How this suggestion is made* does not explain that zero-task assignments are ignored. Rated the UI simple, clear, and 100% logical/self-explanatory overall; hesitated briefly reaching *Planner* from *My Work* and noted no dark mode.
  - **`P2`:** Rated UI clear and well-organized, clear what to do, and adding assignments sensible (`0` blockers `> 60 s`). Understood task-first ordering, zero-task exclusion, Probe 2 workload splitting (`Yes` comprehension, `No` ranking confusion), and Probe 3 Part A (`Correct`), while still choosing overdue/due-today items first in Probe 1 (`O` reasoned override) and giving a **second independent confirmation (`2/2`)** that *How this suggestion is made* must explicitly state that assignments without tasks are not shown. Suggested highlighting overdue items & making deadlines clearer in *My Work*, making *Overview* `overdue` and `due in next 7 days` stat cards clickable, and supporting `hours:minutes` (`hh:mm`, e.g. `3:30`) alongside `3.5h`.
  - Logged across [experiment.md](experiment.md), [simulated-feedback.md](simulated-feedback.md), [closure.md](closure.md), and [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log).

### 2026-12-08 — Third external student usability & `US-17` experiment session (`P3`)

- **Who:** Tom Springer (moderator) and external non-team university student **`P3`** (anonymized;
  consent obtained). Moderator and consent recorded on 9 December.
- **Outcomes (`3 of 3–5` complete; minimum `n = 3` reached):**
  - Executed the baseline (`/work`), Overview (`/`), Probe 1, Probe 2 (`+3d / 30 min` vs. `+4d / 300 min` divergence) and Probe 3 Part A & Part B (`Requirements document`, `120 min` planned) on `data/demo.db` (`517f937`); decision time `N/T`.
  - **`P3`:** In the baseline put the overdue `Sprint retrospective notes` first, then the due-today `Normalization quiz` (deadlines first, also weighing the time each activity needs), and found the course/assignment/task grouping clear. Explained without coaching that `Solve exercises 1–4` is suggested because it is an open task due within 2 days and understood task-only eligibility (`Yes` comprehension); read Probe 2's workload-based recommendation and deadline-ordered list as complementary (`No` ranking confusion). Understood the suggestion as advisory, valued manual control and still put the zero-task urgent assignments first (`O` reasoned override; `0` blockers `> 60 s`). Probe 3 Part A `Correct` (lower bound) and Part B `Correct` (35 min/day unchanged after planning; 90 min of known effort not yet planned; unknown effort on top). Gave the **third independent Candidate B signal (`3/3`)** — a small reminder next to the recommendation for urgent assignments not yet broken into tasks — and suggested an explicit *not yet planned* effort figure (Candidate C). Rated the interface clean and organized, the Overview useful and progress indicators visible; valued the Assignments ↔ Planner integration and would use Weekwise in exam periods or weeks with overlapping deadlines. Non-blocking ideas: more visual customization, recurring weekly availability in the Planner.
  - With `n = 3`, the team completed the `US-17` Learning Card with the decision **`Tune`** (keep the `SUGGESTION_RULES` ranking; Candidates B and C plus `P2` ergonomics), confirmed at the Sprint 3 Review the same day (`#82`); dark mode, visual customization and recurring weekly availability are logged as future Product Backlog refinements.
  - Logged across [experiment.md](experiment.md), [simulated-feedback.md](simulated-feedback.md), [closure.md](closure.md), [report.md](report.md), and [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log).

### 2026-12-09 — Closure sync (`PR #104`, `PR #105`) and milestone `v1.0.0` closure

- **Who:** Sebastiano Druda and Tom Springer.
- **Outcomes:**
  - Sebastiano Druda recorded the Product Owner name (Usman Rafiq) and `P3` moderator in [PR #104](https://github.com/SebastianoDruda/weekwise-agile/pull/104) (logged in DoD exceptions), closed milestone `v1.0.0`, and opened [PR #105](https://github.com/SebastianoDruda/weekwise-agile/pull/105) to align Sprint 3 closure status after the Review and Retrospective.
  - Tom Springer reviewed PR `#105`, pushed follow-up commit `d7a7690` aligning the remaining stale status references across the five touched docs, approved, and merged (`8b2f1ca`).

### 2026-12-10 to 2026-12-11 — Post-`v1.0.1` fixes, member contributions and README refresh

- **Who:** Sebastiano Druda, Tom Springer, Prince Kennedy (`emekss`), and Mikias Eyob Woldetsadik (`micomiki`).
- **Outcomes:**
  - Tom Springer reviewed and approved [PR #106](https://github.com/SebastianoDruda/weekwise-agile/pull/106) (10 Dec; merged by Sebastiano Druda 11 Dec), marking the Sprint 3 Review as held in [simulated-feedback.md](simulated-feedback.md).
  - Prince Kennedy confirmed his Sprint 1 and Sprint 3 contributions, macOS manual testing, GitHub username (`emekss`) and hours (`About 1 h`) in [PR #107](https://github.com/SebastianoDruda/weekwise-agile/pull/107), reported [Issue #108](https://github.com/SebastianoDruda/weekwise-agile/issues/108), and fixed task-row keyboard Tab order (`Change` → `Remove` → editor fields, with an E2E test) in [PR #109](https://github.com/SebastianoDruda/weekwise-agile/pull/109) (both merged by Sebastiano Druda 11 Dec).
  - Mikias Eyob Woldetsadik replaced the dark-mode toggle switch with a sun/moon theme button and updated `tests/e2e/theme.e2e.ts` in [PR #110](https://github.com/SebastianoDruda/weekwise-agile/pull/110) (approved and merged by Sebastiano Druda 11 Dec).
  - Sebastiano Druda refreshed all 6 README screenshots, added `docs/images/overview-dark-desktop.png`, and updated `CHANGELOG.md`, `docs/design/README.md` and `README.md` test counts in [PR #111](https://github.com/SebastianoDruda/weekwise-agile/pull/111), and logged its unapproved merge in [PR #112](https://github.com/SebastianoDruda/weekwise-agile/pull/112) (both merged by Mikias Eyob Woldetsadik 11 Dec).

### Optional follow-up sessions (`P4`–`P5`) (by 16 December 2026)

*To be logged on the day they take place by the participants (no backdating):*

- Optional further external student sessions (`P4`–`P5`, not required because the minimum `n = 3`
  was reached with `P1`–`P3` and `#88` closed on 8 December; if held, record in
  [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#research-log),
  [experiment.md](experiment.md#5-moderated-session-protocol--observation-log), and
  [simulated-feedback.md](simulated-feedback.md#6-actual-observation-log-p1p3-recorded--3-of-35)).
- Twice-weekly check-ins and availability (`#71`) were not recorded; `#71` was closed on 8 December
  after the Retrospective rated it partly effective (not backfilled).
- The Sprint 3 Retrospective and Review were held on 8 December (see the table above).
