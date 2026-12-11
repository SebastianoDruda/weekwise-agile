# Release process

Releases are created only after the increment has been accepted. Published so far:
[`v0.1.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0) (Sprint 1,
15 November 2026, released after acceptance and before the Sprint Review by the Administrator's
decision) and [`v0.2.2`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2)
(Sprint 2, 1 December 2026, after the Sprint Review) and
[`v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) (Sprint 3,
3 December 2026, before the Sprint Review, see [Exceptions](#exceptions)). Notes live in
[docs/releases/](../releases/).

## Releases and milestones

| Milestone | Planned with | Release plan |
|---|---|---|
| `v0.1.0 — Usable Foundation` | Sprint 1 | [v0.1.0-usable-foundation.md](../product/release-plans/v0.1.0-usable-foundation.md) |
| `v0.2.2 — Academic Planning` | Sprint 2 | [v0.2.2-academic-planning.md](../product/release-plans/v0.2.2-academic-planning.md) |
| `v1.0.0 — Weekwise MVP` | Sprint 3 | [v1.0.0-mvp.md](../product/release-plans/v1.0.0-mvp.md) |

Milestone due dates follow the course Sprint ends: `v0.1.0` 18 November 2026 (closed, released
15 November); `v0.2.2` 2 December 2026; `v1.0.0` 16 December 2026 (forecast). The `v0.2.2` and `v1.0.0`
due dates were corrected on 1 December 2026 from the provisional 9 and 23 December; the `v0.1.0` due
date was corrected on 2 December 2026 from 25 November.

**Version naming:** `v0.2.2` is the identifier requested by the team for the second increment. It does
not imply that `v0.2.0` or `v0.2.1` were published. The team should confirm this convention before the
first tag. The team kept it for the Sprint 2 release (tag `v0.2.2`, 1 December 2026).

## Release readiness checklist

1. The stories of the release meet the [Definition of Done](definition-of-done.md). Unfinished scope
   stays open and moves to the next milestone transparently.
2. The application starts locally with the documented commands, and data survives restart.
3. Required CI checks pass and the relevant end-to-end journey has been exercised.
4. Mobile width, keyboard navigation, empty states and form errors have been checked.
5. README and the demo script match the current increment.
6. The Sprint Review accepted the result; observations are recorded in
   [reviews-and-retrospectives.md](reviews-and-retrospectives.md).
7. Only then: create the tag and the GitHub Release with real changes, closed Issues, verification notes
   and known limitations.

## Publishing a release (one per Sprint)

Each Sprint ends with at most one release: Sprint 1 → `v0.1.0`, Sprint 2 → `v0.2.2`, Sprint 3 →
`v1.0.0`. The GitHub Release is titled after the Sprint (for example *Sprint 1 — v0.1.0 Usable
Foundation*) and its notes say what was done.

1. After the Sprint Review accepted the increment and every story PR is merged, finalize
   `docs/releases/<version>.md`: confirm the accepted stories, add verification links and known
   limitations, and **remove the draft note**. Move the `CHANGELOG.md` entry from *Unreleased* to the
   version with the release date. Merge this through a pull request.
2. Create an annotated tag on the merged `main` commit, with a short summary of what was done:

   ```sh
   git switch main && git pull
   git tag -a v0.1.0 -m "Sprint 1 — v0.1.0 Usable Foundation" \
     -m "Navigation, local storage with sample data, courses, assignments and deadline overview (US-01 – US-05)."
   git push origin v0.1.0
   ```

3. The [`release.yml`](../../.github/workflows/release.yml) workflow verifies that the tagged commit
   is on `main`, re-runs every check on it and publishes the GitHub Release from the notes file
   (rewriting relative `../` links to tag URLs). It refuses to publish if the tag is off `main`, a
   check fails, or the notes are missing or still marked as a draft.
4. Close the milestone and record the release in the Sprint report.

Never move or delete a published tag; fix problems with a new patch version.

Weekwise runs locally on the student's computer. A GitHub Release publishes the tagged source and the
release notes; it is not a deployment to a server.

## Exceptions

| Release | Deviation | Handling |
|---|---|---|
| `v0.1.0` (15 Nov 2026) | Published right after acceptance and **before the Sprint Review** (readiness item 6 not met), by the Administrator's decision. The teammate review of the story pull requests followed on 16 November. | The tag stays as published. Review feedback goes into the Sprint 2 backlog. |
| `v0.2.2` (1 Dec 2026) | Readiness item 6 is met by a Review record written on 2026-12-01 from the Scrum Master's confirmation that the Review was held; its exact date and attendance were not recorded at the time. | Recorded in [reviews-and-retrospectives.md](reviews-and-retrospectives.md#sprint-2-review--held-by-1-december-2026); from Sprint 3 the Review is logged on the day it happens (Retrospective action 2). The release pull request #72 was merged without a teammate approval ([DoD exception](definition-of-done.md#exceptions)). |
| `v1.0.0` (3 Dec 2026) | Published on the first day of Sprint 3 work, **before the Sprint 3 Review** (readiness item 6 not met), by the decision of the Scrum Master and repository administrator (Sebastiano Druda). All items were approved by Tom Springer in pull request #80 and every hosted check passed. No team decision for this exception is recorded in the meeting log. | The tag stays as published. Feedback from the Sprint 3 Review and the student evaluation goes into `v1.0.1` or the backlog. |
| `v1.0.1` (8 Dec 2026) | Patch release published at 22:18 on 8 December, **after the Sprint 3 Review** held 14:00 – 15:00 the same day, by the decision of the Scrum Master and repository administrator (Sebastiano Druda). Readiness item 6 is met only in part: the Review record was written after the tag, and the work merged that evening (#96 – #98) was not inspected at the Review. Pull requests #96, #97 and #98 were merged without a teammate approval ([DoD exceptions](definition-of-done.md#exceptions)); every hosted check passed. No team decision for this exception is recorded in the meeting log. | The tag stays as published. The Sprint 3 Review inspects it; its feedback goes into the backlog. |
| `v0.1.0` – `v1.0.1` (11 Dec 2026) | The four published tags were **moved** to the rewritten commits when the history of `main` was rewritten to remove the AI `Co-Authored-By` trailers, by the decision of Sebastiano Druda. Each tag keeps its name, message and file contents; only the commit hashes changed. The GitHub Releases are unchanged and follow the tags. | Recorded in the [DoD exceptions](definition-of-done.md#exceptions). |

From `v0.2.2` on, a release is tagged only when the readiness checklist is complete, including a dated
Sprint Review record in [reviews-and-retrospectives.md](reviews-and-retrospectives.md). Any further
exception needs a team decision recorded in the meeting log.

## CI workflows status

| Workflow | Purpose | Status |
|---|---|---|
| `repository-checks.yml` | Markdown lint, relative links and YAML validity of the repository text and configuration. | Active on pushes and PRs |
| `ci.yml` | Application type checks, lint and formatting, unit tests, SQLite data integration tests and production build. | Active on pushes to `main` and PRs; a guard job fails if a required npm script is missing |
| `e2e.yml` | Static/lint fail-fast checks, critical user journeys and automated accessibility checks (axe, WCAG 2.2 A/AA rules) in Chromium, on desktop and narrow mobile viewports. | Active on pushes to `main` and PRs |
| `release.yml` | Verifies that a pushed version tag is on `main`, re-runs all checks and publishes the GitHub Release from `docs/releases/<tag>.md` with absolute links. | Active on `v*.*.*` tags only |

A check is added to the workflows only together with real tests (for example, the data integration
step arrived together with the local database).
