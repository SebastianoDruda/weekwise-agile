# Team agreements — 5Guys

Working agreements for the Weekwise project. Items marked **To be agreed** are open decisions for the
whole team. They must not be filled in by one person on behalf of others. Update this file through a pull
request after the team decides, and note the date.

## Team

| Member | Strengths (Delivery 01) | Learning goal (Delivery 01) | GitHub username |
|---|---|---|---|
| Sebastiano Druda | Design, project management and communication | Advanced planning skills | `SebastianoDruda` |
| Jacob Wieser | Database and application logic | Communication | `wieserjac` |
| Tom Springer | Hardware programming and planning | Communication and database | `tom-spri` |
| Prince Kennedy | Frontend and responsive interfaces | Communication and planning | To be added |
| Mikias Eyob Woldetsadik | Database and backend | Communication and frontend | To be added |

## Roles and accountabilities

**Administrator** is Sebastiano Druda's *project* role from Delivery 01: repository and tool
administration and the contact for the course. It is **not** an official Scrum accountability.

| Accountability | Who | Status |
|---|---|---|
| Product Owner (orders the Product Backlog, owns the Product Goal) | Usman Rafiq, course professor (not one of the five developers) | Agreed by the team before 23 November 2026 (confirmed by the Scrum Master); name recorded 2026-12-09 |
| Approving reviewer, Sprint 2 | Tom Springer (`tom-spri`) | Decided 2026-11-23 |
| Scrum Master (facilitates events, removes impediments, coaches the process) | Sebastiano Druda | Agreed at Sprint 1 Planning (2026-11-15) |
| Developers (build the increment, own the Sprint Backlog) | All team members | Default |
| Repository administrator | Sebastiano Druda | Agreed in Delivery 01 |

## Communication

- **Discord** for day-to-day coordination (Delivery 01).
- **GitHub** for everything that must be traceable: backlog items, decisions on stories, reviews, and
  Sprint records. Important decisions made on Discord are summarized in the related Issue or document.
- Expected response time to review requests: **To be agreed**.

## Scrum events

| Event | Proposed format | Agreed time / channel |
|---|---|---|
| Sprint Planning | Start of each two-week Sprint; agree Sprint Goal, dates, capacity and selection. | Sprint 1: 2026-11-15; later Sprints to be agreed |
| Daily Scrum | Short check on progress toward the Sprint Goal, blockers, adaptations. | To be agreed |
| Backlog refinement | Clarify acceptance criteria, split large stories, re-estimate, re-order. | To be agreed |
| Sprint Review | Demonstrate the real increment, collect feedback, update the backlog. | To be agreed |
| Sprint Retrospective | One or two concrete improvements, each with an owner. | To be agreed |

Outcomes are recorded in [sprint-goals.md](sprint-goals.md) and
[reviews-and-retrospectives.md](reviews-and-retrospectives.md). Only real outcomes are recorded.

## Working agreements (proposals)

These are proposals from repository setup, to be confirmed or changed at the first Sprint Planning:

1. Every piece of work has an Issue in the GitHub Project; the board reflects reality.
2. Work in progress: at most one or two items *In Progress* per person.
3. Every pull request gets at least one teammate review before merge. **Sprint 2:** Tom Springer
   (`tom-spri`) approves every pull request before it is merged (decided 2026-11-23).
4. `main` stays releasable; a failing check is fixed before new work is merged.
5. Estimates are relative and owned by the whole team. Story points are never used to compare
   individuals.
6. Blockers are raised early (`blocked` label + Discord message), not at the end of the Sprint.
7. AI assistance is disclosed according to course rules and never replaces human review.

## Open decisions

- [x] Product Owner accountability: Usman Rafiq, course professor (name recorded 2026-12-09); Scrum Master:
  Sebastiano Druda (agreed 2026-11-15).
- [x] Sprint dates (course schedule): Sprint 1 11–18 November, Sprint 2 19 November – 2 December,
  Sprint 3 3–16 December 2026 (confirmed 2026-12-02; Sprint 1 was first recorded as 11–25 November).
- [x] Technology stack: [ADR 0001](../architecture/adr/0001-technology-stack.md), accepted 2026-11-15.
- [x] License for the repository: [PolyForm Noncommercial License 1.0.0](../../LICENSE), copyright of all five
  members, noncommercial use only (decided by Sebastiano Druda on 2026-12-08; teammates can still raise
  objections).
- [ ] Whether a `CODE_OF_CONDUCT.md` adds value beyond these agreements.
- [ ] Event times and review response expectations.
