# Design notes

Weekwise follows the [Weekwise design system](weekwise-design-system.md) (proposed baseline, kept as
received apart from blank-line formatting). This page records what is **implemented** and every
intentional deviation, as the design system asks. Issue: [#38](https://github.com/SebastianoDruda/weekwise-agile/issues/38).

## Implemented (Sprints 1 – 3, `v1.0.0` & `revisions` `v1.0.1` candidate)

| Area | Implementation | Where |
|---|---|---|
| Tokens | One source of truth for colors (including semantic tint/status tokens, `R-3`), type scale (`--ww-text-xs`..`--ww-text-3xl`, `R-2`), spacing, radii and layout sizes (`--ww-*`). UI components contain zero literal font sizes and zero literal hex colors outside `CloudIntro.svelte`. | `src/lib/ui/styles/tokens.css` |
| Palette & backdrop | Light only; brand red `#B12B38` for the current navigation item, primary buttons and the logo; neutral surfaces inside a framed app card on a radial brand backdrop (`--ww-backdrop`) with an opening `CloudIntro` animation (skipped with `reduced-motion`). | `tokens.css`, `src/app.css`, `CloudIntro.svelte` |
| Typography | Inter Tight (variable, OFL licence) bundled with the app through `@fontsource-variable/inter-tight`, no runtime CDN. Tokenized `--ww-text-*` scale (`12 px`–`30 px`, `16 px` body, `25 px`/`30 px` page titles, `13 px`/`14 px` planner `.day__today` and `.status`, `tabular-nums` on KPIs, Planner totals and preview table), sentence case. | `tokens.css`, `src/app.css` |
| Application shell | 248 px sidebar from 900 px with logo, Overview, My Work, Planner and Connect (Lucide icon plus text label), plus “Saved on this device” and Backup and restore. Current item: brand tint, red edge, semibold label. On coarse pointers (`R-5`), small row buttons, tag chips, Backup link and explanation summaries expand to at least `44 px` height while preserving desktop density. | `src/routes/+layout.svelte`, `src/lib/ui/navigation.ts`, `src/app.css` |
| Small screens | Header with a **Menu** button and the current section; the navigation opens as a drawer with backdrop, focus moved inside, Escape, Close and widening past 900 px (`R-1`) close the drawer cleanly, background `inert`, closes on navigation. Without JavaScript the navigation is shown inline. | `src/routes/+layout.svelte`, `src/app.html` |
| Page header & dialogs | Title, one-sentence description and at most one primary action per page; short create/edit/planning tasks open in a `RouteModal` dialog that guards unsaved edits across backdrop clicks and repeated `Escape` presses (`R-4`) and returns focus on close. | `PageHeader.svelte`, `RouteModal.svelte` |
| Overview, My Work & Planner | Overview shows summary counts that link to the lists they count, deterministic *Suggested next* (naming urgent assignments without open tasks it cannot suggest), *Next tasks* and deadlines (hiding *Add assignment* when all courses are archived); My Work adds deadline-status pills on open assignments, course filtering (`?course=`), a collapsible *Completed* assignments section and assignment/empty-archived-course removal; Planner shows a shared week timeline with availability, *Copy last week*, planned sessions, Undo on session removal, week `.ics` export, overload warnings and *Preview the effect*. | `src/routes/+page.svelte`, `src/routes/work/+page.svelte`, `src/routes/planner/+page.svelte` |
| Connect | Local study invitations (draft, preview, copy/share/mailto with honest status) and saved opportunities (URL filters, `.ics` export, exact-tag interest matches). | `src/routes/connect/` |
| Status semantics | Overdue = scheduling state in **amber** (warning), due today = info blue, upcoming = neutral; always with words. Errors use the error red only for real problems. | `DeadlineStatus.svelte` |
| Surfaces & shadows | Flat surfaces with 1 px borders (`.card`, `.rows`, `.panel`); overlays (open drawer, `RouteModal`), the outer `.app-shell` card and day-row hover states use subtle shadows. | `src/app.css`, `src/routes/+layout.svelte` |
| Copy | “Saved on this device”, “Not estimated”, “Add assignment”, as in the copy rules. | components and pages |

## Deviations and not yet implemented

| Item from the design system | Decision | Reason |
|---|---|---|
| Tint tokens (`--ww-*-tint`) | Added | Status chips and messages need light backgrounds; not in the proposed token file. |
| Framed `.app-shell` shadow & radial `--ww-backdrop` | Added (Sprint 2 UI polish) | Frames the single-user desktop workspace clearly while keeping data panels flat and high-contrast. |
| Dark theme tokens | Implemented (optional) | Light stays the default. The theme button at the bottom of the sidebar (a moon icon with *Dark mode*, or a sun icon with *Light mode* in the dark theme, PR `#110`) sets `data-theme="dark"` on `<html>`; `tokens.css` maps every colour token explicitly (WCAG AA contrast, checked by axe in `tests/e2e/theme.e2e.ts`). The choice is kept in this browser (`localStorage`) and applied before the first paint by `src/app.html`; without JavaScript the button is hidden. |
| Settings at the bottom of the sidebar | Not shown | There is no Settings page yet; the design system forbids inert items. |
| Compact 72 px icon rail | Not implemented | Optional; the expanded sidebar is simpler and fully labelled. |
| Mobile breakpoint | 900 px (56.25rem) | Value suggested by the design system; checked at 320, 390, 412, 1280 and 1440 px. |

## Verification

- End-to-end tests for the sidebar, the drawer (focus, Escape, Close, `inert` background, resize to desktop, close on navigation) and the no-JavaScript fallback (`tests/e2e/sidebar.e2e.ts`).
- Full keyboard-only desktop student journey (`tests/e2e/keyboard-journey.e2e.ts`, zero `.click()` calls) covering course, assignment, task and Planner session creation, `axe-core` checks on error-summary and day-popup states, and 409 concurrent-edit form draft preservation (`R-9`).
- `axe-core` scans with WCAG 2.2 A/AA rules across all main pages, error summaries, confirmations and dialogs; no horizontal scrolling at 320 px (`tests/e2e/reflow.e2e.ts`); coarse-pointer 44 px tap target assertions in Pixel 7 E2E (`R-5`).
- External student usability & `US-17` validation reached its minimum cohort (`3 of 3–5` sessions completed on 8 December 2026: `P1`–`P3`; Learning Card decision `Tune`, see [closure.md](../sprints/sprint-3/closure.md) and [experiment.md](../sprints/sprint-3/experiment.md)), while manual screen-reader/200% zoom checks remain scheduled.
