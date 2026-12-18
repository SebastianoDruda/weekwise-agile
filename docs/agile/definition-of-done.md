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
afterwards to make past work look compliant.

**Merged before the approval (15 – 16 November 2026).** The story pull requests #29 – #33 (US-01 – US-05)
were merged on 15 November; Jacob Wieser approved them on 16 November, so the stories count as Done from
that day.

**Checks run locally instead of on GitHub (23 November – 1 December 2026).** GitHub Actions was suspended
when the free monthly minutes ran out, so for the Sprint 2 pull requests #56 – #65 the same checks were
run locally and their output attached to each pull request, as the Scrum Master decided. Tom Springer
still approved each one. Closed on 1 December, when all checks passed on GitHub on `main` (`7fdce0f`).

**Checks run locally again (13 – 18 December 2026).** GitHub stopped starting jobs because of the account's
billing. For the documentation pull requests #129 and #132 the repository checks (Markdown lint, relative
links, YAML) were run locally and their output attached to each pull request; for the documentation pull
requests #133 – #136, `git diff`, LF line endings and whitespace were checked locally (no `node_modules`
installed; relative links and heading anchors were also verified for #134 – #136, and cited commit hashes
for #134). On 14 December the repository checks were run again locally on `main` at `39a0aa5` (after #136):
Markdown lint found two lines that began with `#` and were read as headings, fixed in #137, whose checks then
passed. The application code did not change, and Jacob Wieser ran the full test suite on Windows on
`9fcfc47` (#127). Closed on 18 December, when all checks passed on GitHub on `main` (`59bb6c6`, and
`18422e8` after #138) while the repository was public for a short time.

**Merged without a teammate approval.** All of these had their checks green on GitHub from #72 to #125
and for #138 (for #129, #132 and #133 – #137, see the local-checks exception above). Most are
documentation only; the others are #67 (interface layout), #68 (code organisation), #90 – #92 (lifecycle
fixes, and a pull request merged too early and then reverted), #97 (`US-17` refinements), #98 (optional
dark mode), #99 (version number), #100 (license and `package.json`), #109 (keyboard order of the task
rows) and #125 (workflow comments). A teammate other than the author can still review any of them.

- 24 November: #67 – #69, at the Scrum Master's decision, after the story pull requests were approved.
- 1 December: #72, to publish `v0.2.2` before the Delivery 04 deadline.
- 3 December: #73 and #81, to publish `v1.0.0`.
- 7 December: #90 – #92, merged by Tom Springer. #90 had comments from Jacob Wieser and a commit from Tom
  Springer, but no approval; #91 was merged too early and reverted in #92.
- 8 December, after the Sprint 3 Review: #96 – #98, the `v1.0.1` release pull request #99, #100 (license)
  and #101 – #103. The team can still object to the license.
- 9 – 14 December: #104, #107 and #109 (Prince Kennedy's), #111 – #113 (merged by Mikias Eyob
  Woldetsadik), #115 – #125, #129, #132, #133 – #136 (merged by Tom Springer) and #137.
- 18 December: #138 (colour of the release badge in the README), merged by Mikias Eyob Woldetsadik.

Tom Springer merged #90 – #92 and #133 – #136, and Mikias Eyob Woldetsadik merged #111 – #113 and #138;
the other merges from 1 December on were Sebastiano Druda's decision. The first action of the Sprint 3
Retrospective (no more exceptions on `main`) targets this pattern.

The review gate started in Sprint 2. In Sprint 1 only the story pull requests needed a review, so the other
Sprint 1 pull requests merged without one (#28, #34 – #36, #43 – #53) are not listed as exceptions.

**Pushed directly to `main`, without a pull request.** Commits `d5ed3f6` – `7fdce0f` by Tom Springer on
1 December (Sprint 2 report drafts, removed again in `7fdce0f`); commit `d063889` by Sebastiano Druda on
4 December (README for `v1.0.0`); commit `693faf7` on 11 December (the updated commit hashes, see below);
and commit `c1f4d68` by Jacob Wieser on 13 December (confirming his Sprint 1 contribution row, #130). The
Sprint 2 deliverables were checked again on `7fdce0f`, and all checks were green.

**History rewritten (11 December 2026).** At Sebastiano Druda's decision, the history of `main` was
rewritten and force-pushed to remove the AI `Co-Authored-By` trailer from 130 commits (9 – 23 November).
Authors, dates, file contents and the teammates' co-author trailers did not change, but every commit hash
did, and the tags `v0.1.0`, `v0.2.2`, `v1.0.0` and `v1.0.1` were moved (see the
[release process](release-process.md#exceptions) and the README, *AI assistance*). The hashes in the
documentation were updated, and Sebastiano Druda keeps a backup of the old history. Teammates re-clone or
reset their `main` to `origin/main`.

## Change log

| Date | Change | Decided at |
|---|---|---|
| 9 Nov 2026 | Checklist proposed from the `v0.1.0` release plan. | — |
| 15 Nov 2026 | Checklist agreed unchanged. | Sprint 1 Planning |
| 23 Nov 2026 | Pre-merge review gate made explicit; Tom Springer approves every Sprint 2 pull request. | Sprint 1 Retrospective action, decided by the Scrum Master |
