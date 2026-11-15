# Backlog management on GitHub

How the Product Backlog, Sprints and releases are represented on GitHub. The
[GitHub Project — Weekwise | Agile Development](https://github.com/users/SebastianoDruda/projects/4) is
the **single source of truth**: Issues and Project items are the live backlog. Markdown files only keep
baselines ([backlog-baseline.md](../product/backlog-baseline.md)) and decisions.

## Issue taxonomy

| Kind | Title format | Label | Story Points | Notes |
|---|---|---|---|---|
| Epic | `EP-0n: <name>` | `type:epic` | none | Proposed grouping of stories (parent issue with sub-issues). Not a User Story. |
| User Story | `US-nn: <user outcome>` | `type:story` | 1, 2, 3, 5, 8 | The 20 official stories keep their Delivery 02 IDs `US-01` … `US-20`. New stories continue from `US-21`. |
| Bug | `Bug: <symptom>` | `type:bug` | optional | Link the affected story. |
| Spike | `Spike: <question>` | `type:spike` | timeboxed, no SP by default | Research with a defined output (decision, ADR, prototype). |
| Chore | `Chore: <task>` | `type:chore` | none | Engineering or tooling work. When it serves a story, make it a sub-issue of that story. |

Issues `#1`–`#20` are `US-01`–`US-20`, and `#21`–`#26` are the epics `EP-01`–`EP-06`.

### Other labels

| Label | Use |
|---|---|
| `blocked` | Work cannot continue; explain the blocker in a comment. Used instead of a separate status. |
| `needs-refinement` | Not ready for a Sprint: unclear acceptance criteria, missing estimate or too large. |
| `hci` | Needs specific usability/accessibility attention or review. |
| `quality` | Reliability, test or CI work, or technical debt that affects quality. |

Priority, Area and Iteration are Project fields and are **not** duplicated as labels.

### Dependencies and hierarchy

- Stories are **sub-issues** of their epic (`EP-01` … `EP-06`).
- Dependencies are stored as GitHub issue relationships (**blocked by**) and repeated as readable
  `Depends on US-xx` lines in each issue description.

## Project fields

| Field | Type | Values / rule |
|---|---|---|
| Status | Single-select | Backlog · Ready · In Progress · In Review · Done |
| Priority | Single-select | P0 Essential · P1 Important · P2 Optional |
| Story Points | Number | 1, 2, 3, 5, 8; blank for epics and non-estimated chores |
| Iteration | Iteration | Sprint 1 (11–25 Nov 2026, course schedule) · Sprint 2 · Sprint 3 (two-week placeholders until confirmed) |
| Work Type | Single-select | Epic · User Story · Bug · Spike · Chore |
| Area | Single-select | Foundation · Academic Work · Planning · Connect · Quality |
| Assignees | Native | Responsible team member; may stay empty until Sprint Planning |
| Milestone | Native | `v0.1.0 — Usable Foundation` · `v0.2.2 — Academic Planning` · `v1.0.0 — Weekwise MVP` |

### Initial values (from Delivery 02)

- All items start in **Backlog**. Statuses change only once Sprint 1 actually starts.
- US-01–05 → Sprint 1 / `v0.1.0`; US-06–12 → Sprint 2 / `v0.2.2`; US-13–17 → Sprint 3 / `v1.0.0`.
- US-18 → Sprint 3 as an **optional candidate**, no milestone.
- US-19 and US-20 → no iteration, no milestone (optional Product Backlog).
- Sprint 1 is a proposal until its Planning; Sprint 2 and 3 are forecasts, not commitments.

## Views

| View | Layout | Filter (set via API) | Manual configuration in the web UI |
|---|---|---|---|
| 01 Product Backlog | Table | none | Sort by Priority, then by manual order. |
| 02 Sprint Planning | Table | `-work-type:Epic` | Group by **Iteration**; enable **Sum** of Story Points in the group footer. |
| 03 Sprint Board | Board | `iteration:@current -work-type:Epic` | Columns by Status (default). Optionally set a WIP limit on *In Progress*. |
| 04 Roadmap | Roadmap | `-work-type:Epic` | Date fields → **Iteration**; markers → Milestones and Iterations; zoom **Month**. |
| 05 Quality & Release Readiness | Table | `is:open label:blocked,type:bug,quality` | Group by Status to see blocked work and items in review. |

The GitHub API can create views, filters and visible columns, but not grouping, sorting or field sums.
Those must be set once in the web UI (open the view → *View* menu ▾ → Group by / Sort by / Field sum),
then saved.

## Built-in Project automations

These built-in workflows are enabled (GitHub defaults, checked on 2026-11-09). The API can read them
but not change them; edit them under *Project → ⋯ → Workflows*.

| Workflow | Effect | Recommendation |
|---|---|---|
| Item added to project | Sets Status to *Backlog* | Keep. |
| Auto-add sub-issues to project | Adds new sub-issues of tracked issues | Keep. |
| Pull request linked to issue | Moves the linked issue to a status | Set the target status to **In Review**. |
| Item closed | Sets Status to *Done* when an issue/PR is closed | Keep, but close issues only when the Definition of Done is met. |
| Auto-close issue | Closes the issue when Status becomes *Done* | Keep. |
| Pull request merged | Sets the PR item's Status to *Done* | Keep; it applies to PR items, not to the story. |

Because **a merged PR is not automatically Done**, use `Closes #n` only when the PR completes the
story's Definition of Done; otherwise use `Refs #n`. Test each workflow against the status flow above
before Sprint 1 and disable any automation that moves items in a way the team does not want.

## Repository rules

Branch protection and rulesets are **not available** for this private repository on the current GitHub
plan (the API returns *"Upgrade to GitHub Pro or make this repository public"*). Until that changes, the
following rules are enforced **by team agreement**:

- No direct pushes to `main` once Sprint 1 starts; every change goes through a pull request.
- At least one teammate approval before merge.
- Required checks must be green before merge: `Markdown lint`, `Relative links`, `YAML validity`
  (Repository checks), `Type check, lint, tests and build` (CI) and `Critical journeys and
  accessibility` (E2E).
- No force-push to or deletion of `main`.

If the repository owner gets GitHub Pro (for example through the GitHub Student Developer Pack), create a
ruleset for `main` with these rules and update this section.
