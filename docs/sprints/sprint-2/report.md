# Sprint 2 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 4 — Sprint 2 · **Sprint period:** 19 November – 2 December 2026 · **Deadline:** 2 December 2026, 23:55
**Release:** `v0.2.2 — Academic Planning`

This is the repository version of the submitted Delivery 04 report (*Weekwise — Sprint 2 Report*,
PDF). Sections 1 – 10 follow the PDF and its course structure, with the Acknowledgement of AI Use last;
links point to the evidence for each claim.

> **Status after the report's verification cut-off (1 December 2026).** The PDF notes that ceremony
> records and release documentation still had to be aligned and that the `v0.2.2` tag did not exist
> yet. Since then: the Scrum Master confirmed on 2026-12-01 that the Sprint Review and the Retrospective
> were held, and both are recorded in
> [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) (exact dates and attendees
> were not written down at the time and are not reconstructed); each member confirmed the individual
> contributions of section 8; the board and documents use the course dates; and release
> [`v0.2.2`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) was published from
> the reviewed `main` after the Review ([closure checklist](closure.md#8-final-release-and-closure-checklist)).
> None of this changes the content of the PDF.

## Links

| What | Where |
|---|---|
| Sprint Board and Product Backlog | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| Sprint Backlog and task breakdown | [sprint-backlog.md](sprint-backlog.md) |
| Post-merge team testing, closure checklist | [closure.md](closure.md) |
| Review, Retrospective, research log | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| Meetings | [meeting-log.md](meeting-log.md) |
| Demo script (12 steps) | [demo-script.md](demo-script.md) |
| Release notes | [docs/releases/v0.2.2.md](../../releases/v0.2.2.md) · [GitHub Release](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) |
| Closure Issue | [#66](https://github.com/SebastianoDruda/weekwise-agile/issues/66) |

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal (unchanged from Delivery 02):** *Students can turn assignments into smaller tasks, place
work in their week, and recognize when the plan is too full.* Sprint 1 provided course management,
assignments, deadlines and local storage; Sprint 2 lets students move from recording work to deciding
how and when to do it.

We selected seven User Stories, **US-06 – US-12, 24 story points**. The P0 stories (18 SP) cover task
breakdown, progress, study availability, weekly scheduling and overload warnings; the two P1 stories
(6 SP) add explained priorities and backup/restore. As a **capacity contingency**, US-11 and then US-12
were the first candidates for postponement. The quality candidates #39 – #42 stayed outside the
committed scope.

Refinement clarified the behaviour: an empty availability field means *Not set*, not zero; one task
can be planned over several days; overload is checked per day, so free time on another day cannot hide
a problem ([refinement decisions](sprint-backlog.md#refinement-decisions)).

The Sprint 2 selection is recorded on **23 November 2026**. The course Sprint started on
**19 November**, while the GitHub Project still showed provisional dates (26 November – 9 December).
The overlap with the Sprint 1 closure and the unrecorded individual availability are planning issues
we improve in Sprint 3; they are not reasons to change the official dates, and no Planning is recorded
for 19 November.

## 2. Planned versus completed work

All seven stories were implemented, approved by Tom Springer and merged into `main` on 23 November:
**24 of 24 story points completed**, no unfinished story and no carry-over (0 SP).

| Story | Functionality | Priority | Planned | Done | Evidence |
|---|---|---|---:|---:|---|
| US-06 | Break down an assignment | P0 | 5 | 5 | [#58](https://github.com/SebastianoDruda/weekwise-agile/pull/58) |
| US-07 | See task progress | P0 | 2 | 2 | [#59](https://github.com/SebastianoDruda/weekwise-agile/pull/59) |
| US-08 | Set available study time | P0 | 3 | 3 | [#60](https://github.com/SebastianoDruda/weekwise-agile/pull/60) |
| US-09 | Plan tasks for the week | P0 | 5 | 5 | [#61](https://github.com/SebastianoDruda/weekwise-agile/pull/61) |
| US-10 | Spot overloaded days | P0 | 3 | 3 | [#62](https://github.com/SebastianoDruda/weekwise-agile/pull/62) |
| US-11 | Understand basic priorities | P1 | 3 | 3 | [#63](https://github.com/SebastianoDruda/weekwise-agile/pull/63) |
| US-12 | Protect my saved work | P1 | 3 | 3 | [#64](https://github.com/SebastianoDruda/weekwise-agile/pull/64) |
| **Total** | | | **24** | **24** | Seven pull requests |

Approval and merge times (23 November 2026, CET): approvals 17:18 – 20:27, merges 18:22 – 22:38; every
approval is earlier than its merge. The work was integrated in dependency order through focused pull
requests. Sprint-level work (Review, Retrospective, report, release —
[#66](https://github.com/SebastianoDruda/weekwise-agile/issues/66)) carries no story points.

## 3. Product increment

A student can open an assignment, split it into tasks, estimate the effort, reorder the tasks and mark
them as completed; the assignment and *My Work* show the progress. Missing estimates stay *Not
estimated* instead of counting as zero. In the *Planner* the student sets daily availability and places
study sessions in the week; sessions can be moved or resized without changing the task. When planned
work exceeds the available time, Weekwise states exactly how much is missing. A clearer week timeline
and focused dialogs were added after an internal usability review
([#67](https://github.com/SebastianoDruda/weekwise-agile/pull/67)). The *Overview* lists the next tasks
by transparent, deterministic rules — not by AI predictions.

Planner data is stored in the same local SQLite database as the Sprint 1 data. Versioned migrations keep
existing records; the backup exports a JSON file and validates every record before a confirmed,
transactional restore, so an invalid file cannot overwrite the student's work.

**Verification — two distinct evidence sources.**

- **Local verification** on `78066ff` (macOS, 23 – 24 November; re-run on Windows by Tom Springer on
  29 November, while GitHub Actions minutes were exhausted): **129 unit tests, 79 SQLite integration
  tests and 110 passing end-to-end checks**, including mobile viewports and `axe-core` WCAG 2.2 A/AA
  scans ([closure, section 1](closure.md#1-post-merge-check-and-team-testing-of-the-increment)).
- **Hosted GitHub Actions** after the quota reset, on `main` at `4467a916`, 1 December 2026:
  [CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743496093),
  [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495909) and
  [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/46743495932) all
  passed. The earlier failures to start were a temporary quota impediment, not the CI state.

Evidence: [demo script](demo-script.md) · [Planner screenshot](../../images/planner-desktop.png) ·
[Overview screenshot](../../images/overview-desktop.png).

## 4. Stakeholder feedback

We first evaluated the new planning flow internally: dense inline forms and plain day cards made parts
of the interface hard to scan. We accepted the observation and introduced focused dialogs and a shared
week timeline in [#67](https://github.com/SebastianoDruda/weekwise-agile/pull/67), without new stories
or a change to the forecast.

After the final integration, the
[post-merge team evaluation record](closure.md#1-post-merge-check-and-team-testing-of-the-increment)
shows that **all five team members** tested the application locally with the same twelve-step
walkthrough — tasks and progress, availability, overload warnings, priorities, backup and persistence
after restart. Every step behaved as expected.

As university students the developers reflect some needs of the target group, but they are **internal
evaluators, not independent stakeholders**. No external student interview or observation took place in
Sprint 2, and none is reported. The accepted UI feedback led to #67; the Windows line-ending finding
became [#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70); an external usability
evaluation of the complete MVP is planned for Sprint 3
([protocol](closure.md#4-student-usability-evaluation)). Decisions:
[research and Review log](../../agile/reviews-and-retrospectives.md).

## 5. Impediments and challenges

- **Sprint date overlap.** The course Sprint 2 began on 19 November, while Sprint 1 was formally closed
  and the Sprint 2 selection recorded on 23 November, and the board showed placeholder dates
  (26 November – 9 December). The seven-story scope stayed visible throughout; the documents were
  aligned with the course dates on 1 December 2026 and the board on 2 December 2026 (historical planning
  issue, Git timestamps unchanged). *Correction of 2 December: the course Sprint 1 ended on
  18 November, so the overlap concerns the late Sprint 1 closure events, not the Sprint periods.*
- **GitHub Actions minutes exhausted.** Instead of weakening the Definition of Done, the team ran the
  same checks locally before each merge, and Tom Springer verified the increment on Windows. After the
  quota reset, `CI`, `E2E` and `Repository checks` passed on GitHub on 1 December
  ([DoD exceptions](../../agile/definition-of-done.md#exceptions)).
- **Dependent stories.** Tasks had to exist before sessions, and sessions before overload. Ordered,
  focused pull requests managed the chain. Migrations and restore needed particular care so that
  previously saved assignments are never lost.
- **Windows line endings and a single reviewer** became improvement items for Sprint 3.

## 6. Process improvement from Sprint 1

Sprint 1 taught us that pull requests had been merged before a teammate approval. For Sprint 2 we
introduced a **review-before-merge rule**: Tom Springer approved #56 – #65 before they were merged. The
three non-story pull requests #67 – #69 were merged on 24 November without an approval; this is
recorded as an [exception](../../agile/definition-of-done.md#exceptions). We also kept `v0.2.2` as a
draft until the Review, instead of releasing early.

| Process area | Sprint 1 | Sprint 2 |
|---|---|---|
| Peer review | Some approvals after merge | Approval before merging the feature pull requests |
| Planning | Late Planning, no capacity record | Clearer selection and contingency; availability still not recorded |
| Participation | Implementation concentrated | Shared local team testing; coding still concentrated |
| Release and checks | Early release before Review | Release held for the Review; GitHub CI recovered |

The improvement is real but not complete: the individual capacity record and regular meeting notes
remain incomplete, and 24 SP delivered through centralized AI-assisted implementation is not evidence
of a sustainable velocity.

## 7. Sprint 2 Retrospective

The Sprint 2 Retrospective was held (confirmed by the Scrum Master on 2026-12-01;
[record](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026)).
**Positive:** the new functionality built on Sprint 1 without losing data, peer review happened before
merging, and repeatable local tests supported quality during the Actions interruption. **Difficult:**
the date overlap, high review load from a short burst of pull requests, concentrated coding, and limited
written evidence of team coordination.

Agreed actions for Sprint 3, each with an observable check:

1. **Share development work** — independent member-owned tracks (Study Invitations, Opportunities,
   Suggestions); at least three members contribute implementation pull requests or documented reviews
   ([#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71); whole team, facilitated by the
   Scrum Master).
2. **Make coordination visible** — Sprint 3 aligned with 3–16 December on the board from Day 1, member
   availability recorded, two short check-ins per week with blockers and decisions
   ([#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71); Sebastiano Druda).
3. **Maintain cross-platform quality** — consistent LF line endings, lint confirmed on Windows and macOS,
   restored GitHub checks required before merge
   ([#70](https://github.com/SebastianoDruda/weekwise-agile/issues/70); Tom Springer, Sebastiano Druda).

## 8. Individual contributions

Product priorities, requirements and design decisions were discussed as a team. Much of the
AI-assisted implementation was centralized through Sebastiano's Claude Code account to manage several
concurrent university deadlines. Git records who integrated code, but not every shared decision or
local test. The descriptions below were **confirmed by each member** (reported by the Scrum Master on
2026-12-01). Team decisions are distinct from individual commits.

- **Sebastiano Druda** — Scrum Master and repository administrator: organized the backlog, coordinated
  the work and the GitHub Project, implemented and integrated US-06 – US-12 with Claude Code assistance,
  maintained the technical and Agile documentation, and checked the integrated workflow locally.
- **Tom Springer** — approved the Sprint 2 pull requests #56 – #65 before merge, independently ran the
  checks on Windows (29 November), identified the line-ending problem, and contributed to the Sprint
  report and the CI/testing analysis using Google Antigravity.
- **Jacob Wieser** — contributed to planning and team discussions; tested the academic planning,
  task-priority and backup workflows, including persistence after restart.
- **Prince Kennedy** — took part in the team evaluation, focusing on task breakdown, the weekly planner,
  responsive layouts and the backup/restore journey.
- **Mikias Eyob Woldetsadik** — took part in the team evaluation, focusing on task progress, local
  persistence, overload warnings and backup/restore behaviour.

Non-coding work is part of the Sprint; individual commits alone are not a complete measure of
teamwork.

## 9. Next Sprint direction

Sprint 3 (3–16 December 2026, `v1.0.0 — Weekwise MVP`) adds lightweight collaboration and academic
opportunities to the planner: draft study invitations, save relevant opportunities and receive
explained suggestions for the next task. The core forecast is **16 SP** (US-13 – US-17) across three
mostly independent tracks, which makes parallel work and review easier than Sprint 2's dependent chain
([release plan](../../product/release-plans/v1.0.0-mvp.md)). Optional stories stay in the Product
Backlog unless capacity and feedback support them. Before Sprint 3 starts, the team confirms ownership,
records availability and plans the external evaluation of the complete MVP.

## 10. Acknowledgement of AI use

**Tools and purpose.** During Sprint 2 we used **Claude Code (Anthropic)**, mainly through Sebastiano
Druda's account, for coding, tests, refactoring, database changes, debugging and technical
documentation; **Google Antigravity (Gemini)**, through Tom Springer, for repository QA, cross-platform
verification and report preparation; and **ChatGPT (OpenAI)** to structure, refine and edit the
submitted academic report.

**Extent.** AI contributed substantially to the code and tests. We centralized much of the
implementation through one Claude Code account because the team faced several parallel university
deadlines; this kept related changes consistent. AI was a development tool, not the product's
decision-maker. **Weekwise itself does not call an AI model:** its workload and priority calculations
follow explicit, deterministic rules.

**Human responsibility and verification.** Decisions about the student problem, scope, user experience,
priorities and acceptance criteria were discussed by the team. Sebastiano directed the implementation,
inspected and integrated the changes and checked the complete journey with a separate demo database.
Tom reviewed the story pull requests before merge and independently ran the local quality gates on
Windows. During the Actions interruption the team documented local verification; after the reset the
hosted `CI`, `E2E` and `Repository checks` passed on `main` on 1 December. The team remains responsible
for evaluating AI output, accepting changes and the accuracy of this report.
