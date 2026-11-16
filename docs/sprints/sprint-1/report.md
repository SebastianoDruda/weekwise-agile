# Sprint 1 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)  

**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 3 — Sprint 1 · **Sprint period:** 11–25 November 2026 · **Deadline:** 18 November 2026, 23:55
**Release:** `v0.1.0 — Usable Foundation`

> **Status of this report: 16 November 2026.** Sections 1, 4, 6 and the factual parts of 2, 3, 8 and 9
> reflect the repository and the Planning record. Sections 5 and 7, the final Done status in section 2
> and each member's own contribution in section 8 are completed by the team after the Sprint Review.
> Do not invent meetings, feedback, numbers or contributions. Delete this note before submitting.

## Links

| What | Link |
|---|---|
| Task board (GitHub Project, view *03 Sprint Board*) | <https://github.com/users/SebastianoDruda/projects/4> |
| Sprint 1 items and their final status (view *07 Sprint 1 Results*) | <https://github.com/users/SebastianoDruda/projects/4/views/7> |
| Source-code repository | <https://github.com/SebastianoDruda/weekwise-agile> |
| Sprint Backlog and task breakdown | [sprint-backlog.md](sprint-backlog.md) |
| Meeting log | [meeting-log.md](meeting-log.md) |
| Pull requests of the Sprint | <https://github.com/SebastianoDruda/weekwise-agile/pulls?q=is%3Apr+milestone%3A%22v0.1.0+%E2%80%94+Usable+Foundation%22> |
| Definition of Done | [definition-of-done.md](../../agile/definition-of-done.md) |
| Demonstration | [demo-script.md](demo-script.md); recording: *to be added by the team* |

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal (agreed at Sprint Planning on 2026-11-15, unchanged from Delivery 02):**

> Students can open Weekwise, create courses and assignments, and reliably find their upcoming
> deadlines in a clear responsive interface.

**Planning:** held on 2026-11-15 with Sebastiano Druda (Scrum Master), Jacob Wieser and Tom Springer;
Prince Kennedy and Mikias Eyob Woldetsadik were absent and asked to confirm
([meeting log](meeting-log.md)).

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

| Story | SP planned | Status on 2026-11-16 | SP completed | Evidence |
|---|---:|---|---:|---|
| US-01 Find my way around | 2 | Done: accepted 15 Nov (merged, CI green); teammate approval 16 Nov | 2 | [#29](https://github.com/SebastianoDruda/weekwise-agile/pull/29), `tests/e2e/navigation.e2e.ts` |
| US-02 Keep my information | 3 | Done: accepted 15 Nov (merged, CI green); teammate approval 16 Nov | 3 | [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30), `database.integration.test.ts`, `tests/e2e/first-launch.e2e.ts` |
| US-03 Organize courses | 3 | Done: accepted 15 Nov (merged, CI green); teammate approval 16 Nov | 3 | [#31](https://github.com/SebastianoDruda/weekwise-agile/pull/31), `courses.integration.test.ts`, `tests/e2e/courses.e2e.ts` |
| US-04 Track assignments | 5 | Done: accepted 15 Nov (merged, CI green); teammate approval 16 Nov | 5 | [#32](https://github.com/SebastianoDruda/weekwise-agile/pull/32), `assignments.integration.test.ts`, `tests/e2e/assignments.e2e.ts` |
| US-05 See approaching deadlines | 3 | Done: accepted 15 Nov (merged, CI green); teammate approval 16 Nov | 3 | [#33](https://github.com/SebastianoDruda/weekwise-agile/pull/33), `deadlines.test.ts`, `tests/e2e/deadlines.e2e.ts` |
| **Total** | **16** | All five Done | **16** | |

Forecast and actual match: **16 of 16 SP** were completed. The stories were implemented, merged and
accepted by the Scrum Master on behalf of the team on 15 November, four days into the Sprint period;
the last Definition of Done item, the teammate review, was given on 16 November (see section 6). Only
from that day do the stories count as Done. This is the team's first observed
velocity, but it should be used with care for Sprint 2: most of the implementation was done by one
member with AI assistance (see section 8).

## 3. Incomplete work

No planned story is incomplete: US-01 – US-05 were implemented, integrated and accepted on
2026-11-15, and the **teammate review** of pull requests #29 – #33, the last open Definition of Done
item, was given on 2026-11-16. Nothing is carried over to Sprint 2.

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
- Demo recording or screenshots: *to be added by the team.*

## 5. Stakeholder feedback

*To be completed by the team.* Who gave feedback (anonymized, e.g. P1–P3, or "course lecturer"), when,
how (demo, observation, interview), and what they said. Link the entries in the
[research log](../../agile/reviews-and-retrospectives.md#research-log).

| Feedback | Decision (accept / postpone / reject) | Reason | Backlog change (Issue) |
|---|---|---|---|
| *…* | *…* | *…* | *…* |

## 6. Impediments and changes

- **Late start of the Sprint records.** The Sprint period began on 11 November, but Planning was held
  and recorded on 15 November; the Project iterations still had placeholder dates and were corrected
  to 11–25 November the same day (item assignments kept).
- **New framework versions.** SvelteKit 3 had been released in October 2026; its APIs were checked
  against the installed types before use, and the stack was recorded in ADR 0001.
- **A defect found by the tests.** End-to-end tests showed that every form submitted to the production
  server was rejected (HTTP 403) by the framework's CSRF protection. Fixed in
  [#30](https://github.com/SebastianoDruda/weekwise-agile/pull/30) without disabling the protection;
  the local server now also rejects foreign host names.
- **Dependency chain.** US-01 → US-05 depend on each other, so the work was delivered as stacked pull
  requests, merged in order with merge commits to keep the history readable.
- **Process deviation.** Pull requests #28 – #34 were merged into `main` on 2026-11-15 by the
  repository administrator **without the teammate review** required by working agreement 3 and the
  Definition of Done. The stories were nevertheless accepted on the same day by the Scrum Master on
  behalf of the team. The reviews were given afterwards: on 16 November Jacob Wieser approved the five
  story pull requests #29 – #33 on GitHub, which completed the Definition of Done. A review after the
  merge can no longer prevent a defect from reaching `main`. *Discuss in the Retrospective* (for
  example: no merge before a teammate approval in Sprint 2).
- **Course schedule.** The report deadline (18 November) is before the end of the Sprint period
  (25 November); to be clarified with the lecturer.
- **Duplicate files from iCloud.** The repository lived in an iCloud-synced Desktop folder; iCloud
  created 216 identical copies such as `index 2.ts` (also inside `.git`). They were never committed,
  were moved out of the project on 15 November, and `git fsck` reported no damage. The same day the
  working copy was moved to a local folder outside iCloud, and CONTRIBUTING now advises keeping the
  repository outside synced folders.
- **Release before the Sprint Review.** `v0.1.0` was published on 15 November, right after acceptance,
  instead of after the Sprint Review as the release process foresees (Administrator's decision);
  feedback from the Review goes into the Sprint 2 backlog.
- **Scope changes:** one addition without story points — the design system was applied to the
  existing screens (#38) after the Scrum Master reviewed the running app; no new features. Within the stories, effort is stored in whole minutes and accessibility
  checks were extended to WCAG 2.2, following the
  [best-practices review](../../architecture/best-practices-review.md).

## 7. Sprint Retrospective

*To be completed by the team after the Sprint Review.* Summarize the
[Retrospective record](../../agile/reviews-and-retrospectives.md#retrospectives):

- What went well: *…*
- Difficulties and impediments: *…*
- How effectively the team collaborated: *…*
- Was Sprint Planning realistic? *…*
- Improvement action(s) for Sprint 2, each with an owner: *…*

## 8. Individual contributions

Facts from the Git history, pull requests, the board and the Planning record as of 2026-11-15. Each
member completes or corrects their own row; disclose AI assistance according to the course rules.

| Member | Contribution |
|---|---|
| Sebastiano Druda | Scrum Master and repository administrator. Prepared the Sprint 1 records (Sprint Backlog, meeting log, report, demo script) and facilitated the Sprint Planning on 15 November. Implemented US-01 – US-05 with tests, CI and the release preparation with AI assistance (Claude Code; disclosed with a `Co-Authored-By` trailer on every commit). Maintained the GitHub Project. |
| Jacob Wieser | Took part in the Sprint Planning on 15 November and in the decision to accept ADR 0001. Reviewed and approved the story pull requests #29 – #33 on 16 November. *Further contributions to be completed by Jacob.* |
| Tom Springer | Took part in the Sprint Planning on 15 November and in the decision to accept ADR 0001. *Further contributions to be completed by Tom.* |
| Prince Kennedy | *To be completed by Prince.* |
| Mikias Eyob Woldetsadik | *To be completed by Mikias.* |

## 9. Next Sprint direction

The forecast for Sprint 2 is [release plan v0.2.2](../../plans/02_Weekwise_v0.2.2_Academic_Planning.md):
turn assignments into tasks, plan the week and see overload (US-06 – US-12, 24 SP, of which 18 SP are
P0). Open questions for Sprint 2 Planning: the US-10 overload example (one day or a week), the five
proposals of the [best-practices review](../../architecture/best-practices-review.md), and spreading the
implementation work across more team members. *Complete after the Review* with the observed velocity,
any carryover and the feedback received.
