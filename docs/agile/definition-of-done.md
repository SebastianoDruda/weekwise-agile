# Definition of Done

In one sentence, from Delivery 02: a story is Done when its acceptance criteria are met, the change works
in the running application, the relevant tests pass, the code is integrated, and the documentation that
needs it is updated.

## Checklist

The team agreed this checklist, unchanged, at Sprint 1 Planning on 15 November 2026. A User Story is Done
only when all of it is true:

- [ ] **Acceptance criteria** pass in the running application.
- [ ] **Automated tests** for the change exist and pass: unit and data integration tests, and end-to-end
      tests for the core journeys.
- [ ] **Required checks** pass on the pull request.
- [ ] **Review:** at least one teammate approved the pull request, and every comment is resolved.
- [ ] **Integration:** the change is in `main`, and `main` still builds and runs.
- [ ] **Accessibility and layout:** keyboard navigation and visible focus work, narrow screens work, and
      colour is never the only way information is shown.
- [ ] **Feedback states:** empty states, form errors and confirmations for destructive actions behave as
      specified.
- [ ] **Data safety:** saved data survives the change, with migrations and restart tested where relevant.
- [ ] **Documentation** (README, demo script, architecture notes) describes what actually works.

A merged pull request is not automatically Done. Unfinished work stays open and visible, and a story is
never "partly Done".

## Pre-merge review gate

From Sprint 2 on, nothing is merged into `main` without a teammate's approval and green checks. In
Sprint 2 the approving reviewer was Tom Springer (`tom-spri`), and the review was requested when the pull
request was opened. An approval that comes after the merge still counts as a review, but the merge itself
is recorded as an exception.

## How the review is checked

GitHub cannot enforce the gate on this repository (see the
[repository rules](backlog-management.md#repository-rules)), so it is checked by hand. Before merging, the
person merging confirms on the pull request page that:

1. a teammate other than the author has approved it,
2. every required check is green, and
3. no review comment is left open.

## Release gates

Each [release plan](../product/release-plans/) adds its own gates, such as a complete end-to-end demo.
The [release process](release-process.md) describes when a release is tagged.

## Exceptions

Every time the rules above were not followed, it is written down here. The rules are never relaxed
afterwards to make past work look compliant. All the pull requests marked *docs only* changed
documentation and nothing else.

| Date | What | What happened | Follow-up |
|---|---|---|---|
| 15 – 16 Nov 2026 | US-01 – US-05 (PRs #29 – #33) | Merged on 15 November before any approval. Jacob Wieser approved all five on 16 November. | The stories count as Done from 16 November. Discussed at the Sprint 1 Retrospective. |
| 23 Nov – 1 Dec 2026 | Sprint 2 PRs #56 – #65 | GitHub Actions was suspended because the free monthly minutes were used up, so the required checks could not run on GitHub. | The Scrum Master decided (23 November) to run the same checks locally before each merge and attach the output to the pull request; Tom Springer's approval was still required. Closed on 1 December, when all checks passed on GitHub on `main` (`7fdce0f5`). |
| 24 Nov 2026 | PRs #67 (UI clarity), #68 (repository structure), #69 (README), no story points | Merged without approval, at the Scrum Master's decision, after the story pull requests had been approved. | Discussed at the Sprint 2 Retrospective; Tom Springer can still review them. The story pull requests kept the gate. |
| 1 Dec 2026 | PR #72 (Sprint 2 alignment and `v0.2.2` release notes), docs only | Merged without approval at the Scrum Master's decision, to publish `v0.2.2` before the Delivery 04 deadline. Checks green. | Also in the [release process](release-process.md#exceptions); Tom Springer can review later. |
| 1 Dec 2026 | Commits `d5ed3f6` – `7fdce0f` (Sprint 2 report drafts) | Pushed by Tom Springer directly to `main`, without a pull request or review (21:21 – 21:57). The temporary drafts were removed in `7fdce0f`. | All Sprint 2 deliverables were checked again on `7fdce0f5`. |
| 3 Dec 2026 | PRs #73 (Sprint dates) and #81 (`v1.0.0` release notes), docs only | Merged without approval at the Scrum Master's decision, to publish `v1.0.0`. Checks green. | Also in the [release process](release-process.md#exceptions); Tom Springer can review later. |
| 4 Dec 2026 | Commit `d063889` (README for `v1.0.0`) | Pushed by Sebastiano Druda directly to `main` after tagging `v1.0.0`. Checks green. | The remaining README gaps were fixed in the Sprint 3 cleanup pull request. |
| 8 Dec 2026 | PRs #96 (`US-17` session records), docs only, and #97 (`US-17` refinements) | Merged without approval at Sebastiano Druda's decision, in the evening after the Sprint 3 Review. Checks green; full local test run recorded in #97. | Tom Springer can review both later. The Review had confirmed the `Tune` decision that #97 implements. |
| 8 Dec 2026 | PR #98 (optional dark mode) and the `v1.0.1` release pull request | Merged without approval at Sebastiano Druda's decision, after the Sprint 3 Review. Checks green. | Also in the [release process](release-process.md#exceptions). |
| 8 Dec 2026 | PRs #100 (license) and #101 (Sprint 3 Retrospective record), docs only | Merged without approval at Sebastiano Druda's decision. Checks green. | The license was chosen after the Review, so the team can still object to it. The first Sprint 3 Retrospective action (no more exceptions) targets this pattern. |
| 8 Dec 2026 | PRs #102 (exception rows) and #103 (Sprint 3 Review record, `v1.0.1` timing), docs only | Merged without approval at Sebastiano Druda's decision (23:23 and 23:51). Checks green. | Tom Springer can review later. |
| 9 Dec 2026 | PR #104 (Product Owner name, `P3` moderator, wording), docs only | Merged without approval at Sebastiano Druda's decision. Checks green. | Tom Springer can review later. |
| 11 Dec 2026 | PRs #111 (README and screenshots) and #112 (its exception row), docs only | Merged without approval at Sebastiano Druda's decision. Checks green. | Tom Springer can review later. |
| 11 Dec 2026 | PR #113 (README architecture section), docs only | Merged without approval at Sebastiano Druda's decision. Checks green. | Tom Springer can review later. |
| 11 Dec 2026 | History of `main` and the tags `v0.1.0`, `v0.2.2`, `v1.0.0`, `v1.0.1` | Rewritten and force-pushed at Sebastiano Druda's decision, to remove the AI `Co-Authored-By` trailer from 130 commits (9 – 23 November). Authors, dates, file contents and the teammates' co-author trailers did not change, but every commit hash did, and the four tags were moved. The commit that updates the cited hashes was pushed directly to `main`. | Also in the [release process](release-process.md#exceptions) and the README (*AI assistance*). The hashes in the documentation were updated; Sebastiano Druda keeps a backup of the old history. Teammates re-clone or reset their `main` to `origin/main`. |
| 12 Dec 2026 | PR #115 (editorial revision of `docs/agile/`), docs only | Merged without approval at Sebastiano Druda's decision. Checks green. | Tom Springer can review later. |

## Change log

| Date | Change | Decided at |
|---|---|---|
| 9 Nov 2026 | Checklist proposed from the `v0.1.0` release plan. | — |
| 15 Nov 2026 | Checklist agreed unchanged. | Sprint 1 Planning |
| 23 Nov 2026 | Pre-merge review gate made explicit; Tom Springer approves every Sprint 2 pull request. | Sprint 1 Retrospective action, decided by the Scrum Master |
