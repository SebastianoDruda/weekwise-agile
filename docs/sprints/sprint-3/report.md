# Sprint 3 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 5 — Sprint 3 · **Sprint period:** 3 – 16 December 2026
**Release:** `v1.0.0 — Weekwise MVP`

This is the repository version of the **Sprint 3 Report** (Deliverable 5). Sections 1 – 10 follow the
course structure (matching the Sprint 2 report), with the Acknowledgement of AI Use as the final
section; links point directly to the verifiable repository and GitHub evidence for every claim.

> **Verification status (11 December 2026).** This repository version has
> been updated past the submitted Delivery 05 PDF snapshot (6 December; the submitted PDF is preserved in
> `docs/deliveries/05-delivery-sprint-3-report.pdf`). All 12 estimated product and quality items
> (**33 of 33 SP**) were merged in pull request
> [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) on 3 December 2026 and tagged early
> as [`v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) before the
> Sprint Review by the Scrum Master's decision. Following the 5 December audit and Lab #06 Continuous
> Experimentation integration ([experiment.md](experiment.md),
> [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88)):
>
> - **PR [#87](https://github.com/SebastianoDruda/weekwise-agile/pull/87)** merged on 6 December,
>   closing `#83` (`R-1`), `#84` (`R-4`), `#85` (`R-6`), and `#86` (`R-10`) and landing the Sprint 3 kit.
> - **GitHub Project [#4](https://github.com/users/SebastianoDruda/projects/4)** README, View `03`–`06`
>   filters, item fields, assignees, and PR milestones were restored on 6 December by Sebastiano Druda.
> - **PR [#89](https://github.com/SebastianoDruda/weekwise-agile/pull/89)** (Delivery 05 PDF) and
>   **PR [#90](https://github.com/SebastianoDruda/weekwise-agile/pull/90)** (assignment/course
>   deletion lifecycle and Overview empty-state fix) merged on 7 December.
> - **PR [#93](https://github.com/SebastianoDruda/weekwise-agile/pull/93)** (`revisions` → `main`)
>   was approved by Sebastiano Druda (`bdec9d5`) and **merged into `main` on 7 December (`517f937`)**,
>   completing all remaining best-practices proposals (`R-2`, `R-3`, `R-5`, `R-7`, `R-8`, `R-9`),
>   schema v12 / backup v3, assignment completion, startup auto-backups, Content Security Policy
>   (CSP), Dependabot, `Tests on Windows`, Planner/My Work ergonomics, docs sync, and 6 refreshed
>   README screenshots (adding `work-desktop.png`).
> - **PR [#96](https://github.com/SebastianoDruda/weekwise-agile/pull/96)**
>   (`docs/88-user-test-experiment`, 8/8 checks green, merged on 8 December as `fcf8add`) adds moderator preparation & synthetic risk
>   examples ([simulated-feedback.md](simulated-feedback.md)) and updates the `US-17` student target
>   to `3–5`. On **8 December 2026**, **three external student sessions (`P1`–`P3`, `3 of 3–5`)**
>   were conducted, reaching the minimum evaluable cohort (`n = 3`); the `US-17` Learning Card is
>   complete with the team's decision **`Tune`**, confirmed at the Sprint 3 Review on 8 December.
> - **PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97)** (`feat/us-17-refinements`,
>   merged on 8 December) implements the `Tune` refinements: the suggestion now discloses that only
>   assignments with an open task can be suggested and names urgent assignments without open tasks
>   (Candidate B), shows the estimated work not yet planned (Candidate C), and adds the `P2` ergonomics
>   items (clickable Overview counts, deadline status in My Work, `h:mm` hour input). Dependabot now
>   skips major `@types/node` / `typescript` updates; Dependabot PRs `#94` (failing `npm ci`) and
>   `#95` were closed. PRs `#96` and `#97` were merged without a teammate approval and are recorded in
>   the [DoD exceptions](../../agile/definition-of-done.md#exceptions).
> - **PR [#105](https://github.com/SebastianoDruda/weekwise-agile/pull/105)** (9 Dec, reviewed,
>   extended `d7a7690`, approved and merged by Tom Springer) and
>   **PR [#106](https://github.com/SebastianoDruda/weekwise-agile/pull/106)** (approved by Tom
>   Springer 10 Dec, merged 11 Dec) synchronized Sprint 3 closure and Review records.
> - **PR [#107](https://github.com/SebastianoDruda/weekwise-agile/pull/107)** and
>   **Issue [#108](https://github.com/SebastianoDruda/weekwise-agile/issues/108) /
>   PR [#109](https://github.com/SebastianoDruda/weekwise-agile/pull/109)** (Prince Kennedy,
>   10–11 Dec): recorded Prince Kennedy's confirmed contributions and macOS testing (`#107`) and
>   fixed task-row keyboard order (`Change` → `Remove` → editor fields) with an E2E test (`#109`).
> - **PR [#110](https://github.com/SebastianoDruda/weekwise-agile/pull/110)** (Mikias Eyob
>   Woldetsadik, 11 Dec, approved and merged by Sebastiano Druda): replaced the dark-mode toggle
>   switch with a sun/moon theme button (`ThemeSwitch.svelte` and `tests/e2e/theme.e2e.ts`).
> - **PR [#111](https://github.com/SebastianoDruda/weekwise-agile/pull/111)** and
>   **PR [#112](https://github.com/SebastianoDruda/weekwise-agile/pull/112)** (Sebastiano Druda,
>   merged by Mikias Eyob Woldetsadik on 11 Dec): refreshed all 6 README screenshots, added a
>   dark-theme Overview screenshot (`docs/images/overview-dark-desktop.png`), updated `CHANGELOG.md`
>   `[Unreleased]` and test counts (`210` unit / `113` integration / `19` E2E files), and recorded
>   the DoD exception (`#112`).
>
> The Sprint 3 Retrospective and Review were held on **8 December 2026** with all five members, and
> **`#71`**, **`#82`** and Spike **`#88`** were closed the same day (`#88` after PRs `#96` and `#97`
> were merged; minimum `n = 3` reached, Learning Card complete). Milestone `v1.0.0` was closed on
> 9 December, and Prince Kennedy confirmed his section 8 contributions on 10 December (`#107`).
> Because Sprint 3 runs until **16 December 2026**, Mikias Eyob Woldetsadik's confirmation of
> section 8 remains open and is reported transparently as pending rather than backfilled.

## Links

| What | Where |
|---|---|
| Submitted report (Delivery 05, PDF) | [05-delivery-sprint-3-report.pdf](../../deliveries/05-delivery-sprint-3-report.pdf) |
| Task board & Product Backlog (GitHub Project) | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| Source-code repository | <https://github.com/SebastianoDruda/weekwise-agile> |
| Sprint Backlog and task breakdown | [sprint-backlog.md](sprint-backlog.md) |
| Closure kit, audit summary & usability protocol | [closure.md](closure.md) |
| Continuous Experimentation (Lab 6 — Test & Learning Card) | [experiment.md](experiment.md) · [simulated-feedback.md](simulated-feedback.md) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) |
| Review, Retrospective, research log | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| Meeting log | [meeting-log.md](meeting-log.md) |
| Demo script (15 minutes) | [demo-script.md](demo-script.md) |
| Sprint 3 implementation pull request | [PR #80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) |
| Post-`v1.0.0` follow-up pull requests | Merged: [PR #87](https://github.com/SebastianoDruda/weekwise-agile/pull/87) · [PR #89](https://github.com/SebastianoDruda/weekwise-agile/pull/89) · [PR #90](https://github.com/SebastianoDruda/weekwise-agile/pull/90) · [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93) · [PR #96](https://github.com/SebastianoDruda/weekwise-agile/pull/96) (`US-17` records) · [PR #97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) (`US-17` refinements) · [PR #98](https://github.com/SebastianoDruda/weekwise-agile/pull/98)–[PR #107](https://github.com/SebastianoDruda/weekwise-agile/pull/107) · [PR #109](https://github.com/SebastianoDruda/weekwise-agile/pull/109)–[PR #112](https://github.com/SebastianoDruda/weekwise-agile/pull/112) |
| Release notes & GitHub Releases | [docs/releases/v1.0.0.md](../../releases/v1.0.0.md) ([GitHub `v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0)) · [docs/releases/v1.0.1.md](../../releases/v1.0.1.md) ([GitHub `v1.0.1`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1)) |
| Hosted CI, E2E & Repository checks (`main`) | [CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142060) · [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142037) · [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142051) |
| Sprint 3 process & experimentation issues (all closed 8 December) | [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) · [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) |

## 1. Sprint Goal and Sprint Backlog

**Sprint Goal (unchanged from Delivery 02):** *Students can invite classmates to study, keep a simple
list of opportunities, and receive explained suggestions for their next task.* Sprint 1 established
courses, assignments, deadlines and local SQLite persistence; Sprint 2 added task breakdowns,
weekly capacity, overload warnings, priorities and backup/restore. Sprint 3 completes the Weekwise
MVP by connecting personal planning with lightweight classmate collaboration, a personal
opportunity collection and transparent task guidance.

The Sprint 3 scope comprised the **16 SP core forecast** (`US-13` – `US-17`, five P1 stories across
Study Invitations, Saved Opportunities and Explained Suggestions), plus the **10 SP optional P2
stories** (`US-18` – `US-20`: plan preview, `.ics` calendar export, interest-based matching) and the
**7 SP quality/spike candidates** carried from Sprint 2 (`#39` – `#42`: Undo after archiving,
database failure recovery page, concurrent-edit detection, and best-practices review 101–300) —
**33 story points** in total ([Sprint Backlog](sprint-backlog.md)). In addition, Sprint-level chores
`#70` (cross-platform LF line endings) and `#71` (Sprint 3 coordination) carried zero story points so
velocity counts only product and engineering work.

Refinement kept the MVP strictly local and honest: study invitations never send messages or store
contact details, external opportunity links accept only `http`/`https` schemes and show the target
host, `.ics` calendar files include no alarms, interest matching uses exact local tag overlap, and
*Suggested next* explicitly treats missing estimates as *Not estimated* rather than zero.

## 2. Planned versus completed work

All 12 estimated product and quality items (**33 of 33 story points**) were implemented, reviewed in
[PR #80](https://github.com/SebastianoDruda/weekwise-agile/pull/80), and merged into `main` on
3 December 2026. Zero product story points remain incomplete or carried over.

| Item | Functionality | Priority | Planned | Done | Evidence |
|---|---|---|---:|---:|---|
| US-13 | Draft a study invitation | P1 | 3 | 3 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`3276644`) |
| US-14 | Share an invitation | P1 | 2 | 2 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`7a53451`) |
| US-15 | Save useful opportunities | P1 | 3 | 3 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`cbedb99`) |
| US-16 | Find relevant saved opportunities | P1 | 3 | 3 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`a3c4be7`) |
| US-17 | Get an explained suggestion | P1 | 5 | 5 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`ca59ba3`) |
| US-18 | Preview a different plan | P2 | 5 | 5 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`d5d30e6`) |
| US-19 | Save an opportunity to my calendar | P2 | 2 | 2 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`fa45510`) |
| US-20 | See interest-based matches | P2 | 3 | 3 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`e6c4834`) |
| `#39` | Undo after archiving a course | P2 | 1 | 1 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`747a814`) |
| `#40` | Friendly recovery page for database failures | P2 | 2 | 2 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`5854c7c`) |
| `#41` | Detect concurrent edits of an assignment | P2 | 3 | 3 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`8d95736`) |
| `#42` | Spike: review best practices 101–300 | P1 | 1 | 1 | PR [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) (`dd93fd0`) |
| **Total** | | | **33** | **33** | Merged 3 December 2026 |

**Completed post-audit & hardening follow-ups (6–7 December 2026):** `#83` (`R-1`), `#84` (`R-4`),
`#85` (`R-6`), and `#86` (`R-10`) plus the Lab #06 kit were reviewed and merged in PR `#87` (6 Dec,
closing `#83`–`#86`); the Delivery 05 PDF merged in PR `#89` (7 Dec); deletion lifecycle gaps merged
in PR `#90` (7 Dec); and the remaining best-practices proposals (`R-2`, `R-3`, `R-5`, `R-7`, `R-8`,
`R-9`) plus `v1.0.1` improvements, docs alignment and refreshed screenshots were approved by
Sebastiano Druda (`bdec9d5`) and merged into `main` in PR `#93` (`517f937`, 7 Dec).

**Non-story / closure work (status at 11 December 2026):** All 33 SP of feature and quality work are
Done (and Sprint chore `#70` plus `#83`–`#86` are closed). The process and validation items below
were closed on 8 December, and Prince Kennedy confirmed section 8 on 10 December (`#107`); only Mikias
Eyob Woldetsadik's confirmation stays open until the Sprint ends on 16 December:

- **`#71` (Sprint 3 coordination, 0 SP):** Closed on 8 December after the Retrospective rated it
  partly effective. Member availability and twice-weekly check-ins were not recorded, and this is
  left as it is rather than backfilled.
- **`#82` (Sprint 3 Review, evaluation & Retrospective, 0 SP):** The Sprint 3 Retrospective
  (10:00 – 13:00, section 7) and the Sprint 3 Review (14:00 – 15:00) were both held on 8 December with
  all five members; the Review confirmed the `US-17` Learning Card decision `Tune`
  ([record](../../agile/reviews-and-retrospectives.md#sprint-3-review--2026-12-08)). The Product Owner
  name (Usman Rafiq, course professor) was recorded on 9 December. `#82` was closed on 8 December and
  milestone `v1.0.0` on 9 December; Prince Kennedy confirmed section 8 on 10 December (`#107`), and
  Mikias Eyob Woldetsadik's confirmation remains open.
- **`#88` (Spike: Validate `US-17` explained task suggestions, 0 SP):** `3 of 3–5` external student
  sessions completed (`P1`–`P3` on 8 December; minimum `n = 3` reached) and the Learning Card is
  complete (decision `Tune`); closed on 8 December after PR `#96` (records) and PR `#97` (refinements)
  were merged.

## 3. Product increment

Sprint 3 delivers the complete local **Weekwise MVP (`v1.0.0`)**:

- **Connect section (`US-13` – `US-16`, `US-19`, `US-20`):** Students draft local study invitations
  from an assignment or any topic, preview the exact shareable text, copy it to the clipboard, hand
  it to the device's share menu or open an email draft (`Copied` / `Passed to your share menu`,
  without claiming delivery). They also maintain a personal collection of workshops, internships,
  events, scholarships and competitions with validated `http`/`https` links, bookmarkable URL filters
  that work without JavaScript, RFC 5545 `.ics` calendar exports (all-day events without reminders),
  and deterministic interest-tag matching with plain-language match reasons. Sample data now includes
  three clearly labelled *Sample* opportunities.
- **Explained Guidance & Plan Preview (`US-17`, `US-18`):** The *Overview* surfaces a single
  *Suggested next* task with deterministic reasons (deadline proximity, remaining estimated effort,
  work per day, already planned time, and explicit handling of unknown estimates). In the *Planner*,
  *Preview the effect* calculates day-by-day and week-level workload changes for candidate study
  hours before saving anything.
- **Durability, Error Recovery & Concurrency (`#39` – `#41`):** Archiving a course shows an
  immediate *Undo* action; unreadable, locked or newer-version SQLite databases show a dedicated
  recovery page naming the database file without modifying newer schemas or logging personal data;
  and concurrent edits across two tabs detect conflicts (`409`) and present a side-by-side field
  comparison table without silently overwriting typed input.
- **Database & Backups:** Migrations 8–11 advance the local SQLite schema to version 11
  (`invitations`, sharing timestamps, `opportunities`, `interests`). Backup format version 2 exports
  all eight collections while continuing to validate and restore version 1 backups from `v0.1.0` –
  `v0.2.2`.
- **Post-`v1.0.0` hardening & `v1.0.1` release ([PR #90](https://github.com/SebastianoDruda/weekwise-agile/pull/90), [PR #93](https://github.com/SebastianoDruda/weekwise-agile/pull/93), [PR #97](https://github.com/SebastianoDruda/weekwise-agile/pull/97)–[#99](https://github.com/SebastianoDruda/weekwise-agile/pull/99)):**
  Adds permanent assignment and empty-archived-course deletion plus Overview archived empty-state
  protection (`#90`), assignment completion and reopening (*Completed* section in My Work), My Work
  course filtering, Planner *Copy last week*, *Undo* on session removal, and week `.ics` export.
  Migration 12 adds `assignments.completed_at` (**schema version 12**), moving exports to **backup
  format version 3** while restoring v1 and v2 backup files; startup writes automatic backup copies
  into `data/backups/` (keeping the newest 7); `vite.config.ts` adds a strict Content Security Policy
  (`script-src 'self'` nonce, `frame-ancestors 'none'`, `object-src 'none'`); all remaining
  best-practices proposals (`R-2` type scale & `tabular-nums`, `R-3` semantic color tokens, `R-4`
  repeated-`Escape` unsaved-edit guard, `R-5` 44 px coarse-pointer touch targets, `R-7` explicit
  read-transaction export & moving-data docs, `R-8` 100/1,000/5,000 workload `EXPLAIN QUERY PLAN`
  test, `R-9` keyboard journey + 409 draft test) and Dependabot / `npm audit` /
  `Tests on Windows` CI are live on `main`. Release `v1.0.1` (8 December) also shipped the `US-17`
  `Tune` refinements + `P2` ergonomics (`#97`) and optional dark mode (`#98`).
- **On `main` since `v1.0.1` (8–11 December, unreleased):** Added the PolyForm Noncommercial 1.0.0
  `LICENSE` (`#100`), fixed task-row keyboard Tab order from *Change* → *Remove* → editor fields
  (`#108`/`#109`), replaced the dark-mode switch with a sun/moon theme button (`#110`), and
  refreshed all 6 README screenshots plus a dark-theme Overview screenshot (`#111`).

**Verification evidence:**

- **Local verification** on `v1.0.0` (`d5d30e6` macOS / `7ce9803` Windows: **191 unit tests** + **104
  SQLite integration tests** + **143 E2E tests**), extended on `revisions` / `main` (`bdec9d5` on clean
  macOS by Sebastiano Druda & Windows by Tom Springer): `540` `svelte-check` files (`0` errors/warnings),
  **193 unit tests** (20 files), **112 SQLite integration tests** (15 files, including transactional
  backup exports, auto-backups, Migration 12 and seeded 1,000-assignment query-plan checks), and
  **160 Playwright E2E tests passing** (0 failed across 18 E2E files including `keyboard-journey.e2e.ts`
  and Pixel 7 coarse-pointer assertions). Plus manual Windows verification of restoring a `v1.0.0` format
  v2 backup into format v3 and inspecting all 23 live routes for zero CSP or console errors.
- **Hosted GitHub Actions** on `main` (`517f937`): `CI` (including `Tests on Windows`), `E2E`,
  `Repository checks`, and `Dependabot Updates` all green; `Release` workflow passed on tag `v1.0.0`
  ([run](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47089774825)); 8/8 checks green
  on PR `#96` and PR `#97` before merging.
- **After the `US-17` refinements (PR `#97`, 8 December):** **206 unit tests**, **113 integration
  tests** and **162 Playwright E2E tests** (including two new journeys: Overview counts and My Work
  deadline status) pass locally on macOS; `npm run check` and `npm run lint` are clean.
- **Current `main` (`46d76a8`, 11 December 2026):** **210 unit tests** (21 files), **113 SQLite
  integration tests** (15 files), and **187 Playwright E2E + `axe-core` tests** across **19 E2E
  files** (including dark-theme accessibility scans in `tests/e2e/theme.e2e.ts` and the `#109`
  task keyboard-order test in `tests/e2e/tasks.e2e.ts`), with `CI`, `E2E`, and `Repository checks`
  green on GitHub Actions.

Evidence: [demo script](demo-script.md) · [Overview screenshot](../../images/overview-desktop.png) ·
[Dark theme Overview screenshot](../../images/overview-dark-desktop.png) ·
[My Work screenshot](../../images/work-desktop.png) · [Planner screenshot](../../images/planner-desktop.png).

## 4. Stakeholder feedback

As of **8 December 2026**, **`3 of 3–5` external student usability & `US-17` experiment sessions (`P1`–`P3`) have been completed**, which reaches the minimum evaluable cohort (`n = 3`) defined in the Test Card. The
structured MVP evaluation protocol is in
[closure.md, section 4](closure.md#4-student-usability-evaluation), paired with the focused
`US-17` experiment in [experiment.md](experiment.md) and moderator prep in
[simulated-feedback.md](simulated-feedback.md) (`#88`).

**Findings from `P1` (`2026-12-08`, build `517f937` on `data/demo.db`):**

- **Usability & overall impression:** `P1` rated the interface clear, simple, and well-organized, and
  **100% logical / self-explanatory**, highlighting clear overdue indicators, relative deadline
  badges (`due in 5 days`), duration visibility, course filtering, task progress bars, *Add
  assignment* placement, Planner clarity, Connect familiarity, and the discoverable *How this
  suggestion is made* toggle (`0` blockers `> 60 s`; noted first-time users might need a moment to
  discover everything, noted no dark mode, and would use the tool professionally if adapted to their
  use case).
- **Task discovery & flow observation:** `P1` paused briefly when trying to navigate from *My Work* to
  *Planner* to schedule a task (resolved independently without intervention).
- **`US-17` baseline & edge-case behavior (`P1`):** In baseline (`/work`), `P1` prioritized overdue
  (*Sprint retrospective notes*) and due-today (*Normalization quiz*) work first before comparing
  workload and moving to tomorrow's task. On Overview (`/`), `P1` understood why `Solve exercises 1–4`
  was suggested (recognizing no tasks were entered on the other two assignments) and in **Probe 2**
  (controlled divergence `+3d / 30 min` vs. `+4d / 300 min`) correctly explained why the heavier
  `+4d` task was suggested (*needs more work and is better to split*). Nonetheless, `P1` still
  chose to handle overdue and due-today zero-task work first (**`O` reasoned override**; `0/1` ranking
  confusion), and explicitly noted that *How this suggestion is made* does **not** state that
  assignments without tasks are ignored. (Probe 3 `Not estimated` / `plannedMinutes` was `N/T`.)

**Findings from `P2` (`2026-12-08`, build `517f937` on `data/demo.db`):**

- **Usability & overall impression:** `P2` rated the interface clear and well-organized, found it
  clear what to do, and confirmed adding assignments makes sense (`0` blockers `> 60 s`).
- **`US-17` baseline & Probes 1 / 2 / 3A (`P2`):** `P2` understood that tasks are listed first and
  that assignments without tasks are omitted from *Next tasks* / *Suggested next*, while providing a
  **second independent confirmation (`2/2`)** that *How this suggestion is made* should explicitly
  state that assignments without tasks are not shown. In **Probe 1**, `P2` stated they would still
  tackle the overdue and due-today assignments first (**`O` reasoned override**, matching `P1`). In
  **Probe 2** (`+3d / 30 min` vs. `+4d / 300 min`), `P2` agreed that recommending the higher-effort
  assignment before the lighter one makes sense to split workload better (`Yes` comprehension, `No`
  ranking confusion). In **Probe 3 Part A** (`Requirements document`), `P2` understood that one task
  has no time estimate so real effort may take longer (`Correct`; **Probe 3 Part B** `2 h planned`
  vs. `35 min/day` was `N/T`).
- **Concrete UX improvement suggestions (`P2`):** (1) Make deadlines easier to spot and highlight
  overdue assignments visually in *My Work* (not only on *Overview*); (2) make the *Overview*
  `overdue` and `due in the next 7 days` stat cards clickable to jump directly to matching items;
  and (3) support `hours:minutes` (`hh:mm`, e.g., `3:30`) in addition to decimal hours (`3.5h`) in
  effort/time inputs.

**Findings from `P3` (`2026-12-08`, build `517f937` on `data/demo.db`):**

- **Usability & overall impression:** `P3` found the grouping of courses, assignments and tasks clear,
  described the interface as clean and organized, considered the *Overview* useful and the progress
  indicators visible, and valued the integration between assignments and the *Planner*. The
  participant stated they would use Weekwise in examination periods or weeks with overlapping
  deadlines (`0` blockers `> 60 s`).
- **`US-17` baseline & Probes 1 / 2 / 3 (`P3`):** In the baseline, `P3` started with the overdue
  *Sprint retrospective notes* and then the due-today *Normalization quiz*, using deadlines first
  while also weighing the time each activity needs (decision time `N/T`). On the *Overview*, `P3`
  stated without coaching that `Solve exercises 1–4` (`SQL exercise sheet 3`) is suggested because it
  is an open task due within two days, and in **Probe 1** understood why the two urgent assignments
  without tasks are not eligible. In **Probe 2** (`+3d / 30 min` vs. `+4d / 300 min`), `P3` described
  the workload-based recommendation and the deadline-ordered list as complementary and agreed with
  the heavier pick (`Yes` comprehension, `No` ranking confusion). `P3` understood the suggestion as
  advisory, valued keeping manual control, and still put the overdue and due-today assignments first
  (**`O` reasoned override**). **Probe 3 Part A** was `Correct` (`3 h 30 min` is a lower bound because
  *Review with the team* has no estimate), and **Probe 3 Part B** was `Correct` (after planning
  `120 min`, the daily effort stays `35 min/day` because planning is not completing; `2 h` planned is
  shown separately; `90 min` of known estimated effort is not yet covered; unknown effort comes on
  top).
- **Improvement suggestions (`P3`):** (1) a small reminder next to the recommendation for urgent
  assignments that have not yet been broken into tasks — the **third independent Candidate B signal
  (`3/3`)**; (2) an explicit *not yet planned* effort figure (Candidate C); and, as non-blocking
  ideas, (3) more visual customization and (4) recurring weekly availability in the *Planner*.

Internal review, quality analysis, and Continuous Experimentation (Lab #06) produced concrete backlog and codebase adaptations:

- **PR `#80` teammate review (3 December):** Jacob Wieser reviewed the first six commits (`US-13` –
  `US-17`, `#70`). Tom Springer verified the Windows suite and selected four high-value follow-ups
  from Spike `#42` (`docs/architecture/best-practices-review-101-300.md`, which scored 122 ✅, 65 ◐,
  4 ✗ across 200 practices): **R-1** (drawer resize `inert` bug), **R-4** (RouteModal unsaved-edit
  guard), **R-6** (planned-session cascade warning on task removal), and **R-10** (CI fail-fast and
  tag-on-`main` verification).
- **5 December repository & GitHub Project audit:** Identified four unclosed Epics (`#21`, `#24`,
  `#25`, `#26` — closed on 5 December), stale `needs-refinement` labels (`#39`–`#41`), outdated
  Milestone descriptions, broken relative links in GitHub Releases `v0.2.2`/`v1.0.0`, empty filter
  configurations and stale README on Project `#4`, missing Sprint 3 records, and minor dead code. This
  resulted in issues `#82` – `#86` and the cleanup branch prepared for `v1.0.1`.

### Continuous Experimentation (Lab 6)

Reviewing all Sprints 1–3 backlog items (`US-01` – `US-20`, `#39` – `#42`) highlighted an imbalance
between strong **technical feedback** (305 Vitest + 160 Playwright/`axe-core` tests passing) and
missing **external product feedback** (all hypotheses in [Product Vision](../../product/product-vision.md#hypotheses-to-validate)
remained unchecked prior to `P1`–`P3`). Prioritizing unvalidated assumptions on an **Importance vs. Evidence** matrix
identified **`US-17` (*Get an explained suggestion* on the *Overview*)** as our highest-risk
unvalidated assumption, primarily concerning **Desirability** and our core **Value hypothesis**
(feasibility is proven by automated tests, and operational viability risk is low because Weekwise
runs locally with zero external AI cost). Code inspection revealed three specific edge cases to test:
(1) Overview (`src/routes/+page.svelte`) shows both *Suggested next* (`SUGGESTION_RULES` in
`src/lib/domain/planner/suggestion.ts`) and *Next tasks* (`PRIORITY_RULES` in
`src/lib/domain/planner/priorities.ts`), which disagree whenever daily workload overrides strict
due-date order; (2) `suggestionTasks()` (`src/lib/server/planner/suggestion.ts`) inner-joins `tasks`,
meaning zero-task assignments (including overdue *"Sprint retrospective notes"* in `sample-data.ts`)
are omitted from *Suggested next*; and (3) `minutesPerDay` divides estimated effort without
subtracting already `plannedMinutes`.

- **Chosen experiment technique & Test Card:** Because an online A/B test is unsuitable for Weekwise
  (insufficient user numbers for statistical power, local single-user SQLite architecture with zero
  accounts or telemetry by design, need for qualitative comprehension evidence, and peer spillover
  risk in a university cohort), we prepared a **Moderated Task-Based Single-Feature MVP Validation
  Experiment** targeting **3–5 external university students** before 16 December (reduced from the original 5–8 target due to Sprint 3 time constraints) on
  `WEEKWISE_DB_PATH=data/demo.db npm start`. Each participant selects a next task from plain deadlines
  first, then inspects *Suggested next* on `/`, explains the rule and *Not estimated* caveat in their
  own words, and chooses whether to act on it or make a reasoned override. Success thresholds
  (*Actionable, Accessible, Auditable* metrics): **≥ 75%** unassisted comprehension, **≥ 75%**
  informed action or reasoned override without mistaking *Suggested next* for *Next tasks*, and
  **≤ 1** blocking misunderstanding.
- **Product Backlog adaptation (6 December):** **Added** Spike
  [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) (`type:spike`, `hci`, `0 SP`),
  **modified** [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) and
  [closure.md](closure.md) to include reviewing the Learning Card, and **reprioritized** this
  validation ahead of hypothetical Sprint 4 enhancements (`R-2`/`R-3`/`R-5`/`R-7`–`R-9`), recorded in
  [backlog-baseline.md](../../product/backlog-baseline.md#refinement-log) and
  [product-vision.md](../../product/product-vision.md#hypotheses-to-validate).
- **Evidence, Learning Card & limitations (`3 of 3–5` complete, `n = 3`):** **`P1`–`P3`
  (`2026-12-08`, `517f937`)** meet all Test Card thresholds: `3/3` unassisted comprehension
  (including Probe 2 `+4d` vs. `+3d` in every session), `3/3` informed action or reasoned override
  (all `O`, favoring overdue/due-today work), `0/3` ranking confusion and `0/3` blockers; Probe 3
  Part A was `Correct` in `2/2` tested sessions (`P2`, `P3`) and Part B in `1/1` (`P3`), with
  `N/T` recorded elsewhere. The recurring finding is a **`3/3` Risk 2 / Candidate B signal**: every
  participant asked that the suggestion disclose or remind them about urgent assignments without
  open tasks; `P3` also asked for an explicit *not yet planned* effort figure (Candidate C), while
  relabelling the two Overview sections (Candidate A) is not supported (`0/3` confusion). Applying
  the decision table in [experiment.md](experiment.md#7-backlog-impact--decision-rules-persevere--tune--pivot),
  the team recorded the outcome **`Tune`** ([Learning Card](experiment.md#6-learning-card--known-limitations-n--3-tune)),
  confirmed at the Sprint 3 Review on 8 December: the `SUGGESTION_RULES` ranking stays unchanged; *How this
  suggestion is made* states that only assignments with an open task can be suggested; an Overview
  note lists overdue / due-within-2-days assignments without open tasks, each linked to its page; and
  the remaining known estimated effort not yet planned (`max(0, estimated − planned)`) is shown
  without changing `minutesPerDay`. Small UX follow-ups from `P2` (clickable *Overview* stat cards,
  overdue/due status in *My Work*, `h:mm` effort input alongside decimal hours) are included. These
  refinements are implemented in the follow-up `US-17` refinement PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) and released in `v1.0.1` (see
  [`CHANGELOG.md` `[1.0.1]`](../../../CHANGELOG.md#101--2026-12-08--sprint-3-weekwise-mvp-patch));
  dark mode (`P1`) shipped in `v1.0.1` (`#98`) and was refined to a sun/moon theme button on `main`
  (`#110`), while visual customization and recurring weekly availability (`P3`) are logged as future
  Product Backlog refinements. The Review discussion explicitly notes the limitations: a small non-random sample
  (`n = 3`, reduced target `3–5` — qualitative, directional evidence rather than statistical
  significance), a controlled 15-minute demo dataset instead of multi-week semester use, a potential
  observer effect, a fixed baseline-then-explained ordering, and decision times that were not
  measured (`N/T`).

## 5. Impediments and challenges

- **Bundled delivery vs. independent feature tracks:** Although Sprint 3's tracks were intentionally
  decoupled, implementation happened in one combined PR (`#80`) rather than separate paced PRs, which
  increased review batch size and left single-story PRs `#74`–`#79` closed without merge.
- **Early `v1.0.0` release and unreviewed documentation PRs:** `v1.0.0` was tagged on 3 December
  before the Sprint Review, and `#73`, `#81` plus `7ce9803` reached `main` without pre-merge
  approvals ([DoD exceptions](../../agile/definition-of-done.md#exceptions)).
- **GitHub Project & documentation drift (resolved 6–7 December):** Project `#4` views (`03`–`06`)
  initially lacked their documented filters, four completed Epics remained in *Backlog*, and docs lagged
  behind `connect/` until the 5 December audit; Sebastiano Druda restored the Project `#4` views, README,
  assignees and milestones on 6 December, and docs were fully synchronized across PR `#87` and PR `#93`.
- **Cross-platform line endings (`#70`):** Adding `.gitattributes` fixed Windows Prettier checks on
  fresh clones (`#80`), though pre-existing Windows working trees needed a one-time index refresh.
  Merged PR `#93` added a dedicated **`Tests on Windows`** CI job so Windows regressions are caught
  automatically on GitHub Actions.

## 6. Process improvement

Following the Sprint 2 Retrospective, three actions (`#70`, `#71`) were carried into Sprint 3:

1. **Cross-platform LF line endings (`#70`) — Effective:** `.gitattributes` (`* text=auto eol=lf`)
   and restored GitHub Actions kept `CI`, `E2E` and `Repository checks` green across macOS, Linux
   and Windows.
2. **Share development work (`#71` Action 1) — Partially met:** Three members actively contributed
   through shared implementation co-authoring and documented reviews (`SebastianoDruda`,
   `wieserjac`, `tom-spri`, plus Tom's audit and `#83`–`#86` fixes), meeting the >= 3 members check.
   However, bundling PR `#80` and lacking assignees on Sprint 3 issues fell short of independent
   member-owned PR tracks.
3. **Make coordination visible (`#71` Action 2) — Partially met / incomplete:** Sprint 3 iteration
   dates (`3 – 16 December`) were aligned before Day 1 (2 December), but individual availability,
   twice-weekly check-in logs and the Product Owner name were still missing on 5 December.

| Process area | Sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|
| Peer review | Approvals after merge | Pre-merge approval on `#56`–`#65`; `#67`–`#69` unreviewed | Multi-reviewer check on `#80`; `#73`/`#81`/`7ce9803` unreviewed |
| Planning & board | Late Planning, wrong dates | Selection recorded; dates fixed late; no availability | Dates fixed Day 1; Epics/views/assignees drifted until 5 Dec audit |
| Participation | Implementation concentrated | 5-member local testing; coding on 1 member | 3 members co-authored/reviewed PR `#80` + audit fixes; 2 unrecorded |
| Release & checks | Early release before Review | Held for Review; Actions quota workaround | Early `v1.0.0` before Review; Actions green + `R-10` hardening |

## 7. Sprint 3 Retrospective

**Held on 8 December 2026, 10:00 – 13:00, with all five members** (Sebastiano Druda, Tom Springer,
Jacob Wieser, Prince Kennedy, Mikias Eyob Woldetsadik), before the Sprint 3 Review. The full record is
in [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md#sprint-3-retrospective--2026-12-08).

- **Sprint 2 actions:** `#70` (LF line endings) effective; `#71` member-owned tracks partly effective
  (one bundled PR `#80`, no recorded implementation PRs by Prince Kennedy and Mikias Eyob Woldetsadik);
  `#71` dates, availability and check-ins partly effective (dates correct from Day 1, availability and
  check-ins not recorded, written coordination from 5 December).
- **What helped us:** the layered architecture (ADR 0005); Spike `#42` turned into ten concrete fixes
  (`R-1` – `R-10`); restored CI on Linux and Windows, with local macOS checks; the Lab 6 Test Card and
  Learning Card for `US-17` (`P1` – `P3`, improvements in `#97`); Tom Springer's 5 December audit.
- **What slowed us down:** releasing `v1.0.0` on Day 1, before the Review; one large PR instead of
  tracks; merges without prior approval (`#73`, `#81`); student testing after the release; late
  coordination records.

**Agreed improvement actions (for any continuation of the project):**

1. **One PR per member-owned track, with board and docs updated in the same PR** — owners Sebastiano
   Druda and Tom Springer; check: zero Definition of Done exceptions on `main` and at least 3 distinct
   PR authors.
2. **Test with students mid-Sprint, before tagging a release** — owners Tom Springer and Jacob Wieser;
   check: the Learning Card and the Sprint Review notes are merged to `main` before a release tag.

## 8. Individual contributions

Product priorities, scope and design tradeoffs were discussed across the team, while Git history,
PR reviews and issue activity provide the primary traceable record. Contributions below reflect
verified evidence through **11 December 2026**. Prince Kennedy confirmed his row on 10 December 2026.
Mikias Eyob Woldetsadik's confirmation is still pending before final submission.

- **Sebastiano Druda** — Scrum Master and repository administrator: led Sprint 3 implementation in a
  shared Claude Code session (delivering `US-13` – `US-20` and `#39` – `#42` in PR `#80`), updated
  Sprint dates (`#73`), prepared and published `v1.0.0` (`#81`), updated `README.md` (`7ce9803`),
  reviewed and merged PR `#87` (6 Dec), restored GitHub Project `#4` README/views/assignees/milestones
  (6 Dec), prepared Delivery 05 (`PR #89`), authored PR `#90` (lifecycle deletions), implemented the
  `revisions` hardening track (`R-3`, `R-5`, `R-7`, `R-8`, assignment completion, CSP, startup
  auto-backups, Windows CI, Dependabot, Planner & My Work ergonomics), verified/approved PR `#93`
  on macOS (`160` E2E passed), merged PRs `#96`–`#104` and published `v1.0.1` on 8 December, recorded
  the PO name / closure sync (`#104`, `#105`, `#106`), closed `#71`/`#82`/`#88` and milestone
  `v1.0.0`, reviewed/approved Mikias Eyob Woldetsadik's sun/moon theme button (`#110`), merged `#107`
  and `#109`, and refreshed the README, screenshots and DoD exception records (`#111`, `#112`).
- **Tom Springer** — verified Sprint 3 on Windows (`295` Vitest tests, `check`, `lint`), reviewed and
  approved PR `#80` recommending `R-1`/`R-4`/`R-6`/`R-10`, co-authored Sprint 3 commits, conducted
  the full 5 December repository & GitHub Project audit, closed completed Epics (`#21`, `#24`, `#25`,
  `#26`), fixed Release notes/milestones/labels, implemented `#83`–`#86` + dead-code cleanup (PR `#87`),
  drafted the Sprint 3 documentation kit/report and Lab #06 Continuous Experimentation dossier
  (`experiment.md`, `#88`), reviewed and approved PR `#89`, reviewed PR `#90` and added Overview
  empty-state/cascade fixes (`366c701`), verified `revisions` on Windows (including `v1.0.0` backup v2→v3
  restore and 23-route CSP verification), implemented `R-2` and `R-9`, aligned repository Markdown docs,
  refreshed 6 README screenshots (adding `work-desktop.png`), merged PR `#93` (`517f937`), authored
  `US-17` moderator prep (`simulated-feedback.md`, `PR #96`), facilitated the three external
  student sessions (`P1`–`P3`, 8 Dec), reviewed, pushed cleanup commit `d7a7690`, approved and merged
  PR `#105` (9 Dec), and reviewed and approved PR `#106` (10 Dec).
- **Jacob Wieser** — co-authored Sprint 3 commits in the shared session and reviewed the first six
  commits of PR `#80` (`US-13` – `US-17`, `#70`), validating migrations, link checks and sharing
  timestamps.
- **Prince Kennedy** — On 10 December 2026, tested the running app on macOS (`http://localhost:3000`,
  a separate demo database): sample data, Overview, My Work, Planner, Connect and a backup download.
  Every one of those checks worked. Was not at the student sessions on 8 December. The same day, opened
  [#108](https://github.com/SebastianoDruda/weekwise-agile/issues/108) and fixed the task-row keyboard
  order in [#109](https://github.com/SebastianoDruda/weekwise-agile/pull/109), so Tab goes from Change
  to Remove and then into the editor. Drafted with AI assistance (Cursor).
- **Mikias Eyob Woldetsadik** — On 11 December 2026 (`micomiki`), authored
  [PR #110](https://github.com/SebastianoDruda/weekwise-agile/pull/110) (approved and merged by
  Sebastiano Druda), replacing the dark-mode toggle switch with a sun/moon theme button and updating
  `tests/e2e/theme.e2e.ts`, and merged documentation PRs `#111`–`#112`. *Further Sprint 3
  contribution details (testing, external evaluation, Review participation and hours) to be confirmed
  and added by the member before 16 December.*

## 9. Next Sprint direction

If Weekwise continued into a hypothetical **Sprint 4**, three priorities stand out after delivering
`v1.0.0` and merging the `v1.0.1` hardening track (`PR #93`):

1. **Verify the `US-17` `Tune` refinements in `v1.0.1`:** The refinements are merged
   in PR [#97](https://github.com/SebastianoDruda/weekwise-agile/pull/97) and released in `v1.0.1` (see
   [`CHANGELOG.md` `[1.0.1]`](../../../CHANGELOG.md#101--2026-12-08--sprint-3-weekwise-mvp-patch)): disclosure that only
   assignments with an open task can be suggested plus a note for urgent zero-task assignments
   (Candidate B, `3/3`), a *not yet planned* effort figure (Candidate C), and the `P2` ergonomics
   items (clickable *Overview* counts, deadline status in *My Work*, `h:mm` hour input). They were
   merged after the Sprint 3 Review, which confirmed `Tune`. Next: check them with optional sessions
   `P4`–`P5` and evaluate an optional *My Work* → *Planner* link (`P1`).
2. **Post-MVP planning ergonomics:** Allow recurring weekly availability templates so students do not
   re-enter baseline hours every week (also raised by `P3`), and support optional non-blocking calendar sync improvements
   while keeping Weekwise local, private and deterministic.
3. **Optional design system & accessibility extensions:** Dark mode (`P1`) shipped in `v1.0.1`
   (`#98`) and was refined to a sun/moon theme button on `main` (`#110`); remaining candidates are
   further visual customization and dark-theme polish (raised by `P3`), multi-language /
   localization support, and formal manual screen-reader + 200% zoom testing across all sections.

## 10. Acknowledgement of AI use

- **AI tools used:** **Claude Code (Anthropic)**, **Google Antigravity (Gemini)**, **ChatGPT
  (OpenAI)** and **Cursor**.
- **Purpose of use:** **Claude Code** was used for Sprint 3 feature implementation (`US-13` – `US-20`,
  `#39` – `#41`), database migrations (8–12), backup v2/v3 support, automated tests, the 200
  best-practices review (`#42`), lifecycle deletions (PR `#90`), and the `revisions` hardening work
  (`R-3`, `R-5`, `R-7`, `R-8`, CSP, startup auto-backups, Windows CI). **Google Antigravity (Gemini)**
  was used for the full repository and GitHub Project audit, implementing follow-up fixes (`#83` `R-1`,
  `#84` `R-4`, `#85` `R-6`, `#86` `R-10`), dead-code removal, Lab #06 assumption audit & `US-17`
  experiment plan (`experiment.md`, `#88`) + moderator prep ([simulated-feedback.md](simulated-feedback.md)),
  PR `#90` follow-up fixes (`366c701`), `R-2` typography tokens, `R-9` keyboard/409 tests, local-only
  Windows verification and screenshot capture scripts, documentation synchronization, and structuring
  participants `P1`–`P3`'s moderator notes into the logs. **ChatGPT** was used to edit and
  format the submitted PDF version of this report (Delivery 05, PR `#89`) in LaTeX. **Cursor** was
  used on 10 December by Prince Kennedy to draft the task-row keyboard-order fix
  ([#109](https://github.com/SebastianoDruda/weekwise-agile/pull/109)) and his confirmed contribution.
- **Extent of use:** AI tools contributed substantially to Sprint 3 code, tests, CI hardening, and
  documentation preparation (including non-empirical synthetic prep `SIM-01`–`SIM-08`, strictly
  excluded from participant metrics). **Weekwise itself does not use any generative AI model:**
  invitations, filters, interest matching, overload checks and task suggestions run entirely via
  deterministic, explainable rules.
- **Human verification:** **Sebastiano Druda** directed Sprint 3 and `revisions` implementation,
  integrated PR `#80`, reviewed/merged PR `#87`, restored Project `#4`, prepared PR `#89` / PR `#90`,
  and independently verified/approved PR `#93` on macOS (`160` E2E passed). **Jacob Wieser** reviewed
  the first six commits in PR `#80` (`Connect` migrations, validation, sharing and filters). **Tom
  Springer** verified local Windows checks, reviewed and approved PR `#80` and PR `#89`, audited the
  repository and Project `#4`, reviewed PR `#90`, verified `revisions` (`v1.0.0` backup v2→v3
  restore, 23-route CSP, `R-2` & `R-9`, screenshots) on Windows and merged PR `#93`, cross-checked
  `experiment.md` / `simulated-feedback.md`, moderated external participants `P1`–`P3` (`2026-12-08`), and
  reviewed the accuracy of this report. All team members remain responsible for requirements,
  acceptance decisions and final report accuracy.
