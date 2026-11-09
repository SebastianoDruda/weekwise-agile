# Architecture notes

**No architecture exists yet.** The technology stack has not been agreed by the team. This file will
describe the architecture that is actually implemented, not a planned one.

## Constraints from the Product Vision

- Responsive web application, usable on laptop and mobile widths.
- Local, single-user, no accounts and no external services required; data persists between sessions.
- Starts locally with a small number of commands; provides clearly labeled sample data for demos.
- Deterministic, explainable rules for planning, overload and suggestions (no external AI service).

## Open decision: technology stack

The release plans mention SvelteKit and SQLite as a likely direction, but this is **not decided**.
Record the decision as an ADR in [adr/](adr/README.md) when the team agrees, then update the README's
*Local setup* section, the repository topics and the draft CI workflows.
