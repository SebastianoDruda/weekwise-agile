# Sprint 2 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 4 — Sprint 2 · **Period:** 19 November – 2 December 2026 · **Deadline:** 2 December 2026, 23:55
**Release:** `v0.2.2 — Academic Planning`

This is the repository version of the Delivery 04 report (*Weekwise — Sprint 2 Report*, PDF). It has the
same ten sections and says the same things, in simpler words.

**After the PDF's cut-off (1 December 2026).** The PDF noted that the meeting records and release documents
still had to be brought up to date and that the `v0.2.2` tag did not exist yet. Since then the Scrum Master
confirmed on 1 December that the Review and the Retrospective were held, and both are recorded in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) (their dates and attendees were
not written down). Each member confirmed their row in section 8, the board and documents use the course
dates, and `v0.2.2` was published from the reviewed `main` after the Review
([closure checklist](closure.md#8-final-release-and-closure-checklist)). None of this changes the PDF.

**Main records:** [Sprint Backlog](sprint-backlog.md) · [meeting log](meeting-log.md) ·
[demo script](demo-script.md) · [closure](closure.md) ·
[Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) · the task board on the GitHub
Project · release [`v0.2.2`](../../releases/v0.2.2.md) · closure issue #66.

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal** (unchanged from Delivery 02):

> Students can turn assignments into smaller tasks, place work in their week, and recognize when the plan is
> too full.

Sprint 1 gave courses, assignments, deadlines and local storage. Sprint 2 lets students move from writing
work down to deciding how and when to do it.

We selected seven stories, **US-06 – US-12, 24 SP**. The P0 stories (18 SP) cover task breakdown, progress,
study availability, weekly planning and overload warnings. The two P1 stories (6 SP) add explained priorities
and backup and restore. If time ran short, US-11 and then US-12 would move out first. The quality
items #39 – #42 were not selected.

Refinement settled how things behave: an empty availability field means *Not set*, not zero; one task can be
planned over several days; and overload is checked per day, so free time on another day cannot hide a problem
([refinement decisions](sprint-backlog.md#refinement-decisions)).

The selection was made on **23 November**. The course Sprint had started on 19 November, while the board still
showed provisional dates (26 November – 9 December). This overlap with the Sprint 1 closure, and the missing
availability, are planning problems we work on in Sprint 3. No Planning is recorded for 19 November.

## 2. Planned versus completed work

All seven stories were built, approved by Tom Springer and merged into `main` on 23 November: **24 of 24 SP
completed**, nothing unfinished and nothing carried over.

| Story | What it does | Priority | Planned | Done | Pull request |
|---|---|---|---:|---:|---|
| US-06 | Break down an assignment | P0 | 5 | 5 | #58 |
| US-07 | See task progress | P0 | 2 | 2 | #59 |
| US-08 | Set available study time | P0 | 3 | 3 | #60 |
| US-09 | Plan tasks for the week | P0 | 5 | 5 | #61 |
| US-10 | Spot overloaded days | P0 | 3 | 3 | #62 |
| US-11 | Understand basic priorities | P1 | 3 | 3 | #63 |
| US-12 | Protect my saved work | P1 | 3 | 3 | #64 |
| **Total** | | | **24** | **24** | |

On 23 November the approvals came between 17:18 and 20:27 and the merges between 18:22 and 22:38; every
approval is earlier than its merge. The work was merged in dependency order through small pull requests.
Sprint-level work (Review, Retrospective, report, release, #66) has no story points.

## 3. Product increment

A student can open an assignment, split it into tasks, estimate the effort, reorder the tasks and mark them as
done; the assignment and *My Work* show the progress. A missing estimate stays *Not estimated* instead of
counting as zero. In the *Planner* the student sets daily availability and places study sessions in the
week; sessions can be moved or resized without changing the task. When the planned work is more than the
time available, Weekwise says exactly how much is missing. A clearer week timeline and focused dialogs were
added after an internal usability review (#67). The *Overview* lists the next tasks by clear, fixed rules —
not by AI predictions.

Planner data is stored in the same local SQLite database as the Sprint 1 data. Versioned migrations keep the
existing records. The backup exports a JSON file and checks every record before a confirmed restore in one
transaction, so a bad file cannot overwrite the student's work.

**Two kinds of evidence:**

- **Local checks** on `104019a` (macOS, 23 – 24 November; run again on Windows by Tom Springer on
  29 November, while GitHub Actions was down): **129 unit tests, 79 SQLite integration tests and 110
  end-to-end tests**, including mobile sizes and accessibility scans for WCAG 2.2 A/AA
  ([closure, section 1](closure.md#1-post-merge-check-and-team-testing-of-the-increment)).
- **GitHub Actions** after the reset, on `main` at `7fdce0f` on 1 December: CI, E2E and Repository checks
  all passed. The earlier failures to start were caused by the used-up minutes, not by the code.

Screenshots of `v0.2.2`: [docs/images/ at the
tag](https://github.com/SebastianoDruda/weekwise-agile/tree/v0.2.2/docs/images).

## 4. Stakeholder feedback

We first reviewed the new planning flow ourselves: the dense inline forms and plain day cards were hard to
scan. We accepted this and added focused dialogs and a shared week timeline in #67, without new stories or a
change to the forecast.

After the last merge, **all five members** tested the app on their own computers with the same 12-step
walkthrough: tasks and progress, availability, overload warnings, priorities, backup, and data kept after a
restart. Every step worked as expected
([closure, section 1](closure.md#1-post-merge-check-and-team-testing-of-the-increment)).

As university students we share some needs of our users, but we are **internal testers, not independent
stakeholders**. No outside student was interviewed or observed in Sprint 2, and none is reported. The UI
feedback led to #67, and the Windows line-ending finding became #70. An outside evaluation of the complete
MVP was planned for Sprint 3 ([protocol](closure.md#4-student-usability-evaluation)).

## 5. Impediments and challenges

- **Overlapping dates.** Sprint 2 officially began on 19 November, but Sprint 1 was closed and the Sprint 2
  selection made on 23 November, and the board showed placeholder dates (26 November – 9 December). The
  seven stories stayed visible throughout. The documents were corrected on 1 December and the board on
  2 December. (Sprint 1 actually ended on 18 November, so the overlap concerns the late Sprint 1 closure,
  not the Sprint periods.)
- **GitHub Actions minutes used up.** Instead of weakening the Definition of Done, we ran the same checks
  locally before each merge, and Tom Springer checked the increment on Windows. After the reset, CI, E2E and
  Repository checks passed on GitHub on 1 December ([exceptions](../../agile/definition-of-done.md#exceptions)).
- **Stories that depend on each other.** Tasks had to exist before sessions, and sessions before overload.
  Small pull requests in order handled the chain. Migrations and restore needed extra care so that saved
  assignments are never lost.
- **Windows line endings and a single reviewer** became improvement items for Sprint 3.

## 6. Process improvement

In Sprint 1, pull requests were merged before a teammate's approval. For Sprint 2 we added a **review before
merging**: Tom Springer approved #56 – #65 before they were merged. The three
non-story pull requests #67 – #69 were merged on 24 November without approval, which is recorded as an
[exception](../../agile/definition-of-done.md#exceptions). We also held `v0.2.2` back until the Review
instead of releasing early.

| Area | Sprint 1 | Sprint 2 |
|---|---|---|
| Peer review | Approvals after the merge (#29 – #33) | Approval before merging the feature pull requests |
| Planning | Late Planning, no capacity record | Clearer selection and contingency; availability still not recorded |
| Participation | Implementation by one member | All members tested; coding still by one member |
| Release and checks | Released before the Review | Held for the Review; GitHub checks working again |

The improvement is real but not complete. Availability and regular meeting notes are still missing, and
24 SP delivered mostly through one member's AI-assisted work is not a sustainable velocity.

## 7. Sprint 2 Retrospective

The Retrospective was held, as the Scrum Master confirmed on 1 December
([record](../../agile/reviews-and-retrospectives.md#sprint-2-retrospective--held-by-1-december-2026)).
**What went well:** the new features built on Sprint 1 without losing data, reviews happened before
merging, and repeatable local tests kept quality up while Actions was down. **What was hard:** the date
overlap, many pull requests to review at once, coding concentrated on one member, and little written
evidence of team coordination.

Actions agreed for Sprint 3, each with a check:

1. **Share development work.** Member-owned tracks (Study Invitations, Opportunities, Suggestions); at least
   three members contribute implementation pull requests or recorded reviews (#71; whole team, led by the
   Scrum Master).
2. **Make coordination visible.** Sprint 3 dates (3 – 16 December) on the board from Day 1, member
   availability recorded, and two short check-ins per week with blockers and decisions (#71; Sebastiano
   Druda).
3. **Keep quality on every platform.** Consistent LF line endings, lint passing on Windows and macOS, and
   GitHub checks required before merging (#70; Tom Springer, Sebastiano Druda).

## 8. Individual contributions

The team discussed product priorities, requirements and design decisions together. Much of the AI-assisted
implementation went through Sebastiano's Claude Code account, to manage several university deadlines at the
same time. Git shows who integrated the code, but not every shared decision or local test. **Each member
confirmed the descriptions below** (reported by the Scrum Master on 1 December 2026). Team decisions are not
the same as individual commits.

- **Sebastiano Druda** — Scrum Master and repository administrator: organised the backlog, coordinated the
  work and the GitHub Project, implemented and integrated US-06 – US-12 with Claude Code, kept the technical
  and Agile documents up to date, and checked the full workflow locally.
- **Tom Springer** — approved the Sprint 2 pull requests #56 – #65 before the merge, ran the checks on Windows
  on 29 November, found the line-ending problem, and contributed to the Sprint report and the CI and testing
  analysis using Google Antigravity.
- **Jacob Wieser** — took part in planning and team discussions; tested the planning, task-priority and backup
  workflows, including data kept after a restart.
- **Prince Kennedy** — took part in the team testing, focusing on task breakdown, the weekly planner,
  responsive layouts and backup and restore.
- **Mikias Eyob Woldetsadik** — took part in the team testing, focusing on task progress, local storage,
  overload warnings and backup and restore.

Work without code is part of the Sprint too; commits alone are not a full measure of teamwork.

## 9. Next Sprint direction

Sprint 3 (3 – 16 December 2026, `v1.0.0 — Weekwise MVP`) adds light collaboration and academic opportunities
to the planner: draft study invitations, save useful opportunities and get explained suggestions for the next
task. The core forecast is **16 SP** (US-13 – US-17) in three mostly independent tracks, which makes parallel
work and review easier than Sprint 2's chain ([release plan](../../product/release-plans/v1.0.0-mvp.md)).
Optional stories stay in the Product Backlog unless capacity and feedback allow them. Before Sprint 3 starts,
the team agrees who owns what, records availability and plans the outside evaluation of the complete MVP.

## 10. Acknowledgement of AI use

**Tools and purpose.** In Sprint 2 we used **Claude Code (Anthropic)**, mainly through Sebastiano Druda's
account, for code, tests, refactoring, database changes, debugging and technical documentation; **Google
Antigravity (Gemini)**, through Tom Springer, for repository checks, testing on other platforms and preparing
the report; and **ChatGPT (OpenAI)** to structure and edit the submitted report.

**How much.** AI contributed a lot to the code and tests. We put much of the implementation through one
Claude Code account because the team had several university deadlines at once; this kept related changes
consistent. AI was a tool for development, not the one making product decisions. **Weekwise itself does not
call any AI model:** its workload and priority calculations follow clear, fixed rules.

**Human responsibility.** The team discussed the student problem, scope, user experience, priorities and
acceptance criteria. Sebastiano directed the implementation, checked and integrated the changes and tested the
whole journey with a separate demo database. Tom reviewed the story pull requests before the merge and ran the
local checks on Windows. While Actions was down the team recorded the local checks; after the reset, CI, E2E
and Repository checks passed on `main` on 1 December. The team remains responsible for judging AI output,
accepting changes and the accuracy of this report.
