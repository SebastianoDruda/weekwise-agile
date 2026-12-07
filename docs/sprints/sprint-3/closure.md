# Sprint 3 — Closure: Review, team and student validation, and Retrospective

Closure materials and tracking for Sprint 3 (**3 – 16 December 2026**): post-merge verification
records, the 5 December repository audit, the Lab #06 Continuous Experimentation dossier
([experiment.md](experiment.md), [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88)),
the Review and Retrospective agendas, the prepared external student usability protocol for the
complete `v1.0.0` MVP, and the final closure checklist.
Final event outcomes belong in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) and the
[meeting log](meeting-log.md) once held; the Sprint 3 academic report is [report.md](report.md).

> **Sprint 3 in progress (verified at 7 December 2026).** All 12 estimated items (**33 of 33 SP**)
> were merged in PR `#80` and released early as `v1.0.0` on 3 December 2026 before the Sprint
> Review. Post-audit PR `#87` (`#83`–`#86` closed), Delivery 05 PR `#89`, lifecycle fixes PR `#90`,
> and GitHub Project `#4` restoration merged/completed on 6–7 December, while `v1.0.1` hardening in PR
> `#93` (`revisions`, 8/8 checks green) awaits review. The formal Sprint 3 Review, external student
> evaluation and Sprint 3 Retrospective are scheduled for the remainder of the Sprint window (by
> **16 December 2026**) and are not recorded as completed until they actually happen.

## Status

| Activity | Status | Who | When |
|---|---|---|---|
| Sprint 3 implementation (`US-13` – `US-20`, `#39` – `#42`, `#70`) in PR `#80` | Done (`7406dc4`) | Sebastiano Druda, Jacob Wieser, Tom Springer | 2 – 3 December 2026 |
| Pre-merge commit reviews & PR `#80` approval | Done (6 commits reviewed by Jacob Wieser; PR approved by Tom Springer) | Jacob Wieser, Tom Springer | 3 December 2026 |
| Hosted CI, E2E and Repository checks on `main` (`#80`, `#81`, `7ce9803`) | Done — all green | GitHub Actions | 3 – 4 December 2026 |
| Release `v1.0.0` published (before Sprint 3 Review, Scrum Master decision) | Done ([Release `v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)) | Sebastiano Druda | 3 December 2026 |
| Repository & GitHub audit, Epic closures (`#21, #24, #25, #26`), `#82` – `#86` opened & follow-ups fixed (`PR #87`) | Done (`b26df20`, PR `#87` reviewed & merged closing `#83`–`#86`) | Tom Springer, Sebastiano Druda | 5 – 6 December 2026 |
| GitHub Project `#4` UI cleanup (README, View `03`–`06` filters, `#82`–`#88` fields, assignees, PR milestones) | Done | Sebastiano Druda | 6 December 2026 |
| Lab #06 Continuous Experimentation plan & `US-17` Test Card ([experiment.md](experiment.md), `#88`) | Prepared — student sessions pending | Tom Springer / Whole team | 6 December / before 16 December 2026 |
| Delivery 05 PDF ([PR #89](https://github.com/SebastianoDruda/weekwise-agile/pull/89)) & deletion lifecycle fixes ([PR #90](https://github.com/SebastianoDruda/weekwise-agile/pull/90)) | Done (reviewed & merged) | Sebastiano Druda, Tom Springer | 7 December 2026 |
| `v1.0.1` hardening (`revisions`, [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93): `R-2`, `R-3`, `R-5`, `R-7`–`R-9`, schema v12, CSP, Windows CI, docs sync) | Open — 8/8 hosted checks green, awaiting review/merge | Sebastiano Druda, Tom Springer | 7 December 2026 |
| Sprint 3 coordination check-ins & availability (`#71`) | Pending | Whole team | 5 – 16 December 2026 |
| External student usability evaluation & `US-17` experiment ([section 4](#4-student-usability-evaluation), [experiment.md](experiment.md)) | Pending (scheduled before 16 Dec) | Team + 3–5+ students | Before 16 December 2026 |
| Sprint 3 Review & Sprint 3 Retrospective (`#82`) | Pending (scheduled before 16 Dec) | Whole team | Before 16 December 2026 |
| Merge PR `#93`, optional patch release `v1.0.1` & Milestone `v1.0.0` closure | Pending (after Review) | Whole team | By 16 December 2026 |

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

*Pending — to be recorded in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-reviews) and the
[meeting log](meeting-log.md) on the day the Sprint 3 Review takes place.*

## 4. Student usability evaluation

Prepared for **three to five (or more) external university students** (about 12–15 minutes each)
evaluating the complete MVP (`v1.0.0` / `v1.0.1` candidate) and running the structured `US-17` Test Card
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
| P1 | | | | | | |
| P2 | | | | | | |
| P3 | | | | | | |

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

*Pending — to be confirmed and recorded in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#retrospectives) after the
formal Sprint 3 Retrospective.*

## 8. Final release and closure checklist

- [x] All selected and optional Sprint 3 stories and quality items implemented and merged (`33 of 33 SP` in PR `#80`).
- [x] Hosted `CI`, `E2E` and `Repository checks` passing on `main`; local Windows & macOS checks verified.
- [x] All 6 Epics (`#21` – `#26`) closed and *Done* on Project `#4`; stale `needs-refinement` labels removed.
- [x] Audit follow-ups `#83` (`R-1`), `#84` (`R-4`), `#85` (`R-6`), `#86` (`R-10`), dead-code cleanup, and Sprint 3 kit reviewed and merged in PR `#87` (`b26df20`, 6 December).
- [x] GitHub Project `#4` web UI updated (Project README, View `03`–`06` filters, `#82`–`#88` fields, assignees, PR milestones) by Sebastiano Druda (6 December).
- [x] Delivery 05 PDF merged in PR `#89`, lifecycle deletions merged in PR `#90`, and `v1.0.1` hardening (`revisions`, `R-2`, `R-3`, `R-5`, `R-7`–`R-9`, schema v12, CSP, Windows CI, docs sync) verified (8/8 checks green) in open PR `#93`.
- [x] Lab #06 assumption audit, `US-17` Test Card and moderated protocol documented in [experiment.md](experiment.md) and tracked in [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88).
- [ ] Review and merge PR `#93` (`revisions` → `main`).
- [ ] Sprint 3 availability and check-in logs completed (`#71`).
- [ ] External student usability evaluation and `US-17` experiment held, Learning Card completed in [experiment.md](experiment.md), and findings recorded in `reviews-and-retrospectives.md`.
- [ ] Sprint 3 Review and Sprint 3 Retrospective held and recorded in `reviews-and-retrospectives.md`.
- [ ] Individual contributions (`report.md`, section 8) and open team agreements (`team-agreements.md`: PO name, license) confirmed by all members.
- [ ] Optional patch release `v1.0.1` tagged and published from `main`, Milestone `v1.0.0` and `#71`/`#82`/`#88` closed.
