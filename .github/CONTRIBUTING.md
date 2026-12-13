# Contributing to Weekwise

Thank you for contributing to Weekwise. This guide explains how the team (Sebastiano Druda, Jacob Wieser,
Tom Springer, Prince Kennedy and Mikias Eyob Woldetsadik) turns a backlog item into working, reviewed and
released software. It goes together with the [team agreements](../docs/agile/team-agreements.md), the
[Definition of Done](../docs/agile/definition-of-done.md) and the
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

- **One place for the work.** The [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) is
  the Product Backlog and the Sprint board. Markdown files keep starting points, records and decisions,
  never a second to-do list.
- **Everything can be traced.** Every change starts from an issue (a user story `US-xx`, a bug, a spike
  or a chore) and reaches `main` through a reviewed pull request.
- **Honest records.** Commits, reviews, meetings, feedback and contributions say what really happened, who
  did it and when. Nobody commits in someone else's name, and nothing is backdated or invented.
- **Small and finished.** Small pull requests that finish one thing are better than large ones that start
  many. Unfinished work stays visibly unfinished.
- **Quality is not negotiable.** When a check fails, the problem is fixed; checks are never turned off,
  skipped or weakened to make CI green.

## 2. Setting up your environment

You need **Node.js 24** (set in [`.nvmrc`](../.nvmrc); with nvm, run `nvm use`), npm and Git. No accounts,
database server or external services are needed.

```sh
git clone https://github.com/SebastianoDruda/weekwise-agile.git
cd weekwise-agile
npm ci                           # exact dependency versions from package-lock.json
npx playwright install chromium  # once, for the end-to-end tests
npm run dev                      # development server on http://localhost:5173
```

`npm run demo` builds the app and runs the production version on <http://localhost:3000>. Your own data is
in `data/weekwise.db`, which Git ignores. The tests never touch it: they use temporary files and the
`data/e2e/` folder.

> [!WARNING]
> Keep the repository in a local folder that is **not** synced by iCloud Drive, OneDrive or Dropbox (on
> macOS this includes Desktop and Documents when “Desktop & Documents” sync is on). Sync tools create
> duplicate files such as `index 2.ts`, also inside `.git`, which break the tests and can damage the
> repository. `~/Developer/weekwise-agile` is a good place.

## 3. From backlog item to Done

All work follows the same path on the board. The statuses mean:

- **Backlog:** in the Product Backlog, not refined yet or not selected for the current Sprint.
- **Ready:** refined and selected, with clear acceptance criteria, an estimate and nothing blocking it.
- **In Progress:** someone is working on it and is its assignee.
- **In Review:** a pull request is open and waiting for a review or for fixes.
- **Done:** the whole Definition of Done is met and the item has been accepted.

Step by step:

1. **Pick** an item from the *03 Sprint Board* view. Items that were not selected at Sprint Planning are
   only started after telling the team.
2. **Assign yourself** and move the item to *In Progress*. Have at most one or two items in progress at a
   time.
3. **Split the story** into tasks, if that was not done at Planning. Tasks are a checklist in the story
   issue (or sub-issues) and have no story points of their own, so the story's points are never counted
   twice.
4. **Build and test** on a branch (sections 4, 6 and 7).
5. **Open a pull request**, move the item to *In Review* and ask a teammate for a review (section 5).
6. **Merge** once the review is approved and every check is green. The item becomes *Done* when the
   Definition of Done is met.

If you are blocked, keep the status, add the `blocked` label, explain the problem in a comment, and tell
the team on Discord the same day. The board always shows the real state of the Sprint; it is never filled
in afterwards.

## 4. Branches and commits

Start from an up-to-date `main` and keep the branch short-lived. Name it after the type of change and the
item it belongs to:

```text
feat/us-06-task-breakdown
fix/us-04-date-validation
test/us-05-deadline-ordering
docs/sprint-2-planning
chore/ci-node-version
```

Write focused commits in the [Conventional Commits](https://www.conventionalcommits.org/) format. The
subject says *what* changed; the body says *why* and names the issue (`Refs #12`):

```text
feat(courses): allow course archiving

Archiving only sets archived_at, so assignments linked to the course are
kept and the course can be restored.

Refs #3
```

The usual types are `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `ci` and `build`. Commit with your
own Git identity. When a teammate really worked on a commit with you, add a
`Co-authored-by: Name <email>` line for them. AI tools are not added as commit co-authors; their use is
described in the README section *AI assistance* and in section 10 of each Sprint report.

## 5. Pull requests and reviews

Open the pull request with the repository template and link the issue. Use `Closes #<n>` only when the pull
request finishes the item and its Definition of Done, because closing an issue moves it to *Done* on the
board; otherwise use `Refs #<n>`. Describe the scope and what is left out on purpose, show evidence for
changes users can see (screenshots or a short recording), list the tests, and fill in the HCI and
accessibility checklist.

At least one teammate reviews every pull request before it is merged. The reviewer checks the behaviour
against the acceptance criteria, reads the tests, and runs the app for changes users can see. An AI review
can help, but it never replaces the human review. Before merging, all comments are resolved and every
required check is green.

This private repository cannot use branch protection, so GitHub does not stop a merge without approval.
The person who merges therefore checks the *Before merging* section of the pull request template by hand:
a teammate other than the author has approved, every required check is green, and no comment is open
([how the review is checked](../docs/agile/definition-of-done.md#how-the-review-is-checked)). A merge
without that approval is recorded as an exception in the Definition of Done.

Merge with **Create a merge commit**, so the focused commits stay readable in the history; do not squash.
When pull requests are stacked (each one based on the previous one), merge them in order, and change the
next pull request's base to `main` before merging it. Delete the branch afterwards. A merged pull request
is not automatically *Done*: the item is Done when the whole Definition of Done is met.

## 6. Code conventions

**Structure.** The app has three layers ([ADR 0002](../docs/architecture/adr/0002-code-organisation.md)):

- `src/lib/domain/`: pure domain rules and types, with no framework or database imports, and with their
  unit tests next to them;
- `src/lib/server/`: database access, which SvelteKit never sends to the browser;
- `src/lib/ui/`: everything shown in the browser (components, design tokens, assets, navigation and form
  helpers).

Pages and form actions in `src/routes/` connect the layers. `domain/` imports nothing from the other
layers, and `server/` and `ui/` do not import each other; ESLint fails the build if a change breaks this
rule. Inside `domain/` and `server/`, code is grouped by app section (`work/`, `planner/`, `connect/`,
`backup/`, plus `shared/`), with imports in one direction only
([ADR 0005](../docs/architecture/adr/0005-feature-folders-inside-layers.md)); components are grouped in
`forms/`, `layout/` and `status/`. Browser tests are in `tests/e2e/`. The
[architecture notes](../docs/architecture/README.md#repository-map) have the full map.

**Imports.** Use the `#lib/...` alias with the file extension, for example `#lib/domain/shared/dates.ts`.

**Changing data.** Every change goes through a SvelteKit form action that checks the input with the domain
rules, writes inside a transaction and then redirects (Post/Redirect/Get). Forms must keep working without
JavaScript in the browser.

**Database schema.** For every schema change, add a new numbered migration in
`src/lib/server/shared/migrations.ts` and an integration test showing that existing data survives the
upgrade. Never edit a migration that has been merged, because existing databases have already run it.

**Dates and effort.** Deadlines are calendar dates in the form `YYYY-MM-DD`, without a time or time zone.
Effort is stored in whole minutes. An unknown value is `null` and is shown as “Not estimated”, never as
zero.

**Interface.** Use the design tokens (`--ww-*` in `src/lib/ui/styles/tokens.css`) instead of fixed colours
or sizes, and follow the [design notes](../docs/design/README.md): at most one primary action per page, the
brand red only for primary actions and the current navigation item, and every status said in words.

**Accessibility.** Every field has a visible label, a hint where useful, and errors linked to it; every action
works with the keyboard and shows a visible focus; buttons are at least 44 px high (small row buttons on touch
screens too) and every other target at least 24 px; information never depends on colour alone; no page scrolls
sideways at 320 px.

## 7. Tests and quality checks

Each story adds tests for its acceptance criteria at the right level: unit tests (`*.test.ts`) for domain
rules, integration tests (`*.integration.test.ts`) for storage, and end-to-end tests
(`tests/e2e/*.e2e.ts`) for user journeys. Before opening a pull request, run the same checks as CI:

```sh
npm run check             # Svelte and TypeScript
npm run lint              # Prettier and ESLint; npm run format fixes formatting
npm run test:unit         # domain rules
npm run test:integration  # SQLite storage
npm run test:e2e          # builds the app, then browser journeys and accessibility scans
```

All of them must pass. If a check fails, fix the cause; never turn off, skip or weaken a test or a rule to
get a green result.

## 8. Documentation

Documentation describes what **really works**, not what is planned. When a change affects how the app is
installed, used, organised or tested, update the README, the
[architecture notes](../docs/architecture/README.md), the [design notes](../docs/design/README.md) or the
demo script in the same pull request. Decisions with real trade-offs are written down as an
[architecture decision record](../docs/architecture/adr/README.md). Sprint records (planning, meetings,
review, retrospective, report) are written by the people who took part, on the day or the day after; a
record written later says so.

## 9. Releases

Each Sprint usually ends with one release (`v0.1.0`, `v0.2.2`, `v1.0.0`); a patch such as `v1.0.1` can follow.
After the increment has been accepted, the release notes in `docs/releases/<version>.md` and the
[changelog](../CHANGELOG.md) are finished through a pull request, and an annotated tag is pushed on `main`.
The [release workflow](../.github/workflows/release.yml) then runs the type checks, lint, unit, integration
and end-to-end tests again on the tagged commit and publishes the GitHub release. Published tags are not moved
or deleted, and problems are fixed in a new version; the one time tags were moved is recorded in the [release
process exceptions](../docs/agile/release-process.md#exceptions). The full procedure is in the [release
process](../docs/agile/release-process.md).

## 10. Reporting bugs and proposing work

Use the [issue forms](https://github.com/SebastianoDruda/weekwise-agile/issues/new/choose): **User Story**
for something new a user can do, **Bug** for behaviour that differs from a story's acceptance criteria,
and **Research / Spike** for a question that needs a time-boxed investigation. New stories start with the
`needs-refinement` label and are estimated and ordered during backlog refinement. Check the backlog first,
so no item is created twice.

## 11. Checklist before asking for review

- [ ] The pull request is linked to its issue (`Closes` or `Refs`) and the item is *In Review*.
- [ ] The acceptance criteria are covered by tests at the right level, and all checks pass locally.
- [ ] The change works in the running app, with the keyboard and on a narrow screen.
- [ ] Errors, empty states and confirmations are clear and do not rely on colour alone.
- [ ] No secrets, personal data or local databases are committed.
- [ ] The documentation describes the new behaviour.
- [ ] Commits are focused, in Conventional Commits format, and made with your own identity.
