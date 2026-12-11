# Contributing to Weekwise

Thank you for contributing to Weekwise. This guide explains how the team — Sebastiano Druda, Jacob
Wieser, Tom Springer, Prince Kennedy and Mikias Eyob Woldetsadik — turns a backlog item into working,
reviewed and released software. It complements the [team agreements](../docs/agile/team-agreements.md),
the [Definition of Done](../docs/agile/definition-of-done.md) and the
[release process](../docs/agile/release-process.md). When the team agrees on a better way of working, for
example in a Retrospective, this guide is changed through a pull request like any other file.

## Contents

1. [Principles](#1-principles)
2. [Setting up your environment](#2-setting-up-your-environment)
3. [From backlog item to Done](#3-from-backlog-item-to-done)
4. [Branches and commits](#4-branches-and-commits)
5. [Pull requests and reviews](#5-pull-requests-and-reviews)
6. [Code conventions](#6-code-conventions)
7. [Tests and quality checks](#7-tests-and-quality-checks)
8. [Documentation](#8-documentation)
9. [Releases](#9-releases)
10. [Reporting bugs and proposing work](#10-reporting-bugs-and-proposing-work)
11. [Checklist before asking for review](#11-checklist-before-asking-for-review)

## 1. Principles

- **One source of truth.** The [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) is
  the Product Backlog and the Sprint Board. Markdown files keep baselines, records and decisions, never
  a parallel to-do list.
- **Everything is traceable.** Every change starts from an Issue — a User Story (`US-xx`), Bug, Spike
  or Chore — and reaches `main` through a reviewed pull request.
- **Honest records.** Commits, reviews, meetings, feedback and contributions describe what actually
  happened, by whom and when. Nobody commits in someone else's name, and nothing is backdated or
  invented.
- **Small and finished.** Prefer small pull requests that complete something over large ones that start
  many things. Unfinished work stays visibly unfinished.
- **Quality is not negotiable.** Checks are fixed, never disabled, skipped or weakened to make CI green.

## 2. Setting up your environment

You need **Node.js 24** (pinned in [`.nvmrc`](../.nvmrc); with nvm, run `nvm use`), npm and Git. No
accounts, database server or external services are required.

```sh
git clone https://github.com/SebastianoDruda/weekwise-agile.git
cd weekwise-agile
npm ci                           # exact dependency versions from package-lock.json
npx playwright install chromium  # once, for the end-to-end tests
npm run dev                      # development server on http://localhost:5173
```

`npm run demo` builds the app and serves the production version on <http://localhost:3000>. Your own
data lives in `data/weekwise.db`, which Git ignores; the tests never touch it, because they use
temporary files and the `data/e2e/` folder.

> [!WARNING]
> Keep the repository in a local folder that is **not** synced by iCloud Drive, OneDrive or Dropbox
> (on macOS this includes the Desktop and Documents folders when “Desktop & Documents” sync is on).
> Sync tools create duplicate files such as `index 2.ts`, including inside `.git`, which break tests
> and can damage the repository. `~/Developer/weekwise-agile` is a good location.

## 3. From backlog item to Done

Every piece of work follows the same path on the board. The statuses mean:

- **Backlog** — in the Product Backlog, not yet refined or not selected for the current Sprint.
- **Ready** — refined and selected: clear acceptance criteria, an estimate, no blocking dependency.
- **In Progress** — someone is working on it and is set as assignee.
- **In Review** — a pull request is open and waiting for review or fixes.
- **Done** — the whole Definition of Done is met and the item has been accepted.

In practice:

1. **Pick** an item from the *03 Sprint Board* view during the Sprint. Items that were not selected at
   Sprint Planning are only started after telling the team.
2. **Assign yourself** and move the item to *In Progress*. Keep at most one or two items in progress at
   a time.
3. **Break the story down** into tasks if that has not happened at Planning. Tasks are a checklist in
   the story issue (or sub-issues of it) and have no story points of their own, so the story's points
   are never counted twice.
4. **Build and test** on a branch (sections 4, 6 and 7).
5. **Open a pull request**, move the item to *In Review* and ask a teammate for a review (section 5).
6. **Merge** once the review is approved and every check is green; the item becomes *Done* when the
   Definition of Done is met.

If you are blocked, keep the status, add the `blocked` label and explain the blocker in a comment, and
tell the team on Discord the same day. The board must always show the real state of the Sprint; it is
never reconstructed at the end.

## 4. Branches and commits

Branch from an up-to-date `main` and keep the branch short-lived. Name it after the type of change and
the item it serves:

```text
feat/us-06-task-breakdown
fix/us-04-date-validation
test/us-05-deadline-ordering
docs/sprint-2-planning
chore/ci-node-version
```

Write focused commits in the [Conventional Commits](https://www.conventionalcommits.org/) format. The
subject says *what* changed; the body explains *why*, and references the Issue (`Refs #12`):

```text
feat(courses): allow course archiving

Archiving only sets archived_at, so assignments linked to the course are
kept and the course can be restored.

Refs #3
```

Common types are `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `ci` and `build`. Commit with your
own Git identity. When a teammate actively worked on a commit with you, add a
`Co-authored-by: Name <email>` trailer for them. AI assistance is not added as a commit co-author; it
is disclosed in the README section *AI assistance* and in each Sprint report's AI-use section.

## 5. Pull requests and reviews

Open the pull request with the repository template and link the Issue. Use `Closes #<n>` only when the
pull request completes the item and its Definition of Done, because closing an Issue moves it to *Done*
on the board; otherwise use `Refs #<n>`. Describe the scope and what is intentionally left out, show
evidence for user-facing changes (screenshots or a short recording), list the tests, and complete the
HCI and accessibility checklist.

At least one teammate reviews every pull request before it is merged. Reviewers check the behaviour
against the acceptance criteria, read the tests, and run the app for user-facing changes. An AI review
can help, but it never replaces the human review. Comments are resolved, and every required check is
green, before merging.

Because branch protection is not available for this private repository, GitHub does not block a merge
without approval. The person who merges therefore checks the *Before merging* section of the pull
request template by hand: a teammate other than the author has approved, every required check is
green, and no comment is unresolved ([how the review is checked](../docs/agile/definition-of-done.md#how-the-review-is-checked)).
An approval given after the merge is recorded as an exception in the Definition of Done.

Merge with **Create a merge commit**, so that the focused commits stay readable in the history; do not
squash. When pull requests are stacked (each based on the previous one), merge them in order and change
the next pull request's base to `main` before merging it. Delete the branch afterwards. A merged pull
request is not automatically *Done*: the item is Done when the whole Definition of Done is met.

## 6. Code conventions

**Structure.** The application has three layers ([ADR 0002](../docs/architecture/adr/0002-code-organisation.md)).
Pure domain rules and types live in `src/lib/domain/`, without framework or database imports, with unit
tests next to them. Database access lives in `src/lib/server/`, which SvelteKit never sends to the
browser. Everything that renders — components, design tokens, assets, navigation and form helpers —
lives in `src/lib/ui/`. Pages and form actions in `src/routes/` connect the layers. `domain/` imports
nothing from the other layers, and `server/` and `ui/` do not import each other; ESLint fails the build
if a change breaks this rule. Inside `domain/` and `server/`, code is grouped by app section (`work/`,
`planner/`, `backup/`, plus `shared/`) with one-way dependencies
([ADR 0005](../docs/architecture/adr/0005-feature-folders-inside-layers.md)); components are grouped
in `forms/`, `layout/` and `status/`. Browser tests live in `tests/e2e/`. The
[architecture notes](../docs/architecture/README.md#repository-map) contain the full map.

**Imports.** Use the `#lib/...` alias with the file extension, for example `#lib/domain/shared/dates.ts`.

**Changing data.** Every change goes through a SvelteKit form action that validates the input with the
domain rules, writes inside a transaction and redirects afterwards (Post/Redirect/Get). Forms must keep
working without client-side JavaScript.

**Database schema.** Add a new numbered migration in `src/lib/server/shared/migrations.ts` for every schema
change, and an integration test showing that existing data survives the upgrade. Never edit a
migration that has been merged, because existing databases have already applied it.

**Dates and effort.** Deadlines are calendar dates in `YYYY-MM-DD` form, without time or time zone.
Effort is stored in whole minutes. An unknown value is `null` and is shown as “Not estimated”, never as
zero.

**Interface.** Use the design tokens (`--ww-*` in `src/lib/ui/styles/tokens.css`) instead of hard-coded
colours or sizes, and follow the [design notes](../docs/design/README.md): at most one primary action per
page, the brand red only for primary actions and the current navigation item, status always expressed in
words.

**Accessibility.** Every field has a visible label, a hint where useful and errors linked to it; every
action works with the keyboard and shows a visible focus; controls are at least 44 px; information never
depends on colour alone; no page scrolls sideways at 320 px.

## 7. Tests and quality checks

Each story adds tests for its acceptance criteria at the right level: unit tests (`*.test.ts`) for
domain rules, integration tests (`*.integration.test.ts`) for storage, and end-to-end tests
(`tests/e2e/*.e2e.ts`) for user journeys. Before opening a pull request, run the same checks as CI:

```sh
npm run check             # Svelte and TypeScript
npm run lint              # Prettier and ESLint; npm run format fixes formatting
npm run test:unit         # domain rules
npm run test:integration  # SQLite storage
npm run test:e2e          # builds the app, then browser journeys and accessibility scans
```

All of them must pass. If a check fails, fix the cause; never disable, skip or weaken a test or a rule
to obtain a green result.

## 8. Documentation

Documentation describes what **actually works**, not what is planned. When a change affects how the
app is installed, used, structured or tested, update the README, the
[architecture notes](../docs/architecture/README.md), the [design notes](../docs/design/README.md) or the
demo script in the same pull request. Decisions with real trade-offs are recorded as an
[Architecture Decision Record](../docs/architecture/adr/README.md). Sprint records (planning, meetings,
review, retrospective, report) are written by the people who took part, on the day or the day after.

## 9. Releases

Each Sprint ends with at most one release (`v0.1.0`, `v0.2.2`, `v1.0.0`). After the increment has been
accepted, the release notes in `docs/releases/<version>.md` and the [changelog](../CHANGELOG.md) are
finalised through a pull request, and an annotated tag is pushed on `main`. The
[release workflow](../.github/workflows/release.yml) then repeats every check on the tagged commit and
publishes the GitHub Release. Published tags are never moved or deleted; problems are fixed in a new
version. The full procedure is in the [release process](../docs/agile/release-process.md).

## 10. Reporting bugs and proposing work

Use the [issue forms](https://github.com/SebastianoDruda/weekwise-agile/issues/new/choose): **User
Story** for a new user outcome, **Bug** for behaviour that differs from a story's acceptance criteria,
and **Research / Spike** for a question that needs a timeboxed investigation. New stories start with the
`needs-refinement` label and are estimated and ordered during backlog refinement. Check the backlog
first so that no item is duplicated.

## 11. Checklist before asking for review

- [ ] The pull request is linked to its Issue (`Closes` or `Refs`) and the item is *In Review*.
- [ ] The acceptance criteria are covered by tests at the right level, and all checks pass locally.
- [ ] The change works in the running app, with the keyboard and on a narrow screen.
- [ ] Errors, empty states and confirmations are clear and do not rely on colour alone.
- [ ] No secrets, personal data or local databases are committed.
- [ ] Documentation describes the new behaviour.
- [ ] Commits are focused, in Conventional Commits format, and made with your own identity.
