# Definition of Done

## Baseline (Delivery 02)

> A story is Done when its acceptance criteria are met, the change works in the running application,
> relevant tests pass, the code is integrated, and any necessary documentation is updated.

## Detailed checklist (agreed at Sprint 1 Planning, 2026-11-15)

A User Story is **Done** only when **all** of the following are true:

- [ ] **Acceptance criteria** in the Issue pass, demonstrated in the actual running application.
- [ ] **Automated tests** relevant to the change exist and pass (unit, data integration and, for core
      journeys, end-to-end).
- [ ] **Required CI checks** pass on the pull request.
- [ ] **Reviewed:** at least one teammate reviewed and approved the pull request; comments are resolved.
- [ ] **Integrated** into `main`, and `main` still builds and runs.
- [ ] **Accessibility and responsiveness checked:** keyboard navigation and visible focus, narrow-screen
      layout, information not conveyed by color alone.
- [ ] **Feedback states checked:** empty states, form validation errors and destructive-action
      confirmations behave as specified.
- [ ] **Data safety:** existing saved data survives the change (migrations and restart tested where
      relevant).
- [ ] **Documentation updated** where needed (README, demo script, architecture notes), describing what
      actually works.

A pull request merged without all agreed conditions is **not** automatically Done. Unfinished work stays
open and visible; effort spent does not make a story partially Done.

## How the review is checked

Branch protection is not available for this private repository on the current GitHub plan (see
[repository rules](backlog-management.md#repository-rules)), so GitHub does not block a merge without
approval. The gate is checked by hand: before selecting **Merge pull request**, the person merging
confirms on the pull request page that

1. at least one teammate other than the author has **approved** the pull request,
2. every required check is green, and
3. no review comment is left unresolved.

An approval given after the merge still counts as the review of the change, but it does not undo the
deviation: such cases are recorded under [Exceptions](#exceptions).

## Exceptions

Deviations are recorded here as they happened. The criteria above are not weakened afterwards to make
past work look compliant.

| Date | Items | Deviation | Handling |
|---|---|---|---|
| 2026-11-15 / 16 | US-01 – US-05 (pull requests #29 – #33) | Merged on 15 November before any teammate approval; Jacob Wieser approved all five on 16 November. | The stories count as Done from 16 November. Topic for the Sprint 1 Retrospective. |
| 2026-11-23 – 2026-12-01 | Sprint 2 pull requests #56 – #65 | **Required CI checks could not run:** GitHub Actions was suspended for the account because the free monthly minutes were used up (no paid plan; the quota resets on 1 December). | Before each merge, the same commands as the CI workflows (CI, E2E, Repository checks) are run locally on the pull request's branch and their output is attached to the pull request as a comment. Tom Springer's approval is still required. After the reset, the workflows are re-run on `main`; any failure is fixed before new work is merged. Decided by the Scrum Master (2026-11-23). **Closed on 2026-12-01:** `CI`, `E2E` and `Repository checks` passed on GitHub on `main` (`7fdce0f5`). |
| 2026-11-24 | Pull requests #67 (UI clarity), #68 (repository structure) and #69 (README), no story points | **Merged without a teammate approval** (00:06 – 00:17 CET), at the Scrum Master's decision, after the story pull requests had been approved. The pre-merge review gate was not met for these three pull requests. | Recorded, not hidden: reviewed in the Sprint 2 Retrospective; Tom Springer can still review them after the fact. The story pull requests #56 – #65 kept the gate. |
| 2026-12-01 | Pull request #72 (Sprint 2 alignment and `v0.2.2` release notes, documentation only) | **Merged without a teammate approval** at the Scrum Master's explicit decision, to publish `v0.2.2` before the Delivery 04 deadline; review requested from Tom Springer, all hosted checks green. | Recorded here and in the [release process](release-process.md#exceptions); Tom Springer can review after the fact. |
| 2026-12-01 | Direct commits `d5ed3f6` – `7fdce0f` (Sprint 2 LaTeX/text draft additions and removal) | **Pushed directly to `main` without a pull request or review** by Tom Springer (`21:21`–`21:57` CET); temporary draft files were removed in `7fdce0f`. | Recorded transparently; all Sprint 2 deliverables remained verified on `7fdce0f5`. |
| 2026-12-03 | Pull request #73 (corrected Sprint dates, documentation only) and pull request #81 (`v1.0.0` release notes) | **Merged without a teammate approval** at the Scrum Master's decision, to publish `v1.0.0`; all checks green. | Recorded here and in the [release process](release-process.md#exceptions); Tom Springer can review after the fact. |
| 2026-12-04 | Direct commit `d063889` (`README.md` update for `v1.0.0`) | **Pushed directly to `main` without a pull request or review** by Sebastiano Druda after tagging `v1.0.0`; all hosted checks green. | Recorded transparently; remaining README gaps resolved in the Sprint 3 cleanup PR. |
| 2026-12-08 | Pull request #96 (`US-17` experiment records `P1`–`P3`, documentation only) and pull request #97 (`US-17` refinements from the Learning Card) | **Merged without a teammate approval** at Sebastiano Druda's decision, after the Sprint 3 Review of the same day (merged 21:18 and 21:29); all hosted checks green, full local verification (unit, integration, E2E with axe) recorded in #97. | Recorded here; Tom Springer can review both after the fact. The Sprint 3 Review (14:00 – 15:00) confirmed the `Tune` decision; the refinements were merged after it. |
| 2026-12-08 | Pull request #98 (optional dark mode) and the `v1.0.1` release pull request | **Merged without a teammate approval** at Sebastiano Druda's decision, after the Sprint 3 Review of the same day; all hosted checks green. | Recorded here and in the [release process exceptions](release-process.md#exceptions). |
| 2026-12-08 | Pull request #100 (repository license, PolyForm Noncommercial 1.0.0) and pull request #101 (Sprint 3 Retrospective record), documentation only | **Merged without a teammate approval** at Sebastiano Druda's decision; all hosted checks green. | Recorded here; the license was chosen after the Sprint 3 Review, so the team can still object to it. The Retrospective's first action (zero exceptions on `main`) addresses this pattern. |
| 2026-12-08 | Pull request #102 (these exception rows) and pull request #103 (Sprint 3 Review record and `v1.0.1` timing correction), documentation only | **Merged without a teammate approval** at Sebastiano Druda's decision (23:23 and 23:51 CET); all hosted checks green. | Recorded here; Tom Springer can review after the fact. |
| 2026-12-09 | Pull request #104 (Product Owner name, `P3` moderator, wording after the Review), documentation only | **Merged without a teammate approval** at Sebastiano Druda's decision; all hosted checks green. | Recorded here; Tom Springer can review after the fact. |
| 2026-12-11 | Pull request #111 (README brought up to date with `main`, refreshed screenshots) and pull request #112 (this exception row), documentation only | **Merged without a teammate approval** at Sebastiano Druda's decision; all hosted checks green. | Recorded here; Tom Springer can review after the fact. |
| 2026-12-11 | Pull request #113 (README: tech stack, layers, code structure, database structure, request flow), documentation only | **Merged without a teammate approval** at Sebastiano Druda's decision; all hosted checks green. | Recorded here, in the same pull request; Tom Springer can review after the fact. |
| 2026-12-11 | History of `main` and the tags `v0.1.0`, `v0.2.2`, `v1.0.0`, `v1.0.1` | **Rewritten and force-pushed** at Sebastiano Druda's decision, to remove the AI `Co-Authored-By` trailer from 130 commits (9 – 23 November). Authors, dates, file contents and the teammates' co-author trailers are unchanged; every commit hash changed and the four tags were moved to the rewritten commits. The follow-up commit that updates the cited hashes was pushed directly to `main` without a pull request. | Recorded here, in the [release process exceptions](release-process.md#exceptions) and in the README section *AI assistance*. Commit hashes cited in the documentation were updated to the new history; Sebastiano Druda keeps a bundle of the previous history. Teammates re-clone the repository or reset their `main` to `origin/main`. |

## Pre-merge review gate (from Sprint 2)

**No merge into `main` without a teammate's approval and green required checks.** In Sprint 2 the
approving teammate for every pull request is **Tom Springer (`tom-spri`)**; the review request is sent
when the pull request is opened. A story is Done only after its pull request has been approved and then
merged; an approval after the merge is an exception and is recorded above.

## Release-level additions

Each release plan in [docs/product/release-plans/](../product/release-plans/) adds release-specific gates (for example a complete
end-to-end demo journey). A release is tagged only after the Sprint Review accepts the increment, see
[release process](release-process.md).

## Change log

| Date | Change | Decided in |
|---|---|---|
| 2026-11-09 | Detailed checklist proposed from the v0.1.0 release plan; awaiting team confirmation. | — |
| 2026-11-15 | Detailed checklist agreed unchanged as the initial Definition of Done. | Sprint 1 Planning |
| 2026-11-23 | Pre-merge review gate made explicit; Tom Springer approves every Sprint 2 pull request. | Sprint 1 Retrospective action, decided by the Scrum Master (2026-11-23) |
