# Sprint Reviews, Retrospectives and research log

Record only what actually happened. Empty sections mean the event has not taken place yet.

## Sprint Reviews

<!-- Copy this block for each Sprint Review.

### Sprint N Review — YYYY-MM-DD

- **Attendees:** (and stakeholders present, anonymized if they are students)
- **Sprint Goal result:** met / partially met / not met, and why
- **Demonstrated (real increment):**
- **Accepted work:** stories that meet the Definition of Done
- **Not done / carried over:**
- **Feedback received:** (one line per observation, with its decision in the research log)
- **Backlog changes decided:** (link Issues and the backlog-baseline refinement log)
- **Evidence:** (recording or screenshots in `docs/sprints/sprint-N/evidence/`, only if captured)

-->

### Sprint 1 Review — held before 23 November 2026

- **Status:** held; confirmed by the Scrum Master, Sebastiano Druda, on 2026-11-23.
- **Demonstrated:** `v0.1.0` from `main`, following the [demo script](../sprints/sprint-1/demo-script.md).
- **Accepted work:** US-01 – US-05 (16 SP); Definition of Done met on 16 November.
- **Not done / carried over:** nothing.
- **Date, attendees, feedback and backlog decisions:** *to be added by the participants.* They were not
  written into the repository when the closure was confirmed and are not reconstructed here.

### Sprint 2 Review — held by 1 December 2026

- **Status:** held; confirmed by the Scrum Master, Sebastiano Druda, on 2026-12-01, as reported in the
  Delivery 04 report ([Sprint 2 report](../sprints/sprint-2/report.md)). This entry is a team
  declaration: the exact date, channel and attendance were not written down at the time and are not
  reconstructed here.
- **Stakeholders present:** no independent external stakeholder; the increment was reviewed by the team.
- **Sprint Goal result:** met — students can break assignments into tasks, place work in their week and
  see when a day is too full.
- **Demonstrated (real increment):** the integrated journey on `main` following the 12-step
  [demo script](../sprints/sprint-2/demo-script.md): US-06 – US-12, local persistence after restart and
  backup/restore.
- **Accepted work:** US-06 – US-12 (**24 of 24 SP**), each merged after Tom Springer's approval on
  23 November ([#58](https://github.com/SebastianoDruda/weekwise-agile/pull/58) –
  [#64](https://github.com/SebastianoDruda/weekwise-agile/pull/64)); accepted by the Scrum Master on
  behalf of the team on 2026-12-01.
- **Not done / carried over:** nothing (0 SP).
- **Feedback received:**
  - Internal UI review (before the Review): dense inline forms and plain day cards were hard to scan →
    accepted → focused dialogs and a shared week timeline in
    [#67](https://github.com/SebastianoDruda/weekwise-agile/pull/67).
  - Post-merge team testing by all five members: the 12 walkthrough steps behaved as expected
    ([closure, section 1](../sprints/sprint-2/closure.md#1-post-merge-check-and-team-testing-of-the-increment)).
  - Windows verification (Tom Springer, 29 November): `CRLF` line-ending warnings from `npm run lint` →
    accepted → Sprint 3 chore [#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70).
- **Backlog changes decided:** no change to story scope; Sprint 3 forecast unchanged (US-13 – US-17,
  16 SP); external student evaluation of the complete MVP planned for Sprint 3; #70 and #71 added.
- **Evidence:** [`docs/images/`](../images/), hosted checks on `main` on 1 December
  ([CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743496093),
  [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495909),
  [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495932)).

### Sprint 3 Review — 2026-12-08

- **Date and time:** Tuesday 8 December 2026, 14:00 – 15:00 (after the Sprint 3 Retrospective of the
  same morning).
- **Attendees:** Sebastiano Druda, Tom Springer, Jacob Wieser, Prince Kennedy, Mikias Eyob Woldetsadik
  (5 of 5). No external stakeholder is recorded.
- **Related issue:** [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82).
- **Increment available for inspection:** `main` at `dd6f331`, that is `v1.0.0` (US-13 – US-20,
  #39 – #42, 33 of 33 SP in #80, released 3 December) plus #87, #89, #90 and #93.
- **Learning Card (`US-17`, #88):** the decision **`Tune`** was **confirmed** by the team.
- **Sprint Goal result, feedback and backlog changes:** not recorded at the meeting beyond the `Tune`
  confirmation. All 33 of 33 SP had met the Definition of Done in #80.
- **Note on the record:** written up on the evening of 8 December. Everything merged or published that
  evening came after the meeting and was not part of what was inspected: the written `P3` record and
  Learning Card (#96, 21:18), the `Tune` refinements (#97, 21:29), dark mode (#98, 22:04), release
  `v1.0.1` (22:18) and the license (#100, 22:20).

## Retrospectives

<!-- Copy this block for each Retrospective.

### Sprint N Retrospective — YYYY-MM-DD

- **What helped us:**
- **What slowed us down:**
- **Improvement actions (max 1–2):**

  | Action | Owner | Check at |
  |---|---|---|
  |  |  | Sprint N+1 Retrospective |

- **Follow-up on previous actions:**

-->

### Sprint 1 Retrospective — held before 23 November 2026

- **Status:** held; confirmed by the Scrum Master, Sebastiano Druda, on 2026-11-23.
- **Input:** the proposed reflection in the
  [Sprint 1 report, section 7](../sprints/sprint-1/report.md#7-sprint-retrospective).
- **Improvement action in force for Sprint 2:**

  | Action | Owner | Check at |
  |---|---|---|
  | Pre-merge review gate: every pull request is approved by a teammate other than the author (Tom Springer, `tom-spri`) and all checks are green **before** it is merged | Sebastiano Druda (repository administrator), Tom Springer (reviewer) | Sprint 2 Retrospective: every merged Sprint 2 pull request shows an approval earlier than its merge |

- **Date, attendees and further outcomes:** *to be added by the participants* (not reconstructed here).

### Sprint 2 Retrospective — held by 1 December 2026

- **Status:** held; confirmed by the Scrum Master, Sebastiano Druda, on 2026-12-01, as reported in the
  Delivery 04 report (section 7). Team declaration: the exact date and attendance were not written down
  at the time and are not reconstructed here.
- **Follow-up on the Sprint 1 action (pre-merge review gate):** met for the story and documentation pull
  requests #56 – #65 (every approval by Tom Springer is earlier than its merge); **not met** for #67 – #69,
  merged on 24 November without an approval
  ([exception](definition-of-done.md#exceptions)). Release `v0.2.2` was withheld until after the Review.
- **What helped us:** the increment built on Sprint 1 without losing saved data; review before merge;
  one integrated user journey; repeatable local quality checks while GitHub Actions was unavailable.
- **What slowed us down:** the Sprint dates on the board did not match the course window; high review
  load from a short burst of stacked pull requests; coding and integration concentrated on one member
  with AI assistance; irregular written coordination records; Windows line endings.
- **Forecast realism:** 24 SP were completed through centralized AI-assisted implementation; this is not
  treated as a sustainable velocity. Sprint 3 keeps the 16 SP core forecast.
- **Improvement actions for Sprint 3 (agreed):**

  | Action | Owner | Check at the Sprint 3 Retrospective |
  |---|---|---|
  | Member-owned, independent feature tracks (Study Invitations, Saved Opportunities, Explained Suggestions), pull requests paced across the Sprint — [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) | Whole team, facilitated by Sebastiano Druda | At least three members authored implementation pull requests or recorded pre-merge reviews |
  | Official Sprint 3 dates (3–16 December 2026) on the board from Day 1, availability per member, two short check-ins per week with blockers and decisions — [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) | Sebastiano Druda (Scrum Master), whole team | Two recorded check-ins per week in the Sprint 3 meeting log; availability rows recorded |
  | `.gitattributes` for stable LF line endings; lint clean on Windows and macOS; hosted checks required before merge — [#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70) | Tom Springer, Sebastiano Druda | `npm run lint` exits `0` on fresh Windows and macOS clones; `CI`, `E2E`, `Repository checks` green |

### Sprint 3 Retrospective — 2026-12-08

- **Date and time:** Tuesday 8 December 2026, 10:00 – 13:00.
- **Attendees:** Sebastiano Druda, Tom Springer, Jacob Wieser, Prince Kennedy, Mikias Eyob Woldetsadik
  (5 of 5).
- **Related issue:** [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82).
- **Scope reviewed:** 33 of 33 SP delivered in Sprint 3 (`v1.0.0` released on 3 December).
- **Note on the record:** the Retrospective was held before the Sprint 3 Review. This record was
  written up later on 8 December from the meeting outcome. Facts that happened after 13:00 were added
  during the write-up and were not part of the discussion: the merges of #96 – #100, release `v1.0.1`,
  and the current test counts.

**Follow-up on the Sprint 2 actions:**

| Action | Status | What happened in Sprint 3 |
|---|---|---|
| [#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70) Stable LF line endings, clean lint on Windows and macOS | Effective | Line endings stayed clean on Windows and macOS; a dedicated `Tests on Windows` CI job was added in #93. |
| [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) Member-owned feature tracks, pull requests spread across the Sprint | Partly effective | Sebastiano Druda, Tom Springer and Jacob Wieser authored or reviewed PR #80, but shipping all 33 SP in one pull request on 3 December led to closing the track pull requests #74 – #79. Prince Kennedy and Mikias Eyob Woldetsadik have no recorded implementation pull requests. |
| [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) Correct dates from Day 1, availability recorded, two check-ins per week | Partly effective | The board iteration dates were correct from Day 1 (corrected on 2 December). Member availability and twice-weekly check-ins were not recorded, and written daily coordination records started on 5 December. |

**What helped us:**

- **Layered architecture ([ADR 0005](../architecture/adr/0005-feature-folders-inside-layers.md)):**
  separate domain, server and UI layers, enforced by ESLint, let the team add *Connect* and
  *Suggested next* (migrations 8 – 11) and later assignment completion (schema version 12, backup
  format 3) without breaking existing data.
- **Concrete spike output:** Spike #42 turned quality work into ten specific fixes (R-1 – R-10).
- **Restored CI:** GitHub Actions back online, with type check, lint, unit and integration tests
  (Vitest) and end-to-end tests with axe accessibility scans (Playwright) on Linux, the Vitest suites
  also on Windows, and local verification on macOS, kept regressions out of `main`.
- **Structured product testing (Lab 6):** the Test Card and Learning Card made US-17 testable with
  three external students (P1 – P3) and directly guided the improvements in #97.
- **Mid-Sprint audit:** Tom Springer's repository and board audit on 5 December (#82 – #86, fixed in
  #87) caught drifting Epics, broken board views, stale release notes and UI/CI issues in time.

**What slowed us down:**

- **Day-1 release pressure:** tagging `v1.0.0` on 3 December squeezed peer review and documentation,
  and the release went out before the Sprint Review.
- **One large pull request instead of tracks:** combining all 33 SP into PR #80 replaced the
  member-owned tracks (#74 – #79) and left Prince Kennedy's and Mikias Eyob Woldetsadik's Sprint 3
  contributions absent from the repository records.
- **Unapproved merges:** #80 had two reviews (Jacob Wieser reviewed, Tom Springer approved), but #73
  and #81 were merged without a prior teammate approval and logged as Definition of Done exceptions
  (later also #96 – #100, see the [exceptions](definition-of-done.md#exceptions)).
- **Student testing after the release:** the external walkthroughs ran after `v1.0.0` was released,
  so their findings need a patch release instead of being part of the MVP tag.
- **Late coordination records:** member availability and check-ins were not logged up front, and
  written coordination records were missing until 5 December.

**Improvement actions (agreed):**

| Action | Owner | Check |
|---|---|---|
| **One pull request per member-owned track, with board and docs updated in the same pull request.** Pull requests only, one per track, each with a named assignee and a pre-merge reviewer; board status and `docs/` are updated in the same pull request as the code. | Sebastiano Druda, Tom Springer | Zero Definition of Done exceptions on `main`, and at least 3 distinct pull request authors. |
| **Test with students mid-Sprint, before tagging a release.** Run external student walkthroughs in the first half of the Sprint, so Learning Card decisions and fixes land before the Sprint Review and the release tag. | Tom Springer, Jacob Wieser | The Learning Card and the Sprint Review notes are merged to `main` before a release tag is created. |

Sprint 3 is the last Sprint of the course, so the actions apply to any continuation of the project
(a hypothetical Sprint 4).

## Research log

Planned early research (Delivery 02): ask a small number of students how they currently track
assignments, and observe whether they can create and find an assignment in Weekwise without guidance.

<!-- Copy one row per research activity. Anonymize participants (P1, P2, …).

| Date | Method | Participants | Observation (anonymized) | Decision (accept / postpone / reject) | Reason | Issue | Owner |
|---|---|---|---|---|---|---|---|

-->

**Sprint 2:** no external student or stakeholder research took place. The five team members tested the
integrated increment locally after 24 November 2026
([closure, section 1](../sprints/sprint-2/closure.md#1-post-merge-check-and-team-testing-of-the-increment));
as developers they are internal evaluators, not independent stakeholders. An external usability
evaluation with two or three students is prepared for Sprint 3
([protocol](../sprints/sprint-2/closure.md#4-student-usability-evaluation)).

**Sprint 1 student usability evaluation:** held before 23 November 2026 (confirmed by the Scrum Master
on 2026-11-23). The anonymized observations are added below by the team members who collected them;
none are reconstructed here.

**Sprint 3 student usability evaluation & Continuous Experimentation (`#88`):** minimum cohort
reached (`3 of 3–5` external university student sessions completed as of **8 December 2026**:
`P1`–`P3`; `P4`–`P5` optional) using the MVP protocol in
[closure.md](../sprints/sprint-3/closure.md#4-student-usability-evaluation) paired with the
structured `US-17` Single-Feature MVP experiment and Test Card in
[experiment.md](../sprints/sprint-3/experiment.md) and moderator prep in
[simulated-feedback.md](../sprints/sprint-3/simulated-feedback.md). The `P1`–`P2` rows were
logged as preliminary (`n = 2`); with `P3` the evaluable cohort is `n = 3`, and the team recorded the
Learning Card decision **`Tune`** ([experiment.md, section 6](../sprints/sprint-3/experiment.md#6-learning-card--known-limitations-n--3-tune)),
confirmed at the Sprint 3 Review on 8 December.

| Date | Method | Participants | Observation (anonymized) | Decision (accept / postpone / reject) | Reason | Issue | Owner |
|---|---|---|---|---|---|---|---|
| 2026-12-08 | Moderated 15-min usability + `US-17` Test Card (`data/demo.db` @ `dd6f331`) | P1 (`1 of 3–5`, external) | **Overview & `US-17`:** Understood why `Solve exercises 1–4` was suggested (other assignments had no tasks) and in Probe 2 (`+3d / 30 min` vs. `+4d / 300 min`) correctly explained the heavier `+4d` assignment is suggested because it needs more work and should be split across days (`Yes` comprehension, `No` ranking confusion). Still preferred tackling overdue (`Sprint retrospective notes`) and due-today (`Normalization quiz`) items first (`O` reasoned override). Flagged that *How this suggestion is made* does not explain that zero-task assignments are ignored; rated logic 100% self-explanatory overall (Probe 3 `N/T`). | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec; `Candidate B` signal) | Wait for `P3`–`P5` (`n >= 3`) before deciding `Persevere` / `Tune` (`Candidate B`) / `Pivot`. | [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated walkthrough (`data/demo.db` @ `dd6f331`) | P1 (`1 of 3–5`, external) | **My Work → Planner flow & UI:** Rated UI simple, clear, and well-organized, progress bars, course filters, deadlines, Planner and Connect very clear; briefly hesitated on how to reach *Planner* from *My Work* when wanting to plan a task (0 blockers `> 60 s`). Noted absence of a dark mode; remarked some users may need a moment to discover features and would use the app professionally if adapted to their use case. | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec); dark mode later shipped as an optional theme in `v1.0.1` | Collect `P3`–`P5` first; evaluate a quick My Work → Planner planning link if hesitation recurs. | [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated 15-min usability + `US-17` Test Card (`data/demo.db` @ `dd6f331`) | P2 (`2 of 3–5`, external) | **Overview, `US-17` & Probes 1/2/3A:** Understood tasks list first and zero-task exclusion from *Next tasks* / *Suggested next*; in Probe 2 (`+3d / 30 min` vs. `+4d / 300 min`) correctly explained suggesting heavier effort first lets you split workload (`Yes` comprehension, `No` ranking confusion); in Probe 3 Part A (`Requirements document`) correctly understood one task lacks a time estimate so work may take longer (Part B `2 h planned` `N/T`). Still chose overdue & due-today assignments first in Probe 1 (`O` reasoned override) and gave a **2nd independent confirmation (`2/2`)** that *How this suggestion is made* must state zero-task assignments are not shown (`0` blockers). | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec; **`2/2` `Candidate B` signal**) | `n = 2 < 3` remains preliminary; await `P3`–`P5` (and Probe 3 Part B) before deciding `Persevere` / `Tune` (`Candidate B`) / `Pivot`. | [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated walkthrough (`data/demo.db` @ `dd6f331`) | P2 (`2 of 3–5`, external) | **UI clarity & UX suggestions (*My Work*, *Overview*, time inputs):** Rated UI clear and well-organized, clear what to do, and adding assignments sensible; suggested (1) highlighting overdue assignments & making deadlines easier to spot in *My Work*, (2) making *Overview* `overdue` and `due in the next 7 days` stat cards clickable to jump directly to matching items, and (3) supporting `hours:minutes` (`hh:mm`, e.g., `3:30`) in addition to decimal hours (`3.5h`) in time inputs. | Resolved: `P3` completed and `Tune` confirmed at the Sprint 3 Review (8 Dec) | Log concrete UX candidates and review priority together with `P3`–`P5` feedback at Sprint 3 Review. | [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated 15-min usability + `US-17` Test Card (`data/demo.db` @ `dd6f331`) | P3 (`3 of 3–5`, external) | **Overview, `US-17` & Probes 1/2/3A/3B:** In baseline put overdue `Sprint retrospective notes` first, then due-today `Normalization quiz` (deadlines first while weighing the time each activity needs; time `N/T`). Stated that `Solve exercises 1–4` (`SQL exercise sheet 3`) is suggested because it is an open task due within 2 days and understood task-only eligibility (`Yes` comprehension); in Probe 2 (`+3d / 30 min` vs. `+4d / 300 min`) read the workload-based recommendation and the deadline-ordered list as complementary (`No` ranking confusion). Understood the suggestion as advisory and still put the overdue/due-today zero-task assignments first (`O` reasoned override). Probe 3 Part A `Correct` (3 h 30 min is a lower bound) and Part B `Correct` (35 min/day unchanged after planning 120 min; 90 min of known effort not yet planned; unknown effort on top). **3rd independent signal (`3/3`):** asked for a small reminder next to the recommendation for urgent assignments not yet broken into tasks; suggested an explicit *not yet planned* effort figure (`0` blockers). | Accept — `Tune` (Candidates B and C; `SUGGESTION_RULES` ranking unchanged), confirmed at the Sprint 3 Review on 8 December | `n = 3` reached; thresholds met (`3/3` comprehension, `3/3` informed override, `0/3` blockers) with repeated specific friction around zero-task urgent assignments (`3/3`); refinements implemented in the follow-up `US-17` refinement PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) (see `CHANGELOG.md` [Unreleased]). | [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated walkthrough (`data/demo.db` @ `dd6f331`) | P3 (`3 of 3–5`, external) | **UI clarity & desirability:** Found the course/assignment/task grouping clear; rated the interface clean and organized, the Overview useful and progress indicators visible; valued the Assignments ↔ Planner integration and would use Weekwise in exam periods or weeks with overlapping deadlines. Raised more visual customization and recurring weekly availability in the Planner as non-blocking ideas. | Postpone — future Product Backlog refinements (visual customization, recurring weekly availability) | Non-blocking ideas from one participant; not part of the `Tune` scope. | [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
