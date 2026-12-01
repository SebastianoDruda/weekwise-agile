# Sprint 2 — Meeting log

Log **every** team meeting of Sprint 2 here, on the day it happens (or the day after at the latest).
Record only what actually happened: no backfilled meetings, invented attendees or reconstructed
decisions. Use the template of the [Sprint 1 meeting log](../sprint-1/meeting-log.md#how-to-log-a-meeting).

- Sprint period: 19 November – 2 December 2026 (course schedule; the board showed the provisional
  dates 26 November – 9 December until 1 December 2026)
- Sprint Goal: see [Sprint Backlog](sprint-backlog.md#sprint-goal-delivery-02-unchanged)
- Board: [GitHub Project — 03 Sprint Board](https://github.com/users/SebastianoDruda/projects/4)

## Meeting overview

| Date | Type | Attendees (of 5) | Main outcome |
|---|---|---:|---|
| 2026-11-23 | Sprint 2 selection (Scrum Master) | 1 | US-06 – US-12 (24 SP) selected following release plan v0.2.2; Tom Springer approves every pull request before merge |
| 24 Nov – 1 Dec 2026 | Post-merge team testing (each member locally) | 5 | 12-step walkthrough as expected ([closure](closure.md#1-post-merge-check-and-team-testing-of-the-increment)) |
| By 2026-12-01 (date not recorded) | Sprint 2 Review | not recorded | Sprint Goal met; US-06 – US-12 (24 SP) accepted; no carry-over; no external stakeholder ([record](../../agile/reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026)) |
| By 2026-12-01 (date not recorded) | Sprint 2 Retrospective | not recorded | Three improvement actions agreed (#70, #71) ([record](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026)) |
| 2026-12-01 | Sprint 2 closure (Scrum Master) | 1 | Review and Retrospective confirmed as held; records, dates and release `v0.2.2` aligned |

## Log

### 2026-11-23 — Sprint 2 selection

- **Who:** Sebastiano Druda (Scrum Master). This is a decision of the Scrum Master, not a team meeting;
  the team's Sprint 2 Planning meeting, if held, is logged below with its attendees.
- **Decisions:**
  - Sprint 1 closed (see the [Sprint 1 report](../sprint-1/report.md#10-final-sprint-1-closure)).
  - Selection: US-06 – US-12, 24 SP, following the release plan unchanged; contingency: US-11, then
    US-12 move out first.
  - Pre-merge review gate: Tom Springer (`tom-spri`) approves every pull request before it is merged.
  - Refinement decisions for US-08 – US-12 recorded in the [Sprint Backlog](sprint-backlog.md#refinement-decisions).
  - GitHub Actions quota used up until 1 December: CI commands are run locally and attached to each
    pull request (exception in the [Definition of Done](../../agile/definition-of-done.md#exceptions)).
- **Board changes:** US-06 – US-12 in iteration Sprint 2, status Ready; #37 closed with the Sprint 1
  closure pull request.

| Action | Owner | Due |
|---|---|---|
| Review and approve the Sprint 2 pull requests in stack order | Tom Springer | During the Sprint |
| Collect each member's availability | Sebastiano Druda | Before 26 November — not done (see Sprint 2 Retrospective) |
| Add the details of the Sprint 1 Review and Retrospective | Participants | Before the Sprint 2 Review |

### 24 November – 1 December 2026 — Post-merge team testing

- **Who:** all five members, each on their own local setup, after the final merge on 24 November.
- **What:** the common 12-step walkthrough and the story acceptance criteria; results in
  [closure.md, section 1](closure.md#1-post-merge-check-and-team-testing-of-the-increment). Tom Springer
  re-ran the automated checks on Windows on 29 November.
- This is internal product testing, not a team meeting and not external user feedback.

### By 1 December 2026 — Sprint 2 Review and Retrospective

- **Recorded on 2026-12-01** by the Scrum Master, Sebastiano Druda, who confirmed that both events were
  held, as reported in the Delivery 04 report. The exact dates, channel and attendees were not written
  down at the time and are not reconstructed.
- **Outcomes:** see the [Review](../../agile/reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026)
  and [Retrospective](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026)
  records.

| Action | Owner | Due |
|---|---|---|
| Stable LF line endings ([#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70)) | Tom Springer, Sebastiano Druda | Sprint 3 |
| Day-1 alignment, member-owned tracks, check-ins ([#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71)) | Sebastiano Druda, whole team | 3 December 2026 and during Sprint 3 |

### 2026-12-01 — Sprint 2 closure (Scrum Master)

- **Who:** Sebastiano Druda (Scrum Master). A record-keeping step, not a team meeting.
- **Decisions:** Sprint 2 dates aligned with the course (19 November – 2 December 2026) on the board and
  in the documents; Review and Retrospective records added; individual contributions confirmed by each
  member (as reported to the Scrum Master); release `v0.2.2` finalized and published after the Review;
  [#66](https://github.com/SebastianoDruda/weekwise-agile/issues/66) closed.
