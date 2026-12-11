# Sprint 3 — Closure: Review, team and student validation, and Retrospective

Closure materials and tracking for Sprint 3 (**3 – 16 December 2026**): post-merge verification
records, the 5 December repository audit, the Lab #06 Continuous Experimentation dossier
([experiment.md](experiment.md), [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88)),
the Review and Retrospective agendas, the prepared external student usability protocol for the
complete `v1.0.0` MVP, and the final closure checklist.
Final event outcomes belong in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) and the
[meeting log](meeting-log.md) once held; the Sprint 3 academic report is [report.md](report.md).

> **Sprint 3 events held; Sprint ends 16 December 2026 (verified at 11 December 2026).** All 12 estimated items (**33 of 33 SP**)
> were merged in PR `#80` and released early as `v1.0.0` on 3 December 2026 before the Sprint
> Review. Post-audit PR `#87`, Project `#4` restoration, Delivery 05 PR `#89`, lifecycle fixes PR `#90`,
> and `v1.0.1` hardening in PR `#93` (`revisions`, approved by Sebastiano Druda at `bdec9d5` and merged
> into `main` at `517f937` on 7 December) are all complete; PR `#96` (`US-17` moderator prep +
> `3–5` student cohort target) was merged on 8 December. Three external student sessions (**`P1`–`P3`**)
> took place on **8 December 2026**, reaching the minimum `US-17` cohort (`n = 3`); the Learning Card
> is complete with the team's decision **`Tune`**, confirmed at the Sprint 3 Review on 8 December.
> The Retrospective (10:00 – 13:00, section 7) and the Review (14:00 – 15:00) were both held on 8 December with all five members.
> Post-`v1.0.1` updates on `main` (9–11 December: PRs `#105`–`#107`, `#109`–`#112`) synced closure records, recorded Prince Kennedy's confirmed contributions and task-row keyboard-order fix (`#108`/`#109`), replaced the dark-mode switch with a sun/moon theme button by Mikias Eyob Woldetsadik (`#110`), and refreshed the README and screenshots (`#111`, DoD exception `#112`).

## Status

| Activity | Status | Who | When |
|---|---|---|---|
| Sprint 3 implementation (`US-13` – `US-20`, `#39` – `#42`, `#70`) in PR `#80` | Done (`7406dc4`) | Sebastiano Druda, Jacob Wieser, Tom Springer | 2 – 3 December 2026 |
| Pre-merge commit reviews & PR `#80` approval | Done (6 commits reviewed by Jacob Wieser; PR approved by Tom Springer) | Jacob Wieser, Tom Springer | 3 December 2026 |
| Hosted CI, E2E and Repository checks on `main` (`#80`, `#81`, `7ce9803`) | Done — all green | GitHub Actions | 3 – 4 December 2026 |
| Release `v1.0.0` published (before Sprint 3 Review, Scrum Master decision) | Done ([Release `v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)) | Sebastiano Druda | 3 December 2026 |
| Repository & GitHub audit, Epic closures (`#21, #24, #25, #26`), `#82` – `#86` opened & follow-ups fixed (`PR #87`) | Done (`b26df20`, PR `#87` reviewed & merged closing `#83`–`#86`) | Tom Springer, Sebastiano Druda | 5 – 6 December 2026 |
| GitHub Project `#4` UI cleanup (README, View `03`–`06` filters, `#82`–`#88` fields, assignees, PR milestones) | Done | Sebastiano Druda | 6 December 2026 |
| Lab #06 Continuous Experimentation plan & `US-17` Test Card ([experiment.md](experiment.md), [simulated-feedback.md](simulated-feedback.md), `#88`) | Done (`PR #96` merged, refinements in `PR #97`) — `3 of 3–5` sessions complete (`P1`–`P3`); Learning Card complete (`Tune`) | Tom Springer / Whole team | 6 – 8 December 2026 |
| Delivery 05 PDF ([PR #89](https://github.com/SebastianoDruda/weekwise-agile/pull/89)) & deletion lifecycle fixes ([PR #90](https://github.com/SebastianoDruda/weekwise-agile/pull/90)) | Done (reviewed & merged) | Sebastiano Druda, Tom Springer | 7 December 2026 |
| `v1.0.1` hardening (`revisions`, [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93): `R-2`, `R-3`, `R-5`, `R-7`–`R-9`, schema v12, CSP, Windows CI, docs & 6 screenshots) | Done — approved by Sebastiano Druda (`bdec9d5`) & merged into `main` (`517f937`) | Sebastiano Druda, Tom Springer | 7 December 2026 |
| Sprint 3 coordination check-ins & availability (`#71`) | Closed 8 December after the Retrospective: partly effective; member availability and twice-weekly check-ins were not recorded | Whole team | 3 – 8 December 2026 |
| External student usability evaluation & `US-17` experiment ([section 4](#4-student-usability-evaluation), [experiment.md](experiment.md)) | Minimum reached (`3 of 3–5`: `P1`–`P3` done 8 Dec, `n = 3`; `P4`–`P5` optional) | Team + `3–5` students | Before 16 December 2026 |
| Sprint 3 Retrospective (`#82`) | Done (8 Dec, 10:00 – 13:00, 5 of 5 members) | Whole team | 8 December 2026 |
| Sprint 3 Review (`#82`) | Done (8 Dec, 14:00 – 15:00, 5 of 5 members; `Tune` confirmed) | Whole team | 8 December 2026 |
| Merge PR `#96` (`US-17` prep, `P1`–`P3` logs, Learning Card), PR `#97`, release `v1.0.1` | Done (8 December evening, after the Review; `v1.0.1` published 22:18) | Sebastiano Druda | 8 December 2026 |
| Milestone `v1.0.0` closure (`#82`) | Done (`#82` closed 8 December; milestone closed 9 December; Product Owner name recorded 9 December) | Sebastiano Druda | 8 – 9 December 2026 |
| Post-`v1.0.1` follow-ups on `main` ([PR #105](https://github.com/SebastianoDruda/weekwise-agile/pull/105)–[#107](https://github.com/SebastianoDruda/weekwise-agile/pull/107), [#109](https://github.com/SebastianoDruda/weekwise-agile/pull/109)–[#112](https://github.com/SebastianoDruda/weekwise-agile/pull/112)) | Done — closure sync (`#105`, `#106`), Prince Kennedy's confirmed contributions & keyboard-order fix (`#107`, `#108`/`#109`), Mikias Eyob Woldetsadik's sun/moon theme button (`#110`), README/screenshots refresh (`#111`), DoD exception (`#112`) | Whole team | 9 – 11 December 2026 |
| Member confirmations of `report.md` section 8 | Prince Kennedy confirmed 10 December (`#107`); Mikias Eyob Woldetsadik pending | Each member | By 16 December 2026 |

## 1. Post-merge verification and 5 December repository audit

PR `#80` merged into `main` on **3 December 2026** (`7406dc4`), followed by PR `#73` (date
corrections), PR `#81` (`v1.0.0` release notes) and commit `7ce9803` (`README` refresh on
4 December). Hosted GitHub Actions on `main` passed after each merge
([CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142060),
[E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142037),
[Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142051)).

On **5 December 2026**, Tom Springer conducted a full repository and GitHub Project audit:

- Confirmed all 20 User Stories (`US-01`–`US-20`) and Epics (`EP-01`–`EP-06`) are implemented and
  verified in the codebase (`191` unit tests + `104` SQLite integration tests + `143` Playwright E2E
  tests on `v1.0.0`), and closed the four completed Epic issues (`#21`, `#24`, `#25`, `#26`).
- Cleaned stale `needs-refinement` labels (`#39`–`#41`), updated Milestone descriptions, and fixed
  broken relative links on GitHub Releases `v0.2.2` and `v1.0.0` plus Sprint 1 dates on `v0.1.0`.
- Opened Sprint 3 closure issue `#82` and best-practices follow-up issues `#83` (`R-1`), `#84`
  (`R-4`), `#85` (`R-6`), `#86` (`R-10`), and implemented those fixes plus dead-code removal and
  documentation alignment on branch `chore/sprint-3-audit-cleanup` for teammate review.

## 2. Sprint Review agenda (30 minutes)

Start the app with a separate demo database before the session:
`WEEKWISE_DB_PATH=data/demo.db npm start`.

1. **Sprint Goal (2 min).** Read it aloud (*"Students can invite classmates to study, keep a simple
   list of opportunities, and receive explained suggestions for their next task."*) and confirm
   whether it was met.
2. **Demonstration (15 min).** Walk through steps 1 – 12 of the [demo script](demo-script.md).
3. **Accepted & open work (3 min).** Review 33 of 33 SP delivered in PR `#80`, the premature
   `v1.0.0` release exception, follow-up fixes `#83` – `#86` and remaining chores (`#71`, `#82`).
4. **Feedback & experimentation (7 min).** Discuss external student usability findings
   (section 4), the `US-17` Learning Card evidence and limitations ([experiment.md](experiment.md),
   `#88`), and stakeholder observations; classify each observation as accept, postpone, reject, or
   *Persevere / Tune / Pivot*.
5. **Next steps / `v1.0.1` decision (3 min).** Decide whether to publish patch release `v1.0.1`
   with `#83`–`#86`, documentation alignment and usability refinements before closing Milestone
   `v1.0.0`.

## 3. Sprint Review record

Held on 8 December 2026, 14:00 – 15:00, with all five members; the `US-17` Learning Card decision
`Tune` was confirmed. Full record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08)
and the [meeting log](meeting-log.md).

## 4. Student usability evaluation

Prepared for **three to five (or more) external university students** (about 12–15 minutes each)
evaluating the complete MVP (`v1.0.0` / `v1.0.1`) and running the structured `US-17` Test Card
experiment detailed in [experiment.md](experiment.md) (`#88`). Use a fresh demo database
(`WEEKWISE_DB_PATH=data/demo.db npm start`), explain that the software is being tested rather than
the participant, ask consent for anonymous notes (`P1`, `P2`, `P3`, …), and avoid coaching unless
stuck for more than a minute (recording where hesitation occurred). Task 1 below is paired with the
baseline-vs-explained decision comparison and *Not estimated* / zero-task overdue probes in
[experiment.md](experiment.md#5-moderated-session-protocol--observation-log).

| # | Task (read it aloud) | Success when |
|---:|---|---|
| 1 | "Load the sample data and check the Overview. Which task does Weekwise suggest next, and why?" | Participant reads *Suggested next* and its reasons without help. |
| 2 | "In the Planner, preview what changing your available hours this week would do, without saving it yet." | Participant uses *Preview the effect* and returns via *Cancel*. |
| 3 | "Open an assignment and draft an invitation to study with a classmate, then copy the text." | Invitation saves locally, text is copied, and status shows *Copied*. |
| 4 | "Go to Connect, enter two interests (for example `career, hci`), and filter opportunities to see what matches." | Participant sees matching tags and uses category/deadline/tag filters. |
| 5 | "Download a calendar file for one saved opportunity and point out where Weekwise stores your data." | `.ics` file downloads and participant sees local-only storage / Backup. |

**Feedback record.** Copy completed rows into the
[research log](../../agile/reviews-and-retrospectives.md#research-log).

| Participant | Date | Task | Observation | Problem or suggestion | Proposed backlog action | Decision (accept / postpone / reject) |
|---|---|---|---|---|---|---|
| P1 | 2026-12-08 | Overall UI & `US-17` (`Overview`, `My Work`, `Planner`, `Connect`) + Divergence Probe 2 (`+3d` vs. `+4d`) | Found UI clear, simple, and 100% logical/self-explanatory (overdue, deadlines, progress bars, filters, Planner, Connect, and expandable `How this suggestion is made`). In baseline & `Suggested next`, understood why `Solve exercises 1–4` was suggested over zero-task items and why the heavier `+4d` task beat `+3d` in Probe 2 (*more work, better to split*), yet still chose overdue (`Sprint retrospective notes`) and due-today items first (`O` reasoned override; Probe 3 `N/T`; 0 blockers). | 1. *How this suggestion is made* does not state that assignments without tasks are ignored, yet student still prioritizes overdue/due-today work.<br>2. Brief hesitation reaching *Planner* from *My Work* when wanting to schedule a task.<br>3. Noted missing dark mode; first-time users may need a moment to discover features (would use professionally if adapted to their use case). | 1. **Candidate B** (`experiment.md` / `simulated-feedback.md`): explicit zero-task disclosure or overdue/due-today callout.<br>2. Quick *"Plan in Planner"* shortcut from *My Work* / task view.<br>3. Optional dark theme via `--ww-*` tokens. | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec); dark mode later shipped as an optional theme in `v1.0.1` |
| P2 | 2026-12-08 | Overall UI & `US-17` (`Overview`, `My Work`) + Probes 1, 2 (`+3d` vs. `+4d`), & 3 Part A (`Requirements document`) | Rated UI clear and well-organized, clear what to do, and *Add assignment* sensible. Understood tasks list first and zero-task assignments are excluded from *Next tasks* / *Suggested next*; correctly explained Probe 2 (`+4d` vs. `+3d`: suggesting higher effort first makes sense to split workload better) and Probe 3 Part A (*Not estimated*: understood one task lacks a time estimate so work may take longer; Part B `2 h planned` `N/T`). In Probe 1 still chose overdue & due-today items first (`O` reasoned override; `0` blockers). | 1. **2nd independent confirmation (`2/2`):** *How this suggestion is made* should explicitly state that assignments without tasks are not shown.<br>2. In *My Work*, deadlines should be easier to spot and overdue items visually highlighted.<br>3. *Overview* `overdue` and `due in the next 7 days` stat cards are not clickable to jump directly to matching items.<br>4. Decimal hour inputs (`3.5h`) felt awkward; preferred supporting `hours:minutes` (`hh:mm`, e.g., `3:30`). | 1. **Candidate B** (`2/2` signal with `P1`): disclose zero-task exclusion in *How this suggestion is made* and consider overdue/due-today callout.<br>2. Enhance *My Work* deadline/overdue highlighting.<br>3. Make *Overview* `overdue` & `due in next 7 days` KPI cards clickable filters/links.<br>4. Support `hh:mm` alongside decimal hours in effort/time inputs. | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec) |
| P3 | 2026-12-08 | Overall UI & `US-17` (`Overview`, `My Work`, `Planner`) + Probes 1, 2 (`+3d` vs. `+4d`), 3 Part A & Part B (`Requirements document`) | Found course/assignment/task grouping clear; rated interface clean and organized, Overview useful, progress indicators visible, Assignments ↔ Planner integration valued; would use Weekwise in exam periods or weeks with overlapping deadlines. In baseline put overdue (`Sprint retrospective notes`) then due-today (`Normalization quiz`) first (deadlines first, also weighing time needed). Explained `Solve exercises 1–4` is suggested as an open task due within 2 days, understood task-only eligibility, read Probe 2 sections as complementary, and got Probe 3 Part A (lower bound) and Part B (35 min/day unchanged; 90 min not yet planned) `Correct`. Still put zero-task urgent assignments first (`O` reasoned override; `0` blockers). | 1. **3rd independent signal (`3/3`):** asked for a small reminder next to the recommendation for urgent assignments not yet broken into tasks.<br>2. An explicit *not yet planned* effort figure would make planned vs. daily effort simpler.<br>3. Non-blocking ideas: more visual customization; recurring weekly availability in the Planner. | 1. **Candidate B** (`3/3`): disclose that only assignments with an open task can be suggested and add an Overview note for overdue / due-within-2-days zero-task assignments.<br>2. **Candidate C:** show remaining known effort not yet planned (`max(0, estimated − planned)`) without changing `minutesPerDay`.<br>3. Future Product Backlog refinements (not implemented now). | Accept 1–2 as `Tune` (recorded by the team, confirmed at the Sprint 3 Review on 8 December); postpone 3 |
| P4 | | | | | | |
| P5 | | | | | | |

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Focus on process, collaboration and sustainability.
2. **Check Sprint 2 actions (7 min).**
   - `#70` (LF line endings & green hosted CI): did `.gitattributes` resolve Windows lint warnings?
   - `#71` Action 1 (member-owned feature tracks): why did Sprint 3 bundle into PR `#80` instead of
     three separate tracks, even though three members collaborated?
   - `#71` Action 2 (Day-1 board alignment & check-ins): why did Project `#4` views, Epics, docs and
     check-in logs still drift until the 5 December audit?
3. **Gather data across Sprints 1 – 3 (10 min).**
   - Review the impact of releasing `v1.0.0` before the Sprint Review.
   - Reflect on the full three-Sprint arc (56 core SP + 10 optional SP + 7 quality/spike SP = 73 SP).
4. **Decide (10 min).** Confirm concrete improvement actions for a hypothetical Sprint 4 outlook
   (section 6) and finalize course handoff.

## 6. Proposed Sprint 4 outlook / improvement actions (for confirmation at Retrospective)

| # | Action | Proposed owner | Observable check (if continued in a Sprint 4) |
|---:|---|---|---|
| 1 | **Enforce small, track-owned PRs and PR-only merges.** Split independent features into separate branches/PRs and record every direct push or unreviewed merge immediately if ever unavoidable. | Whole team, facilitated by Scrum Master | Zero unreviewed merges or direct `main` commits; >= 3 authors opening separate feature PRs. |
| 2 | **Keep GitHub Project, release notes and docs in the same PR.** Update board status/filters, architecture/design docs and `CHANGELOG` as part of each feature PR rather than at Sprint end, plus keep `release.yml` verifying `main`. | Whole team & repository administrator | Zero stale Epics/views/docs at Sprint audit; `release.yml` rejects off-`main` tags. |
| 3 | **Run external student testing mid-Sprint before tagging.** Schedule 2–3 student sessions at least three days before Sprint end so real usability findings inform the release. | Whole team | Dated anonymized rows in `reviews-and-retrospectives.md` before final release tag. |

## 7. Retrospective record

Held on 8 December 2026, 10:00 – 13:00, with all five members. Two actions were agreed: one PR per
member-owned track with board and docs in the same PR (Sebastiano Druda, Tom Springer), and student
testing mid-Sprint before tagging a release (Tom Springer, Jacob Wieser). Full record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08).

## 8. Final release and closure checklist

- [x] All selected and optional Sprint 3 stories and quality items implemented and merged (`33 of 33 SP` in PR `#80`).
- [x] Hosted `CI`, `E2E` and `Repository checks` passing on `main`; local Windows & macOS checks verified.
- [x] All 6 Epics (`#21` – `#26`) closed and *Done* on Project `#4`; stale `needs-refinement` labels removed.
- [x] Audit follow-ups `#83` (`R-1`), `#84` (`R-4`), `#85` (`R-6`), `#86` (`R-10`), dead-code cleanup, and Sprint 3 kit reviewed and merged in PR `#87` (`b26df20`, 6 December).
- [x] GitHub Project `#4` web UI updated (Project README, View `03`–`06` filters, `#82`–`#88` fields, assignees, PR milestones) by Sebastiano Druda (6 December).
- [x] Delivery 05 PDF merged in PR `#89`, lifecycle deletions merged in PR `#90`, and `v1.0.1` hardening (`revisions`, `R-2`, `R-3`, `R-5`, `R-7`–`R-9`, schema v12, CSP, Windows CI, docs sync & 6 screenshots) approved by Sebastiano Druda (`bdec9d5`) and merged into `main` in PR `#93` (`517f937`, 7 December).
- [x] Lab #06 assumption audit, `US-17` Test Card and moderated protocol documented in [experiment.md](experiment.md) (`#88`), with moderator prep in [simulated-feedback.md](simulated-feedback.md) (`PR #96`) and three external student sessions (**`P1`–`P3`**, `2026-12-08`, `n = 3`) recorded.
- [x] PR `#96` (`docs/88-user-test-experiment` → `main`; `US-17` prep, `P1`–`P3` logs, the completed Learning Card, and post-`#93` doc sync) merged on 8 December (`fcf8add`; no teammate approval, recorded in the DoD exceptions).
- [x] PR `#97` (`US-17` `Tune` refinements, Dependabot major-update policy) merged on 8 December; Dependabot PRs `#94` and `#95` closed.
- [ ] Sprint 3 availability and check-in logs completed (`#71`) — not recorded; `#71` closed 8 December after the Retrospective rated it partly effective.
- [x] Complete the minimum external student cohort (`P1`–`P3`, `n = 3` of `3–5`, including Probe 3 Part B in `P3`), finish the empirical Learning Card in [experiment.md](experiment.md) (decision `Tune`), and mirror rows in `reviews-and-retrospectives.md`.
- [x] Spike `#88` closed on 8 December after PR `#96` (records) and PR `#97` (`Tune` refinements) were merged.
- [x] Inspect the `US-17` Learning Card decision (`Tune`) at the Sprint 3 Review: confirmed on 8 December (the PR `#97` refinements were merged after the Review).
- [x] Sprint 3 Retrospective held (8 December, 10:00 – 13:00, all five members) and recorded in `reviews-and-retrospectives.md`.
- [x] Sprint 3 Review held (8 December, 14:00 – 15:00, all five members) and recorded in `reviews-and-retrospectives.md`.
- [ ] Individual contributions (`report.md`, section 8) confirmed by all members (Prince Kennedy confirmed 10 December, merged in PR `#107`; Mikias Eyob Woldetsadik's confirmation pending before 16 December; team agreements: Product Owner name recorded 9 December, license chosen 8 December).
- [x] Patch release `v1.0.1` tagged and published from `main` (8 December, the evening after the Review; PR `#99`, recorded as a release exception).
- [x] Milestone `v1.0.0` (9 December) and `#71`/`#82` (8 December) closed.
- [x] Post-`v1.0.1` follow-ups merged into `main` on 9–11 December: closure sync (PR `#105`, `#106`), Prince Kennedy's confirmed contributions and task keyboard-order fix (PR `#107`, `#108`/`#109`), Mikias Eyob Woldetsadik's sun/moon theme button (PR `#110`, approved by Sebastiano Druda), refreshed README/screenshots (PR `#111`) and DoD exception record (PR `#112`).
