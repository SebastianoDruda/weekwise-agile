# Sprint 3 — Closure

Everything the team used to close Sprint 3: the check of the increment and the 5 December audit, the
agendas and outcomes of the Review and the Retrospective, the student usability evaluation of the complete
MVP and the closure checklist. The Lab 6 experiment on US-17 is described in [experiment.md](experiment.md).
The meeting records are in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) and the
[meeting log](meeting-log.md).

**State on 14 December 2026.** All twelve estimated items (33 of 33 SP) were merged in PR #80 and released as
`v1.0.0` on 3 December, before the Review. The follow-ups (PR #87), the board cleanup, Delivery 05 (PR #89),
the lifecycle fixes (PR #90) and the `v1.0.1` hardening (PR #93, merged at `dd6f331` on 7 December) are done.
Three external students (P1 – P3) were tested on 8 December, which completed the US-17 Learning Card with the
decision `Tune`. The Retrospective (10:00 – 13:00) and the Review (14:00 – 15:00) were both held on
8 December with all five members. The course professor moved the end of Sprint 3 from 16 to 23 December.

## Status

| Activity | Result | Who | When |
|---|---|---|---|
| Sprint 3 implementation (US-13 – US-20, #39 – #42, #70) in PR #80 | Done (`09f1d84`) | Sebastiano Druda, Jacob Wieser, Tom Springer | 2 – 3 December |
| Commit reviews and approval of PR #80 | Done: six commits reviewed by Jacob Wieser, approved by Tom Springer | Jacob Wieser, Tom Springer | 3 December |
| CI, E2E and Repository checks on `main` (#80, #81, `d063889`) | All green | GitHub Actions | 3 – 4 December |
| Release `v1.0.0`, before the Review, at the Scrum Master's decision | Published | Sebastiano Druda | 3 December |
| Repository and board audit; epics #21, #24, #25, #26 closed; #82 – #86 opened and fixed in PR #87 | Done (`c746236`) | Tom Springer, Sebastiano Druda | 5 – 6 December |
| Board cleanup (README, views 03 – 06, fields of #82 – #88, assignees, milestones) | Done | Sebastiano Druda | 6 December |
| Lab 6 experiment plan and US-17 Test Card ([experiment](experiment.md), [moderator preparation](simulated-feedback.md), #88) | Done: PR #96 merged, refinements in PR #97; three sessions (P1 – P3); Learning Card `Tune` | Tom Springer and the whole team | 6 – 8 December |
| Delivery 05 (PR #89) and lifecycle deletions (PR #90) | Reviewed and merged | Sebastiano Druda, Tom Springer | 7 December |
| `v1.0.1` hardening (PR #93: R-2, R-3, R-5, R-7 – R-9, schema 12, CSP, Windows CI, documents and six screenshots) | Approved by Sebastiano Druda (`b10bdb8`) and merged (`dd6f331`) | Sebastiano Druda, Tom Springer | 7 December |
| Check-ins and availability (#71) | Closed 8 December as partly effective: availability and twice-weekly check-ins were not recorded | Whole team | 3 – 8 December |
| Student usability evaluation and US-17 experiment ([section 4](#4-student-usability-evaluation)) | Minimum reached: P1 – P3 on 8 December; P4 – P5 optional | Team and students | Before 16 December |
| Sprint 3 Retrospective (#82) | Held: 8 December, 10:00 – 13:00, 5 of 5 members | Whole team | 8 December |
| Sprint 3 Review (#82) | Held: 8 December, 14:00 – 15:00, 5 of 5 members; `Tune` confirmed | Whole team | 8 December |
| PRs #96 – #98 merged, release `v1.0.1` | Done in the evening, after the Review; `v1.0.1` published at 22:18 | Sebastiano Druda | 8 December |
| Milestone `v1.0.0` closed | #82 closed on 8 December, milestone on 9 December; Product Owner's name recorded on 9 December | Sebastiano Druda | 8 – 9 December |
| Members confirm their row in [report section 8](report.md#8-individual-contributions) | Done: Prince Kennedy confirmed on 10 December; Mikias Eyob Woldetsadik confirmed on 14 December (#128); the other three rows were written or reviewed by their authors | Each member | 10 – 14 December |

## 1. Post-merge check and repository audit

PR #80 was merged into `main` on 3 December 2026 (`09f1d84`), followed by PR #73 (date corrections), PR #81
(`v1.0.0` release notes) and commit `d063889` (README, 4 December). The checks on GitHub passed after each
merge.

On 5 December Tom Springer audited the whole repository and the GitHub Project:

- Confirmed that all 20 stories (US-01 – US-20) and the six epics are built and tested (191 unit, 104 SQLite
  integration and 143 end-to-end tests on `v1.0.0`), and closed the four completed epics (#21, #24, #25, #26).
- Removed old `needs-refinement` labels (#39 – #41), updated the milestone descriptions, fixed broken links in
  the `v0.2.2` and `v1.0.0` releases and the Sprint 1 dates in `v0.1.0`.
- Opened the closure issue #82 and the follow-ups #83 (R-1), #84 (R-4), #85 (R-6) and #86 (R-10), and fixed
  them, together with dead-code removal and documentation updates, on the branch
  `chore/sprint-3-audit-cleanup` for a teammate's review.

## 2. Sprint Review agenda (30 minutes)

Start the app with a separate demo database first (`WEEKWISE_DB_PATH=data/demo.db npm start`).

1. **Sprint Goal (2 min).** Read it out and decide whether it was met.
2. **Demo (15 min).** Steps 1 – 12 of the [demo script](demo-script.md).
3. **Accepted and open work (3 min).** 33 of 33 SP delivered in PR #80, the early `v1.0.0` release, the
   follow-ups #83 – #86 and the remaining chores (#71, #82).
4. **Feedback and experiment (7 min).** The student findings (section 4), the US-17 Learning Card and its
   limits ([experiment](experiment.md), #88), and other observations. Classify each as accept, postpone or
   reject, or as *Persevere*, *Tune* or *Pivot*.
5. **Next steps (3 min).** Decide whether to publish a patch release `v1.0.1` with #83 – #86, the documentation
   updates and the usability refinements before closing the `v1.0.0` milestone.

## 3. Sprint Review record

Held on 8 December 2026, 14:00 – 15:00, with all five members. The team confirmed the US-17 Learning Card
decision `Tune`. Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08).

## 4. Student usability evaluation

Prepared for three to five external university students, about 12 – 15 minutes each, testing the complete
MVP and the US-17 experiment described in [experiment.md](experiment.md) (#88). Use a fresh demo database
(`WEEKWISE_DB_PATH=data/demo.db npm start`). Tell participants the app is being tested, not them; ask for
consent to take anonymous notes (P1, P2, P3, …); do not help unless they are stuck for more than a minute, and
note where they hesitated. Task 1 goes together with the probes in the
[experiment's session script](experiment.md#5-moderated-session-protocol--observation-log).

| # | Task (read it out) | Success when |
|---:|---|---|
| 1 | "Load the sample data and look at the Overview. Which task does Weekwise suggest next, and why?" | They read *Suggested next* and its reasons without help. |
| 2 | "In the Planner, see what changing your hours this week would do, without saving it yet." | They use *Preview the effect* and go back with *Cancel*. |
| 3 | "Open an assignment, write an invitation to study with a classmate, then copy the text." | The invitation is saved, the text is copied and the status shows *Copied*. |
| 4 | "Go to Connect, enter two interests (for example `career, hci`) and filter the opportunities to see what matches." | They see the matching tags and use the filters. |
| 5 | "Download a calendar file for one saved opportunity, and show where Weekwise keeps your data." | The `.ics` file downloads and they find that data stays local (Backup). |

**Results.** Tom Springer ran sessions with P1, P2 and P3 on 8 December. All three found the app clear and
understood the suggestion, and nobody was blocked.

| Participant | What we observed | Suggestions | Decision |
|---|---|---|---|
| P1 | Found the app clear, simple and fully logical (overdue items, deadlines, progress bars, filters, Planner, Connect, *How this suggestion is made*). Understood why *Solve exercises 1–4* was suggested over assignments without tasks, and why the heavier assignment came first in probe 2, but still chose the overdue and due-today work first. | *How this suggestion is made* does not say that assignments without tasks are left out. Brief hesitation getting from *My Work* to *Planner*. No dark mode; new users may need a moment to find everything. | Covered by `Tune` (confirmed at the Review). Dark mode shipped as an option in `v1.0.1`. |
| P2 | Found the app clear and well organised. Understood that tasks come first and that assignments without tasks are left out, explained probe 2 and the first part of probe 3 correctly, and still chose the overdue and due-today work first. | Second request to say that assignments without tasks are not shown. Make deadlines easier to spot and highlight overdue items in *My Work*. Make the *Overview* counters for overdue and next-7-days items clickable. Accept `h:mm` (for example `3:30`) as well as decimal hours. | Covered by `Tune` (confirmed at the Review). |
| P3 | Found the course, assignment and task grouping clear and the interface clean; valued the link between assignments and the Planner; would use Weekwise in exam periods. Started with the overdue and due-today work, explained the suggestion without help, saw the two Overview lists as complementary and answered both effort questions correctly. | Third request: a small reminder next to the suggestion for urgent assignments without tasks. Show the effort not yet planned. Ideas for later: more visual options, recurring weekly availability. | The first two accepted as `Tune`; the ideas for later postponed. |

P4 and P5 are optional and were not held by 9 December. The full records are in the
[experiment](experiment.md#53-observation-record) and the
[research log](../../agile/reviews-and-retrospectives.md#research-log).

## 5. Retrospective agenda (30 minutes)

1. **Set the stage (3 min).** Focus on the process, working together and a sustainable pace.
2. **Check the Sprint 2 actions (7 min).** #70: did `.gitattributes` fix the Windows lint warnings? #71,
   action 1: why did Sprint 3 end up in one pull request (#80) instead of three tracks, even with three members
   involved? #71, action 2: why did the board, epics, documents and check-ins still drift until the 5 December
   audit?
3. **Look back at Sprints 1 – 3 (10 min).** The effect of releasing `v1.0.0` before the Review. The whole
   course: 56 SP of core stories, 10 SP of optional stories and 7 SP of quality work, 73 SP in total.
4. **Decide (10 min).** Agree actions for a possible Sprint 4 (section 6) and the handover at the end of the
   course.

## 6. Improvement actions

Proposed before the Retrospective, for a possible Sprint 4. The Retrospective agreed two actions based on
them (section 7).

| # | Action | Owner | How we check it |
|---:|---|---|---|
| 1 | **Small pull requests per track, and only pull requests.** Separate branches and pull requests for independent features; any direct push or merge without review is recorded at once if it ever cannot be avoided. | Whole team, led by the Scrum Master | No merges without review and no direct commits to `main`; at least three authors opening feature pull requests. |
| 2 | **Board, release notes and documents in the same pull request.** Update the board, the architecture and design notes and the changelog as part of each feature pull request, not at the end of the Sprint; keep the release workflow checking that tags are on `main`. | Whole team and the repository administrator | No outdated epics, views or documents at the audit; the release workflow rejects tags that are not on `main`. |
| 3 | **Test with students in the middle of the Sprint, before tagging.** Hold two or three student sessions at least three days before the Sprint ends, so the findings shape the release. | Whole team | Dated, anonymous rows in the research log before the final release tag. |

## 7. Retrospective record

Held on 8 December 2026, 10:00 – 13:00, with all five members. Two actions were agreed: one pull request per
member-owned track, with the board and documents updated in the same pull request (Sebastiano Druda, Tom
Springer); and testing with students in the middle of the Sprint, before tagging a release (Tom Springer,
Jacob Wieser). Record:
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08).

## 8. Final release and closure checklist

- [x] All selected and optional stories and quality items built and merged (33 of 33 SP in PR #80).
- [x] CI, E2E and Repository checks green on `main`; local checks on Windows and macOS.
- [x] All six epics (#21 – #26) closed and *Done* on the board; old `needs-refinement` labels removed.
- [x] Audit follow-ups #83 (R-1), #84 (R-4), #85 (R-6), #86 (R-10), dead-code cleanup and the Sprint 3 kit
      reviewed and merged in PR #87 (`c746236`, 6 December).
- [x] Board updated (README, views 03 – 06, fields of #82 – #88, assignees, milestones) by Sebastiano Druda
      on 6 December.
- [x] Delivery 05 merged in PR #89, lifecycle deletions in PR #90, and the `v1.0.1` hardening (R-2, R-3, R-5,
      R-7 – R-9, schema 12, CSP, Windows CI, documents and six screenshots) approved by Sebastiano Druda
      (`b10bdb8`) and merged in PR #93 (`dd6f331`, 7 December).
- [x] Lab 6 assumption review, US-17 Test Card and session script written in [experiment.md](experiment.md)
      (#88), with the [moderator preparation](simulated-feedback.md) (PR #96); three external sessions (P1 –
      P3, 8 December) recorded.
- [x] PR #96 (US-17 preparation, P1 – P3 records, Learning Card) merged on 8 December (`cacca30`), without a
      teammate's approval ([exception](../../agile/definition-of-done.md#exceptions)).
- [x] PR #97 (`Tune` refinements, Dependabot policy for major updates) merged on 8 December; Dependabot pull
      requests #94 and #95 closed.
- [ ] Availability and check-ins for Sprint 3 (#71): not recorded; #71 closed on 8 December as partly
      effective.
- [x] Minimum of three external sessions reached, Learning Card completed (`Tune`) and the rows copied to the
      research log.
- [x] Spike #88 closed on 8 December after PRs #96 and #97 (PR #98, dark mode, followed the same evening).
- [x] Learning Card decision `Tune` confirmed at the Sprint 3 Review on 8 December (PR #97 was merged after
      the Review).
- [x] Sprint 3 Retrospective held (8 December, 10:00 – 13:00, all five members) and recorded.
- [x] Sprint 3 Review held (8 December, 14:00 – 15:00, all five members) and recorded.
- [x] Individual contributions in [report section 8](report.md#8-individual-contributions) confirmed: Prince
      Kennedy on 10 December and Mikias Eyob Woldetsadik on 14 December (#128); the remaining rows were
      written or reviewed directly by Sebastiano Druda, Tom Springer and Jacob Wieser.
- [x] Patch release `v1.0.1` tagged and published from `main` (8 December, the evening after the Review;
      PR #99; [release exception](../../agile/release-process.md#exceptions)).
- [x] Milestone `v1.0.0` closed (9 December); #71 and #82 closed (8 December).
