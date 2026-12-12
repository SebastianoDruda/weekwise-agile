# Weekwise documentation

All the project documents are in this folder, grouped by purpose. The live Product Backlog and the Sprint
board are not documents: they are on the
[GitHub Project](https://github.com/users/SebastianoDruda/projects/4). The documents here record the vision,
the way the team works, the decisions and the results, and describe only what really exists.

## Folders

**[`product/`](product/)**: what Weekwise should be and where it is going, from the broadest plan to the
most detailed. The living [Product Vision](product/product-vision.md); the
[Product Backlog baseline](product/backlog-baseline.md) from Delivery 02, with a log of every later change;
the [roadmap](product/roadmap.md); and one release plan per Sprint in
[`release-plans/`](product/release-plans/)
([v0.1.0](product/release-plans/v0.1.0-usable-foundation.md),
[v0.2.2](product/release-plans/v0.2.2-academic-planning.md),
[v1.0.0](product/release-plans/v1.0.0-mvp.md)). The plans for each Sprint are in `sprints/`.

**[`agile/`](agile/)**: how the team works. The [team agreements](agile/team-agreements.md) and roles, the
[Definition of Done](agile/definition-of-done.md), the [backlog and board guide](agile/backlog-management.md),
the [release process](agile/release-process.md), the [Sprint Goals and Planning records](agile/sprint-goals.md)
and the [Reviews, Retrospectives and research log](agile/reviews-and-retrospectives.md).

**[`sprints/`](sprints/README.md)**: one folder per Sprint, with the Sprint Backlog, meeting log, demo
script, closure (Review, student evaluation, Retrospective) and report that the course asks for.

**[`architecture/`](architecture/README.md)**: how the software is built. The architecture notes, the
[architecture decision records](architecture/adr/README.md), the two best-practices reviews
([1 – 100](architecture/best-practices-review.md) and
[101 – 300](architecture/best-practices-review-101-300.md)), and the practice lists they use, kept word
for word in [`references/`](architecture/references/README.md).

**[`design/`](design/README.md)**: how the interface looks and behaves. What is built and where it differs
from the [Weekwise design system](design/weekwise-design-system.md) it follows.

**[`releases/`](releases/)**: what was delivered. The notes of each release; the release workflow
publishes them as the GitHub release when the version is tagged. The short version is in the
[changelog](../CHANGELOG.md).

**[`deliveries/`](deliveries/README.md)**: the five course deliveries, as submitted (PDF). Later changes
go into the documents above, never into these files.

**[`images/`](images/)**: the screenshots used in the README, taken with the made-up sample data.

## Conventions

- Documents describe what **really works or happened**; plans and forecasts are labelled as such.
- Records of meetings, reviews, research and contributions are written by the people involved, on the day
  or the day after. A record written later says so, and nothing is backdated or invented.
- Changes to agreed documents go through a pull request and, where the document has a change log, an
  entry there.
- The *Repository checks* workflow checks the Markdown with `markdownlint` and the relative links with
  `lychee`.
