# Weekwise documentation

All project documentation lives in this folder, grouped by purpose. The live Product Backlog and Sprint
Board are not documents: they are the
[GitHub Project](https://github.com/users/SebastianoDruda/projects/4). Documents here record the vision,
the agreed way of working, decisions and outcomes, and describe only what actually exists.

## Folders

**[`product/`](product/)** — what Weekwise should be. The living
[Product Vision](product/product-vision.md) and the
[Product Backlog baseline](product/backlog-baseline.md) from Delivery 02, with the refinement log that
records every later change to the backlog.

**[`agile/`](agile/)** — how the team works. [Team agreements](agile/team-agreements.md) and roles, the
[Definition of Done](agile/definition-of-done.md), the [backlog and board guide](agile/backlog-management.md),
the [release process](agile/release-process.md), [Sprint Goals and Planning records](agile/sprint-goals.md)
and the [Reviews, Retrospectives and research log](agile/reviews-and-retrospectives.md).

**[`sprints/`](sprints/README.md)** — one folder per Sprint with its Sprint Backlog, meeting log, demo
script, closure materials (Review, student evaluation, Retrospective) and report, as required by the
course deliverables.

**[`architecture/`](architecture/README.md)** — how the software is built. The architecture notes, the
[Architecture Decision Records](architecture/adr/README.md), the
[best-practices review](architecture/best-practices-review.md) and, in
[`references/`](architecture/references/README.md), the external practice lists kept verbatim.

**[`design/`](design/README.md)** — how the interface looks and behaves. The implemented design and
its deviations, and the [Weekwise design system](design/weekwise-design-system.md) it follows.

**[`plans/`](plans/)** — where the product is going. The [roadmap timeline](plans/roadmap.md) and one
release plan per Sprint ([v0.1.0](plans/01_Weekwise_v0.1.0_Foundation.md),
[v0.2.2](plans/02_Weekwise_v0.2.2_Academic_Planning.md), [v1.0.0](plans/03_Weekwise_v1.0.0_MVP.md)).

**[`releases/`](releases/)** — what was delivered. The notes of every published release, which the
release workflow publishes as the GitHub Release; the summary is in the [changelog](../CHANGELOG.md).

**[`deliveries/`](deliveries/README.md)** — the course deliverables exactly as submitted (PDF). Later
refinements live in the documents above, never in these files.

**[`images/`](images/)** — screenshots used in the README, taken with the fictional sample data.

## Conventions

- Documents describe what **actually works or happened**; plans and forecasts say so explicitly.
- Records (meetings, reviews, research, contributions) are written by the people involved, on the day
  or the day after, and are never backdated or invented.
- Changes to agreed documents go through a pull request and, where the document has one, an entry in
  its change log.
- Markdown is checked by `markdownlint` and relative links by `lychee` in the *Repository checks*
  workflow.
