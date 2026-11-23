# Design notes

Weekwise follows the [Weekwise design system](weekwise-design-system.md) (proposed baseline, kept as
received apart from blank-line formatting). This page records what is **implemented** and every
intentional deviation, as the design system asks. Issue: [#38](https://github.com/SebastianoDruda/weekwise-agile/issues/38).

## Implemented (Sprint 1, 15 November 2026)

| Area | Implementation | Where |
|---|---|---|
| Tokens | One source of truth for colors, type, spacing, radii and layout sizes (`--ww-*`). Components use tokens instead of hex values. | `src/lib/ui/styles/tokens.css` |
| Palette | Light only; brand red `#B12B38` for the current navigation item, primary buttons and the logo; neutral surfaces elsewhere. | tokens, `src/app.css` |
| Typography | Inter Tight (variable, OFL licence) bundled with the app through `@fontsource-variable/inter-tight`, no runtime CDN. 15 px body, 25 px (small screens) / 30 px page titles, 19/20 px section titles, sentence case. | `src/app.css` |
| Application shell | 248 px sidebar from 900 px with logo, Overview, My Work, Planner (Lucide icon plus text label) and “Saved on this device”. Current item: brand tint, red edge, semibold label. | `src/routes/+layout.svelte` |
| Small screens | Header with a **Menu** button and the current section; the navigation opens as a drawer with backdrop, focus moved inside, Escape and Close return focus, background `inert`, closes on navigation. Without JavaScript the navigation is shown inline. | `src/routes/+layout.svelte`, `src/app.html` |
| Page header | Title, one-sentence description and at most one primary action per page. | `src/lib/ui/components/layout/PageHeader.svelte` |
| Status semantics | Overdue = scheduling state in **amber** (warning), due today = info blue, upcoming = neutral; always with words. Errors use the error red only for real problems. | `DeadlineStatus.svelte` |
| Cards | Flat surfaces with a 1 px border; the only shadow is on the open drawer. | `.card` in `src/app.css` |
| Copy | “Saved on this device”, “Not estimated”, “Add assignment”, as in the copy rules. | components and pages |

## Deviations and not yet implemented

| Item from the design system | Decision | Reason |
|---|---|---|
| Tint tokens (`--ww-*-tint`) | Added | Status chips and messages need light backgrounds; not in the proposed token file. |
| Dark theme tokens | Not included | Weekwise offers no theme choice yet; a dark theme is optional in the design system. |
| Connect in the sidebar | Not shown | Connect arrives with US-13 – US-16 (Sprint 3); no navigation to features that do not exist. |
| Settings at the bottom of the sidebar | Not shown | There is no Settings page yet; the design system forbids inert items. |
| Overview “Next up” and “This week's workload” | Not implemented | They depend on tasks, availability and suggestions (US-06 – US-11, US-17). |
| My Work course filter, task rows, Planner week layout | Not implemented | Sprint 2 stories (US-06 – US-10). |
| Compact 72 px icon rail | Not implemented | Optional; the expanded sidebar is simpler and fully labelled. |
| Mobile breakpoint | 900 px (56.25rem) | Value suggested by the design system; checked at 320, 390, 412, 1280 and 1440 px. |

## Verification

- End-to-end tests for the sidebar, the drawer (focus, Escape, Close, inert background, close on
  navigation) and the no-JavaScript fallback (`tests/e2e/sidebar.e2e.ts`).
- axe scans with WCAG 2.2 A/AA rules on every page and on the open drawer; one finding (error-summary
  link target size, WCAG 2.5.8) was fixed during the redesign.
- No horizontal scrolling at 320 px on all pages, with data and in error states (`tests/e2e/reflow.e2e.ts`).
- Manual screenshot review at 1440 px and on a 412 px phone viewport.
- Not done: a test with a screen reader and a 200 % zoom check by a person — to be included in the
  Sprint Review checks.
