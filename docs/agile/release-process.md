# Release process

No release, tag or GitHub Release exists yet. Releases are created only after the increment has been
accepted in a Sprint Review.

## Releases and milestones

| Milestone | Planned with | Release plan |
|---|---|---|
| `v0.1.0 — Usable Foundation` | Sprint 1 | [01_Weekwise_v0.1.0_Foundation.md](../plans/01_Weekwise_v0.1.0_Foundation.md) |
| `v0.2.2 — Academic Planning` | Sprint 2 | [02_Weekwise_v0.2.2_Academic_Planning.md](../plans/02_Weekwise_v0.2.2_Academic_Planning.md) |
| `v1.0.0 — Weekwise MVP` | Sprint 3 | [03_Weekwise_v1.0.0_MVP.md](../plans/03_Weekwise_v1.0.0_MVP.md) |

Milestones have no due dates until the team agrees Sprint dates.

**Version naming:** `v0.2.2` is the identifier requested by the team for the second increment. It does
not imply that `v0.2.0` or `v0.2.1` were published. The team should confirm this convention before the
first tag.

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

## Future tag-triggered release workflow (documented, not created)

When the application exists and the first release is near, add `.github/workflows/release.yml`:

- **Trigger:** `push` of tags matching `v*.*.*`, created only by a team member after Sprint Review
  acceptance.
- **Jobs:** run the full CI (install from lockfile, type checks, lint, unit and integration tests, build)
  and the end-to-end suite against the tagged commit; fail the release if any check fails.
- **Publish:** create the GitHub Release from the tag with notes generated from merged PRs, edited by the
  team to list known limitations and verification evidence. Attach build artifacts only if the team has
  actually prepared them.
- **Permissions:** `contents: write` only for the release job; no secrets in the repository.

This workflow is intentionally not committed yet, so that no tag or release can be produced before real
acceptance.

## CI workflows status

| Workflow | Purpose | Status |
|---|---|---|
| `repository-checks.yml` | Markdown lint, relative links and YAML validity of the repository text and configuration. | Active on pushes and PRs |
| `ci.yml` | Application type checks, lint and formatting, unit tests, SQLite data integration tests and production build. | Active on pushes to `main` and PRs; a guard job fails if a required npm script is missing |
| `e2e.yml` | Critical user journeys and automated accessibility checks (axe, WCAG 2.1 A/AA) in Chromium, on desktop and narrow mobile viewports. | Active on pushes to `main` and PRs |

A check is added to the workflows only together with real tests (for example, the data integration
step arrived together with the local database).
