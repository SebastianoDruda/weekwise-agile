# Contributing to Weekwise

How the Weekwise team (Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob
Woldetsadik) works in this repository. It complements the [team agreements](docs/agile/team-agreements.md),
the [Definition of Done](docs/agile/definition-of-done.md) and the
[release process](docs/agile/release-process.md). Change it through a pull request when the team agrees
on a better way of working, for example after a Retrospective.

## 1. Where work comes from

- The [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) is the **single source of
  truth** for the Product Backlog. Markdown files only keep baselines, records and decisions.
- During a Sprint, pick work from the **03 Sprint Board** view. Do not start Product Backlog items that
  were not selected at Sprint Planning without telling the team.
- Every change is traceable to an Issue: a User Story (`US-xx`), Bug, Spike or Chore.
- Engineering tasks of a story are a checklist in the story issue (or sub-issues of it) and have **no
  story points** of their own.
- Assign yourself when you start, and move the item on the board yourself: the board must reflect
  reality during the Sprint, not be reconstructed at the end.

## 2. Workflow statuses

| Status | Meaning |
|---|---|
| Backlog | In the Product Backlog; not yet ready or not selected. |
| Ready | Refined and selected: clear acceptance criteria, estimate, no open blocking dependency. |
| In Progress | Someone is actively working on it (assignee set). |
| In Review | Pull request open and waiting for review or fixes. |
| Done | Meets the [Definition of Done](docs/agile/definition-of-done.md) and is accepted. |

Blocked work keeps its status and gets the `blocked` label plus a comment explaining the blocker. Keep
work in progress low: at most one or two items *In Progress* per person.

## 3. Development setup

Requirements: [Node.js 24](https://nodejs.org/) (`.nvmrc`; with nvm run `nvm use`) and npm. No accounts
or external services are needed.

```sh
npm ci                           # exact dependencies from package-lock.json
npx playwright install chromium  # once, for the end-to-end tests
npm run dev                      # http://localhost:5173 with live reload
npm run demo                     # production build on http://localhost:3000
```

Your local data lives in `data/weekwise.db` (git-ignored). Tests never touch it: they use temporary
files and `data/e2e/`.

> **Do not keep the repository in a folder synced by iCloud Drive, OneDrive or Dropbox** (for example
> the macOS Desktop with “Desktop & Documents” sync). Sync tools create duplicate files such as
> `index 2.ts`, also inside `.git`, which confuse tests and can damage the repository. Use a local folder
> such as `~/Developer/weekwise-agile`.

## 4. Before opening a pull request

Run the same checks as CI. All must pass:

```sh
npm run check             # Svelte and TypeScript
npm run lint              # Prettier and ESLint (npm run format fixes formatting)
npm run test:unit         # domain rules
npm run test:integration  # SQLite storage
npm run test:e2e          # builds the app, browser journeys and axe accessibility scans
```

Never disable, skip or weaken a test or check to make CI green; fix the cause instead.

## 5. Code conventions

| Topic | Rule |
|---|---|
| Structure | Pure domain rules in `src/lib/domain/` (no framework or database imports, unit tests next to them); database access only in `src/lib/server/`; pages in `src/routes/`; reusable UI in `src/lib/components/`. See the [architecture notes](docs/architecture/README.md). |
| Imports | Use the `#lib/...` alias with the file extension, e.g. `#lib/domain/dates.ts`. |
| Data changes | Through SvelteKit form actions that validate input, run in a transaction and redirect (Post/Redirect/Get). Forms must work without client JavaScript. |
| Database | Schema changes only as a **new** numbered migration in `src/lib/server/migrations.ts`; never edit a merged migration. Add a migration regression test. |
| Dates and effort | Deadlines are `YYYY-MM-DD` dates; effort is stored in whole minutes; unknown is `null`, never `0`. |
| Styling | Use the design tokens (`--ww-*` in `src/lib/styles/tokens.css`), not hard-coded colors or sizes. Follow the [design notes](docs/design/README.md): one primary action per page, red only for primary actions and the current navigation item, status always in words. |
| Accessibility | Visible labels and hints for every field, errors linked to their field, keyboard-only use, visible focus, 44 px targets, no information by color alone, no horizontal scrolling at 320 px. |
| Tests | `*.test.ts` (unit), `*.integration.test.ts` (SQLite), `e2e/*.e2e.ts` (browser). Every story adds tests for its acceptance criteria. |

## 6. Branches and commits

Branch from an up-to-date `main` and keep branches short-lived:

```text
feat/us-06-task-breakdown
fix/us-04-date-validation
test/us-05-deadline-ordering
docs/sprint-2-planning
chore/ci-node-version
```

Use focused [Conventional Commits](https://www.conventionalcommits.org/) that explain *why*, written by
the person who did the work with their real Git identity:

```text
feat(courses): allow course archiving
fix(assignments): reject invalid due dates
test(assignments): cover unknown effort display
docs(readme): document local start commands
```

Common types: `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `ci`, `build`. Never fabricate
activity, dates or authorship, and never commit in someone else's name. Disclose AI assistance according
to the course rules (for example with a `Co-Authored-By` trailer). Pair work may carry a
`Co-authored-by` trailer for each person who actually took part.

## 7. Pull requests, reviews and merging

1. Open a pull request with the template and link the Issue:
   - `Closes #<n>` only when the PR completes the item and its Definition of Done (closing moves it to
     *Done* on the board);
   - otherwise `Refs #<n>`.
2. Move the item to **In Review**, describe scope and evidence (screenshots for UI changes), list the
   tests and complete the HCI and accessibility checklist.
3. Request a review from at least one teammate. An AI review never replaces it.
4. Merge only when all required checks are green and review comments are resolved.
5. Merge with **Create a merge commit** so the focused commits stay in the history. When pull requests
   are stacked (each based on the previous one), merge them in order and change the next one's base to
   `main` before merging it.
6. Delete the branch after merging.

A merged pull request is not automatically *Done*: the story is Done when the whole Definition of Done is
met and the story is accepted.

## 8. Releases

One release per Sprint (`v0.1.0`, `v0.2.2`, `v1.0.0`), published from an annotated tag after the
increment is accepted. The notes live in `docs/releases/<version>.md` and the changelog in
`CHANGELOG.md`; the [`release.yml`](.github/workflows/release.yml) workflow re-runs all checks and
publishes the GitHub Release. Details: [release process](docs/agile/release-process.md).

## 9. Quality and safety rules

- No secrets, tokens or personal data in Git. Runtime data (local databases, backups, exports) is never
  committed; see `.gitignore`.
- The app must not require external accounts or services and must not present rules as AI.
- Validate input and keep data updates safe: no silent overwrites or data loss.
- READMEs and architecture notes describe **what actually works**, not what is planned.

## 10. Reporting bugs and proposing work

Use the issue forms: **User Story**, **Bug** or **Research / Spike**. New stories start with the
`needs-refinement` label and are ordered in the Product Backlog during refinement.
