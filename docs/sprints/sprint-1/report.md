# Sprint 1 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)  

**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 3 — Sprint 1 · **Sprint period:** 11–18 November 2026 · **Deadline:** 18 November 2026, 23:55
**Release:** `v0.1.0 — Usable Foundation`

> **Date correction (2026-12-02).** The course period of Sprint 1 is **11–18 November 2026**, not
> 11–25 November as this document first recorded; the board iteration and the `v0.1.0` milestone were
> corrected on 2 December 2026. Statements below that rely on the 25 November end (an interim report,
> a closure before the last day, an overlap with Sprint 2) are kept as written at the time: the Sprint
> period ended on 18 November, and the Review, Retrospective and closure (23 November) took place after
> it, during Sprint 2.

> **Final status — Sprint 1 closed on 23 November 2026.** Sections 1 – 4, 6 and 8 were written for the
> interim submission (cut-off 17 November, course deadline 18 November) and are unchanged. On
> 23 November the Scrum Master confirmed that the student usability evaluation, the Sprint Review and
> the Sprint Retrospective have taken place and that every closure activity in
> [#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37) is done; the closure is recorded in
> [section 10](#10-final-sprint-1-closure). The detailed records of those events (dates, attendees,
> anonymized feedback, agreed actions) were not written into the repository at closure time; they are
> added to [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) by the people who
> took part. Nothing in this report invents feedback or conclusions.

## Links

| What | Link |
|---|---|
| Task board (GitHub Project, view *03 Sprint Board*) | <https://github.com/users/SebastianoDruda/projects/4> |
| Sprint 1 items and their final status (view *07 Sprint 1 Results*, archived) | <https://github.com/users/SebastianoDruda/projects/4> (note: view `views/7` is not present on the live Project) |
| Source-code repository | <https://github.com/SebastianoDruda/weekwise-agile> |
| Sprint Backlog and task breakdown | [sprint-backlog.md](sprint-backlog.md) |
| Meeting log | [meeting-log.md](meeting-log.md) |
| Pull requests of the Sprint | <https://github.com/SebastianoDruda/weekwise-agile/pulls?q=is%3Apr+milestone%3A%22v0.1.0+%E2%80%94+Usable+Foundation%22> |
| Story pull requests | [#29](https://github.com/SebastianoDruda/weekwise-agile/pull/29) · [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30) · [#31](https://github.com/SebastianoDruda/weekwise-agile/pull/31) · [#32](https://github.com/SebastianoDruda/weekwise-agile/pull/32) · [#33](https://github.com/SebastianoDruda/weekwise-agile/pull/33) |
| Release `v0.1.0` | <https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0> |
| CI runs on `main` | <https://github.com/SebastianoDruda/weekwise-agile/actions?query=branch%3Amain> |
| Open Sprint closure work (Review, research, Retrospective, report) | <https://github.com/SebastianoDruda/weekwise-agile/issues/37> |
| Definition of Done | [definition-of-done.md](../../agile/definition-of-done.md) |
| Demonstration | [demo-script.md](demo-script.md); pre-Review check of the increment in [closure.md](closure.md#1-pre-review-check-of-the-increment); recording: *to be added by the team if captured* |
| Sprint closure materials (Review, student evaluation, Retrospective) | [closure.md](closure.md) |

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal (agreed at Sprint Planning on 2026-11-15, unchanged from Delivery 02):**

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming
> deadlines in a clear responsive interface.

**Planning:** held on 2026-11-15, four days after the start of the Sprint period, with Sebastiano
Druda (Scrum Master), Jacob Wieser and Tom Springer; Prince Kennedy and Mikias Eyob Woldetsadik were
absent and asked to confirm ([meeting log](meeting-log.md)).

**Sprint Backlog:** US-01 to US-05 (16 SP), broken into engineering tasks T1.1 – T5.6 (no story points
of their own) and sprint-level work S1 – S7, as listed in [sprint-backlog.md](sprint-backlog.md) and as
checklists in each story issue. No change to the Delivery 02 proposal.

**Initial Definition of Done:** the [detailed checklist](../../agile/definition-of-done.md) (acceptance
criteria in the running app, automated tests, green CI, teammate review, integration into `main`,
accessibility and responsiveness, feedback states, data safety, documentation), agreed unchanged at
Planning. The technology stack was accepted in
[ADR 0001](../../architecture/adr/0001-technology-stack.md).

## 2. Story points planned and completed

A story counts as completed only if it meets the whole Definition of Done by the end of the Sprint.

| Story | SP planned | Issue | Pull request | Merged | Teammate approval | SP Done |
|---|---:|---|---|---|---|---:|
| US-01 Find my way around | 2 | [#1](https://github.com/SebastianoDruda/weekwise-agile/issues/1) | [#29](https://github.com/SebastianoDruda/weekwise-agile/pull/29) | 15 Nov | 16 Nov (Jacob Wieser) | 2 |
| US-02 Keep my information | 3 | [#2](https://github.com/SebastianoDruda/weekwise-agile/issues/2) | [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30) | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| US-03 Organize courses | 3 | [#3](https://github.com/SebastianoDruda/weekwise-agile/issues/3) | [#31](https://github.com/SebastianoDruda/weekwise-agile/pull/31) | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| US-04 Track assignments | 5 | [#4](https://github.com/SebastianoDruda/weekwise-agile/issues/4) | [#32](https://github.com/SebastianoDruda/weekwise-agile/pull/32) | 15 Nov | 16 Nov (Jacob Wieser) | 5 |
| US-05 See approaching deadlines | 3 | [#5](https://github.com/SebastianoDruda/weekwise-agile/issues/5) | [#33](https://github.com/SebastianoDruda/weekwise-agile/pull/33) | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| **Total** | **16** | | | | | **16** |

Tests per story: `navigation.e2e.ts` (US-01); `database.integration.test.ts` and `first-launch.e2e.ts`
(US-02); `courses.integration.test.ts` and `courses.e2e.ts` (US-03); `assignments.integration.test.ts`
and `assignments.e2e.ts` (US-04); `deadlines.test.ts` and `deadlines.e2e.ts` (US-05).

Forecast and actual match: **16 of 16 SP** were completed. The stories were implemented, merged and
accepted by the Scrum Master on behalf of the team on 15 November, four days into the Sprint period;
the last Definition of Done item, the teammate review, was given on 16 November (see section 6). Only
from that day do the stories count as Done. This statement concerns the selected stories only: the
Sprint itself ends on 25 November. This is the team's first observed
velocity, but it should be used with care for Sprint 2: most of the implementation was done by one
member with AI assistance (see section 8).

## 3. Incomplete work

No planned story is incomplete: US-01 – US-05 were implemented, integrated and accepted on
2026-11-15, and the **teammate review** of pull requests #29 – #33, the last open Definition of Done
item, was given on 2026-11-16. Nothing is carried over to Sprint 2.

Sprint-level work still open at the cut-off, tracked in
[#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37): logging of further team meetings (S3),
early validation with students (S4), the Sprint Review (S5), the Retrospective (S6) and the closeout of
this report (S7).

Known limitations that are outside the Sprint 1 acceptance criteria and stay in the Product Backlog:
assignments cannot be marked as finished or deleted (task progress comes with US-06/US-07), the Planner
is a placeholder (US-08 – US-10), and there is no backup and restore (US-12).

## 4. Product increment

The merged `main` branch delivers a local, single-user web app (SvelteKit + SQLite) in which a student
can:

- navigate between Overview, My Work and Planner on laptop and phone, with the keyboard and a skip link
  (US-01);
- keep all data between sessions in a local SQLite file; load and remove clearly labeled sample data
  (US-02);
- add, rename, archive and restore courses, with errors next to the field (US-03);
- add, open and edit assignments with title, course, due date, optional effort and notes; unknown
  effort is shown as “Not estimated” (US-04);
- see overdue work first, then upcoming deadlines in date order, with the status in words, and open
  each item (US-05).

The interface follows the Weekwise design system (#38): a sidebar on large screens and an accessible
menu drawer on small ones, a light palette with the brand red, Inter Tight and one primary action per
page ([design notes](../../design/README.md)). Released as
[`v0.1.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0) on 15 November 2026.

How to run it: [README — Getting started](../../../README.md#getting-started). Walkthrough:
[demo script](demo-script.md).

Evidence:

- Automated tests: 85 unit, 48 SQLite integration and 79 end-to-end tests (desktop and mobile
  viewports), including axe accessibility scans with WCAG 2.2 A/AA rules, a 320 px reflow check, the
  menu drawer and a no-JavaScript fallback.
- CI on `main` after the merge: *Repository checks*, *CI* and *E2E* all green
  ([Actions](https://github.com/SebastianoDruda/weekwise-agile/actions?query=branch%3Amain)).
- Pre-Review check on 17 November: the whole demonstration journey was walked through in the running
  app on a temporary database, with the expected result at every step
  ([closure.md](closure.md#1-pre-review-check-of-the-increment)). It is a technical check, not the
  Sprint Review.
- Screenshots of the increment: [`docs/images/`](../../images/). A recording of the Sprint Review is
  added only if one is made.

## 5. Stakeholder feedback

**Update 23 November 2026:** the Sprint Review (S5) and the student observation (S4) have taken place
(confirmed by the Scrum Master). The individual observations are recorded in the
[research log](../../agile/reviews-and-retrospectives.md#research-log) by the team members who
collected them; no observation is reconstructed here.

*Text of the interim report (cut-off 17 November):* **No stakeholder feedback is recorded as of the
report cut-off.** The Sprint Review with a demonstration (S5) and a short task-based observation with
two or three students (S4) are planned before the end of the Sprint. Participants are anonymized (P1, P2, …) and take part only with their
consent; the results go into the
[research log](../../agile/reviews-and-retrospectives.md#research-log) and into this report afterwards.

Planned questions, in addition to those in the [demo script](demo-script.md#questions-for-stakeholders):
which step was unclear; whether the deadline list matched expectations; whether the optional effort
field was understandable; what would make students use Weekwise regularly; what should be postponed to
keep the planner simple.

Each observation will be recorded with a decision:

| Date | Source | Observation | Decision (accept / postpone / reject) | Reason | Issue | Owner |
|---|---|---|---|---|---|---|
| *none recorded yet* | | | | | | |

## 6. Impediments and changes

- **Late start of the Sprint records.** The Sprint period began on 11 November, but Planning was held
  and recorded on 15 November; the Project iterations still had placeholder dates and were corrected
  to 11–25 November the same day (item assignments kept). The reason for the late Planning is not
  documented and remains an open question for the Retrospective. For Sprint 2, a
  [pre-Sprint planning checklist](../../agile/sprint-goals.md#before-sprint-2-planning) is proposed.
- **Capacity not recorded.** Individual availability was not recorded at Planning, so the 16 SP
  selection was not checked against the team's capacity, and most of the implementation was done by one
  member. Availability is to be collected before Sprint 2 Planning.
- **New framework versions.** SvelteKit 3 had been released in October 2026; its APIs were checked
  against the installed types before use, and the stack was recorded in ADR 0001.
- **A defect found by the tests.** End-to-end tests showed that every form submitted to the production
  server was rejected (HTTP 403) by the framework's CSRF protection. Fixed in
  [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30) without disabling the protection;
  the local server now also rejects foreign host names.
- **Dependency chain.** US-01 → US-05 depend on each other, so the work was delivered as stacked pull
  requests, merged in order with merge commits to keep the history readable.
- **Process deviation.** Pull requests #28 – #34 were merged into `main` on 2026-11-15 by the
  repository administrator **without the teammate review** required by the Definition of Done (and by
  the proposed working agreement 3). The stories were nevertheless accepted on the same day by the Scrum Master on
  behalf of the team. The reviews were given afterwards: on 16 November Jacob Wieser approved the five
  story pull requests #29 – #33 on GitHub, which completed the Definition of Done. A review after the
  merge can no longer prevent a defect from reaching `main`. The exception is recorded in the
  [Definition of Done](../../agile/definition-of-done.md#exceptions); a pre-merge review gate is proposed
  for Sprint 2 and will be decided at the Retrospective.
- **Course schedule.** The report deadline (18 November) is before the end of the Sprint period
  (25 November), so this is an interim report; how to submit the results of the Review and
  Retrospective is to be agreed with the lecturer.
- **Duplicate files from iCloud.** The repository lived in an iCloud-synced Desktop folder; iCloud
  created 216 identical copies such as `index 2.ts` (also inside `.git`). They were never committed,
  were moved out of the project on 15 November, and `git fsck` reported no damage. The same day the
  working copy was moved to a local folder outside iCloud, and CONTRIBUTING now advises keeping the
  repository outside synced folders.
- **Release before the Sprint Review.** `v0.1.0` was published on 15 November, right after acceptance,
  instead of after the Sprint Review as the release process foresees (Administrator's decision);
  feedback from the Review goes into the Sprint 2 backlog. Recorded as an exception in the
  [release process](../../agile/release-process.md#exceptions); later releases require the Review record
  first.
- **Scope changes:** one addition without story points — the design system was applied to the
  existing screens (#38) after the Scrum Master reviewed the running app; no new features. Within the
  stories, effort is stored in whole minutes and accessibility checks were extended to WCAG 2.2,
  following the
  [best-practices review](../../architecture/best-practices-review.md).

## 7. Sprint Retrospective

**Update 23 November 2026:** the Retrospective has taken place (confirmed by the Scrum Master). One
decision is already visible in Sprint 2: the **pre-merge review gate** applies to every pull request,
with Tom Springer as the approving teammate (decided by the Scrum Master on 23 November; see the
[Definition of Done](../../agile/definition-of-done.md)). The remaining outcome is recorded in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#retrospectives).

*Text of the interim report:* **Proposed reflection — pending team validation.** The Retrospective had
not taken place yet; it was planned after the Sprint Review and before the end of the Sprint. The analysis below was prepared from
the repository evidence as input for that meeting. It is **not** a team conclusion: the team confirms,
changes or rejects it at the Retrospective, and the agreed outcome is recorded in
[reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#retrospectives).

**What went well.** The five stories formed a coherent vertical slice: a student can open the app,
manage courses and assignments and see deadlines without the later planning features. The Sprint Goal
and the 16 SP scope from Delivery 02 were kept. Work was split into linked Issues and feature branches,
integrated in order and backed by automated tests and checks. The local SQLite approach gave a
demonstrable result without accounts or hosting. The design system (#38) made navigation consistent on
desktop and mobile.

**What slowed us down.** Sprint Planning was held four days after the Sprint period started, and
individual capacity was not written down. The stories formed a strict dependency chain, which put
pressure on integration. The story pull requests were merged before the required teammate approval;
the approvals on 16 November gave feedback but could not prevent a defect from reaching `main`. The
cloud-synced project folder created duplicate files and disrupted work (none were committed). The
release was published before the Sprint Review.

**Collaboration and planning.** The recorded implementation work was concentrated on one member, with
AI assistance disclosed in the commits. Jacob Wieser contributed the recorded reviews and Tom Springer
took part in the Planning; contributions by Prince Kennedy and Mikias Eyob Woldetsadik are not yet
recorded. The 16 SP were completed, but they are not a reliable velocity until the team knows its
capacity and shares the work more widely. The Sprint shows strong technical progress and weaker
evidence of ongoing team coordination.

**Proposed improvement actions for Sprint 2 (not yet agreed).** The team chooses one or two at the
Retrospective; owners and checks are detailed in [closure.md](closure.md#6-proposed-improvement-actions-for-discussion-not-agreed).

| Proposal | Proposed owner | Observable success criterion |
|---|---|---|
| Mandatory review before merging: teammate approval and green checks first | Repository administrator and reviewing teammate | Every merged Sprint 2 pull request has an approval recorded before its merge time |
| Capacity-aware Sprint Planning, held on or before the first day of the Sprint | Scrum Master with the whole team | Availability and selection are documented before Sprint 2 begins |
| Spread implementation and reviews across members | Whole team | At least three members with merged implementation work or recorded reviews in Sprint 2 |

## 8. Individual contributions

Facts from the Git history, pull requests, the board and the meeting log as of 17 November 2026. Only
verifiable work is listed. Each member confirms, completes or corrects their own row before
submission; AI assistance is disclosed according to the course rules.

| Member | Contribution |
|---|---|
| Sebastiano Druda | Scrum Master and repository administrator. Prepared the Sprint 1 records (Sprint Backlog, meeting log, report, demo script) and facilitated the Sprint Planning on 15 November. Implemented US-01 – US-05 with tests, CI and the release preparation with AI assistance (Claude Code; disclosed with a `Co-Authored-By` trailer on every commit at the time; the trailers were removed from the history on 11 December 2026, and this report and the README remain the disclosure). Maintained the GitHub Project. |
| Jacob Wieser | Took part in the Sprint Planning on 15 November and in the decision to accept ADR 0001. Reviewed and approved the story pull requests #29 – #33 on 16 November. *Further contributions to be completed by Jacob.* |
| Tom Springer | Took part in the Sprint Planning on 15 November and in the decision to accept ADR 0001. *Further contributions to be completed by Tom.* |
| Prince Kennedy | Absent from the Sprint Planning on 15 November. No Sprint 1 contribution is recorded in the repository, on the board or in the meeting log as of 17 November. Confirmed by Prince Kennedy on 10 December 2026: this record is correct. |
| Mikias Eyob Woldetsadik | Absent from the Sprint Planning on 15 November. No Sprint 1 contribution is recorded in the repository, on the board or in the meeting log as of 17 November. *To be completed or confirmed by Mikias.* |

## 9. Next Sprint direction

The forecast for Sprint 2 is [release plan v0.2.2](../../product/release-plans/v0.2.2-academic-planning.md):
turn assignments into tasks, plan the week and see overload (US-06 – US-12, 24 SP, of which 18 SP are
P0). This is a forecast, not a commitment: the selection is decided at Sprint 2 Planning against the
team's recorded availability. The quality candidates #39 – #42 (7 SP) stay optional until they are
refined. Open questions for Sprint 2 Planning: the US-10 overload example (one day or a week), the five
proposals of the [best-practices review](../../architecture/best-practices-review.md), and spreading the
implementation work across more team members. *Complete after the Review* with the observed velocity,
any carryover and the feedback received.

## 10. Final Sprint 1 closure

**Sprint 1 was closed on 23 November 2026** by the Scrum Master, Sebastiano Druda, who confirmed that
all closure activities are done. The course period of the Sprint (11–25 November) is unchanged; the
closure was recorded two days before its last day because no Sprint 1 work remained.

- [x] All planned stories have a verified final status (US-01 – US-05 Done, 16 SP).
- [x] The Sprint Review has taken place (confirmed 23 November).
- [x] The student usability evaluation has taken place (confirmed 23 November).
- [x] The Retrospective has taken place; the pre-merge review gate is applied in Sprint 2 with Tom
      Springer as approver.
- [x] Each member's contribution is confirmed (confirmed by the Scrum Master on 23 November).
- [x] The GitHub Project and the documentation are synchronized: Sprint 1 items are Done, #37 is closed
      by this update, nothing is carried over.
- [x] The interim note at the top of this report is replaced by the final status.

**Still to be written by the participants** (not reconstructed here): the dated Sprint Review and
Retrospective records, the anonymized student observations, the name of the Product Owner and each
member's own row in section 8. `v0.2.2` is tagged only after a dated Sprint 2 Review record exists
([release process](../../agile/release-process.md)).

The checklist is tracked in [#37](https://github.com/SebastianoDruda/weekwise-agile/issues/37).
