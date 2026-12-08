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
| Spike | `Spike: <question>` | `type:spike` | timeboxed; may be estimated (e.g. #42, 1 SP) | Research with a defined output (decision, ADR, prototype). |
| Chore | `Chore: <task>` | `type:chore` | product-improvement chores are estimated; sprint-process chores have none | Engineering, quality or process work. Quality improvements in the Product Backlog (for example #39 – #41) get story points; Sprint process work (planning records, Review, Retrospective) does not, so velocity only counts product work. |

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
| Iteration | Iteration | Sprint 1 (11–18 Nov 2026) · Sprint 2 (19 Nov – 2 Dec 2026) · Sprint 3 (3–16 Dec 2026), course schedule |
| Work Type | Single-select | Epic · User Story · Bug · Spike · Chore |
| Area | Single-select | Foundation · Academic Work · Planning · Connect · Quality |
| Assignees | Native | Responsible team member; may stay empty until Sprint Planning |
| Milestone | Native | `v0.1.0 — Usable Foundation` · `v0.2.2 — Academic Planning` · `v1.0.0 — Weekwise MVP` |

### Current values

- US-01 – US-05 → Sprint 1 / `v0.1.0`: accepted and released on 2026-11-15.
- US-06 – US-12 → Sprint 2 / `v0.2.2`: selected on 2026-11-23, implemented, reviewed and released
  after the Sprint 2 Review on 2026-12-01.
- US-13 – US-20 and quality items `#39` – `#42` → Sprint 3 / `v1.0.0`: 33 of 33 SP implemented,
  reviewed in `#80` and released early on 2026-12-03; post-audit follow-ups `#83` – `#86` were closed in
  PR `#87` (6 Dec), GitHub Project `#4` views (`03`–`06`), README and assignees were restored (6 Dec),
  PR `#89` (Delivery 05), PR `#90` (lifecycle gaps), and PR `#93` (`revisions`, `R-1`–`R-10`, Windows CI,
  schema v12, `517f937`) were approved and merged into `main` (7 Dec), and PR `#96`
  (`docs/88-user-test-experiment`) tracks `US-17` moderator prep, external student sessions
  `P1`–`P3` (`3 of 3–5`, `n = 3`, 8 Dec) and the completed Learning Card (decision `Tune`) while
  closure items `#71`, `#82` and `#88` remain active
  for Sprint 3 completion by 2026-12-16.
- All six Epics (`EP-01` – `EP-06`, `#21` – `#26`) have 100 % of their sub-issues closed and are
  closed as *Done*. Epics have no story points, because their stories already carry them and sums per
  Sprint would count them twice. Their progress is shown in the *06 Epics* view.
- Sprint process chores (planning records, Review, Retrospective) have no story points either, so
  velocity counts only product work; their priority and area follow the matching Sprint 1 chore.
- Only the current Sprint is agreed at its Planning; later Sprints are forecasts.

## Views

| View | Layout | Filter | Columns | Purpose |
|---|---|---|---|---|
| 01 Product Backlog | Table | `-work-type:Epic -no:story-points` | Title, Status, Milestone, Parent issue, Priority, Story Points, Iteration, Work Type, Area | Every estimated Product Backlog item in priority order. |
| 02 Sprint Planning | Table | `-work-type:Epic -no:story-points` | Title, Status, Milestone, Parent issue, Priority, Story Points, Iteration, Area | Capacity per Sprint; group by Iteration with the Story Points sum. |
| 03 Sprint Board | Board | `iteration:@current -work-type:Epic` | Assignees, Status, Labels, Priority, Story Points | Daily work of the current Sprint, including process chores. |
| 04 Roadmap | Roadmap | `-work-type:Epic` | — | Sprints and releases on a timeline. |
| 05 Quality & Release Readiness | Table | `is:open -work-type:Epic label:blocked,type:bug,quality,hci` | Title, Status, Labels, Milestone, Priority, Story Points, Iteration, Work Type | Open bugs, blocked work and quality or usability items. |
| 06 Epics | Table | `work-type:Epic` | Title, Status, Sub-issues progress, Priority, Area | Progress of each epic across Sprints (an epic reaches 100 % only when the stories of every Sprint are done). |
| 07 Sprint 1 Results (planned) | Table | `iteration:"Sprint 1"` | Title, Status, Work Type, Priority, Story Points, Assignees, Parent issue, Milestone | Documented Sprint 1 view (note: only views `01`–`06` exist on the live Project as of 2026-12-05). |

Sprint process chores without story points (for example #37) appear on the Sprint Board, not in the
estimation views 01 and 02. Filters and columns are set through the GitHub API; grouping, sorting,
field sums and the roadmap's date fields can only be set in the web UI (open the view → *View* menu ▾),
then saved:

- **01 Product Backlog:** *Sort by* → Priority.
- **02 Sprint Planning:** *Group by* → Iteration; *Field sum* → Story Points.
- **04 Roadmap:** *Date fields* → Iteration; *Zoom* → Month.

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
  (Repository checks), `Type check, lint, tests and build` (CI), `Tests on Windows` (CI) and
  `Critical journeys and accessibility` (E2E).
- No force-push to or deletion of `main`.

If the repository owner gets GitHub Pro (for example through the GitHub Student Developer Pack), create a
ruleset for `main` with these rules and update this section.
