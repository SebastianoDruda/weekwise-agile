# Definition of Done

## Baseline (Delivery 02)

> A story is Done when its acceptance criteria are met, the change works in the running application,
> relevant tests pass, the code is integrated, and any necessary documentation is updated.

## Detailed checklist (agreed at Sprint 1 Planning, 2026-11-15)

A User Story is **Done** only when **all** of the following are true:

- [ ] **Acceptance criteria** in the Issue pass, demonstrated in the actual running application.
- [ ] **Automated tests** relevant to the change exist and pass (unit, data integration and, for core
      journeys, end-to-end).
- [ ] **Required CI checks** pass on the pull request.
- [ ] **Reviewed:** at least one teammate reviewed and approved the pull request; comments are resolved.
- [ ] **Integrated** into `main`, and `main` still builds and runs.
- [ ] **Accessibility and responsiveness checked:** keyboard navigation and visible focus, narrow-screen
      layout, information not conveyed by color alone.
- [ ] **Feedback states checked:** empty states, form validation errors and destructive-action
      confirmations behave as specified.
- [ ] **Data safety:** existing saved data survives the change (migrations and restart tested where
      relevant).
- [ ] **Documentation updated** where needed (README, demo script, architecture notes), describing what
      actually works.

A pull request merged without all agreed conditions is **not** automatically Done. Unfinished work stays
open and visible; effort spent does not make a story partially Done.

## Release-level additions

Each release plan in [docs/plans/](../plans/) adds release-specific gates (for example a complete
end-to-end demo journey). A release is tagged only after the Sprint Review accepts the increment, see
[release process](release-process.md).

## Change log

| Date | Change | Decided in |
|---|---|---|
| 2026-11-09 | Detailed checklist proposed from the v0.1.0 release plan; awaiting team confirmation. | — |
| 2026-11-15 | Detailed checklist agreed unchanged as the initial Definition of Done. | Sprint 1 Planning |
