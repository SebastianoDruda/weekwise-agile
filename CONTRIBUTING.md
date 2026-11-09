# Contributing to Weekwise

This guide describes how 5Guys works in this repository. It complements the
[team agreements](docs/agile/team-agreements.md) and the
[Definition of Done](docs/agile/definition-of-done.md). Change it through a pull request when the team
agrees on a better way of working (for example after a Retrospective).

## 1. Where work comes from

- The [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) is the **single source of
  truth** for the Product Backlog. Markdown files only preserve baselines and decisions.
- Pick work from the **03 Sprint Board** view during an active Sprint. Do not start Product Backlog
  items that were not selected at Sprint Planning without telling the team.
- Every change is traceable to an Issue: a User Story (`US-xx`), Bug, Spike or Chore.
- Do not create a second issue with the same outcome as an existing User Story. Engineering tasks for
  a story can be sub-issues of that story, **without Story Points** (the story's points are not counted
  twice).

## 2. Workflow statuses

| Status | Meaning |
|---|---|
| Backlog | In the Product Backlog; not yet ready or not selected. |
| Ready | Refined: clear acceptance criteria, estimate and no open blocking dependency. |
| In Progress | Someone is actively working on it (assignee set). |
| In Review | Pull request open and waiting for review/fixes. |
| Done | Meets the [Definition of Done](docs/agile/definition-of-done.md). |

Blocked work keeps its status and gets the `blocked` label plus a comment explaining what blocks it.
Keep work in progress low: finish and review before starting something new.

## 3. Branches

Branch from an up-to-date `main` and keep branches short-lived:

```text
feat/us-03-course-management
fix/us-04-date-validation
test/us-05-deadline-ordering
docs/sprint-1-review-notes
chore/ci-node-version
```

Integrate often. Long-lived parallel branches are avoided.

## 4. Commits

Use focused [Conventional Commits](https://www.conventionalcommits.org/) written by the person who did
the work, with their real Git identity:

```text
feat(courses): allow course archiving
fix(assignments): reject invalid due dates
test(assignments): cover unknown effort display
docs(readme): document local start commands
```

Common types: `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `ci`, `build`. Never fabricate
activity, dates or authorship. Disclose AI assistance according to the course rules (for example with a
`Co-Authored-By` trailer).

## 5. Pull requests and reviews

1. Open a pull request using the template; link the Issue.
   - Use `Closes #<n>` **only** when the PR completes the story and its Definition of Done. Closing an
     issue moves it to *Done* on the board automatically.
   - Otherwise use `Refs #<n>`.
2. Move the issue to **In Review**.
3. Describe the scope, show evidence (screenshots or demo steps for UI changes), list tests, and
   complete the HCI/accessibility checklist.
4. Request a review from at least one teammate. An AI review never substitutes a required human review.
5. Merge only when required checks pass and review comments are resolved. Prefer *squash merge* for
   small story branches so `main` stays readable.

A merged pull request is not automatically *Done*: the story is Done only when the whole Definition of
Done is satisfied.

## 6. Quality and safety rules

- No secrets, tokens or personal data in Git. Runtime data (local databases, backups, exports) is never
  committed; see `.gitignore`.
- The app must not require external accounts or services.
- Validate input and keep data updates safe (no silent overwrites or data loss).
- READMEs and architecture notes describe **what actually works**, not what is planned.
- CI must never report a pass for checks that do not exist yet.

## 7. Reporting bugs and proposing work

Use the issue forms: **User Story**, **Bug** or **Research / Spike**. New stories start with the
`needs-refinement` label and are ordered in the Product Backlog during refinement.
