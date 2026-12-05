# Design notes

Weekwise follows the [Weekwise design system](weekwise-design-system.md) (proposed baseline, kept as
received apart from blank-line formatting). This page records what is **implemented** and every
intentional deviation, as the design system asks. Issue: [#38](https://github.com/SebastianoDruda/weekwise-agile/issues/38).

## Implemented (Sprints 1 – 3, `v1.0.0`)

| Area | Implementation | Where |
|---|---|---|
| Tokens | One source of truth for colors, type, spacing, radii and layout sizes (`--ww-*`). Components mostly use tokens; a few semantic tint/hover hex values remain noted in the 101–300 review (`R-2`/`R-3`). | `src/lib/ui/styles/tokens.css` |
| Palette & backdrop | Light only; brand red `#B12B38` for the current navigation item, primary buttons and the logo; neutral surfaces inside a framed app card on a radial brand backdrop (`--ww-backdrop`) with an opening `CloudIntro` animation (skipped with `reduced-motion`). | `tokens.css`, `src/app.css`, `CloudIntro.svelte` |
| Typography | Inter Tight (variable, OFL licence) bundled with the app through `@fontsource-variable/inter-tight`, no runtime CDN. 16 px body (`1rem`), 25 px (small screens) / 30 px page titles, 19/20 px section titles, sentence case. | `src/app.css` |
| Application shell | 248 px sidebar from 900 px with logo, Overview, My Work, Planner and Connect (Lucide icon plus text label), plus “Saved on this device” and Backup and restore. Current item: brand tint, red edge, semibold label. | `src/routes/+layout.svelte`, `src/lib/ui/navigation.ts` |
| Small screens | Header with a **Menu** button and the current section; the navigation opens as a drawer with backdrop, focus moved inside, Escape, Close and widening past 900 px close the drawer, background `inert`, closes on navigation. Without JavaScript the navigation is shown inline. | `src/routes/+layout.svelte`, `src/app.html` |
| Page header & dialogs | Title, one-sentence description and at most one primary action per page; short create/edit/planning tasks open in a `RouteModal` dialog that guards unsaved edits. | `PageHeader.svelte`, `RouteModal.svelte` |
| Overview & Planner | Overview shows summary counts, deterministic *Suggested next*, *Next tasks* and deadlines; Planner shows a shared week timeline with availability, planned sessions, overload warnings and *Preview the effect*. | `src/routes/+page.svelte`, `src/routes/planner/+page.svelte` |
| Connect | Local study invitations (draft, preview, copy/share/mailto with honest status) and saved opportunities (URL filters, `.ics` export, exact-tag interest matches). | `src/routes/connect/` |
| Status semantics | Overdue = scheduling state in **amber** (warning), due today = info blue, upcoming = neutral; always with words. Errors use the error red only for real problems. | `DeadlineStatus.svelte` |
| Surfaces & shadows | Flat surfaces with 1 px borders (`.card`, `.rows`, `.panel`); overlays (open drawer, `RouteModal`), the outer `.app-shell` card and day-row hover states use subtle shadows. | `src/app.css`, `src/routes/+layout.svelte` |
| Copy | “Saved on this device”, “Not estimated”, “Add assignment”, as in the copy rules. | components and pages |

## Deviations and not yet implemented

| Item from the design system | Decision | Reason |
|---|---|---|
| Tint tokens (`--ww-*-tint`) | Added | Status chips and messages need light backgrounds; not in the proposed token file. |
| Framed `.app-shell` shadow & radial `--ww-backdrop` | Added (Sprint 2 UI polish) | Frames the single-user desktop workspace clearly while keeping data panels flat and high-contrast. |
| Dark theme tokens | Not included | Weekwise offers no theme choice yet; a dark theme is optional in the design system. |
| Settings at the bottom of the sidebar | Not shown | There is no Settings page yet; the design system forbids inert items. |
| Compact 72 px icon rail | Not implemented | Optional; the expanded sidebar is simpler and fully labelled. |
| Mobile breakpoint | 900 px (56.25rem) | Value suggested by the design system; checked at 320, 390, 412, 1280 and 1440 px. |

## Verification

- End-to-end tests for the sidebar, the drawer (focus, Escape, Close, `inert` background, resize to desktop, close on navigation) and the no-JavaScript fallback (`tests/e2e/sidebar.e2e.ts`).
- `axe-core` scans with WCAG 2.2 A/AA rules across all main pages, error summaries, confirmations and dialogs; no horizontal scrolling at 320 px (`tests/e2e/reflow.e2e.ts`).
- External student usability walkthrough and screen-reader/200% zoom checks are scheduled for Sprint 3 closure (`docs/sprints/sprint-3/closure.md`).
