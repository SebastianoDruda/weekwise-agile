# Design notes

Weekwise follows the [Weekwise design system](weekwise-design-system.md), the proposed design baseline the
team started from. This page records what is built and every place where the app departs from the design
system on purpose, as the design system asks. Issue: [#38](https://github.com/SebastianoDruda/weekwise-agile/issues/38).

## What is built (Sprints 1 – 3, on `main`)

| Area | What is built | Where |
|---|---|---|
| Tokens | One place for colours (including the tint and status tokens, R-3), the type scale (`--ww-text-xs` to `--ww-text-3xl`, R-2), spacing, radii and layout sizes (`--ww-*`). Components contain no literal font sizes and no literal hex colours, except `CloudIntro.svelte`. | `src/lib/ui/styles/tokens.css` |
| Palette and backdrop | Light by default. Brand red `#B12B38` only for the current navigation item, primary buttons and the logo. Neutral surfaces sit in a framed app card on a red radial backdrop (`--ww-backdrop`), with an opening `CloudIntro` animation that is skipped when reduced motion is set. | `tokens.css`, `src/app.css`, `CloudIntro.svelte` |
| Typography | Inter Tight (variable, OFL license), shipped with the app through `@fontsource-variable/inter-tight`, with no font loaded from the internet. A `--ww-text-*` scale from 12 px to 30 px: 16 px body text, 24 px and 30 px page titles, 13 px and 14 px for the Planner's `.day__today` and `.status`. Numbers line up (`tabular-nums`) in the counters, the Planner totals and the preview table. Sentence case, except two small uppercase labels on the Overview and the opening animation. | `tokens.css`, `src/app.css` |
| App shell | From 900 px wide, a 248 px sidebar with the logo, Overview, My Work, Planner and Connect (a Lucide icon and a text label each), then “Saved on this device”, Backup and restore and the theme button. The current item has a light red background, a red edge and a semibold label. On touch screens (R-5), small row buttons (36 px on the desktop) and the theme button grow to 44 px high; tag chips, the Backup link and the explanation toggles stay at least 24 px (the WCAG 2.2 target size). | `src/routes/+layout.svelte`, `src/lib/ui/navigation.ts`, `src/app.css` |
| Small screens | A header with a **Menu** button and the current section. The menu opens as a drawer over a backdrop and takes the focus; Escape, Close and widening the window past 900 px (R-1) close it, and it also closes after choosing a page. The page behind is `inert` while it is open. Without JavaScript the navigation is shown in the page. | `src/routes/+layout.svelte`, `src/app.html` |
| Page header and dialogs | Each page has a title, a one-sentence description and at most one primary action. Short tasks (create, edit, plan) open in a `RouteModal` dialog. The dialog protects unsaved edits from backdrop clicks and repeated Escape presses (R-4) and gives the focus back when it closes. | `PageHeader.svelte`, `RouteModal.svelte` |
| Overview, My Work and Planner | **Overview:** counters that link to the lists they count, *Suggested next* (which also names urgent assignments without open tasks, since it cannot suggest them), *Next tasks* and deadlines; *Add assignment* is hidden when every course is archived. **My Work:** deadline status on open assignments, a course filter (`?course=`), a *Completed* section, and deleting assignments and empty archived courses. **Planner:** one week timeline with availability, *Copy last week's hours*, planned sessions, Undo after removing a session, a week `.ics` download, overload warnings and *Preview the effect*. | `src/routes/+page.svelte`, `src/routes/work/+page.svelte`, `src/routes/planner/+page.svelte` |
| Connect | Study invitations kept on the device (draft, preview, copy, share or email, with an honest status), and saved opportunities (filters in the URL, `.ics` download, matches on exactly the same interest tags). | `src/routes/connect/` |
| Status colours | Overdue is a planning state, shown in **amber**; due today in blue; upcoming in neutral grey; always with words. Error red is used only for real problems. | `DeadlineStatus.svelte` |
| Surfaces and shadows | Flat surfaces with 1 px borders (`.card`, `.rows`, `.panel`). Soft shadows only on overlays (the open drawer, `RouteModal`), the outer `.app-shell` card and day rows on hover. | `src/app.css`, `src/routes/+layout.svelte` |
| Wording | “Saved on this device”, “Not estimated”, “Add assignment”, following the copy rules. | components and pages |

## Differences from the design system

| Design system item | Decision | Reason |
|---|---|---|
| Tint tokens (`--ww-*-tint`) | Added | Status chips and messages need light backgrounds, which the proposed token list does not have. |
| Framed `.app-shell` shadow and red radial `--ww-backdrop` | Added (Sprint 2 visual polish) | Frames the workspace clearly on a desktop, while the data panels stay flat and high-contrast. |
| Dark theme | Built, optional | Light stays the default. A theme button at the bottom of the sidebar switches it: a moon icon with *Dark mode* in the light theme, a sun icon with *Light mode* in the dark theme. It sets `data-theme="dark"` on `<html>`, and `tokens.css` gives every colour token a dark value (WCAG AA contrast, checked by axe in `tests/e2e/theme.e2e.ts`). The choice is kept in this browser (`localStorage`) and applied by `src/app.html` before the page is drawn. Without JavaScript the button is hidden. |
| Settings at the bottom of the sidebar | Not shown | There is no Settings page yet, and the design system does not allow items that do nothing. |
| Compact 72 px icon rail | Not built | It is optional; the full sidebar is simpler and always has text labels. |
| Breakpoint for small screens | 900 px (56.25 rem) | The value the design system suggests; checked automatically at 320, 390, 412 and 1280 px. The 768 px width in the design system is not checked separately. |
| Body text | 16 px instead of 15 px (`--ww-text-base`) | The pages were hard to scan (Scrum Master feedback, 23 November); 15 px stays for compact text (`--ww-text-body-sm`). |
| Content width | `--ww-content-max` is 1040 px instead of 1280 px | A narrower reading width, from the same feedback (23 November). |
| Connect layout | Two sections on one page instead of two tabs | Built this way in Sprint 3; the reason was not recorded. |
| Opening animation | `CloudIntro`, about 3 s on every full page load | The design system advises against full-screen onboarding and celebration animations. The animation is decorative, never blocks clicks and is skipped when reduced motion is set; the reason for adding it was not recorded. |

## How it is checked

- End-to-end tests for the sidebar, the drawer (focus, Escape, Close, inert background, widening to desktop,
  closing after navigation) and the version without JavaScript (`tests/e2e/sidebar.e2e.ts`).
- A keyboard-only student journey on desktop (`tests/e2e/keyboard-journey.e2e.ts`, with no `.click()`
  calls): creating a course, an assignment, a task and a Planner session, axe checks on the error summary
  and the day popup, and a check that a form keeps its values after a 409 conflict (R-9).
- axe scans with the WCAG 2.2 A and AA rules on every main page, error summary, confirmation and dialog; no
  sideways scrolling at 320 px (`tests/e2e/reflow.e2e.ts`). The axe rules include the 24 px target size; the
  44 px touch sizes (R-5) are set in CSS and not checked by a separate test.
- Three external students (P1 – P3) tested the app and the US-17 suggestion on 8 December 2026, the planned
  minimum; the Learning Card decision was `Tune` ([closure](../sprints/sprint-3/closure.md),
  [experiment](../sprints/sprint-3/experiment.md)). Manual checks with a screen reader and at 200 % zoom
  have not been recorded yet.
