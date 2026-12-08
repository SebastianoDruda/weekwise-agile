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

### Sprint 3 Review — pending (3–16 December 2026)

*Not yet held as of 8 December 2026.* Release `v1.0.0` was published early on 3 December
([release exceptions](release-process.md#exceptions)), followed by lifecycle fixes in PR `#90`
and `v1.0.1` hardening in PR `#93` (merged 7 December, `517f937`). First two external student
evaluation sessions (`P1`–`P2`, preliminary) took place on 8 December (`P3`–`P5` pending). The Sprint 3 Review agenda,
demo walkthrough, and Lab #06 Continuous Experimentation plan (`#88`, Learning Card review) are
prepared in [closure.md](../sprints/sprint-3/closure.md#2-sprint-review-agenda-30-minutes),
[experiment.md](../sprints/sprint-3/experiment.md),
[simulated-feedback.md](../sprints/sprint-3/simulated-feedback.md), and
[demo-script.md](../sprints/sprint-3/demo-script.md).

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

### Sprint 3 Retrospective — pending (3–16 December 2026)

*Not yet held as of 8 December 2026.* The Retrospective agenda, Sprint 2 action follow-up checks
(`#70`, `#71`), Sprint 3 experimentation reflection (`#88`), and proposed Sprint 4 outlook actions
are prepared in [closure.md](../sprints/sprint-3/closure.md#5-retrospective-agenda-30-minutes).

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

**Sprint 3 student usability evaluation & Continuous Experimentation (`#88`):** in progress
(`2 of 3–5` external university student sessions completed as of **8 December 2026**: `P1`–`P2`;
`P3`–`P5` pending before 16 December) using the MVP protocol in
[closure.md](../sprints/sprint-3/closure.md#4-student-usability-evaluation) paired with the
structured `US-17` Single-Feature MVP experiment and Test Card in
[experiment.md](../sprints/sprint-3/experiment.md) and moderator prep in
[simulated-feedback.md](../sprints/sprint-3/simulated-feedback.md). Findings below (`n = 2`) are
marked **preliminary** until at least 3–5 sessions complete.

| Date | Method | Participants | Observation (anonymized) | Decision (accept / postpone / reject) | Reason | Issue | Owner |
|---|---|---|---|---|---|---|---|
| 2026-12-08 | Moderated 15-min usability + `US-17` Test Card (`data/demo.db` @ `517f937`) | P1 (`1 of 3–5`, external) | **Overview & `US-17`:** Understood why `Solve exercises 1–4` was suggested (other assignments had no tasks) and in Probe 2 (`+3d / 30 min` vs. `+4d / 300 min`) correctly explained the heavier `+4d` assignment is suggested because it needs more work and should be split across days (`Yes` comprehension, `No` ranking confusion). Still preferred tackling overdue (`Sprint retrospective notes`) and due-today (`Normalization quiz`) items first (`O` reasoned override). Flagged that *How this suggestion is made* does not explain that zero-task assignments are ignored; rated logic 100% self-explanatory overall (Probe 3 `N/T`). | Pending `P3`–`P5` & Sprint 3 Review (`Candidate B` signal) | Wait for `P3`–`P5` (`n >= 3`) before deciding `Persevere` / `Tune` (`Candidate B`) / `Pivot`. | [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated walkthrough (`data/demo.db` @ `517f937`) | P1 (`1 of 3–5`, external) | **My Work → Planner flow & UI:** Rated UI simple, clear, and well-organized, progress bars, course filters, deadlines, Planner and Connect very clear; briefly hesitated on how to reach *Planner* from *My Work* when wanting to plan a task (0 blockers `> 60 s`). Noted absence of a dark mode; remarked some users may need a moment to discover features and would use the app professionally if adapted to their use case. | Pending `P3`–`P5` & Sprint 3 Review (dark theme already postponed as optional Sprint 4 extension) | Collect `P3`–`P5` first; evaluate a quick My Work → Planner planning link if hesitation recurs. | [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated 15-min usability + `US-17` Test Card (`data/demo.db` @ `517f937`) | P2 (`2 of 3–5`, external) | **Overview, `US-17` & Probes 1/2/3A:** Understood tasks list first and zero-task exclusion from *Next tasks* / *Suggested next*; in Probe 2 (`+3d / 30 min` vs. `+4d / 300 min`) correctly explained suggesting heavier effort first lets you split workload (`Yes` comprehension, `No` ranking confusion); in Probe 3 Part A (`Requirements document`) correctly understood one task lacks a time estimate so work may take longer (Part B `2 h planned` `N/T`). Still chose overdue & due-today assignments first in Probe 1 (`O` reasoned override) and gave a **2nd independent confirmation (`2/2`)** that *How this suggestion is made* must state zero-task assignments are not shown (`0` blockers). | Pending `P3`–`P5` & Sprint 3 Review (**`2/2` `Candidate B` signal**) | `n = 2 < 3` remains preliminary; await `P3`–`P5` (and Probe 3 Part B) before deciding `Persevere` / `Tune` (`Candidate B`) / `Pivot`. | [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
| 2026-12-08 | Moderated walkthrough (`data/demo.db` @ `517f937`) | P2 (`2 of 3–5`, external) | **UI clarity & UX suggestions (*My Work*, *Overview*, time inputs):** Rated UI clear and well-organized, clear what to do, and adding assignments sensible; suggested (1) highlighting overdue assignments & making deadlines easier to spot in *My Work*, (2) making *Overview* `overdue` and `due in the next 7 days` stat cards clickable to jump directly to matching items, and (3) supporting `hours:minutes` (`hh:mm`, e.g., `3:30`) in addition to decimal hours (`3.5h`) in time inputs. | Pending `P3`–`P5` & Sprint 3 Review | Log concrete UX candidates and review priority together with `P3`–`P5` feedback at Sprint 3 Review. | [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) | Tom Springer |
