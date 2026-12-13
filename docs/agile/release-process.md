# Release process

Each Sprint ends with at most one release, created only after the increment has been accepted. A GitHub
Release publishes the tagged source code and its notes; it is not a deployment, because Weekwise runs on
the student's own computer. Release notes live in [docs/releases/](../releases/).

## Releases so far

| Version | Sprint | Published | Release plan |
|---|---|---|---|
| `v0.1.0` *Usable Foundation* | Sprint 1 | 15 Nov 2026, before the Sprint Review | [v0.1.0](../product/release-plans/v0.1.0-usable-foundation.md) |
| `v0.2.2` *Academic Planning* | Sprint 2 | 1 Dec 2026, after the Sprint Review | [v0.2.2](../product/release-plans/v0.2.2-academic-planning.md) |
| `v1.0.0` *Weekwise MVP* | Sprint 3 | 3 Dec 2026, before the Sprint Review | [v1.0.0](../product/release-plans/v1.0.0-mvp.md) |
| `v1.0.1` (patch) | Sprint 3 | 8 Dec 2026, after the Sprint Review | — |

The three Sprint releases each have a GitHub milestone, due at the end of the Sprint: 18 November,
2 December and 16 December 2026. All three are closed. (The due dates were first set provisionally and corrected on 1 and
2 December.)

The name `v0.2.2` was chosen by the team for the second increment; there never was a `v0.2.0` or
`v0.2.1`.

## Ready to release

A release is ready when:

1. its stories meet the [Definition of Done](definition-of-done.md), and unfinished work is openly moved
   to the next milestone;
2. the app starts with the documented commands, and data survives a restart;
3. the required checks pass, and the main end-to-end journey has been tried;
4. mobile width, keyboard navigation, empty states and form errors have been checked;
5. the README and the demo script match the increment;
6. the Sprint Review has accepted the result, and its record is in
   [reviews-and-retrospectives.md](reviews-and-retrospectives.md).

Only then is the release tagged.

## How to publish a release

1. Finish `docs/releases/<version>.md`: list the accepted stories, add verification notes and known
   limitations, and remove the draft note. Move the `CHANGELOG.md` entry from *Unreleased* to the new
   version. Merge this through a pull request.
2. Tag the merged commit on `main` with a short summary:

   ```sh
   git switch main && git pull
   git tag -a v0.1.0 -m "Sprint 1 — v0.1.0 Usable Foundation" \
     -m "Navigation, local storage with sample data, courses, assignments and deadline overview (US-01 – US-05)."
   git push origin v0.1.0
   ```

3. The `release.yml` workflow does the rest. It checks that the tag is on `main`, runs the type checks, lint,
   unit, integration and end-to-end tests again and publishes the GitHub Release from the notes file. It stops
   if the tag is not on `main`, a check fails, or the notes are missing or still marked as a draft.
4. Close the milestone and mention the release in the Sprint report.

The GitHub Release is named after the Sprint, for example *Sprint 1 — v0.1.0 Usable Foundation*. A
published tag is never moved or deleted; problems are fixed in a new patch version.

## Exceptions

| Release | What happened | Follow-up |
|---|---|---|
| `v0.1.0`, 15 Nov 2026 | Published right after acceptance and before the Sprint Review (item 6 not met), at the Administrator's decision. The teammate review of the story pull requests followed on 16 November. | The tag stays. Review feedback went into the Sprint 2 backlog. |
| `v0.2.2`, 1 Dec 2026 | Item 6 rests on a Review record written on 1 December from the Scrum Master's confirmation that the Review took place; its date and attendance were not written down at the time. The release pull request #72 was merged without approval ([exception](definition-of-done.md#exceptions)). | From Sprint 3 on, the Review is recorded on the day it happens. |
| `v1.0.0`, 3 Dec 2026 | Published on the first day of Sprint 3, before the Sprint Review (item 6 not met), at the decision of Sebastiano Druda as Scrum Master and repository administrator. Tom Springer had approved all the work in PR #80, and all checks passed. No team decision is recorded for this. | The tag stays. Feedback from the Review and the student sessions went into `v1.0.1` or the backlog. |
| `v1.0.1`, 8 Dec 2026 | Published at 22:18, after the Sprint 3 Review (14:00 – 15:00), at Sebastiano Druda's decision. Item 6 is met only in part: the Review record was written after the tag, and the work merged that evening (#96 – #98) was not shown at the Review. #96 – #98 were merged without approval ([exceptions](definition-of-done.md#exceptions)); all checks passed. No team decision is recorded for this. | The tag stays. |
| `v0.1.0` – `v1.0.1`, 11 Dec 2026 | The four tags were moved to new commits when the history of `main` was rewritten to remove the AI `Co-Authored-By` trailers, at Sebastiano Druda's decision. Each tag keeps its name, message and files; only the commit hashes changed. The GitHub Releases follow the tags. | Recorded in the [Definition of Done exceptions](definition-of-done.md#exceptions). |

From `v0.2.2` on, a release is tagged only when the whole list above is complete, including a dated Review
record. Any further exception needs a team decision recorded in the meeting log.

## Checks

| Workflow | What it checks | When it runs |
|---|---|---|
| `repository-checks.yml` | Markdown style, links between repository files, and YAML. | Pushes to `main` and pull requests |
| `ci.yml` | Type checks, lint and formatting, unit tests, database integration tests, the production build and `npm audit`; lint and the tests also run on Windows. | Pushes to `main` and pull requests |
| `e2e.yml` | Type checks and lint, then the main user journeys and automated accessibility checks (axe, WCAG 2.2 A/AA) in Chromium, on desktop and mobile widths. | Pushes to `main` and pull requests |
| `release.yml` | Checks a version tag, runs the type checks, lint, unit, integration and end-to-end tests again, and publishes the GitHub Release. | Version tags only |

A new check is added only together with real tests to run.
