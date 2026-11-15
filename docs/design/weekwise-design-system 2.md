# Weekwise — Product Design System & UI Guidelines

**Status:** proposed design baseline for implementation and HCI review  
**Product:** Weekwise, a locally runnable academic planning and collaboration web app  
**Audience:** Claude / Codex / the five-person Agile team  
**Scope:** v0.2.2 Academic Planning first; v1.0.0 Connect when released

## 1. Design intent

**Quiet, modern, practical.** Weekwise should feel like a well-built daily-use utility, not a marketing site or an elaborate productivity game. The student should open it, see what matters, make a plan, and leave.

**Design adjectives:** clear, focused, calm, compact, trustworthy, consistent, accessible.  
**Avoid:** wordy panels, glassmorphism, big gradients, generic hero illustrations, heavy shadows, full-screen onboarding, celebratory animations, decorative graphs, icon-only critical actions, faux AI language.

The design should reuse the personal website's *verified* UI font family when already available. The previous Weekwise repository identified Inter Tight, Newsreader, and IBM Plex Mono in the reference site. For this utility, use **Inter Tight as the primary UI font**; do not use Newsreader in planning screens and reserve IBM Plex Mono for technical IDs only if necessary. Document and self-host licensed font assets rather than depending on a runtime CDN.

## 2. Color palette — light first

The deep red accent is intentional and aligns with the red Weekwise academic document. Avoid making the whole app red.

| Semantic role | Token | Hex | Intended use |
|---|---|---|---|
| Brand primary | `--ww-brand` | `#B12B38` | Primary CTA, active sidebar indicator, selected controls |
| Brand hover | `--ww-brand-hover` | `#8D1F2B` | Hover/pressed actions |
| Brand subtle | `--ww-brand-tint` | `#FFF1F2` | Active row, gentle selection background |
| Brand border | `--ww-brand-border` | `#E9B7BD` | Selected card outlines, restrained emphasis |
| App background | `--ww-bg` | `#F8F9FB` | Workspace canvas |
| Main surface | `--ww-surface` | `#FFFFFF` | Content panels and sidebar |
| Secondary surface | `--ww-surface-muted` | `#F3F5F8` | Quiet panels, inputs, secondary backgrounds |
| Primary text | `--ww-text` | `#181B24` | Titles, body, form values |
| Secondary text | `--ww-text-muted` | `#555D6B` | Secondary details, dates and descriptions |
| Border | `--ww-border` | `#E4E7ED` | Cards, inputs and separators |
| Strong border | `--ww-border-strong` | `#C8CFD9` | Focus-adjacent and control outlines |
| Success | `--ww-success` | `#187349` | Completed work and success messages |
| Warning | `--ww-warning` | `#8A5400` | Scheduling risk / overload explanation |
| Error | `--ww-error` | `#A11E1E` | Validation and destructive outcomes |
| Info | `--ww-info` | `#175CD3` | Help, neutral system notices |

**Checked examples on white background:** brand red about 6.42:1, primary text about 17.2:1, secondary text about 6.64:1. These are calculated token-pair checks, **not** an accessibility certification; verify all final component pairings and interactive states. Never rely on color alone to encode deadlines or error states.

### Red usage policy

- Approximately 90% neutral surfaces; red only for navigation selection, primary actions and important selected states. This is a design heuristic, not a measured quota.
- Red branding and error semantics must be distinguished by text, icons and placement; a student's overdue task is a scheduling state, not an application failure.
- Do not use red for every button, tag, chart, illustration, and heading simultaneously.
- Use distinct green/amber/blue semantic tokens for status communications when needed.
- Avoid red body paragraphs or red dates unless the color communicates a specific state alongside text.

## 3. Typography

| Element | Desktop target | Mobile target | Weight | Notes |
|---|---|---|---|---|
| Page title | 30px / 1.2 | 25px / 1.2 | 650–700 | Short, single meaning |
| Section title | 20px / 1.3 | 19px / 1.3 | 650 | No excessive decorative tracking |
| Card title | 16px / 1.35 | 16px / 1.35 | 600 | Use title case sparingly |
| Main body | 15px / 1.55 | 15px / 1.55 | 400 | Short paragraphs |
| Input and buttons | 14–15px / 1.35 | 15px / 1.35 | 500–600 | Clear verbs |
| Sidebar item | 14px / 1.35 | 15px / 1.35 | 550 | Sentence case |
| Table content | 14px / 1.45 | Adaptive list | 400–500 | Never tiny to squeeze columns |
| Meta/caption | 13–14px / 1.4 | 14px / 1.4 | 450 | Not for critical instructions |
| KPI number | 28px / 1.15 | 25px / 1.15 | 650 | Tabular numbers |

- Primary: `"Inter Tight", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Use a separate monospace family **only** for technical IDs shown in debugging/admin contexts.
- Use normal sentence case for UI. Avoid using all caps for navigation, descriptions or routine buttons.
- Never communicate hierarchy only by red text.

## 4. Shape, spacing and elevation

**Spacing scale (4px base):** `4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48`.

| Token | Value | Usage |
|---|---:|---|
| `--ww-radius-sm` | 8px | Chips, tiny controls |
| `--ww-radius-md` | 10px | Inputs, buttons |
| `--ww-radius-lg` | 12px | Cards, panels |
| `--ww-radius-xl` | 16px | Dialogs / larger overlays |
| `--ww-control-height` | 44px | Comfortable forms and main actions |
| `--ww-sidebar-width` | 248px | Expanded desktop sidebar |
| `--ww-sidebar-compact` | 72px | Optional collapsed rail |
| `--ww-header-height` | 64px | Page header |
| `--ww-content-max` | 1280px | Content width limit |

Avoid heavy shadows. A 1px border is preferable for ordinary cards. Reserve shadows for popovers and overlays only.

## 5. Application shell and sidebar

### Desktop (enough horizontal space)

```text
+------------------------+---------------------------------------------------------+
| Weekwise               | Overview                                  [Add assignment]|
|                        +---------------------------------------------------------+
| Overview               | NEXT UP                  | WEEKLY CAPACITY             |
| My Work                | One meaningful next step  | Planned / available         |
| Planner                +--------------------------+------------------------------+
| Connect  [v1.0 only]   | UPCOMING ASSIGNMENTS                                   |
|                        | Simple scannable list + contextual actions              |
|                        |                                                         |
|------------------------|                                                         |
| Settings               |                                                         |
+------------------------+---------------------------------------------------------+
```

#### Sidebar navigation specification

- 248px fixed expanded sidebar; optional 72px icon rail only if accessibility is preserved.
- Logo/product name at top (not a full-page branding hero).
- Main items in order: **Overview**, **My Work**, **Planner**, **Connect** (only after relevant functionality exists).
- Bottom: **Settings** (no inert Help item unless Help is implemented).
- Selected item: very light red tint, narrow red edge indicator, semibold label; focus and hover are separate states.
- One small consistent icon per item (e.g., Lucide), with a text label in expanded mode.
- Navigation item minimum interactive height: 44px.
- Sidebar remains in a predictable position, with scroll if vertical space is small.
- Page title remains visible in the main content; the sidebar is not a substitute for headings.

### Mobile

- Hide the persistent sidebar at the layout breakpoint where content needs space (typically around 900px, validate empirically).
- Show a compact top header with a menu button and the page title.
- Menu button opens an accessible **drawer** with backdrop, Escape handling, focus management and close-on-selection.
- Keep main editing and planning content full-width within 16px page gutters; transform weekly grid into a day-by-day list.
- Do not ship a permanently visible bottom navigation and a drawer together without a demonstrated need.

## 6. Core component catalog

| Component | Required behavior | Avoid |
|---|---|---|
| Primary Button | Red, white label, clear pressed/busy/disabled states | Gradient, glow, all-caps |
| Secondary Button | Neutral border or quiet surface | Competing strongly with primary |
| Tertiary Action | Text/ghost treatment for low-priority actions | Inaccessible tiny click target |
| Text Input | Visible label, 44px height, clear focus, inline error | Placeholder-only label |
| Select | Native behavior where possible, safe long labels | Complex custom combobox without need |
| Assignment Row | Title, course, due date, progress, clear action | Multiple competing buttons |
| Task Row | Checkbox, task label, effort, concise edit affordance | Forced drag-only interaction |
| Capacity Meter | Planned / available / difference, numeric copy | Color-only overload indicator |
| Status Chip | Short human-readable state with semantic role | Many decorative badges |
| Modal/Dialog | Reserved for consequential decisions | A modal for every task edit |
| Side Panel | Useful for longer edits without losing list context | Losing unsaved work silently |
| Toast | Short action result; not the only place for critical errors | Persistent stack of repeated toasts |
| Empty State | One sentence + a next action | Large illustration, marketing copy |
| Calendar Day | Date, capacity, allocation, overload breakdown | Huge dense cells, tiny actions |

## 7. Per-page layout recipes

### Overview

- Top: page title + **Add assignment** CTA.
- First row: **Next up** (actionable recommendation) and **This week's workload** (planned, available, difference).
- Second region: **Upcoming deadlines**, grouped clearly.
- Optional modest progress summary; no decorative charts or additional KPIs by default.
- Keep the most useful action visible on a typical laptop viewport.

### My Work

- Clear course selector/filter and assignment list; course and assignment details remain distinguishable.
- Prioritize **Add assignment** over settings for obscure configuration.
- Selecting an assignment reveals task breakdown in-place or in a consistent side panel.
- Tasks have checkboxes, edit options, effort and ordering controls; no elaborate nested kanban board.
- Show helpful empty states for first course and first assignment.

### Planner

- Week navigation (previous / current week / next) in a stable header.
- Each day shows study capacity, planned effort, any overload, and the contributing task allocations.
- Desktop uses a sensible week layout; mobile uses a vertical agenda/list.
- Editing a day's capacity never erases task allocations; show consequences before applying.
- Warnings explain the numeric difference and the user's available adjustments.

### Connect (only in v1.0.0)

- Two simple tabs within the page: **Study Invitations** and **Opportunities**.
- Invitations: source/topic, date/format, preview, copy or system share, honest status.
- Opportunities: title, type, deadline, tag, source link, saved state; manual entries and demo records explicitly marked.
- No fake chat or live matching indicators. External sharing is initiated by the user.

### Settings

- Keep appearance, local data/backups, and (v1.0.0) interests in a short categorized settings screen.
- Dark mode is optional and explicit; fresh installation opens light mode.
- Import and reset must clearly explain the consequences before changes are applied.

## 8. Copy rules and example labels

| Context | Preferred copy | Avoid |
|---|---|---|
| Primary CTA | `Add assignment` | `Let's get started!` |
| Schedule task | `Plan task` | `Optimize your journey` |
| Pending estimate | `Not estimated` | `0 h` |
| Unconfigured capacity | `Study time not set` | `0 h available` |
| Overload | `8 hours above your available time` | `Critical efficiency failure` |
| Suggestion | `Suggested next task` | `AI-powered choice` |
| Invitation | `Copy invitation` | `Send to classmates` if nothing is sent |
| Saved locally | `Saved on this device` | `Synced` |
| Empty list | `No assignments yet. Add one to get started.` | `Your potential is unlimited!` |
| Delete | `Delete assignment` | `Remove` with no context |

## 9. Design and accessibility acceptance tests

The UI change is ready for review when:

1. The page's first action is easy to locate without a tutorial.
2. Content remains usable at 360px, 768px, 1280px, and 1440px widths.
3. Main workflows work with keyboard only; focus is visible and not hidden by sticky UI.
4. Normal text contrast is at least 4.5:1 where WCAG 2.2 AA applies; verify pairings automatically and manually.
5. Every field has a real label; errors are specific and mapped to the correct controls.
6. Overload and completion states communicate numeric/textual meaning without reliance on colors alone.
7. Sidebar selected, hover, focus, collapsed and mobile-drawer states are distinct and usable.
8. Content survives reload and server restart after real saves.
9. No placeholder or marketing-only interfaces imply that a future feature already exists.
10. Current Sprint scope, PRD, GitHub Issue and relevant tests agree with the actual behavior.

## 10. Implementation and governance

- Create design tokens in one source of truth (`src/lib/styles/tokens.css` or equivalent) rather than distributing hex codes.
- Reuse Svelte components with documented variations; avoid a full design-system framework dependency for a five-person team.
- Keep a small reference page or Storybook-like development page **only if it materially reduces repeated manual checks**; avoid maintenance overhead.
- Choose CSS variables and semantic class names; do not create ad hoc hard-coded pixel values inside every route.
- Update screenshot comparisons when UI changes are accepted, not merely to dismiss broken visual tests.
- Follow accessible-native controls and test with keyboard + at least one screen reader when feasible.
- Record intentional deviations from this style guide rather than silently changing it.

## 11. Suggested design review priorities

**v0.2.2:** sidebar, My Work, Planner, workload warnings, input clarity, focus and mobile agenda.  
**v1.0.0:** Connect tabs, invitations and opportunity data credibility, explainable suggestions, import/backup UX.  
**Later:** optional dark mode refinements, visual density preferences, and further shortcuts only if useful.

## 12. References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — minimum accessible contrast, keyboard behavior and target-size criteria.
- [Nielsen Norman Group usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — clarity, consistency, error prevention and user control.
- [web.dev Core Web Vitals](https://web.dev/articles/vitals/) — performance measurements for real interactions.

**These are proposed product design decisions, not claims that the existing Weekwise UI already meets them.**
