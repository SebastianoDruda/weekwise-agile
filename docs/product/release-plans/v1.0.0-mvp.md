# Weekwise — Release Plan v1.0.0

**Release:** v1.0.0 — Weekwise MVP: Connection & Guidance  
**Course:** Agile Practices and Processes · Free University of Bozen-Bolzano · 2026/2027  
**Team:** 5Guys  
**Sprint:** Sprint 3 of 3 (two weeks; actual dates to be confirmed)  
**Status:** Planned forecast — refine after Sprint 2 Review  
**Prerequisite:** Accepted academic planning increment and resolved/explicitly managed dependencies  
**Sources:** Delivery 01 — *Project Concept*; Delivery 02 — *Product Vision and Initial Backlog*, Sprint 3 and optional backlog

> **Execution boundary.** This is the plan for a future increment, not evidence of completed features, human reviews, student studies, or releases. Do not build it during repository-only setup.

## 1. Purpose and outcome

**Sprint Goal (Delivery 02):** Students can invite classmates to study, keep a simple list of opportunities, and receive explained suggestions for their next task.

This release integrates the academic planner from the first two increments with lightweight collaboration and guidance. A student can draft an invitation and share it through a channel they already use, keep a personal list of relevant academic opportunities, and view an understandable suggestion for what to work on next.

The version-1.0.0 goal is a **complete local MVP**, not a public social platform: no logins, live chat, real-time student directory, third-party scraping or external generative-AI dependency are promised.

## 2. Pre-sprint setup and backlog refinement

- [ ] Inspect Sprint 2's actual accepted work, carryovers, defects, observations and Retrospective actions.
- [ ] Keep using the existing `weekwise-agile` repo and shared `Weekwise | Agile Development` Project: one living Product Backlog, one sprint board filtered to the current iteration, no duplicated GitHub Issues.
- [ ] Confirm Sprint 3 dates, capacity and Sprint Goal during actual Sprint Planning.
- [ ] Check prerequisites: US-13 depends on US-04; US-14 on US-13; US-15 on US-02; US-16 on US-15; **US-17 depends on both US-10 and US-11**.
- [ ] Bring US-13–US-17 into the proposed Sprint 3 selection and the `v1.0.0 — Weekwise MVP` milestone; confirm actual selection based on capacity.
- [ ] Leave US-18 as a **P2 candidate**, not automatically committed. US-19 and US-20 remain unassigned Product Backlog options unless explicitly reselected and re-estimated.
- [ ] Review study observations and usability feedback. Update the Product Vision and issue acceptance criteria only with documented reasons; keep the historical Delivery 02 baseline unchanged.
- [ ] Ensure application CI, E2E and basic automated accessibility checks are running against real code and real user flows before expecting release readiness.

## 3. Sprint 3 Product Backlog (official Delivery 02 baseline)

**Proposed Sprint 3 focus: 16 Story Points.**

| ID | User story | Priority | SP | Dependencies | Area |
|---|---|---|---:|---|---|
| US-13 | Draft a study invitation | P1 | 3 | US-04 | Connect |
| US-14 | Share an invitation | P1 | 2 | US-13 | Connect |
| US-15 | Save useful opportunities | P1 | 3 | US-02 | Connect |
| US-16 | Find relevant saved opportunities | P1 | 3 | US-15 | Connect |
| US-17 | Get an explained suggestion | P1 | 5 | US-10, US-11 | Planning |
| | **Proposed focus total** | | **16** | | |

**US-13 — Draft a study invitation (3 SP).** As a student, I want to prepare an invitation so that I can ask classmates to study together. **Acceptance:** An invitation can start from an assignment or a topic; date, place and message are editable; drafts can be saved locally.

**US-14 — Share an invitation (2 SP).** As a student, I want to copy or share my invitation so that I can send it using a familiar channel. **Acceptance:** Text can be copied; system sharing is optional; the app never reports that a message was delivered automatically.

**US-15 — Save useful opportunities (3 SP).** As a student, I want to save workshops, internships or events so that I can revisit them later. **Acceptance:** Title and category are required; an optional deadline or link can be stored; records persist and sample entries are clearly fictional.

**US-16 — Find relevant saved opportunities (3 SP).** As a student, I want to filter saved opportunities so that I can focus on what interests me. **Acceptance:** Results can be filtered by category and date; tags can be viewed; empty results are clear; links open safely.

**US-17 — Get an explained suggestion (5 SP).** As a student, I want to understand which task to do next so that I can make a better decision. **Acceptance:** Suggestions consider deadlines and remaining effort; reasons are shown; missing estimates are not silently treated as zero.

### Optional Product Backlog — not automatically part of Sprint 3

| ID | User story | Priority | SP | Dependencies | Decision |
|---|---|---|---:|---|---|
| US-18 | Preview a different plan | P2 | 5 | US-09, US-10 | Candidate only if capacity allows |
| US-19 | Save an opportunity to my calendar | P2 | 2 | US-15 | Leave in Product Backlog unless explicitly selected |
| US-20 | See interest-based matches | P2 | 3 | US-16, US-17 | Leave in Product Backlog unless explicitly selected |

**US-18 acceptance:** Preview updates workload without changing saved data; Cancel keeps the original plan; Apply requires an explicit choice.  
**US-19 acceptance:** A calendar file includes the selected event date, works without an online account, and does not promise notifications.  
**US-20 acceptance:** Match reasons identify overlapping interest tags; missing matches are stated honestly; no external recommendation service is required.

> **Refinement note (2026-11-15):** US-19 and US-20 were placed in Sprint 3 and milestone `v1.0.0` as P2 candidates, like US-18, so that every backlog item has an indicative Sprint. They remain optional and are selected only if capacity allows (see the backlog refinement log).

The optional items total **10 SP** (US-18 5, US-19 2, US-20 3). Core scope across three proposed sprints totals **56 SP** (16 + 24 + 16), subject to the team's actual planning decisions and unfinished work. Do not use story points to compare individual productivity.

## 4. Implementation sequence — after Sprint 3 begins

1. **Study Invitations:** implement US-13 draft creation/edit/save from an assignment or a manually entered topic; then US-14 copy/share with no false delivery claim.
2. **Opportunity Radar:** implement US-15 manually saved opportunities with basic validation and persistence; then US-16 category/date filters, tags, empty states and safe external links.
3. **Explained Guidance:** integrate US-17 with the existing workload and baseline priority rules from US-10 and US-11; make every recommendation explainable and deterministic rather than labeling it as AI.
4. **Integrated experience:** review Overview, My Work, Planner and Connect navigation together; reuse existing patterns and avoid introducing a new top-level page for each small feature.
5. **Optional expansion:** evaluate US-18 only with demonstrated capacity and agreement on the Sprint Goal; keep US-19/20 in the Product Backlog by default.
6. **Release stabilization:** regression tests, user walkthrough, fixes, accessibility and documentation, then verification of the final demo.

Tasks may be split further once developers inspect the code, but the official story IDs, user outcomes and acceptance criteria remain traceable. Do not create technical task estimates that inflate the same story's points.

## 5. Product and experience constraints

**Study Invitations**

- [ ] Allow invitation editing and preview before sharing; avoid auto-populating private contact details.
- [ ] Use clipboard/system-share capabilities only with a user-initiated action and provide a fallback when unavailable.
- [ ] Distinguish *draft*, *copied*, and *user-shared* events; never imply delivery, receipt or acceptance.

**Saved opportunities**

- [ ] Keep the directory local and user-managed; mark fictional demo records clearly.
- [ ] Validate optional URLs and dates; prevent unsafe outbound links or untrusted HTML execution.
- [ ] Filters remain useful without an online feed, and a no-result screen explains how to change criteria.

**Explained suggestions**

- [ ] Rules prioritize genuine task states and deadlines; include remaining effort where known.
- [ ] Show the reason for every result and explicitly describe unknown estimates.
- [ ] Suggestions must not automatically move, reschedule, complete or message anything.
- [ ] Empty lists, ties and overdue items produce stable, understandable results.

**HCI quality**

- [ ] Light-first, consistent visual language; optional dark mode only if the team retains it within capacity.
- [ ] Clear semantic controls, keyboard focus, error messages, responsive layouts and readable content.
- [ ] Reduce cognitive load: the main workflow remains assignment → task → plan → next action; Connect enhances it rather than blocking it.
- [ ] Collect and record a small number of student feedback observations if feasible; do not claim that tests or interviews happened unless they actually did.

## 6. Continuous integration, review and release management

### CI and automated tests

- [ ] PR checks perform reproducible install, static/type checks, lint, unit/integration tests, build and relevant E2E.
- [ ] Test invitation save/copy/share fallback, opportunity validation/filtering, deterministic recommendation rules and missed-data cases.
- [ ] Test migration from existing local data and full regression across the `v0.1.0` and `v0.2.2` planning flows.
- [ ] Run automated accessibility checks and practical keyboard/mobile checks; automated WCAG checks are evidence, not a claim of full certification.
- [ ] Release workflow runs only after a reviewed version tag and required checks pass; publish documentation/artifacts as the team has actually prepared them.
- [ ] Keep `main` stable with small PRs, authentic review and no secrets. Don't publish a passing status for missing tests.

### Definition of Done and release criteria

- [ ] Selected stories satisfy documented acceptance criteria and are shown working in the local application.
- [ ] An end-to-end demo can show: course → assignment → tasks → weekly plan/overload → suggestion → invitation → saved opportunity.
- [ ] Existing planning data remains safe, including after migrations and restart.
- [ ] User-facing error, loading and empty states are clear; critical flows are keyboard-usable and usable on mobile widths.
- [ ] All required PR checks pass; reviews, issue status and test outcomes are real and traceable.
- [ ] `README.md` includes accurate quick start, prerequisites, feature scope, architecture summary, tests, demo and known limitations.
- [ ] Sprint Review shows the result to stakeholders; Retrospective records improvements and unresolved work transparently.
- [ ] Only then publish **`v1.0.0`** with release notes, the actual closed Issues, verification evidence and honest limitations.

## 7. Final academic handoff

The delivered repository should let the lecturer inspect the original Product Vision, one prioritized Product Backlog, three Sprint Goals and their actual outcomes, real PRs, CI checks and releases. It should also provide a local runnable demo without requiring university integrations or an external account.

Recommended handoff files: `README.md`, `docs/product/product-vision.md`, `docs/agile/sprint-goals.md`, `docs/agile/definition-of-done.md`, `docs/agile/reviews-and-retrospectives.md`, `docs/architecture/README.md`, plus this plan and the original Delivery PDFs. Avoid creating fictional sprint metrics or artificially backdated release history.

**Future backlog:** US-18/19/20 if not selected, plus new insights discovered from real feedback. The backlog remains editable; v1.0.0 is the agreed MVP target, not a promise that every optional idea will be delivered.
