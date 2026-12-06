# Sprint 3 Report — Weekwise

**Team:** Sebastiano Druda, Jacob Wieser, Tom Springer, Prince Kennedy, Mikias Eyob Woldetsadik (5Guys)
**Course:** Agile Practices and Processes — MSc in Software Engineering, Free University of Bozen-Bolzano, 2026/2027
**Deliverable:** 5 — Sprint 3 · **Sprint period:** 3 – 16 December 2026
**Release:** `v1.0.0 — Weekwise MVP`

This is the repository version of the **Sprint 3 Report** (Deliverable 5). Sections 1 – 10 follow the
course structure (matching the Sprint 2 report), with the Acknowledgement of AI Use as the final
section; links point directly to the verifiable repository and GitHub evidence for every claim.

> **Verification status (6 December 2026, mid-Sprint cut-off).** All 12 estimated product and
> quality items (**33 of 33 SP**) were merged in pull request
> [#80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) on 3 December 2026 and tagged early
> as [`v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) before the
> Sprint Review by the Scrum Master's decision. Following a full repository and GitHub audit on
> 5 December, completed Epics (`#21`, `#24`, `#25`, `#26`) were closed, broken release links and
> labels were repaired, Sprint 3 documentation was drafted, and four review follow-up fixes
> (`#83`–`#86`) were prepared for teammate review. On **6 December 2026**, Lab #06 Continuous
> Experimentation integrated an assumption audit, Test Card, and moderated evaluation plan for
> `US-17` ([experiment.md](experiment.md),
> [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88)) into Sprint 3. Because Sprint 3
> runs until **16 December 2026**, the formal Sprint 3 Review, external student usability &
> `US-17` experiment sessions, Sprint 3 Retrospective, member confirmations and final closure
> (`#71`, `#82`, `#88`) remain open and are reported transparently as pending rather than
> backfilled.

## Links

| What | Where |
|---|---|
| Submitted report (Delivery 05, PDF) | [05-delivery-sprint-3-report.pdf](../../deliveries/05-delivery-sprint-3-report.pdf) |
| Task board & Product Backlog (GitHub Project) | [GitHub Project](https://github.com/users/SebastianoDruda/projects/4) |
| Source-code repository | <https://github.com/SebastianoDruda/weekwise-agile> |
| Sprint Backlog and task breakdown | [sprint-backlog.md](sprint-backlog.md) |
| Closure kit, audit summary & usability protocol | [closure.md](closure.md) |
| Continuous Experimentation (Lab 6 — Test & Learning Card) | [experiment.md](experiment.md) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) |
| Review, Retrospective, research log | [reviews-and-retrospectives.md](../../agile/reviews-and-retrospectives.md) |
| Meeting log | [meeting-log.md](meeting-log.md) |
| Demo script (15 minutes) | [demo-script.md](demo-script.md) |
| Sprint 3 implementation pull request | [PR #80](https://github.com/SebastianoDruda/weekwise-agile/pull/80) |
| Release notes & GitHub Release | [docs/releases/v1.0.0.md](../../releases/v1.0.0.md) · [GitHub Release `v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) |
| Hosted CI, E2E & Repository checks (`main`) | [CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142060) · [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142037) · [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142051) |
| Open Sprint 3 process & follow-up issues | [#71](https://github.com/SebastianoDruda/weekwise-agile/issues/71) · [#82](https://github.com/SebastianoDruda/weekwise-agile/issues/82) · [#83](https://github.com/SebastianoDruda/weekwise-agile/issues/83) · [#84](https://github.com/SebastianoDruda/weekwise-agile/issues/84) · [#85](https://github.com/SebastianoDruda/weekwise-agile/issues/85) · [#86](https://github.com/SebastianoDruda/weekwise-agile/issues/86) · [#88](https://github.com/SebastianoDruda/weekwise-agile/issues/88) |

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

**Incomplete non-story / closure work (and why):** While all 33 SP of feature and quality work are
Done (and Sprint chore `#70` was completed in `0211c1d`), the process and follow-up items below are
still open as of 6 December 2026 because Sprint 3 runs until 16 December and `v1.0.0` was tagged on
Day 1:

- **`#71` (Sprint 3 coordination, 0 SP):** Member availability and twice-weekly check-in logs were not
  recorded by Day 1, and coding landed in one bundled PR (`#80`) instead of separate track PRs.
- **`#82` (Sprint 3 Review, evaluation & Retrospective, 0 SP):** Formal Review, external student
  usability testing, Learning Card review, and the Sprint 3 Retrospective are scheduled for the
  remaining Sprint window (6–16 December).
- **`#83` (`R-1`), `#84` (`R-4`), `#85` (`R-6`), `#86` (`R-10`):** Follow-up quality improvements
  recommended during PR `#80`'s review and opened as issues on 5 December; implemented on
  `chore/sprint-3-audit-cleanup` and awaiting teammate review/merge.
- **`#88` (Spike: Validate `US-17` explained task suggestions, 0 SP):** Added on 6 December following
  Lab #06 Continuous Experimentation to test Weekwise's core unvalidated value assumption with external
  university students before Sprint closure.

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

**Verification evidence:**

- **Local verification** on `d5d30e6` (macOS, 3 Dec) and `7ce9803` (Windows, 5 Dec): **191 unit
  tests** (20 files) and **104 SQLite integration tests** (13 files, including upgrading `v0.2.2`
  databases to schema v11) — **295 Vitest tests passing**, plus **143 Playwright E2E and `axe-core`
  WCAG 2.2 A/AA tests** (expanded on `chore/sprint-3-audit-cleanup` with regression tests for `#83`,
  `#84`, `#85`).
- **Hosted GitHub Actions** on `main` (`7406dc4` and `7ce9803`):
  [CI](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142060),
  [E2E](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142037) and
  [Repository checks](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47316142051)
  all green; `Release` workflow passed on tag `v1.0.0`
  ([run](https://github.com/SebastianoDruda/weekwise-agile/actions/runs/47089774825)).

Evidence: [demo script](demo-script.md) · [Overview screenshot](../../images/overview-desktop.png) ·
[Planner screenshot](../../images/planner-desktop.png).

## 4. Stakeholder feedback

As of **6 December 2026**, **no external student usability evaluation or live experiment has taken place yet**. The
structured five-task evaluation protocol for the complete MVP is prepared in
[closure.md, section 4](closure.md#4-student-usability-evaluation) and paired with the focused
`US-17` experiment in [experiment.md](experiment.md) (`#88`), scheduled for the remainder of
Sprint 3 (by 16 December).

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
between strong **technical feedback** (295 Vitest + 148 Playwright/`axe-core` tests passing) and
missing **external product feedback** (all three hypotheses in [Product Vision](../../product/product-vision.md#hypotheses-to-validate)
remain unchecked). Prioritizing unvalidated assumptions on an **Importance vs. Evidence** matrix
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
  Experiment** targeting **5–8 external university students** (at least **3–5** before 16 December) on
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
- **Current evidence status, Learning Card & limitations (ongoing):** No student sessions have taken
  place yet as of 6 December 2026; the pending **Learning Card** template and **Persevere / Tune / Pivot**
  decision matrix live in [experiment.md](experiment.md). Planned Review discussion explicitly notes
  four limitations: small non-random sample (qualitative/directional evidence rather than statistical
  significance), controlled 15-minute demo dataset vs. multi-week semester habits, potential observer
  effect, and the fact that the Sprint 3 deadline (16 December) does not constrain gathering follow-up
  evidence if fewer than five sessions complete beforehand. What remains to be investigated by
  16 December is collecting `P1`–`Pn` observations, completing the Learning Card, and deciding whether
  to retain `SUGGESTION_RULES` (*Persevere*), adjust zero-task overdue / `plannedMinutes` handling
  (*Tune*), or simplify the card (*Pivot*).

## 5. Impediments and challenges

- **Bundled delivery vs. independent feature tracks:** Although Sprint 3's tracks were intentionally
  decoupled, implementation happened in one combined PR (`#80`) rather than separate paced PRs, which
  increased review batch size and left single-story PRs `#74`–`#79` closed without merge.
- **Early `v1.0.0` release and unreviewed documentation PRs:** `v1.0.0` was tagged on 3 December
  before the Sprint Review, and `#73`, `#81` plus `7ce9803` reached `main` without pre-merge
  approvals ([DoD exceptions](../../agile/definition-of-done.md#exceptions)).
- **GitHub Project & documentation drift:** Project `#4` views (`03`–`06`) lacked their documented
  filters, `07 Sprint 1 Results` did not exist on the live board, four completed Epics remained in
  *Backlog*, and `README.md`, `docs/architecture/README.md` and `docs/design/README.md` lagged
  behind the new `connect/` section until the 5 December audit.
- **Cross-platform line endings (`#70`):** Adding `.gitattributes` fixed Windows Prettier checks on
  fresh clones (`#80`), though pre-existing Windows working trees needed a one-time index refresh.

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

*(Findings below reflect the factual repository/process state as of 6 December 2026 and remain
to be confirmed and enriched by all members at the formal Sprint 3 Retrospective by 16 December.)*

- **What helped us:** Clean three-layer + feature-folder architecture (`ADR 0005` + ESLint
  boundaries) enabled adding the entire *Connect* section (`US-13`–`US-16`, `US-19`, `US-20`),
  explanations (`US-17`), plan preview (`US-18`) and schema migrations 8–11 without breaking Sprint
  1/2 data; Spike `#42` gave concrete, verifiable quality proposals (`R-1`–`R-10`); hosted CI and
  `.gitattributes` restored smooth cross-platform verification; and Lab #06 introduced explicit Test
  Cards and Learning Cards (`#88`) so product hypotheses receive the same rigor as technical tests.
- **What slowed us down / process gaps:** Releasing `v1.0.0` on Day 1 compressed review/documentation
  steps (`#73`, `#81`, `7ce9803`), left Sprint 3 coordination records missing until 5 December, deferred
  external user validation of core value assumptions (`US-17`) until after `v1.0.0`, and caused
  board/docs/release-link drift caught only during a dedicated end-of-Sprint audit.

**Improvement actions (outlook for a hypothetical Sprint 4):**

1. **Enforce PR-only workflow & track-owned PRs:** Keep branches small per feature/fix with
   explicit board assignees and zero direct `main` pushes (`Sebastiano Druda` & whole team; check:
   zero DoD exceptions and >= 3 distinct PR authors).
2. **Treat board & documentation updates as part of every PR's DoD:** Update `docs/architecture/`,
   `docs/design/`, `README.md` and Epics/views in the same PR that adds a section (`Whole team`;
   check: no stale docs/Epics at Sprint audit, and `release.yml` enforces tags on `main`).
3. **Run hypothesis-driven external student experiments mid-Sprint before tagging:** Pair 3–5+
   moderated student walkthroughs with a formal Test Card and Learning Card
   ([experiment.md](experiment.md), `#88`) before tagging any minor/major release, while keeping
   experiment duration decoupled from artificial Sprint-clock cut-offs (`Whole team`; check: dated
   anonymized Learning Card rows exist in the research log before final release tag).

## 8. Individual contributions

Product priorities, scope and design tradeoffs were discussed across the team, while Git history,
PR reviews and issue activity provide the primary traceable record. Contributions below reflect
verified evidence through **6 December 2026**; **confirmation by every member (especially Prince
Kennedy and Mikias Eyob Woldetsadik) is pending before final submission.**

- **Sebastiano Druda** — Scrum Master and repository administrator: led Sprint 3 implementation in a
  shared Claude Code session (delivering `US-13` – `US-20` and `#39` – `#42` in PR `#80`), updated
  Sprint dates (`#73`), prepared and published `v1.0.0` (`#81`), and updated `README.md` (`7ce9803`).
- **Tom Springer** — verified Sprint 3 on Windows (`295` Vitest tests, `check`, `lint`), reviewed and
  approved PR `#80` recommending `R-1`/`R-4`/`R-6`/`R-10`, co-authored Sprint 3 commits, conducted
  the full 5 December repository & GitHub Project audit, closed completed Epics (`#21`, `#24`, `#25`,
  `#26`), fixed Release notes/milestones/labels, implemented `#83`–`#86` + dead-code cleanup, drafted
  the Sprint 3 documentation kit and report, and designed the Lab #06 Continuous Experimentation
  dossier (`experiment.md`, `#88`) + report integration using Google Antigravity (Gemini).
- **Jacob Wieser** — co-authored Sprint 3 commits in the shared session and reviewed the first six
  commits of PR `#80` (`US-13` – `US-17`, `#70`), validating migrations, link checks and sharing
  timestamps.
- **Prince Kennedy** — *contribution details for Sprint 3 (testing, external evaluation and Review
  participation) to be confirmed and added by the member before 16 December.*
- **Mikias Eyob Woldetsadik** — *contribution details for Sprint 3 (testing, external evaluation and
  Review participation) to be confirmed and added by the member before 16 December.*

## 9. Next Sprint direction

If Weekwise continued into a hypothetical **Sprint 4**, three priorities stand out after delivering
the `v1.0.0` MVP:

1. **Stabilization, Learning Card decision & usability feedback (`v1.0.1` patch):** Complete and
   release the audit follow-ups (`#83`–`#86`) together with findings from the external student
   usability evaluation and `US-17` Learning Card (`#88` — e.g. surfacing zero-task overdue
   assignments or subtracting `plannedMinutes` from `minutesPerDay` if students show confusion, or
   simplifying the card if outcomes demand a pivot).
2. **Remaining best-practices refinements (`R-2`, `R-3`, `R-5`, `R-7`, `R-8`, `R-9`):** Add a formal
   typography scale and semantic color tokens, raise touch targets to `44 px` on coarse pointers,
   wrap backup exports in an explicit read transaction, and add realistic-load query-plan and
   full-keyboard E2E regression tests.
3. **Post-MVP planning ergonomics:** Allow recurring weekly availability templates, marking
   assignments as finished/archived directly, and optional non-blocking calendar sync improvements
   while keeping Weekwise local, private and deterministic.

## 10. Acknowledgement of AI use

- **AI tools used:** **Claude Code (Anthropic)**, **Google Antigravity (Gemini)** and **ChatGPT
  (OpenAI)**.
- **Purpose of use:** **Claude Code** was used for Sprint 3 feature implementation (`US-13` – `US-20`,
  `#39` – `#41`), database migrations (8–11), backup v2 support, automated tests, and the 200
  best-practices review (`#42`). **Google Antigravity (Gemini)** was used for the full repository
  and GitHub Project audit, implementing follow-up fixes (`#83` `R-1`, `#84` `R-4`, `#85` `R-6`,
  `#86` `R-10`), dead-code removal, documentation/screenshot alignment, designing the Lab #06
  assumption audit & `US-17` experiment plan (`experiment.md`, `#88`), and drafting the Sprint 3
  records and this report. **ChatGPT** was used to edit and format the submitted PDF version of this
  report (Delivery 05) in LaTeX.
- **Extent of use:** AI tools contributed substantially to Sprint 3 code, tests, CI hardening, and
  documentation preparation. **Weekwise itself does not use any generative AI model:** invitations,
  filters, interest matching, overload checks and task suggestions run entirely via deterministic,
  explainable rules.
- **Human verification:** **Sebastiano Druda** directed the Sprint 3 implementation, integrated PR
  `#80`, and ran the full macOS test suite (295 Vitest + 143 E2E tests). **Jacob Wieser** reviewed
  the first six commits in PR `#80` (`Connect` migrations, validation, sharing and filters). **Tom
  Springer** verified the local Windows checks, reviewed and approved PR `#80`, audited the entire
  repository and GitHub Project `#4`, verified the `#83`–`#86` fixes and updated E2E/unit/integration
  tests, designed and cross-checked the Lab #06 Continuous Experimentation plan (`experiment.md`,
  `#88`) against the live TypeScript/SQLite code, and reviewed the accuracy of this Sprint 3 report.
  All team members remain responsible for requirements, acceptance decisions and final report
  accuracy.
