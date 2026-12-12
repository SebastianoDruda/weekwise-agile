# Backlog management

The Product Backlog lives in the GitHub Project *Weekwise | Agile Development*. The Project is the single
source of truth: its Issues are the live backlog. Markdown files only keep baselines, such as the
[backlog baseline](../product/backlog-baseline.md), and decisions.

## Kinds of Issues

Every Issue has one kind, shown by its title and its label.

| Kind | Title | Label | Story points |
|---|---|---|---|
| Epic | `EP-0n: <name>` | `type:epic` | None |
| User Story | `US-nn: <user outcome>` | `type:story` | 1, 2, 3, 5 or 8 |
| Bug | `Bug: <symptom>` | `type:bug` | Optional |
| Spike | `Spike: <question>` | `type:spike` | Optional, and timeboxed |
| Chore | `Chore: <task>` | `type:chore` | Only for product improvements |

An epic groups related stories, which are its sub-issues; it is not a story itself. The 20 stories from
Delivery 02 keep their IDs `US-01` to `US-20` (Issues #1 – #20), and the six epics are `EP-01` to `EP-06`
(Issues #21 – #26). New stories continue from `US-21`.

A bug links the story it affects. A spike answers one question with a concrete result: a decision, an ADR
or a prototype (spike #42, for example, was estimated at 1 SP). A chore is engineering, quality or process
work. Quality chores in the Product Backlog, such as #39 – #41, get story points. Sprint process chores
(planning records, Review, Retrospective) do not, so velocity only counts product work.

Four more labels are used:

- `blocked`: the work cannot continue, and a comment explains why. There is no separate status for it.
- `needs-refinement`: not ready for a Sprint, because the acceptance criteria are unclear, the estimate
  is missing or the item is too large.
- `hci`: needs a usability or accessibility review.
- `quality`: reliability, tests, CI or technical debt.

Priority, Area and Iteration are Project fields, so they are not repeated as labels. Dependencies are
GitHub "blocked by" relationships, and each Issue also states them in a `Depends on US-xx` line.

## Project fields

| Field | Values |
|---|---|
| Status | Backlog · Ready · In Progress · In Review · Done |
| Priority | P0 Essential · P1 Important · P2 Optional |
| Story Points | 1, 2, 3, 5, 8; empty for epics and process chores |
| Iteration | Sprint 1 (11–18 Nov 2026) · Sprint 2 (19 Nov – 2 Dec 2026) · Sprint 3 (3–16 Dec 2026) |
| Work Type | Epic · User Story · Bug · Spike · Chore |
| Area | Foundation · Academic Work · Planning · Connect · Quality |
| Assignees | The responsible member; can stay empty until Sprint Planning |
| Milestone | `v0.1.0 — Usable Foundation` · `v0.2.2 — Academic Planning` · `v1.0.0 — Weekwise MVP` |

### Current values

- **Sprint 1, `v0.1.0`:** US-01 – US-05, accepted and released on 15 November 2026.
- **Sprint 2, `v0.2.2`:** US-06 – US-12, selected on 23 November and released after the Sprint 2 Review
  on 1 December.
- **Sprint 3, `v1.0.0`:** US-13 – US-20 and the quality items #39 – #42, 33 of 33 SP, reviewed in PR #80
  and released early, on 3 December. The audit follow-ups #83 – #86 were closed in PR #87 and the Project
  views, README and assignees were restored on 6 December. PRs #89 (Delivery 05), #90 (lifecycle gaps)
  and #93 (revisions R-1 – R-10, Windows CI, schema version 12) were merged on 7 December. PR #96 recorded
  the three student sessions for `US-17` and the Learning Card decision `Tune` (8 December). The closing
  items #71, #82 and #88 were closed on 8 December, and the `v1.0.0` milestone on 9 December.
- **Epics:** all six (#21 – #26) have every sub-issue closed and are *Done*. Epics carry no story points,
  because their stories already do and the totals would count them twice. The *06 Epics* view shows their
  progress.
- **Process chores:** no story points; their priority and area follow the matching Sprint 1 chore.
- Only the current Sprint is agreed at its Planning. Later Sprints are forecasts.

## Views

| View | Layout | Shows |
|---|---|---|
| 01 Product Backlog | Table | Every estimated backlog item, sorted by priority. |
| 02 Sprint Planning | Table | Estimated items grouped by Sprint, with the story point total of each. |
| 03 Sprint Board | Board | Daily work of the current Sprint, process chores included. |
| 04 Roadmap | Roadmap | Sprints and releases on a timeline. |
| 05 Quality & Release Readiness | Table | Open bugs, blocked work, and quality or usability items. |
| 06 Epics | Table | Progress of each epic across the Sprints. |

Epics are left out of views 01 – 05, and items without story points are left out of views 01 and 02. A
seventh view, *07 Sprint 1 Results*, was planned but does not exist on the live Project (checked on
5 December 2026).

Filters and columns can be set through the GitHub API. Grouping, sorting, sums and roadmap dates can only
be set in the web interface, from the *View* menu of each view:

- **01 Product Backlog:** sort by Priority.
- **02 Sprint Planning:** group by Iteration, with the sum of Story Points.
- **04 Roadmap:** date field Iteration, zoom Month.

## Project automations

The Project uses GitHub's built-in workflows (checked on 9 November 2026). They can only be changed in the
web interface, under *Project → ⋯ → Workflows*.

| Workflow | What it does | Setting |
|---|---|---|
| Item added to project | Sets Status to *Backlog* | Keep |
| Auto-add sub-issues to project | Adds new sub-issues of tracked Issues | Keep |
| Pull request linked to issue | Moves the linked Issue to a status | Set it to *In Review* |
| Item closed | Sets Status to *Done* | Keep; close Issues only when the Definition of Done is met |
| Auto-close issue | Closes the Issue when Status becomes *Done* | Keep |
| Pull request merged | Sets the pull request item to *Done* | Keep; it does not touch the story |

A merged pull request does not make a story Done on its own. Use `Closes #n` only when the pull request
completes the story's [Definition of Done](definition-of-done.md); otherwise use `Refs #n`.

## Repository rules

Branch protection is not available for this private repository on the current GitHub plan. The rules
below are therefore kept by team agreement, not enforced by GitHub:

- No direct pushes to `main`: every change goes through a pull request.
- At least one teammate approves a pull request before it is merged.
- All required checks are green before the merge: *Markdown lint*, *Relative links* and *YAML validity*
  (Repository checks), *Type check, lint, tests and build* and *Tests on Windows* (CI), and *Critical
  journeys and accessibility* (E2E).
- No force-push to `main`, and `main` is never deleted.

If the repository moves to a plan that supports it, these rules become a ruleset on `main` and this
section is updated.
