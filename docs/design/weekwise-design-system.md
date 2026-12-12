# Weekwise — Design system and UI guidelines

**Status:** proposed design baseline, for building the interface and for the HCI review
**Product:** Weekwise, an app for planning study work and working with classmates, run locally in the browser
**Audience:** Claude, Codex and the five-person Agile team
**Scope:** `v0.2.2` Academic Planning first; Connect in `v1.0.0`

This document describes how Weekwise should look and behave. What is actually built, and where the app
departs from it, is recorded in the [design notes](README.md).

## 1. Design intent

**Quiet, modern, practical.** Weekwise should feel like a well-made tool for every day, not a marketing
site or a productivity game. A student opens it, sees what matters, makes a plan and leaves.

**It should be:** clear, focused, calm, compact, trustworthy, consistent and accessible.
**Avoid:** wordy panels, glass effects, big gradients, generic hero illustrations, heavy shadows,
full-screen onboarding, celebration animations, decorative charts, critical actions shown only as icons,
and fake AI language.

Reuse the font family already checked on the personal website when it is available. The earlier Weekwise
repository found Inter Tight, Newsreader and IBM Plex Mono on that site. For this tool, use **Inter Tight as
the main UI font**; do not use Newsreader on planning screens, and use IBM Plex Mono only for technical IDs,
if needed at all. Ship the licensed font files with the app instead of loading them from a CDN.

## 2. Colour palette, light first

The deep red accent is chosen on purpose and matches the red of the Weekwise course documents. The whole app
should not turn red.

| Role | Token | Hex | Use |
|---|---|---|---|
| Brand primary | `--ww-brand` | `#B12B38` | Primary button, current sidebar item, selected controls |
| Brand hover | `--ww-brand-hover` | `#8D1F2B` | Hovered or pressed actions |
| Brand subtle | `--ww-brand-tint` | `#FFF1F2` | Current row, gentle selection background |
| Brand border | `--ww-brand-border` | `#E9B7BD` | Outline of selected cards, light emphasis |
| App background | `--ww-bg` | `#F8F9FB` | Workspace background |
| Main surface | `--ww-surface` | `#FFFFFF` | Content panels and sidebar |
| Secondary surface | `--ww-surface-muted` | `#F3F5F8` | Quiet panels, inputs, secondary backgrounds |
| Primary text | `--ww-text` | `#181B24` | Titles, body text, form values |
| Secondary text | `--ww-text-muted` | `#555D6B` | Details, dates and descriptions |
| Border | `--ww-border` | `#E4E7ED` | Cards, inputs and separators |
| Strong border | `--ww-border-strong` | `#C8CFD9` | Control outlines and borders near the focus |
| Success | `--ww-success` | `#187349` | Finished work and success messages |
| Warning | `--ww-warning` | `#8A5400` | Planning risks and overload |
| Error | `--ww-error` | `#A11E1E` | Validation errors and destructive results |
| Info | `--ww-info` | `#175CD3` | Help and neutral notices |

**Contrast on white, calculated per token pair:** brand red about 6.42:1, primary text about 17.2:1,
secondary text about 6.64:1. These are calculations, **not** an accessibility certification; check every
final pairing and every interactive state. Never use colour alone to show a deadline or an error.

### When to use red

- Roughly 90 % neutral surfaces; red only for the navigation selection, primary actions and important
  selected states. This is a rule of thumb, not a measured share.
- Keep brand red and error red apart with text, icons and placement. An overdue task is a planning state,
  not an app failure.
- Do not make every button, tag, chart, illustration and heading red at the same time.
- Use separate green, amber and blue tokens for status messages when needed.
- Avoid red paragraphs or red dates, unless the colour shows a specific state and the text says it too.

## 3. Typography

| Element | Desktop | Mobile | Weight | Notes |
|---|---|---|---|---|
| Page title | 30px / 1.2 | 25px / 1.2 | 650–700 | Short, one meaning |
| Section title | 20px / 1.3 | 19px / 1.3 | 650 | No decorative letter spacing |
| Card title | 16px / 1.35 | 16px / 1.35 | 600 | Little title case |
| Body text | 15px / 1.55 | 15px / 1.55 | 400 | Short paragraphs |
| Inputs and buttons | 14–15px / 1.35 | 15px / 1.35 | 500–600 | Clear verbs |
| Sidebar item | 14px / 1.35 | 15px / 1.35 | 550 | Sentence case |
| Table content | 14px / 1.45 | List that adapts | 400–500 | Never tiny to fit more columns |
| Meta and captions | 13–14px / 1.4 | 14px / 1.4 | 450 | Not for important instructions |
| Counter number | 28px / 1.15 | 25px / 1.15 | 650 | Numbers aligned (tabular) |

- Main font stack: `"Inter Tight", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Use a monospace font **only** for technical IDs on debugging or admin screens.
- Use sentence case. No capitals for navigation, descriptions or ordinary buttons.
- Never show hierarchy with red text alone.

## 4. Shape, spacing and depth

**Spacing scale (4px steps):** `4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48`.

| Token | Value | Use |
|---|---:|---|
| `--ww-radius-sm` | 8px | Chips, very small controls |
| `--ww-radius-md` | 10px | Inputs, buttons |
| `--ww-radius-lg` | 12px | Cards, panels |
| `--ww-radius-xl` | 16px | Dialogs and larger overlays |
| `--ww-control-height` | 44px | Comfortable forms and main actions |
| `--ww-sidebar-width` | 248px | Full sidebar on desktop |
| `--ww-sidebar-compact` | 72px | Optional narrow icon rail |
| `--ww-header-height` | 64px | Page header |
| `--ww-content-max` | 1280px | Maximum content width |

Avoid heavy shadows. A 1px border is better for ordinary cards. Keep shadows for popovers and overlays.

## 5. App shell and sidebar

### Desktop (enough width)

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

#### Sidebar

- A fixed 248px sidebar; a 72px icon rail only as an option, and only if it stays accessible.
- The logo or product name at the top, not a full-page brand banner.
- Main items in this order: **Overview**, **My Work**, **Planner**, **Connect** (only once its features
  exist).
- At the bottom: **Settings**. No Help item unless Help exists.
- The current item: a very light red background, a narrow red edge and a semibold label. Focus and hover look
  different from it.
- One small icon per item from one set (for example Lucide), with a text label in the full sidebar.
- Each item is at least 44px high.
- The sidebar stays in the same place and scrolls if the window is short.
- The page title stays visible in the content; the sidebar does not replace headings.

### Mobile

- Hide the sidebar when the content needs the space (around 900px; check it in practice).
- Show a small header with a menu button and the page title.
- The menu button opens an accessible **drawer** with a backdrop; it handles Escape and the focus and closes
  when an item is chosen.
- Editing and planning use the full width with 16px side margins; the week grid becomes a list of days.
- Do not show a bottom navigation bar and a drawer together unless there is a clear need.

## 6. Components

| Component | What it must do | Avoid |
|---|---|---|
| Primary button | Red with a white label; clear pressed, busy and disabled states | Gradients, glow, capitals |
| Secondary button | Neutral border or a quiet surface | Competing with the primary button |
| Tertiary action | Text-only style for less important actions | A tiny click area |
| Text input | Visible label, 44px high, clear focus, error below the field | A placeholder used as the label |
| Select | Native behaviour where possible; long labels fit | A complex custom combobox without a reason |
| Assignment row | Title, course, due date, progress, one clear action | Several competing buttons |
| Task row | Checkbox, task name, effort, a simple way to edit | Drag-only interaction |
| Capacity meter | Planned, available and the difference, in numbers | Showing overload by colour only |
| Status chip | A short, readable state with a meaning | Many decorative badges |
| Dialog | Only for decisions with consequences | A dialog for every task edit |
| Side panel | Longer edits without losing the list | Losing unsaved work without warning |
| Toast | A short result of an action; never the only place for an important error | A growing pile of repeated toasts |
| Empty state | One sentence and a next step | Big illustrations, marketing text |
| Calendar day | Date, capacity, planned work, the overload in detail | Huge, dense cells with tiny actions |

## 7. Page layouts

### Overview

- Top: the page title and the **Add assignment** button.
- First row: **Next up** (a suggestion the student can act on) and **This week's workload** (planned,
  available, difference).
- Below: **Upcoming deadlines**, clearly grouped.
- A small progress summary is optional; no decorative charts or extra counters by default.
- The most useful action is visible on an ordinary laptop screen.

### My Work

- A clear course filter and the list of assignments; courses and assignments are easy to tell apart.
- **Add assignment** comes before rarely used settings.
- Choosing an assignment shows its tasks in place, or always in the same side panel.
- Tasks have checkboxes, editing, effort and ordering; no nested kanban board.
- Helpful empty states for the first course and the first assignment.

### Planner

- Week navigation (previous, this week, next) in a header that stays in place.
- Each day shows the study time available, the planned work, any overload and the tasks that make it up.
- Desktop shows a week layout; mobile shows a list of days.
- Changing a day's available time never removes planned tasks; show the effect before applying it.
- Warnings give the difference in numbers and say what the student can change.

### Connect (only in `v1.0.0`)

- Two simple tabs on one page: **Study Invitations** and **Opportunities**.
- Invitations: source or topic, date and format, preview, copy or share through the system, honest status.
- Opportunities: title, type, deadline, tag, source link, saved state; entries added by hand and sample
  entries are clearly marked.
- No fake chat and no "live" matching. Sharing outside the app is always started by the student.

### Settings

- A short settings page, in groups: appearance, local data and backups, and (in `v1.0.0`) interests.
- Dark mode is optional and chosen on purpose; a new installation opens in light mode.
- Import and reset explain clearly what will happen before anything changes.

## 8. Wording

| Context | Use | Avoid |
|---|---|---|
| Primary button | `Add assignment` | `Let's get started!` |
| Plan a task | `Plan task` | `Optimize your journey` |
| No estimate yet | `Not estimated` | `0 h` |
| Study time not entered | `Study time not set` | `0 h available` |
| Overload | `8 hours above your available time` | `Critical efficiency failure` |
| Suggestion | `Suggested next task` | `AI-powered choice` |
| Invitation | `Copy invitation` | `Send to classmates` when nothing is sent |
| Saved locally | `Saved on this device` | `Synced` |
| Empty list | `No assignments yet. Add one to get started.` | `Your potential is unlimited!` |
| Delete | `Delete assignment` | `Remove` with no context |

## 9. Design and accessibility checks

A change to the interface is ready for review when:

1. The first action on the page is easy to find without a tutorial.
2. The content stays usable at 360px, 768px, 1280px and 1440px wide.
3. The main flows work with the keyboard only; the focus is visible and never hidden by fixed elements.
4. Normal text has a contrast of at least 4.5:1 where WCAG 2.2 AA applies; check the pairs automatically and
   by hand.
5. Every field has a real label; errors are specific and linked to the right field.
6. Overload and completion are shown with numbers or words, not only with colour.
7. The sidebar's current, hover, focus, narrow and mobile-drawer states look different and all work.
8. Data survives a reload and a server restart after it has really been saved.
9. No placeholder or marketing screen suggests that a future feature already exists.
10. The Sprint scope, the requirements, the GitHub issue and the tests agree with what the app really does.

## 10. Building and maintaining it

- Keep the design tokens in one place (`src/lib/styles/tokens.css` or similar) instead of hex codes spread
  through the code.
- Reuse Svelte components with documented variants; a team of five does not need a design-system framework.
- Add a reference page (like Storybook) **only if it really saves repeated manual checks**; otherwise it is
  extra work to maintain.
- Use CSS variables and meaningful class names; no hard-coded pixel values in every route.
- Update screenshot comparisons when an interface change is accepted, not just to silence a failing visual
  test.
- Use accessible native controls and test with the keyboard and, where possible, at least one screen reader.
- Record any intentional difference from this guide instead of changing the design quietly.

## 11. Review priorities

**`v0.2.2`:** sidebar, My Work, Planner, workload warnings, clear inputs, focus and the mobile day list.
**`v1.0.0`:** Connect tabs, believable invitation and opportunity data, explained suggestions, import and
backup.
**Later:** refinements to an optional dark mode, a choice of density, and more shortcuts only if useful.

## 12. References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): minimum contrast, keyboard behaviour and target sizes.
- [Nielsen Norman Group usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/):
  clarity, consistency, error prevention and user control.
- [web.dev Core Web Vitals](https://web.dev/articles/vitals/): measuring performance during real use.

**These are proposed design decisions, not a claim that the Weekwise interface already meets them.**
