# Weekwise — Release Plan v0.1.0

**Release:** v0.1.0 — Usable Foundation  
**Course:** Agile Practices and Processes · Free University of Bozen-Bolzano · 2026/2027  
**Team:** 5Guys  
**Sprint:** Sprint 1 of 3 (two weeks; dates to be confirmed by the team)  
**Status:** Planning baseline — no development work is implied to be complete  
**Sources:** Delivery 01 — *Project Concept*; Delivery 02 — *Product Vision and Initial Backlog*

> **Execution boundary.** This file is an implementation-ready plan, **not authorization to implement the application**. Complete the repository/project planning setup first. Begin coding and changing issue states only when the team explicitly starts Sprint 1.

## 1. Purpose and release outcome

**Sprint Goal (as proposed in Delivery 02):** Students can open Weekwise, create courses and assignments, and reliably find their upcoming deadlines in a clear responsive interface.

At the end of the release, a student should be able to find the main sections, add a course, create an assignment linked to it, and see upcoming or overdue deadlines. Information must be preserved between local sessions. The work should form a small, demonstrable product increment rather than disconnected screens.

This release establishes the team's collaboration process and quality baseline. It does **not** include task breakdown, weekly allocations, invitations, opportunity matching, or the advanced decision assistant; those belong to later releases.

## 2. Repository and project setup — configure before coding

### 2.1 Repository identity and access

- [ ] **Create a new private repository:** `weekwise-agile` under an agreed owner; preserve the previous `weekwise` repository unchanged as a historical prototype/reference.
- [ ] Repository display name: **Weekwise — Agile Practices and Processes**.
- [ ] Suggested short description: `University project for planning academic work and lightweight student collaboration, developed iteratively across three Scrum Sprints.`
- [ ] Suggested topics: `weekwise`, `agile`, `scrum`, `student-planner`, `unibz`, `software-engineering`, `sveltekit` (the last one becomes accurate only after the stack is chosen).
- [ ] Confirm whether the repository is personal or organization-owned; invite the other four team members with appropriate access. Never put access tokens or secrets in files.
- [ ] Use the team's actual Git identities for authorship. Do not fabricate activity, approvals, retrospective outcomes, dates, or commits. Follow any course rules about disclosing AI assistance.
- [ ] Add a concise root `README.md` with the **proposed** product, local setup marked *not implemented yet*, course/team context, delivery references, and links to the GitHub Project.
- [ ] Add `.gitignore`, `.editorconfig`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` if the team decides it adds value, and choose a license explicitly rather than assuming one.
- [ ] Add `docs/product/product-vision.md` (living product vision), `docs/product/backlog-baseline.md` (versioned source snapshot), and `docs/agile/` for team agreements, Definition of Done and Sprint Goals.
- [ ] Keep historical course PDF deliverables in `docs/deliveries/` or link them; distinguish the delivered baseline from subsequent refinements.

### 2.2 GitHub Project (one source of truth)

Create **`Weekwise | Agile Development`**, linked to the new repository. GitHub Issues/Project items represent the live backlog; Markdown documents only preserve baseline decisions and historical changes.

| Project field | Type | Values / rule |
|---|---|---|
| Status | Single-select | Backlog; Ready; In Progress; In Review; Done |
| Priority | Single-select | P0 Essential; P1 Important; P2 Optional |
| Story Points | Number | Fibonacci-like scale: 1, 2, 3, 5, 8; blank for epics/non-estimated engineering chores |
| Iteration | Iteration | Sprint 1, Sprint 2, Sprint 3 — two weeks each; agree actual dates before enabling them |
| Work Type | Single-select | Epic; User Story; Bug; Spike; Chore |
| Area | Single-select | Foundation; Academic Work; Planning; Connect; Quality |
| Assignee | Native GitHub field | Responsible team member; may be unset until Sprint Planning |
| Milestone | Native issue field | v0.1.0; v0.2.2; v1.0.0 |

Create the following views: **01 Product Backlog** (priority-ordered table), **02 Sprint Planning** (group by Iteration, sum Story Points), **03 Sprint Board** (current-iteration board by Status), **04 Roadmap** (iterations/milestones timeline), **05 Quality & Release Readiness** (open bugs, blocked work, review items). Use the `Blocked` label rather than creating a sixth workflow status. Any automatic status changes must be tested against the desired workflow.

### 2.3 Issue taxonomy and governance

- [ ] Add six parent Epic issues, `EP-01` through `EP-06`, as **proposed organizational grouping**; these are not additional User Stories and are not assigned Story Points.
- [ ] Create **one issue each for the 20 official User Stories**, with stable `US-01` … `US-20` IDs, user-oriented wording and acceptance criteria taken from Delivery 02. Do not replace them with older `WKW-###` technical issues.
- [ ] Link stories to Epic parent issues. Epics: **EP-01** Application Foundation & Experience (US-01, US-02, US-12); **EP-02** Courses & Assignments (US-03–05); **EP-03** Task Management (US-06–07); **EP-04** Weekly Planning & Guidance (US-08–11, US-17–18); **EP-05** Study Collaboration (US-13–14); **EP-06** Academic Opportunities (US-15–16, US-19–20).
- [ ] Store dependencies through GitHub issue dependency relationships when available, and repeat readable `Depends on US-xx` references in issue descriptions.
- [ ] Set priorities, estimates and **indicative** iterations from Delivery 02. Sprint 1 is a proposal until its Planning event; Sprint 2 and 3 are forecasts, not commitments. Leave US-19 and US-20 without an iteration. US-18 remains an optional Sprint 3 candidate.
- [ ] Add minimal labels: `type:story`, `type:epic`, `type:bug`, `type:spike`, `type:chore`, `blocked`, `needs-refinement`, `hci`, `quality` — use Project fields for Priority, Area and Iteration rather than duplicating them in labels.
- [ ] Add Issue forms: User Story, Bug, Research/Spike; and a PR template with linked Issue, scope, evidence, tests, HCI review and risks.
- [ ] Define roles for Product Backlog ordering, Scrum facilitation and development collaboratively. **Administrator** refers to Sebastiano's project role; do not silently assign official Scrum accountabilities.

### 2.4 Release records and planning-only CI setup

- [ ] Create three **GitHub Milestones**: `v0.1.0 — Usable Foundation`, `v0.2.2 — Academic Planning`, `v1.0.0 — Weekwise MVP`, without inventing dates or completion.
- [ ] Add this file and the other two release plans under `docs/plans/`.
- [ ] Prepare `.github/workflows/repository-checks.yml` to check text/configuration validity (e.g., Markdown format/links where feasible) without pretending application tests exist.
- [ ] Draft `.github/workflows/ci.yml` for application type checks, lint, unit/integration tests and build. **Do not make an empty pipeline report an app-quality pass**; activate its checks only once the project has matching scripts and real tests.
- [ ] Draft `.github/workflows/e2e.yml` for critical user journeys and accessibility checks once a runnable UI exists.
- [ ] Document future tag-triggered release workflow; **do not create tags or GitHub Releases** before real acceptance.
- [ ] Configure PR requirements, review expectations, and branch protection/rulesets where GitHub repository permissions and plan features allow. Record any unsupported restriction and enforce it through team agreement instead.

## 3. Sprint 1 Product Backlog (official Delivery 02 baseline)

**Planned total: 16 Story Points.** Estimates are relative complexity/uncertainty, not hours.

| ID | User story | Priority | SP | Dependencies | Proposed area |
|---|---|---|---:|---|---|
| US-01 | Find my way around | P0 | 2 | None | Foundation |
| US-02 | Keep my information | P0 | 3 | US-01 | Foundation |
| US-03 | Organize courses | P0 | 3 | US-02 | Academic Work |
| US-04 | Track assignments | P0 | 5 | US-03 | Academic Work |
| US-05 | See approaching deadlines | P0 | 3 | US-04 | Academic Work |

### User story descriptions and acceptance criteria

**US-01 — Find my way around (2 SP).** As a student, I want clear navigation so that I can easily find my study information. **Acceptance:** Overview, My Work and Planner are visible; layouts remain usable on narrow screens; keyboard navigation and empty states are understandable.

**US-02 — Keep my information (3 SP).** As a student, I want my data to be stored locally so that I can continue after closing the app. **Acceptance:** First launch prepares local storage; records survive restart; normal startup does not replace saved data; sample data is labeled as such.

**US-03 — Organize courses (3 SP).** As a student, I want to add and maintain my courses so that assignments stay organized. **Acceptance:** Courses can be added, renamed and archived; blank course names show an error; archiving does not delete related assignments.

**US-04 — Track assignments (5 SP).** As a student, I want to record assignments with deadlines so that I know what each course requires. **Acceptance:** Assignment has a title, course and valid due date; it can be edited; effort is optional and unknown effort is clearly shown.

**US-05 — See approaching deadlines (3 SP).** As a student, I want to see upcoming and overdue assignments so that I can plan ahead. **Acceptance:** Items appear in date order; overdue work is distinguishable; selecting an item opens its details; empty lists have a helpful message.

### Proposed implementation order — only after Sprint 1 starts

1. Establish locally runnable app shell and a shared responsive component style (US-01); use the final agreed stack and a minimal modular architecture.
2. Add local persistence, schema setup, safe demo-data initialization and repeatable startup (US-02).
3. Implement courses with validation and archive behavior (US-03).
4. Implement linked assignments and required deadline validation (US-04).
5. Surface upcoming/overdue work, sorted and accessible in the UI (US-05).
6. Review the increment with a real walkthrough, update the README and record feedback.

Engineering chores and accessibility test tasks can be created as sub-issues or linked tasks **without counting their points again**. Avoid creating a second issue with the same outcome as a User Story.

## 4. Branching, reviews and CI rules

- Branch from current `main`: `feat/us-03-course-management`, `fix/us-04-date-validation`, etc. Prefer short-lived branches and frequent integration.
- Use real, focused Conventional Commits such as `feat(courses): allow course archiving` and `test(assignments): reject invalid dates`.
- Each PR links its story (`Closes #…` where appropriate), describes the change, includes test evidence, and addresses usability/accessibility impacts.
- Prefer one teammate review before merge; do not fabricate reviews or use an AI review as a substitute for a required human review.
- CI, once code exists: install with a lockfile, static/type checks, lint, unit tests, data integration tests, build. Add browser E2E for a core course → assignment → deadline flow as soon as runnable.
- Secure defaults: no secrets in Git; runtime data excluded from version control; no external accounts needed for the app; input validation and safe data updates.
- README and architecture notes must describe **what actually works**, not what remains merely planned.

## 5. Scrum events, validation and Definition of Done

**Sprint Planning:** Agree the Sprint Goal, actual sprint dates, available capacity and selected stories. Explicitly confirm or adjust the initial 16 SP proposal.  
**Daily Scrum:** Briefly inspect progress toward the Sprint Goal, blockers and needed adaptations.  
**Backlog refinement:** Clarify ambiguous acceptance criteria, split stories that prove too large, and adjust the ordered backlog.  
**Sprint Review:** Demonstrate real course and assignment workflows, gather feedback and update future priorities.  
**Retrospective:** Capture one or two concrete process improvements with an owner for the next Sprint.

Planned early research: ask a small number of students about planning habits and observe whether they can create/find an assignment without guidance. **Do not claim this research has already occurred.** Record date, method, anonymized feedback and the backlog change it motivated.

**Definition of Done:** The story's acceptance criteria pass; it works in the actual running app; relevant automated tests pass; code is reviewed and integrated; accessibility, responsive behavior and error feedback have been checked; required documentation is updated. A PR merged without all agreed conditions is not automatically Done.

## 6. Release readiness and handoff

- [ ] Story acceptance criteria for US-01–05 are demonstrably met; any unfinished scope stays open.
- [ ] Application starts locally with documented commands and data survives restart.
- [ ] Required CI checks pass and relevant E2E user journey has been exercised.
- [ ] Mobile width, keyboard navigation, empty states and form errors are checked.
- [ ] README and a short demo script match the current increment.
- [ ] Team agrees the Sprint Goal result in Sprint Review; actual observations are recorded.
- [ ] Only after acceptance, create tag and GitHub Release **`v0.1.0`**, with real changes, known limitations and verification notes.
- [ ] Retrospective action(s) and a refined forecast for Sprint 2 are documented.

**Next:** `02_Weekwise_v0.2.2_Academic_Planning.md`. This file becomes the baseline for Sprint 2 only after Sprint 1's actual outcome has been inspected.
