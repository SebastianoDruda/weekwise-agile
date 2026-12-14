# Sprint 1 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 3 — Sprint 1 · **Period:** 11 – 18 November 2026 · **Deadline:** 18 November 2026, 23:55
**Release:** `v0.1.0 — Usable Foundation`

This is the repository version of the Sprint 1 report. It uses the same ten sections as the Sprint 2 and
Sprint 3 reports. The report was first written for the interim submission (cut-off 17 November) and then
completed when the Sprint was closed on 23 November.

At the time, the Sprint was recorded as running until 25 November. The course period is 11 – 18 November;
the board and the milestone were corrected on 2 December 2026. The Review, the Retrospective and the
closure therefore took place after the Sprint period, during Sprint 2.

**Main records:** [Sprint Backlog](sprint-backlog.md) · [meeting log](meeting-log.md) ·
[demo script](demo-script.md) · [closure](closure.md) ·
[Reviews and Retrospectives](../../agile/reviews-and-retrospectives.md) · the task board on the GitHub
Project · release [`v0.1.0`](../../releases/v0.1.0.md).

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal** (agreed at Sprint Planning on 15 November, unchanged from Delivery 02):

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in
> a clear responsive interface.

The Planning took place on 15 November, four days after the Sprint started, with Sebastiano Druda (Scrum
Master), Jacob Wieser and Tom Springer. Prince Kennedy and Mikias Eyob Woldetsadik were absent and were asked
to confirm the outcome.

The Sprint Backlog was US-01 to US-05 (16 SP), split into engineering tasks T1.1 – T5.6 and Sprint-level work
S1 – S7, with no change from Delivery 02. The team agreed the [Definition of Done](../../agile/definition-of-done.md)
checklist and accepted the technology stack in [ADR 0001](../../architecture/adr/0001-technology-stack.md).

## 2. Planned versus completed work

A story counts only when it meets the whole Definition of Done.

| Story | Planned | Pull request | Merged | Approved | Done |
|---|---:|---|---|---|---:|
| US-01 Find my way around | 2 | #29 | 15 Nov | 16 Nov (Jacob Wieser) | 2 |
| US-02 Keep my information | 3 | #30 | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| US-03 Organize courses | 3 | #31 | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| US-04 Track assignments | 5 | #32 | 15 Nov | 16 Nov (Jacob Wieser) | 5 |
| US-05 See approaching deadlines | 3 | #33 | 15 Nov | 16 Nov (Jacob Wieser) | 3 |
| **Total** | **16** | | | | **16** |

**16 of 16 SP** were completed and nothing was carried over. The stories were merged and accepted by the
Scrum Master on 15 November. The last Definition of Done item, the teammate review, came on 16 November, so
the stories count as Done from that day (see section 5). This is the team's first velocity, but it should be
used with care: most of the implementation was done by one member with AI assistance (section 8).

Tests per story: `navigation.e2e.ts` (US-01); `database.integration.test.ts` and `first-launch.e2e.ts`
(US-02); `courses.integration.test.ts` and `courses.e2e.ts` (US-03); `assignments.integration.test.ts` and
`assignments.e2e.ts` (US-04); `deadlines.test.ts` and `deadlines.e2e.ts` (US-05).

Known limitations outside the Sprint 1 stories, kept in the Product Backlog: assignments cannot be finished
or deleted yet (task progress comes with US-06 and US-07), the Planner is a placeholder (US-08 – US-10), and
there is no backup and restore (US-12).

## 3. Product increment

`main` now holds a local, single-user web app (SvelteKit and SQLite) in which a student can:

- move between Overview, My Work and Planner on a laptop or a phone, with the keyboard and a skip link
  (US-01);
- keep all data between sessions in a local SQLite file, and load or remove clearly labelled sample data
  (US-02);
- add, rename, archive and restore courses, with errors shown next to the field (US-03);
- add, open and edit assignments with title, course, due date, optional effort and notes; unknown effort is
  shown as "Not estimated" (US-04);
- see overdue work first, then upcoming deadlines by date, with the status in words, and open each item
  (US-05).

The interface follows the Weekwise design system (#38): a sidebar on large screens, a menu drawer on small
ones, a light palette with the brand red, the Inter Tight font and one main action per page
([design notes](../../design/README.md)). It was released as `v0.1.0` on 15 November 2026. How to run it:
[README](../../../README.md#getting-started).

**Evidence:**

- 85 unit, 48 SQLite integration and 79 end-to-end tests, on desktop and mobile sizes, including
  accessibility scans (WCAG 2.2 A/AA), a 320 px layout check, the menu drawer and a version without
  JavaScript.
- Repository checks, CI and E2E all green on `main` after the merge.
- A check of the whole demo on 17 November, on a temporary database, with the expected result at every step
  ([closure, section 1](closure.md#1-pre-review-check-of-the-increment)). This was a technical check, not the
  Sprint Review.
- Screenshots of that time: [docs/images/ on 15
  November](https://github.com/SebastianoDruda/weekwise-agile/tree/5cd4f13/docs/images) (the files in
  `docs/images/` now show the latest version).

## 4. Stakeholder feedback

The Sprint Review and a short observation with students took place before 23 November, as the Scrum Master
confirmed that day. The individual observations were never written into the repository, and none are
reconstructed here. The questions prepared for them are in the [demo script](demo-script.md#questions-for-stakeholders)
and in [closure, section 4](closure.md#4-student-usability-evaluation).

At the interim cut-off (17 November) no feedback had been collected yet; the Review and the student
observation were still planned.

## 5. Impediments and challenges

- **Late Planning.** The Sprint started on 11 November, but the Planning took place on 15 November. The
  board still had placeholder dates and was set to 11 – 25 November that day. The reason for the delay was
  not written down. A checklist was prepared so that Sprint 2 would not repeat it
  ([Before Sprint 2 Planning](../../agile/sprint-goals.md#before-sprint-2-planning)).
- **Capacity not recorded.** Member availability was not written down, so the 16 SP were not checked against
  the team's capacity, and most of the implementation was done by one member.
- **New framework version.** SvelteKit 3 came out in October 2026. Its APIs were checked against the
  installed types before use, and the stack was recorded in ADR 0001.
- **A defect found by the tests.** The end-to-end tests showed that the production server rejected every
  form (HTTP 403) because of the framework's CSRF protection. It was fixed in #30 without turning the
  protection off, and the local server now also rejects unknown host names.
- **A chain of stories.** US-01 to US-05 depend on each other, so they were delivered as stacked pull
  requests and merged in order.
- **Merged before review.** Pull requests #28 – #34 were merged into `main` on 15 November by the repository
  administrator without the teammate review the Definition of Done asks for. The stories were accepted the
  same day by the Scrum Master. Jacob Wieser approved the five story pull requests #29 – #33 on 16 November,
  which completed the Definition of Done. A review after the merge can no longer stop a defect from reaching
  `main`. This is recorded as an [exception](../../agile/definition-of-done.md#exceptions).
- **Release before the Review.** `v0.1.0` was published on 15 November, right after acceptance and before the
  Sprint Review, at the Administrator's decision. Feedback from the Review went into the Sprint 2 backlog.
  Recorded in the [release process](../../agile/release-process.md#exceptions).
- **Duplicate files from iCloud.** The repository was in a Desktop folder synced by iCloud, which created
  216 identical copies such as `index 2.ts`, also inside `.git`. None was committed. On 15 November they were
  moved out, `git fsck` found no damage, and the project moved to a local folder. The contributing guide now
  advises keeping the repository out of synced folders.
- **Course schedule.** The report deadline (18 November) came before the end of the Sprint as recorded then,
  so the first version of this report was an interim one.
- **Scope.** One product addition without story points: the design system applied to the existing screens
  (#38), after the Scrum Master looked at the running app. The Sprint 1 records (#37) were split from #27. No
  new features. Inside the stories, effort is stored in whole minutes and the accessibility checks use WCAG
  2.2, following the [best-practices review](../../architecture/best-practices-review.md).

## 6. Process improvement

Sprint 1 was the first Sprint, so there was no earlier action to follow up. Sections 5 and 7 describe what
the team changed for Sprint 2.

## 7. Sprint Retrospective

The Retrospective took place before 23 November, as the Scrum Master confirmed that day. One decision is
visible in Sprint 2: every pull request needs a teammate's approval before it is merged, with Tom Springer as
approver (decided by the Scrum Master on 23 November). The rest of the outcome was not written down
([record](../../agile/reviews-and-retrospectives.md#retrospectives)).

The reflection below was written for the interim report, from the repository evidence, as input for the
meeting. It is not a team conclusion.

**What went well.** The five stories formed one complete slice: a student can open the app, manage courses
and assignments, and see deadlines. The Sprint Goal and the 16 SP from Delivery 02 were kept. The work was
split into linked Issues and branches, merged in order and backed by tests and checks. Local SQLite gave a
working result without accounts or hosting. The design system (#38) made navigation consistent on desktop
and mobile.

**What slowed us down.** The Planning came four days late, and capacity was not written down. The chain of
stories put pressure on integration. The story pull requests were merged before approval; the approvals on
16 November gave feedback but could not stop a defect from reaching `main`. The iCloud folder created
duplicate files. The release came before the Review.

**Working together.** The recorded implementation was done mostly by one member, with AI assistance. Jacob
Wieser did the recorded reviews and Tom Springer took part in the Planning; no contributions by Prince
Kennedy and Mikias Eyob Woldetsadik were recorded. The 16 SP are not a reliable velocity until the team knows
its capacity and shares the work more widely.

**Proposed actions** (the team was to pick one or two; details in [closure, section 6](closure.md#6-improvement-actions)):

| Proposal | Owner | How we check it |
|---|---|---|
| Review before merging: approval and green checks first | Repository administrator and reviewer | Every Sprint 2 pull request has an approval earlier than its merge |
| Plan with capacity in mind, on or before the first day | Scrum Master and the whole team | Availability and selection written down before Sprint 2 |
| Share implementation and reviews | Whole team | At least three members with merged work or reviews in Sprint 2 |

## 8. Individual contributions

Facts from the Git history, pull requests, board and meeting log as of 17 November 2026. Only verifiable work
is listed. Each member confirms, completes or corrects their own row.

| Member | Contribution |
|---|---|
| Sebastiano Druda | Scrum Master and repository administrator. Prepared the Sprint 1 records (Sprint Backlog, meeting log, report, demo script) and led the Planning on 15 November. Implemented US-01 – US-05 with tests, CI and the release preparation, with AI assistance (Claude Code; disclosed with a `Co-Authored-By` trailer on every commit at the time; the trailers were removed from the history on 11 December 2026, and this report and the README remain the disclosure). Kept the GitHub Project up to date. |
| Jacob Wieser | Took part in the Planning on 15 November and in accepting ADR 0001. Reviewed and approved the story pull requests #29 – #33 on 16 November. Confirmed by Jacob Wieser on 13 December 2026: this record is correct. |
| Tom Springer | Took part in the Planning on 15 November and in accepting ADR 0001. Confirmed by Tom Springer on 13 December 2026: this record is correct. |
| Prince Kennedy | Absent from the Planning on 15 November. No Sprint 1 contribution is recorded in the repository, on the board or in the meeting log as of 17 November. Confirmed by Prince Kennedy on 10 December 2026: this record is correct. |
| Mikias Eyob Woldetsadik | Absent from the Planning on 15 November. No Sprint 1 contribution is recorded in the shared SvelteKit repository, on the board or in the meeting log as of 17 November. Separately from the shared repository, worked independently on a local proof of concept for US-01 – US-05 (intended as a proof of concept to explore the requirements) using React, FastAPI and SQLite (initial navigation and UI, course and assignment management, local data persistence, and implementing and testing assignment deadlines and their presentation); not committed or merged into the team repository for consistency. Confirmed by Mikias Eyob Woldetsadik on 14 December 2026 (#128). |

## 9. Next Sprint direction

The forecast for Sprint 2 is the [`v0.2.2` release plan](../../product/release-plans/v0.2.2-academic-planning.md):
break assignments into tasks, plan the week and see overload (US-06 – US-12, 24 SP, of which 18 SP are P0).
It is a forecast, not a commitment; the selection is made at the Sprint 2 Planning. The quality
items #39 – #42 (7 SP) stay optional until they are refined. Open questions for that Planning: the US-10 overload
example (one day or a week), the five proposals of the best-practices review, and sharing the implementation
across more members.

## 10. Acknowledgement of AI use

**Claude Code (Anthropic)** was used, through Sebastiano Druda, to implement US-01 – US-05 with their tests,
set up CI, prepare the release and run the check of the increment on 17 November. At the time every commit
carried a `Co-Authored-By` trailer; these were removed from the history on 11 December 2026, and this report
and the README are now the disclosure. Weekwise itself does not use any AI model. The team remains
responsible for the decisions, for accepting the work and for the accuracy of this report.
