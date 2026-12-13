# Team agreements — 5Guys

How the team works together on Weekwise. Anything marked **to be agreed** is still open and is decided by
the whole team, never by one person for the others. Changes to this file go through a pull request, with
the date of the decision.

## Team

| Member | Strengths | Learning goal | GitHub |
|---|---|---|---|
| Sebastiano Druda | Design, project management and communication | Advanced planning | `SebastianoDruda` |
| Jacob Wieser | Database and application logic | Communication | `wieserjac` |
| Tom Springer | Hardware programming and planning | Communication and databases | `tom-spri` |
| Prince Kennedy | Frontend and responsive interfaces | Communication and planning | `emekss` |
| Mikias Eyob Woldetsadik | Database and backend | Communication and frontend | `micomiki` |

Strengths and learning goals come from Delivery 01.

## Roles

| Role | Who | Since |
|---|---|---|
| Product Owner: orders the Product Backlog and owns the Product Goal | Usman Rafiq, course professor (not one of the five developers) | Agreed before 23 November 2026; name recorded on 9 December |
| Scrum Master: runs the events, removes obstacles, coaches the process | Sebastiano Druda | Sprint 1 Planning, 15 November 2026 |
| Developers: build the increment and own the Sprint Backlog | All five members | From the start |
| Approving reviewer for Sprint 2 | Tom Springer | 23 November 2026 |
| Repository administrator | Sebastiano Druda | Delivery 01 |

Sebastiano Druda is also the project's *Administrator* (since Delivery 01), in charge of the repository
and tools and the contact for the course. This is a project role, not a Scrum one.

## Communication

Day-to-day coordination happens on **Discord**. Everything that must stay traceable is on **GitHub**:
backlog items, story decisions, reviews and Sprint records. When an important decision is made on
Discord, it is summarised in the related Issue or document.

No expected response time for review requests was agreed.

## Scrum events

| Event | Purpose | When |
|---|---|---|
| Sprint Planning | Agree the Sprint Goal, dates, capacity and selection at the start of each Sprint. | Sprint 1: 15 November 2026; later Plannings had no fixed time |
| Daily Scrum | A short check on progress, blockers and changes of plan. | No fixed time agreed |
| Backlog refinement | Clarify acceptance criteria, split large stories, re-estimate and re-order. | No fixed time agreed |
| Sprint Review | Show the real increment, collect feedback and update the backlog. | No fixed time agreed; dates in the records |
| Sprint Retrospective | Pick one or two concrete improvements, each with an owner. | No fixed time agreed; dates in the records |

The outcomes are recorded in [sprint-goals.md](sprint-goals.md) and
[reviews-and-retrospectives.md](reviews-and-retrospectives.md).

## Working agreements

These were proposed when the repository was set up, to be confirmed at the first Sprint Planning (no
confirmation is recorded):

1. Every piece of work has an Issue on the GitHub Project, and the board shows the real state.
2. Each person has at most one or two items *In Progress*.
3. Every pull request is reviewed by at least one teammate before it is merged. In Sprint 2, Tom Springer
   approves every pull request before the merge (decided on 23 November 2026).
4. `main` is always releasable. A failing check is fixed before anything new is merged.
5. Estimates are relative and belong to the whole team. Story points are never used to compare people.
6. Blockers are raised early, with the `blocked` label and a message on Discord, not at the end of the
   Sprint.
7. AI assistance is disclosed as the course requires and never replaces a human review.

## Decisions

Made:

- **Product Owner:** Usman Rafiq, course professor (name recorded on 9 December 2026). **Scrum Master:**
  Sebastiano Druda (15 November 2026).
- **Sprint dates:** the course schedule, confirmed on 2 December 2026 (Sprint 1 had first been recorded as
  11 – 25 November).
- **Technology stack:** [ADR 0001](../architecture/adr/0001-technology-stack.md), accepted on 15 November
  2026.
- **License:** the [PolyForm Noncommercial License 1.0.0](../../LICENSE), with copyright shared by all
  five members, decided by Sebastiano Druda on 8 December 2026. Teammates can still object.

Still open:

- Whether a `CODE_OF_CONDUCT.md` would add anything to these agreements.
- Event times and the expected response time for reviews.
