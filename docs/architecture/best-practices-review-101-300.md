# HCI and software architecture best-practices review (101–300)

This review compares the repository with 200 more practices
([list](references/weekwise-200-additional-best-practices.md)), as spike #42. It continues the
[review of practices 1 – 100](best-practices-review.md) and describes the code on **3 December 2026**: the
Sprint 3 work on branch `sprint-3`, with US-13 – US-20 and #39 – #41 in pull request #80. For each practice
it says whether it is in place, partly in place or missing, so the team can decide what to improve. It adds
no features. The tables are a record of that date and are not updated.

The evidence comes from reading the code, the tests and the documents. Findings marked “Code check” were
not tried in a browser or on a device; the proposals say how to confirm them.

**Status:** ✅ in place · ◐ partly in place · ✗ missing · ⏳ planned with a later story · — does not apply
to the product.

## Summary

| Area | ✅ | ◐ | ✗ | ⏳ | — |
|---|---:|---:|---:|---:|---:|
| A. Visual hierarchy and product tone (101–110) | 4 | 6 | 0 | 0 | 0 |
| B. Typography and scanning (111–120) | 6 | 3 | 1 | 0 | 0 |
| C. Color, state, and semantic meaning (121–130) | 5 | 3 | 0 | 0 | 2 |
| D. Sidebar navigation behavior (131–140) | 8 | 1 | 0 | 0 | 1 |
| E. Layout, density, and spatial structure (141–150) | 6 | 4 | 0 | 0 | 0 |
| F. Cards, lists, and dense information (151–160) | 6 | 3 | 0 | 0 | 1 |
| G. Mobile, tablet, and pointer ergonomics (161–170) | 5 | 4 | 0 | 0 | 1 |
| H. Micro-interactions and transition quality (171–180) | 4 | 5 | 0 | 0 | 1 |
| I. Content strategy and microcopy (181–190) | 9 | 1 | 0 | 0 | 0 |
| J. Form mechanics and input ergonomics (191–200) | 8 | 2 | 0 | 0 | 0 |
| K. TaskBreak and workload interaction refinements (201–210) | 6 | 4 | 0 | 0 | 0 |
| L. Study Invitations and Opportunity Radar refinements (211–220) | 7 | 3 | 0 | 0 | 0 |
| M. Advanced accessibility and inclusion (221–230) | 7 | 3 | 0 | 0 | 0 |
| N. Local data durability and recovery (231–240) | 5 | 5 | 0 | 0 | 0 |
| O. Invariants and date modeling (241–250) | 8 | 2 | 0 | 0 | 0 |
| P. SvelteKit and TypeScript boundaries (251–260) | 9 | 1 | 0 | 0 | 0 |
| Q. Resilience and regression design (261–270) | 5 | 5 | 0 | 0 | 0 |
| R. Performance and resource efficiency (271–280) | 3 | 3 | 3 | 0 | 1 |
| S. CI/CD and repository quality operations (281–290) | 6 | 4 | 0 | 0 | 0 |
| T. Research, validation, and sustainable refinement (291–300) | 5 | 3 | 0 | 1 | 1 |
| **Total** | **122** | **65** | **4** | **1** | **8** |

Most ◐ rows are small, local gaps (a hard-coded colour, a missing hint, a check that exists only
in one place). The four ✗ rows are a type scale (116) and performance budgets (271, 279, 280).

## Part 1 — Human-Computer Interaction

### A. Visual hierarchy and product tone

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 101 | Restrained first impression | ◐ | Overview opens on title, Add assignment, counts and Suggested next (`src/routes/+page.svelte`), but `CloudIntro.svelte` plays a 2.8 s full-screen cloud animation on every full page load. |
| 102 | One focal element per region | ◐ | Suggested next card is the intended anchor, yet three 28px bold stat numbers above it (`.stat__value`, `src/routes/+page.svelte`) outweigh its 18px task title. |
| 103 | Purposeful visual contrast | ◐ | Brand is used for nav selection and primary buttons, but also for planner session blocks (`#f7d4d8` + brand edge), the preview border and the app backdrop (`src/routes/planner/+page.svelte`, `tokens.css`). |
| 104 | Flat surfaces as default | ◐ | `.card`/`.rows`/`.panel` use 1px borders (`src/app.css`); shadows on modal and drawer, but also large app-shell shadow and day-row hover shadow. `docs/design/README.md` claims drawer-only shadow. |
| 105 | No ornamental gradients | ◐ | Planner gradients are functional (hour lines, overload hatching). The `--ww-backdrop` radial red gradient frames every screen and `CloudIntro.svelte` uses gradient clouds; neither covers data after the intro. |
| 106 | Predictable heading rhythm | ◐ | Every page uses `PageHeader.svelte` (title, description, actions). `<Notice>` comes before the header on Connect, assignment and invitation pages but after it on My Work, Planner and Backup. |
| 107 | Visual weight matches consequence | ✅ | Irreversible confirmations use filled `.button-danger` (remove pages, `src/routes/backup/+page.svelte`); Delete entry points are separate `button-ghost--danger` links ending in an ellipsis; Archive is reversible with Undo. |
| 108 | Avoid visual noise from badges | ✅ | Chips are used only for Sample, deadline status, Today/This week and Done (`DeadlineStatus.svelte`, `SampleBadge.svelte`, planner). Each one affects what to do next. |
| 109 | Limit simultaneous emphases | ✅ | Overdue rows use an amber edge plus a worded chip. Strong combined styling (bold, ⚠, tint, hatching) appears only for overloaded days, which are critical. No animation on data. |
| 110 | Quiet success states | ✅ | Success is shown by the `Notice.svelte` `role=status` inline banner (with Undo where relevant). No confetti or full-screen messages. |

### B. Typography and scanning

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 111 | UI-first font hierarchy | ✅ | Inter Tight is bundled via `@fontsource-variable/inter-tight` (`src/app.css`) and set as `--ww-font-ui` for everything. No serif fonts anywhere. |
| 112 | Restrict type families | ✅ | `tokens.css` defines only `--ww-font-ui` and an optional `--ww-font-mono`. The only monospace use is the `<code>` data path on the recovery page. |
| 113 | Readable body measure | ◐ | `.lead` (62ch), `.section-hint` and EmptyState (60ch) are capped. Other paragraphs are limited only by the 1040px `--ww-content-max`, which can exceed 75 characters. |
| 114 | Numbers that compare cleanly | ◐ | `tabular-nums` is set on Overview stats and ranks, planner ticks and one assignment-page element. It is missing on planner day totals, the preview table, deadline chips and effort meta. |
| 115 | Normal-case navigation | ✅ | `src/lib/ui/navigation.ts` labels are title case. Uppercase appears only on Overview group labels and the intro caption, not in navigation. |
| 116 | Stable text scale | ✗ | No font-size tokens in `tokens.css`. About 16 different `font-size` values are hard-coded in components (for example 1.375rem dialog title, 0.6875rem planner chips). |
| 117 | Comfortable text spacing | ✅ | Body `line-height: 1.55` and `.meta` 1.45 (`src/app.css`); textarea minimum height is 6rem. |
| 118 | Helpful text hierarchy | ✅ | h1/h2/h3 differ in size and weight (`src/app.css`); `.field__label` is 600 weight, hints and meta are 14px. Hierarchy does not depend on colour alone. |
| 119 | Truncation with escape hatch | ✅ | Only planner block labels use an ellipsis. The full titles are in the day link's DOM text and in the day dialog's session list (`src/routes/planner/+page.svelte`). |
| 120 | No microscopic metadata | ◐ | Field hints and `.meta` are 14px. The planner uses 11px Today chip and ticks, 12px block titles, and 13px day status/available text, which is essential. |

### C. Color, state, and semantic meaning

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 121 | Brand red is not an error | ✅ | Separate `--ww-brand` and `--ww-error` tokens. Errors add ⚠ plus text (`.field__error`), and overdue is amber, not red (`DeadlineStatus.svelte`). The two reds are similar in hue. |
| 122 | Neutral surfaces dominate | ◐ | The app card and content are white/off-white, but a deep red radial `--ww-backdrop` surrounds every screen (8–16px frame) and the intro is brand-tinted. |
| 123 | Tokenized color semantics | ◐ | Tokens are used widely, but hex values remain hard-coded in `Notice.svelte`, `DeadlineStatus.svelte`, planner blocks (`#f7d4d8`, `#d9eee2`), `work/+page.svelte` and `.button-danger:hover` (`#7f1717`). |
| 124 | Text-on-tint verification | ◐ | axe WCAG 2.2 AA scans (including color-contrast) run on all main pages and the drawer (`tests/e2e/support/accessibility.ts`). Hover states and planner block text on tints are not checked explicitly. |
| 125 | Overload has multiple signals | ✅ | Overloaded days show '⚠ 1 h over', amber hatching and a limit line. The week summary names the days and the total (`src/routes/planner/+page.svelte`, `describeDayLoad`). |
| 126 | Course color is decorative | — | Weekwise has no course colours. Courses are always identified by their name in rows and meta text. |
| 127 | Differentiate selected from hovered | ✅ | `aria-current` items get a brand tint, a 3px red edge and 650 weight. Hover only adds a grey `surface-muted` background (`src/routes/+layout.svelte`). |
| 128 | Subtle danger separation | ✅ | 'Delete invitation…' and 'Delete opportunity…' sit at the bottom of their pages, away from the primary actions, and lead to explicit confirm pages. Replace my data is behind a separate check step. |
| 129 | No colored data background wall | ✅ | Planner day rows stay white. Exceptions use a border or edge (amber for over, brand inset for today) and a pale available band, not saturated fills. |
| 130 | Theme parity by tokens | — | Light only (`color-scheme: light` in `tokens.css` and `src/app.html`). Dark theme is intentionally excluded (`docs/design/README.md`). |

### D. Sidebar navigation behavior

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 131 | Stable desktop width | ✅ | `--ww-sidebar-width: 248px` is used as a fixed grid column from 900px (`src/routes/+layout.svelte`). |
| 132 | Compact collapsed rail | — | No icon rail. The design README records it as optional and not implemented; the sidebar is always fully labelled. |
| 133 | Two navigation groups maximum | ✅ | Main nav (four sections) plus a quiet footer with 'Saved on this device' and 'Backup and restore' (`src/routes/+layout.svelte`). |
| 134 | Do not expose future pages | ✅ | Connect is now implemented and in `mainSections`; there is no Settings or other placeholder. `docs/design/README.md` still says Connect is 'Not shown' (outdated). |
| 135 | Sidebar state persistence | ◐ | No collapse preference exists. `menuOpen` is never reset when the window widens past 900px (no matchMedia), so `.content` stays `inert` on desktop after a mobile drawer was left open. |
| 136 | Page title redundancy | ✅ | Every route renders an h1 through `PageHeader.svelte`, including the error and recovery pages (`src/routes/+error.svelte`). |
| 137 | Mobile drawer escape route | ✅ | Escape, backdrop click, Close and choosing a destination all close the drawer, and focus returns to Menu. Covered by `tests/e2e/sidebar.e2e.ts`. |
| 138 | Navigation not disguised as buttons | ✅ | Page changes use `<a>` (nav, week navigation, day rows). Menu, Close and the form actions are `<button>` (`src/routes/+layout.svelte`, planner). |
| 139 | Stable menu ordering | ✅ | The fixed `mainSections` array in `src/lib/ui/navigation.ts` gives the order Overview, My Work, Planner, Connect. |
| 140 | Unobstructed scroll region | ✅ | `.sidebar` has `overflow-y: auto` and `height: 100%`, and the footer is pushed down with `margin-top: auto`. Not tested on very short viewports. |

### E. Layout, density, and spatial structure

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 141 | Single content grid | ✅ | All pages render inside the layout's `main` with `max-width: var(--ww-content-max)` (1040px) and the same padding (`src/routes/+layout.svelte`). |
| 142 | Compact dashboard above the fold | ◐ | Overview order is title, stats, Suggested next, Next tasks. No test or screenshot at 1366×768 confirms the first task is visible without scrolling. |
| 143 | Responsive content priority | ◐ | Below 30rem the stats become compact rows, but they still come before Suggested next and Next tasks in the DOM (`src/routes/+page.svelte`). |
| 144 | Use spacing tokens | ◐ | A 4px scale exists (`--ww-space-*`) and is mostly used, but literal values remain (0.375rem, 0.125rem, 2.5rem, 0.75rem 1rem) in `work/+page.svelte`, `Breadcrumbs.svelte` and the planner. |
| 145 | Information groups have rhythm | ✅ | Sections are separated by a 40px `.section-head` margin. Hairlines are used only inside row lists and between dialog sections. |
| 146 | Keep controls near outcomes | ✅ | Connect filters and interests sit directly above the opportunity list. Planner week navigation and the summary sit directly above the timeline. |
| 147 | Avoid narrow data columns | ✅ | Assignment rows use `flex: 1 1 18rem; min-width: 0` for the title, with progress on the side. The planner track column is `minmax(0, 1fr)` between fixed 8.5rem columns. |
| 148 | Date columns never drift | ✅ | `.timeline__scale` and `.day__link` share one `grid-template-columns` and a single hour scale for all seven days (`src/routes/planner/+page.svelte`). |
| 149 | Sticky controls stay minimal | ◐ | There are no sticky controls. The 64px mobile header stays above the scrolling content; the 200% zoom check is listed as 'Not done' in `docs/design/README.md`. |
| 150 | Predictable page padding | ✅ | The layout `main` uses 16px padding on small screens and 40px from 900px, plus an 8/16px shell gap, the same on every page. There is no separate tablet step. |

### F. Cards, lists, and dense information

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 151 | Choose list before card grid | ✅ | Assignments, tasks, invitations and opportunities use compact `.rows` lists (`src/app.css`); cards only for Overview stats and the suggestion (`src/routes/+page.svelte`). |
| 152 | One item equals one row | ✅ | My Work row holds title, course, due date, effort and task progress together (`src/routes/work/+page.svelte`, `.a-row`). |
| 153 | Meaningful row click targets | ✅ | Only the title is a link inside rows; Planner day cards are whole links but contain no nested controls (`src/routes/planner/+page.svelte`, `.day__link`). |
| 154 | Progress text beside bars | ✅ | `formatProgress` text next to the mini bar in My Work and next to `<progress>` on the assignment page, plus remaining effort (`src/routes/work/assignments/[id]/+page.svelte`). |
| 155 | Sort by user intent | ◐ | Assignments and opportunities sorted by due date/deadline (`src/lib/server/work/assignments.ts`, `opportunities.ts`). Disclosed only on Overview (“earliest first”); My Work and Connect lists do not state the order. |
| 156 | Persist intentional filters | ◐ | Connect filters live in the URL with a visible “Clear filters” (`src/routes/connect/+page.svelte`), but are lost when leaving the page; My Work course filter not implemented (`docs/design/README.md`). |
| 157 | Stable list heights | ✅ | Uniform token row padding (`.rows > li` in `src/app.css`); deadline chips, progress and row actions right-aligned. My Work due dates sit inline in meta text, not a column. |
| 158 | No placeholder charts | ✅ | Only chart is the Planner day track (planned vs available), always with text numbers and status (`src/routes/planner/+page.svelte`); Overview uses plain counts. |
| 159 | Readable overflow strategy | ◐ | Rows wrap and stack; no sideways scroll at 320 px tested (`tests/e2e/reflow.e2e.ts`, `navigation.e2e.ts`). Planner preview table keeps three columns on narrow screens instead of stacking. |
| 160 | Meaningful loading placeholders | — | Pages are server-rendered from local SQLite; no client-side data loading states exist that would need placeholders. |

### G. Mobile, tablet, and pointer ergonomics

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 161 | Design for real laptop widths | ◐ | Desktop e2e project uses Playwright Desktop Chrome (1280×720) (`tests/e2e/playwright.config.ts`); README lists 1280/1440 checks. 1366×768 not verified anywhere. |
| 162 | Mobile action placement | ◐ | Submit buttons follow fields in normal flow; dialogs capped at `100vh - 2rem` (`RouteModal.svelte`). Behaviour with the on-screen keyboard not tested (Pixel 7 project is emulated only). |
| 163 | Adaptive sidebar breakpoint | ✅ | Drawer below a rem-based 56.25rem breakpoint, so it adapts to text size as well as width (`src/routes/+layout.svelte`); tested in `tests/e2e/sidebar.e2e.ts`. |
| 164 | Comfortable tap targets | ◐ | Main buttons and fields 44 px (`--ww-control-height`); row actions (Change, Remove, Archive, move) 36 px, tag chips, Backup link and “How this order is made” 24 px. |
| 165 | No hover-only instruction | ✅ | Hover only changes colour/border; no `title` tooltips or hover-revealed controls found in `src/**/*.svelte`; actions are always visible text buttons. |
| 166 | Prevent accidental horizontal swipe | ✅ | No swipe, drag or touch handlers in `src/`; removal goes through explicit “Remove…” links and confirmation pages. |
| 167 | Zoom-safe controls | ◐ | rem sizing, `min-height` controls, `text-scale` meta (`src/app.html`), 320 px reflow tests. README states a 200 % zoom check by a person is not done yet. |
| 168 | Safe-area consideration | — | No bottom sheets or fixed bottom controls; viewport meta lacks `viewport-fit=cover`, so the browser keeps content inside safe areas (`src/app.html`). Not checked on a notched device. |
| 169 | Date entry across devices | ✅ | Native `type="date"` and `type="time"` inputs in `AssignmentForm.svelte`, `InvitationForm.svelte`, `OpportunityForm.svelte`; no custom calendar grid. |
| 170 | Touch-safe reorder alternative | ✅ | Tasks reorder only via labelled ↑/↓ buttons with focus kept (`src/routes/work/assignments/[id]/+page.svelte`, `tests/e2e/tasks.e2e.ts`). |

### H. Micro-interactions and transition quality

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 171 | Fast interaction feedback | ◐ | `enhanceWithFocus` sets `aria-busy` and disables submit (`src/lib/ui/forms.ts`). Plain `use:enhance` forms (archive, toggle, move) and `openInModal` preload show no busy state. |
| 172 | Motion budget | ◐ | Buttons 120 ms, drawer 180 ms (`src/app.css`, `+layout.svelte`). `CloudIntro.svelte` runs a 1.6–2.8 s animation on every full page load. |
| 173 | No attention theft | ✅ | Focus moves only to errors on failure (`src/lib/ui/forms.ts`) or the requested preview; task toggle/move keep focus on the used button (`[id]/+page.svelte`). |
| 174 | Skeletons only for real waits | ◐ | No skeletons, but `CloudIntro.svelte` overlays a splash animation on immediate local page loads (skipped only with reduced motion). |
| 175 | Focus restoration after overlays | ◐ | Drawer returns focus (tested, `sidebar.e2e.ts`); Planner `closePanel` focuses the day. Route modals rely on native `<dialog>` behaviour; no e2e assertion of focus after closing. |
| 176 | Clear completion affordance | ✅ | Checkbox-style toggle with `aria-pressed`, strikethrough and “Done” chip; the task stays in place (`src/routes/work/assignments/[id]/+page.svelte`). |
| 177 | No animation for urgency | ✅ | Overdue shown with text, ⚠ and static amber chip/edge (`DeadlineStatus.svelte`, `.row--overdue`); no pulsing keyframes outside CloudIntro. |
| 178 | Respect reduced motion | ✅ | Global `prefers-reduced-motion` rule (`src/app.css`), drawer transition removed (`+layout.svelte`), CloudIntro skipped; e2e runs with `reducedMotion: 'reduce'`. |
| 179 | Consistent popover close | ◐ | Escape, Close and backdrop click close dialogs (`RouteModal.svelte`), but a backdrop click discards typed input in Add/Edit assignment without warning. |
| 180 | Theme transitions are restrained | — | Light theme only (`color-scheme: light` in `src/app.html` and `tokens.css`); no theme switching exists. |

### I. Content strategy and microcopy

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 181 | Use student language | ✅ | UI uses Assignment, Task, Course, Available study time, Plan task (`src/routes/**`); “session” appears only in code and URLs. |
| 182 | Actionable button verbs | ✅ | Labels such as Add assignment, Plan task, Copy text, Download backup, Apply these hours, Replace my data; no generic Proceed/OK found. |
| 183 | One concept per label | ✅ | “Due” for assignments, “Deadline” for opportunities, “Planned”/“available” for Planner time (`workload.ts`, `opportunities.ts`, `deadlines.ts`). |
| 184 | Supportive warning tone | ✅ | “2 h over: 5 h planned, 3 h available” and “1 day is over your available time” (`src/lib/domain/planner/workload.ts`, `planner/+page.svelte`). |
| 185 | Short actionable helper text | ◐ | Most hints give format/limit in one sentence; interests hint has three sentences and effort hint two (`connect/+page.svelte`, `AssignmentForm.svelte`). |
| 186 | Avoid marketing in workspace | ✅ | Page descriptions are factual; grep for motivational/growth words in `src/` found none. |
| 187 | Specific errors | ✅ | Field-specific messages (e.g. date range, effort format, 24 h cap) in domain validators; `+error.svelte` gives status, details and recovery steps. |
| 188 | Honest feature naming | ✅ | “Suggested next” with “Why this one” and listed rules, “It is only a suggestion” (`src/routes/+page.svelte`, `suggestion.ts`). |
| 189 | Explicit offline meaning | ✅ | “Saved on this device” in the sidebar (`+layout.svelte`); Connect says “Everything stays on this device; Weekwise never sends anything itself”. |
| 190 | Verb tense indicates state | ✅ | “Copied.” only after `clipboard.writeText` succeeds; failure selects text and explains (`src/routes/connect/invitations/[id]/+page.svelte`). |

### J. Form mechanics and input ergonomics

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 191 | Group by decision | ✅ | Title, Course, Due date first; optional effort and notes after, marked “(optional)” (`AssignmentForm.svelte`). |
| 192 | Avoid required effort guesses | ✅ | Effort optional; empty stored as null and shown “Not estimated”, never 0 (`src/lib/domain/shared/effort.ts`). |
| 193 | Inline edit discoverability | ✅ | Always-visible labelled “Change” and “Rename” disclosure buttons with hidden context text (`work/+page.svelte`, `[id]/+page.svelte`). |
| 194 | Numeric step precision | ✅ | Hours with ≤2 decimals, rounded to integer minutes, shown back as “2 h 30 min” (`effort.ts`, `planning.ts`); Planner hints show “Saved: …”. |
| 195 | Clear date interpretation | ✅ | ISO date-only strings; formatting and day differences in UTC to avoid shifts (`src/lib/domain/shared/dates.ts`). |
| 196 | Stop invalid cross-field combinations | ◐ | Plan form checks open task and the 24 h/day cap (`validateSession` in `planning.ts`); not checked against the task's remaining estimate; over-availability only warned after saving. |
| 197 | Explain disabled actions | ✅ | Only disabled controls are ↑ on the first and ↓ on the last task (self-evident) and submits while saving; other actions stay enabled and validate. |
| 198 | Autofill not a surprise | ✅ | Free-text fields set `autocomplete="off"`; no name, e-mail or contact fields exist (`TextField` usages across forms). |
| 199 | Keep submit close to context | ✅ | One Save/Cancel pair at the end of each form; hours dialog has Apply/Preview/Cancel together (`AssignmentForm.svelte`, `planner/+page.svelte`). |
| 200 | Avoid silent field correction | ◐ | Tags lower-cased and de-duplicated, links get `https://`, whitespace collapsed (`opportunities.ts`, `text.ts`) without hints saying so; result visible only after saving. |

### K. TaskBreak and workload interaction refinements

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 201 | Distinct assignment and task views | ✅ | Tasks are edited inline on the assignment page under its title and breadcrumb; the remove-task dialog names the assignment (`src/routes/work/assignments/[id]/+page.svelte`, `tasks/[taskId]/remove/+page.svelte`). |
| 202 | Preserve manual task order | ✅ | `listTasks` orders by position, then id. Priorities and suggestions only read positions and never write them (`src/lib/server/work/tasks.ts`, `src/lib/domain/planner/suggestion.ts`). |
| 203 | Expose unscheduled effort | ◐ | Each task shows its estimate next to 'Planned: day (h)'. The suggestion says how much is planned (`suggestion.ts`). No per-assignment 'estimated but not yet planned' total. |
| 204 | Allocation provenance | ✅ | Day bars carry task titles, and the day dialog lists each session with its assignment, course and hours (`src/routes/planner/+page.svelte`). |
| 205 | Cross-week movement clarity | ◐ | The Change plan form shows the destination date field and redirects to that week (`planner/sessions/[id]`). Nothing warns that the session leaves the current week, and the notice only says 'Plan changed.' |
| 206 | Upcoming deadline windows | ◐ | Overview groups deadlines into Overdue and Upcoming, with 'Due today' and 'Due tomorrow' text (`src/lib/domain/work/deadlines.ts`). There are no Today, This week or Later groups. |
| 207 | Overdue task context | ✅ | Overdue is its own group and counter on the Overview, computed from dates only and independent of availability (`src/routes/+page.svelte`, `deadlines.ts`). |
| 208 | No false precision | ◐ | There are no generated forecasts, and the suggestion says 'about X per day'. `formatEffort` still prints exact values such as '1 h 13 min' (`src/lib/domain/shared/effort.ts`). |
| 209 | Rescheduling keeps history honest | ✅ | Sessions stay after a task is done and are shown as Done only from the task's `completed_at`. Moving a session only changes its date (`planning.integration.test.ts`, ADR 0003). |
| 210 | Planning feedback on cancellation | ✅ | The preview saves nothing and Cancel restores the saved week, covered by an e2e test (`tests/e2e/planner.e2e.ts:277`). Forms show the 'Saved: …' value as a hint. |

### L. Study Invitations and Opportunity Radar refinements

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 211 | Invitation starts in context | ✅ | `draftFromAssignment` fills the topic and message. The detail page and the share text show the assignment, course and due date (`src/lib/domain/connect/invitations.ts`). |
| 212 | Preview before external handoff | ✅ | The 'Invitation text' panel shows the exact text, labelled 'This is the text your classmates will read' (`src/routes/connect/invitations/[id]/+page.svelte`). |
| 213 | Meeting format clarity | ◐ | Place is free text with the hint 'A room, a library or an online meeting'. No links are invented, but there is no online, on-campus or unspecified distinction (`InvitationForm.svelte`). |
| 214 | Separate invitation notes | ✅ | Invitations have no private-notes field. The only free text is the message, which is explicitly the shared text, and empty lines are omitted (`invitationText`). |
| 215 | Draft status cannot imply acceptance | ✅ | Statuses are only Draft, Copied and 'Passed to your share menu', with 'cannot know whether it was sent'. Covered by `tests/e2e/sharing.e2e.ts`. |
| 216 | Opportunity freshness semantics | ◐ | The deadline is labelled 'last day to apply'. There is no separate event date (the calendar export asks for one), and the last-edited date is not shown (`OpportunityForm.svelte`). |
| 217 | Opportunity source link hygiene | ✅ | `linkHost` shows the host name with 'opens in a new tab' and uses noopener noreferrer. Only http(s) links are stored (`src/routes/connect/+page.svelte`, migration 10). |
| 218 | Interest chips are editable | ✅ | Interests are one inline comma-separated field on Connect, and tags are edited in the opportunity form. Categories are a fixed list by design (`connect/+page.svelte`). |
| 219 | Expired opportunity treatment | ◐ | 'Not passed yet' and 'Already passed' filters exist. The default 'Any deadline' view sorts by ascending deadline, so passed entries appear first (`server/connect/opportunities.ts:51`). |
| 220 | Share channel neutrality | ✅ | Copy text, the device share menu and a mailto link without a recipient. No provider is embedded (`connect/invitations/[id]/+page.svelte`). |

### M. Advanced accessibility and inclusion

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 221 | Skip-to-content link | ✅ | The first focusable element is 'Skip to main content' to `#main`, visible on focus (`src/routes/+layout.svelte`). E2e test at `tests/e2e/navigation.e2e.ts:73`. |
| 222 | Focus order matches reading order | ◐ | Mostly DOM order, but an open task 'Change' `<details>` gets CSS `order: 1`, so the edit form appears below Remove while coming before it in focus order (`work/assignments/[id]/+page.svelte:502`). |
| 223 | Page-change announcements | ◐ | Every page sets a specific `<title>`, with an 'Error:' prefix on failed forms. Focus after navigation relies on SvelteKit's default focus reset; that behaviour has no test. |
| 224 | Single clear main landmark | ✅ | There is one `<main id="main">` in `src/routes/+layout.svelte` and no other `<main>` in `src`. Pages use h1 and then h2/h3 sections, and axe scans pass (`tests/e2e/accessibility.e2e.ts`). |
| 225 | Accessible error summary | ✅ | `ErrorSummary.svelte` lists the problems with links to the field ids and is focused after a failed submit. It is used in the Planner, Change plan and multi-field forms. |
| 226 | Overlays do not trap unexpectedly | ✅ | `RouteModal` uses a native `showModal()` dialog with Escape and Close, and `closePanel` refocuses the day. The mobile drawer moves focus, inerts the content and returns focus (`sidebar.e2e.ts`). |
| 227 | No reliance on text placeholders | ✅ | Every placeholder (for example '1.5', 'Choose a task') sits next to a persistent label such as 'Hours' (`src/routes/planner/+page.svelte:438`, `TextField.svelte`). |
| 228 | High-contrast focus edge cases | ◐ | There is one global 3 px `--ww-focus` (#175cd3) outline (`src/app.css:90`). Its contrast against brand-red buttons, the deep brand backdrop and tinted chips is not documented or tested. |
| 229 | Announce changes sparingly | ✅ | Recalculation happens on the server after a submit, with no live updates. Live regions are limited to `Notice` (`role=status`), form alerts and share feedback. |
| 230 | Alternative to graphical trends | ✅ | Each Planner day bar has text: 'X planned', 'Y available', and a status such as 'Fits' or 'over'. There is a week summary sentence, and `<progress>` has a text equivalent (`planner/+page.svelte`, assignment page). |

## Part 2 — Software architecture and quality

### N. Local data durability and recovery

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 231 | Distinguish startup modes | ✅ | Tests cover first launch (folders created), restart (no re-migration, data kept) and upgrades from v1, v3 and v7 (`database.integration.test.ts`, `migrations.integration.test.ts`). |
| 232 | Detect schema drift | ✅ | `NewerDatabaseError` leaves the file unchanged, and the recovery page shows 'saved by a newer version' (`migrations.ts`, `+error.svelte`, `errors.integration.test.ts:45`). |
| 233 | Preserve deliberate emptiness | ✅ | Sample data is never added at startup and only loads on request (`sample-data.integration.test.ts:28`, `first-launch.e2e.ts:27`). |
| 234 | Manage WAL artifacts | ◐ | WAL is enabled (`database.ts`). The README says to delete `-wal` and `-shm` when starting over. There is no checkpoint or close on shutdown, and no guidance for copying the file while running. |
| 235 | Backup before destructive upgrades | ◐ | Migrations so far are additive and transactional. There is no automatic recovery point and no written rule for a future migration that changes data semantics (`migrations.ts`). |
| 236 | Fail early on unwritable directories | ◐ | Open or mkdir failures lead to the recovery page ('check the folder can be written'). A read-only existing file, or a write failure after opening, is not detected or tested. |
| 237 | Atomic local file export | ◐ | `exportBackup` runs eight separate SELECTs without an explicit read transaction. It is consistent in practice because it is synchronous and single-process, but this is not guaranteed (`src/lib/server/backup/backup.ts`). |
| 238 | Isolate migration failures | ✅ | Each migration rolls back on failure, and the error becomes `DatabaseUnavailableError`, then the recovery page. No empty database is created (`database.integration.test.ts:98`, `migrations.integration.test.ts:45`). |
| 239 | Warn before restore replacement | ✅ | The confirm step lists the backup's counts and what is stored now in all eight collections, says 'cannot be undone' and links to a download of the current data (`src/routes/backup/+page.svelte`). |
| 240 | Document storage location | ◐ | The README gives `data/weekwise.db`, `WEEKWISE_DB_PATH` and backups. It does not explain how to move or preserve data on another machine (backup/restore, or stop and copy with `-wal`). |

### O. Invariants and date modeling

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 241 | Explicit archival semantics | ◐ | The code excludes archived courses from deadlines, suggestions and plannable tasks, but existing sessions still show in the Planner. This rule is not written down; the README only says that assignments are kept. |
| 242 | No orphaned allocations | ◐ | ADR 0003 records ON DELETE CASCADE and that sessions stay when a task is done. The remove-task confirmation does not mention that its planned sessions will disappear (`tasks/[taskId]/remove/+page.svelte`). |
| 243 | One canonical effort unit | ✅ | All effort, availability and session values are stored as integer minutes with `typeof = 'integer'` CHECKs. Hours are parsed and formatted only at the edges (`migrations.ts`, `effort.ts`). |
| 244 | Date-only calendar arithmetic | ✅ | Dates are `YYYY-MM-DD` strings. `daysBetween` and `addDays` use UTC day numbers, and 'today' is the local date (`src/lib/domain/shared/dates.ts`, ADR 0003). |
| 245 | Week start policy is centralized | ✅ | `startOfWeek` and `weekdayIndex` (Monday = 0) live once in `src/lib/domain/shared/weeks.ts` and are reused by the Planner and its server actions. |
| 246 | Handle daylight-saving transitions | ✅ | The test 'are not affected by daylight saving time changes' covers the March and October 2026 transitions (`src/lib/domain/shared/dates.test.ts:38`). |
| 247 | Stable ordering across ties | ✅ | There are explicit tie-breakers everywhere: due date, then title NOCASE, then id. Priorities and suggestions use localeCompare and then id (`assignments.ts`, `opportunities.ts`, `deadlines.ts`, `priorities.ts`). |
| 248 | Prevent duplicate task positions | ✅ | `moveTask` swaps the tasks and renumbers 1…n in one transaction. Inserts use MAX(position)+1 (`src/lib/server/work/tasks.ts`). |
| 249 | Preserve completion through edits | ✅ | `updateTask` only writes the title, effort and updated_at, never `completed_at` (`tasks.ts`). Verified in the code; there is no dedicated regression test. |
| 250 | Compute filtered totals consciously | ✅ | Connect shows 'Showing X of Y saved opportunities for …' and explains an empty result with the total. Planner totals name 'the N days with time set' (`connect/+page.svelte`). |

### P. SvelteKit and TypeScript boundaries

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 251 | Thin route files | ✅ | Route server files are 15–155 lines. They parse forms and redirect, and rules live in services that return typed changes (`src/routes/planner/+page.server.ts`, `src/lib/server/work/tasks.ts`). |
| 252 | Co-locate domain schemas | ✅ | Validation sits in `src/lib/domain/**` (e.g. `planner/availability.ts`, `work/courses.ts`) with its own `*.test.ts` and is used by server services. The backup format is versioned (`domain/backup/backup.ts`). |
| 253 | Avoid browser-only code during SSR | ✅ | `navigator` is used only inside `onMount` and event handlers (`connect/invitations/[id]/+page.svelte`). `document` is used only in submit callbacks (`src/lib/ui/forms.ts`). No localStorage. |
| 254 | Use load functions deliberately | ✅ | Each route loads only its own lists. The Planner loads one week's sessions (`listSessions(db, dates[0], dates[6])`) and counts come from batched helpers (`work/+page.server.ts`). |
| 255 | Type failures explicitly | ✅ | Services return discriminated unions (`saved`/`invalid`/`not-found`/`conflict`/`limit`), e.g. `AssignmentChange`, `TaskChange`. Routes map these to `fail(400/404/409)`. |
| 256 | Disallow silent catch-all fallbacks | ✅ | Every `catch` either rethrows with a cause (`migrations.ts`, `database.ts`) or returns an explicit invalid result (`normalizeLink`, `parseBackupText`). A database failure raises `DatabaseUnavailableError`, never an empty list. |
| 257 | Keep server secrets server-side | ✅ | There are no secrets. `process.env` is read only in `src/lib/server/shared/database.ts`. ESLint forbids ui→server imports (`eslint.config.js`), and `node:sqlite` stays in `src/lib/server`. |
| 258 | Prefer framework-native forms | ◐ | POST forms with `use:enhance` are used everywhere except one. `connect/invitations/[id]/+page.svelte` posts with hand-written `fetch('?/share')` and ignores a failed result. |
| 259 | Avoid duplicate state copies | ✅ | There are no stores. Page data is read through `$derived(data.…)`, `$state` holds only UI flags or element refs, and form values come back from the server's `form` result. |
| 260 | Keep module imports acyclic | ✅ | `eslint.config.js` enforces the layers domain→nothing, server/ui→domain, and the section order backup→connect→planner→work→shared (ADR 0005). |

### Q. Resilience and regression design

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 261 | Explicit failure taxonomy | ✅ | Code distinguishes validation (`invalid`), conflict (#41, 409), not-found, newer/unsupported database or backup version, IO (`DatabaseUnavailableError`) and generic 500s (`src/lib/server/shared/errors.ts`). |
| 262 | Test restart persistence | ◐ | Integration tests close and reopen the database file (`database`, `availability`, `opportunities`, `invitations` integration tests). No test restarts the actual server; E2E checks only page reloads. |
| 263 | Fault-injection for saves | ◐ | Rollback is tested for failed backup inserts and migrations, and #40 covers a corrupt database file. No test simulates a failed form save and checks that the draft is kept. |
| 264 | Restore preview tests | ✅ | `tests/e2e/backup.e2e.ts` checks a file, cancels and verifies data is unchanged, and rejects invalid files without changes. The integration test covers single-use, expiring confirmations. |
| 265 | Regression fixtures for calendars | ✅ | `dates.test.ts` covers 2028-02-29, month and year boundaries, and the DST weekend. `weeks.test.ts` covers Sunday→Monday starts and year crossover. Date math is UTC-only. |
| 266 | Accessibility regression screenshots | ◐ | There are about 45 axe scans, including error and confirmation states (`backup.e2e.ts`), but no screenshot comparisons. `accessibility.e2e.ts` scans only the initial state of 6 pages. |
| 267 | Keyboard E2E paths | ◐ | Keyboard tests cover separate steps: adding a course, reordering tasks, navigation and Escape (`courses`, `tasks`, `navigation` e2e). No single no-mouse journey goes from course to planned task. |
| 268 | Meaningful test names | ✅ | Names describe outcomes students can see, e.g. 'archiving keeps the course and it can be restored' and '20 h planned against 12 h available shows 8 h over…'. |
| 269 | No brittle timers in tests | ✅ | No `waitForTimeout` or sleeps were found in `tests/e2e`. Tests wait on visible state with `expect` locators, and `vite.config.ts` requires assertions. |
| 270 | Preserve a known demo scenario | ◐ | `sample-data.ts` has relative dates covering overdue, due today, upcoming and open tasks. It has no availability or sessions, so an overloaded day must be set up by hand. |

### R. Performance and resource efficiency

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 271 | Budget first-route code | ✗ | No bundle-size budget or check was found in `package.json`, `vite.config.ts` or the workflows. |
| 272 | Avoid repeated aggregate queries | ✅ | Counts come from single grouped queries (`countAssignmentsByCourse`, `taskCountsByAssignment`). No per-card queries were found in `src/lib/server`. |
| 273 | Use targeted DB indexes | ◐ | `migrations.ts` indexes due_date, course_id, task position, session date/task, and invitation and opportunity keys. No query-plan check (`EXPLAIN QUERY PLAN`) or sample-load evidence was found. |
| 274 | Control derived recomputation | ◐ | Loads are per route, so an edit recomputes only the visited page. Within a page, everything is recomputed, and nothing has been measured to show whether this matters. |
| 275 | Abort obsolete searches | — | There is no live search. Opportunity filters apply only when the GET form is submitted (`connect/+page.svelte:107`), so no in-flight results need cancelling. |
| 276 | Keep local font payload small | ✅ | Only one self-hosted variable family is loaded (`@fontsource-variable/inter-tight` in `src/app.css`), with no italic. Its 7 subsets are fetched only as their unicode ranges are needed. Mono uses system fonts. |
| 277 | Avoid icon library over-import | ✅ | Icons are imported one at a time (`@lucide/svelte/icons/copy`, `.../menu`, …). There is no barrel import from `@lucide/svelte`. |
| 278 | Prevent layout shift from numbers | ◐ | `tabular-nums` is used on Overview, Planner and the assignment page. Badges have no reserved widths, and layout shift has not been measured. |
| 279 | Measure realistic workload | ✗ | No stress fixture (100 courses / 1,000 assignments / 5,000 tasks) exists in `src/lib/server/**` or `tests/`. |
| 280 | Track interaction budgets | ✗ | No timing, memory or rerender measurements or budgets were found in code, tests or docs. |

### S. CI/CD and repository quality operations

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 281 | Separate setup checks from app checks | ✅ | `repository-checks.yml` runs markdownlint, offline link checks and yamllint, separately from `ci.yml` and `e2e.yml`. |
| 282 | Fail fast in CI | ◐ | `ci.yml` and `release.yml` run check and lint before the tests. `e2e.yml` is a separate workflow that installs browsers without waiting for those cheap checks. |
| 283 | Pin toolchain explicitly | ✅ | Node 24 is pinned in `.nvmrc`, with `engines >=24` and `engine-strict=true` in `.npmrc`. Workflows use `node-version-file: .nvmrc` and `npm ci`, and the README documents `nvm use`. |
| 284 | Use least privilege tokens | ✅ | Every workflow sets `permissions: contents: read`. Only the `publish` job in `release.yml` gets `contents: write`. |
| 285 | Prevent test database overlap | ✅ | `playwright.config.ts` gives each server its own `data/e2e/*.db`, and `support/server.js` deletes it first. Integration tests use temporary databases (`testing/temporary-database.ts`). |
| 286 | Protect release authenticity | ◐ | `release.yml` re-runs all checks on the tag and refuses draft notes. Nothing verifies that the tagged commit is on `main` or was reviewed; that relies on `release-process.md`. |
| 287 | Archive verification evidence | ✅ | `e2e.yml` uploads `playwright-report/` on failure with 7-day retention. `playwright.config.ts` keeps traces on failure. |
| 288 | No fake PR approvals | ✅ | `definition-of-done.md#exceptions` openly lists merges without approval (#29–#33, #67–#69, #72). Approvals after the merge are labelled as such. |
| 289 | Keep issue scope singular | ◐ | Commits are one per story, but PR #80 bundles US-13–US-17 with the #70 line-ending chore (and US-18–20, #39–#41), replacing per-story PRs #74–#79. |
| 290 | Record reasons for quality exceptions | ◐ | DoD and release-process exception tables record each deviation, who decided and how it was handled. Expiry dates and follow-up Issues are missing from most rows. |

### T. Research, validation, and sustainable refinement

| # | Practice | Status | Evidence / notes |
|---:|---|:---:|---|
| 291 | Define task success before testing | ✅ | The protocol in `docs/sprints/sprint-2/closure.md` §4 lists 5 tasks, each with a 'Success when' criterion, written before the sessions. |
| 292 | Capture hesitation points | ◐ | The protocol asks only to note where a participant was stuck for over a minute. There is no field for short pauses or searching for controls. |
| 293 | Separate observations from opinions | ✅ | The feedback table separates 'Observation', 'Problem or suggestion', 'Proposed backlog action' and 'Decision' (`closure.md` §4, research log in `reviews-and-retrospectives.md`). |
| 294 | No invented evidence | ✅ | `product-vision.md` says 'No interviews or user-testing results exist yet' and marks hypotheses 'Not yet checked'. The research log states that Sprint 1 observations were not reconstructed. |
| 295 | Measure discoverability | ⏳ | The student evaluation is scheduled for Sprint 3. Its protocol tells participants to 'Open the Planner' and has no 'find a deadline' task without coaching. |
| 296 | Compare wording variants | — | No navigation rename is planned or in progress, and no wording comparison has been recorded. |
| 297 | Keep issue evidence lightweight | ✅ | `.github/ISSUE_TEMPLATE/bug.yml` asks for reproduction steps. `pull_request_template.md` asks for screenshots or demo steps, not long reports. |
| 298 | Prioritize severe friction | ✅ | Sprint 3 fixes the data-loss and blocker risks first: #39 Undo after archive, #40 database recovery page, #41 concurrent-overwrite detection (commits `50158c8`, `81f0b3f`, `a6aa33f`). |
| 299 | Create explicit release cut criteria | ◐ | `release-process.md` has a readiness checklist and `v1.0.0-mvp.md` §6 has release criteria. Neither names which defect classes or severities block a release. |
| 300 | Review with real devices | ◐ | The DoD and PR template require keyboard and narrow-screen checks, and E2E emulates a Pixel 7. No record of testing on a modest laptop or a real phone was found. |

## Proposed follow-ups

> [!NOTE]
> **What happened next.** All ten proposals were built after the review and released in `v1.0.1`. Tom
> Springer built R-1, R-4, R-6 and R-10 as issues #83 – #86 in PR #87 (6 December). Sebastiano Druda built
> R-3, R-5, R-7 and R-8 on the branch `revisions`, and Tom Springer added R-2 and R-9; that work was merged
> in PR #93 on 7 December (`dd6f331`). The table below is kept exactly as written on 3 December.

These were proposals for the team at the time of the review: none was built yet, and none adds a feature.
Each one could become a small issue in Sprint 3 or later.

| ID | Practices | Proposal | Reason | Components | Verification |
|---|---|---|---|---|---|
| R-1 | 135, 137 | Close the mobile drawer without moving focus when the viewport crosses the 900px breakpoint (a matchMedia('(min-width: 56.25rem)') change listener in the layout), so `.content` is never left `inert` on desktop. | Code check: if the drawer is left open on a narrow window and the window is then widened, the content area stays inert and cannot be clicked. The only ways out are Escape or a sidebar click. | `src/routes/+layout.svelte`, `tests/e2e/sidebar.e2e.ts` | New e2e test: at 390×780 open Menu, resize to 1280×800, then expect `.content` not to have `inert` and a My Work link in the content to be clickable. Existing sidebar and axe tests stay green. |
| R-2 | 116, 120, 114 | Add a small type ramp to `tokens.css` (for example --ww-text-sm 13px, --ww-text-md 14px, --ww-text-base 16px, --ww-text-lg, --ww-text-xl) and use it instead of literal font sizes. Raise planner day status, the available text and the Today chip to at least 13–14px, and add `tabular-nums` to planner day totals and the preview table. | About 16 font sizes are hard-coded per component. Essential planner information is 11–13px, and numbers that should be compared are not aligned. | `src/lib/ui/styles/tokens.css`, `src/app.css`, `src/routes/planner/+page.svelte`, `src/routes/+page.svelte`, status components | `grep -rn 'font-size: [0-9]' src --include='*.svelte'` returns nothing outside documented exceptions. The 320px reflow and axe e2e tests pass. A manual 1440px and 412px screenshot comparison of the Planner shows no layout breakage. |
| R-3 | 123, 104, 105, 122, 134 | Replace the remaining hard-coded hex colours with semantic tokens (success/warning/info borders, plan-block fill and done fill, danger hover). Then update `docs/design/README.md` to match the code: Connect is shown, the actual shadows and the red backdrop are recorded as intentional deviations with reasons, and the body size is 16px. | The design notes now contradict the code (they say 'Connect not shown', 'only shadow on drawer' and '15px body'). Literal hex values bypass the token system that the notes promise. | `src/lib/ui/styles/tokens.css`, `Notice.svelte`, `DeadlineStatus.svelte`, `src/routes/planner/+page.svelte`, `src/routes/work/+page.svelte`, `src/app.css`, `docs/design/README.md` | `grep -rnE '#[0-9a-fA-F]{3,6}' src --include='*.svelte'` returns only CloudIntro's local variables (or none). The axe color-contrast scans in the e2e suite pass. A reviewer checks each row of the design README against the cited file. |
| R-4 | 179, 175 | In RouteModal, track whether any field inside the dialog was edited (an `input` listener). While it has edits, ignore backdrop clicks, and on Escape/Close show an inline choice: “Keep editing” or “Close without saving”. Add an e2e check that focus returns to the trigger link after closing. | Today one stray click outside the Add/Edit assignment dialog throws away everything typed. That breaks error prevention in the most-used form, and focus return after closing a route modal is not tested. | `src/lib/ui/components/layout/RouteModal.svelte`, `tests/e2e/assignments.e2e.ts` | E2E: open Add assignment, type a title, click the backdrop and expect the dialog still open with the title kept. Press Escape, choose “Close without saving” and expect the dialog gone, with `Add assignment` link focused. Without edits, a backdrop click still closes immediately. axe stays clean. |
| R-5 | 164 | On coarse pointers, raise the small controls to about 44 px: set `--ww-control-height-sm` to 44px inside `@media (pointer: coarse)`, and give tag chips, the Backup link and the “How this … is made” summaries a 44 px minimum height there. Desktop density stays the same. | Row actions (Change, Remove, Archive, ↑/↓) are 36 px and several links are 24 px. They meet WCAG AA but are below the 44 px target for touch use on phones and tablets. | `src/lib/ui/styles/tokens.css`, `src/app.css`, `src/routes/connect/+page.svelte`, `src/routes/+layout.svelte`, `src/routes/+page.svelte` | E2E in the Pixel 7 project: on an assignment page and on Connect, assert `boundingBox().height >= 44` for Move up/down, Change, Remove, a tag chip and the Backup link. The desktop project still measures 36 px for the same buttons. The 320 px reflow tests still pass. |
| R-6 | 241, 242 | On the remove-task confirmation, add a line about planned sessions, for example 'Also removes 2 planned sessions (Mon 7 Dec, 1 h; Wed 9 Dec, 30 min)' or 'Not planned in the Planner'. In ADR 0003, add a short 'Archived courses' rule: their deadlines, suggestions and plannable tasks are hidden, and existing sessions stay visible. | The cascade delete is documented only in the ADR. A student removing a task does not learn that it disappears from the Planner, and the archive rules exist only in SQL WHERE clauses. | `src/routes/work/assignments/[id]/tasks/[taskId]/remove/+page.server.ts` and `+page.svelte` (load with `listSessionsOfAssignment` filtered by task), `docs/architecture/adr/0003-weekly-planning-model.md` | Extend `tests/e2e/tasks.e2e.ts`: plan a task in the Planner, open Remove for that task, and expect the dialog to name the planned day and hours. After confirming, expect the day to show 'Nothing planned'. Review the ADR diff. |
| R-7 | 237, 234, 240 | Wrap `exportBackup` in one explicit read transaction (BEGIN DEFERRED … COMMIT, with rollback on error) so all eight collections come from the same snapshot. Add two README sentences on moving data: use Backup and restore, or stop the app and copy `weekwise.db` together with its `-wal` and `-shm` files. | The export currently relies on being synchronous and single-process to stay consistent. Moving to another machine is not explained, and a copy that leaves out the WAL file while the app runs can lose recent changes. | `src/lib/server/backup/backup.ts`, `src/lib/server/backup/backup.integration.test.ts`, `README.md` (Configuration and data) | Add an integration test asserting `db.isTransaction` is true while the export runs (for example via a spy on `listInterests`) and false afterwards. Keep the existing round-trip test green. Check the README diff. |
| R-8 | 279, 280, 273 | Add one integration test that seeds a temporary database with 100 courses, 1,000 assignments and 5,000 tasks (plus one week of sessions). It runs the services behind Overview, My Work and Planner and checks with EXPLAIN QUERY PLAN that the date and join queries use the existing indexes instead of full table scans. | The indexes exist but have never been checked against a realistic load, and the slice has no performance evidence. A query-plan assertion is deterministic, unlike wall-clock timings on CI runners. | `src/lib/server/shared/testing/temporary-database.ts` (seed helper), new `src/lib/server/shared/workload.integration.test.ts`; no production code change | `npm run test:integration` passes. The new test fails if an index named in the test (e.g. `assignments_due_date`, `planned_sessions_date`, `tasks_assignment_position`) is dropped from `migrations.ts`. Service calls finish under a generous documented ceiling (e.g. 1 s) on CI. |
| R-9 | 267, 266, 263 | Add one desktop Playwright test that uses only the keyboard to add a course, an assignment and a task, then plan a session in the Planner. Run axe at the error-summary and focused-dialog states along the way. Add a test where a save fails (e.g. via a 409 conflict) and check that the typed values are still in the form. | Keyboard coverage is split into separate steps and a11y scans mostly cover initial page loads. The main student journey has never been driven end to end without a mouse. | `tests/e2e/keyboard-journey.e2e.ts` (new), `tests/e2e/support/accessibility.ts`, `tests/e2e/support/navigation.ts` | `npm run test:e2e` passes on the desktop project. The test uses no `.click()` calls (checked by grep), and `expectNoAccessibilityViolations` is called at least on the error-summary and day-popup states. |
| R-10 | 286, 282 | In `release.yml`, check out with `fetch-depth: 0` and fail the verify job unless `git merge-base --is-ancestor $GITHUB_SHA origin/main` succeeds. In `e2e.yml`, run `npm run check` and `npm run lint` before installing Playwright browsers, so cheap failures stop the expensive job early. | Release authenticity currently relies only on the documented process; a tag pushed on an unreviewed branch would still be released. E2E spends browser minutes even when type or lint checks would already fail, which matters after the Sprint 2 Actions quota outage. | `.github/workflows/release.yml`, `.github/workflows/e2e.yml`, one line in `docs/agile/release-process.md` | `yamllint --strict .` passes. On a fork, a tag on a commit not in `main` fails 'Verify the tagged commit' with a clear error, and a tag on `main` passes. A PR with a deliberate lint error fails the E2E job before 'Install browser'. |

Also considered, with lower priority:

- **155, 156:** State the list order in one short line above My Work “Assignments” (“Sorted by due date, earliest first”) and Saved opportunities (“Sorted by deadline; no deadline last”). Make the Connect navigation link reuse the last filter query from `sessionStorage`, so filters survive leaving and returning during a session. “Clear filters” stays visible.
- **219:** In the default 'Any deadline' view, list opportunities that are not yet due, or have no deadline, before those whose deadline has passed. Passed ones stay visible after them with 'Deadline passed …', and the existing 'Already passed' filter is unchanged.
