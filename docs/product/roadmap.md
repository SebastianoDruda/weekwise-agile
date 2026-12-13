# Weekwise roadmap

The three Sprints and their releases, following the course schedule: Sprint 1 from 11 to 18 November,
Sprint 2 from 19 November to 2 December, and Sprint 3 from 3 to 16 December 2026. The Sprints do not
overlap. The Sprint 1 Review, Retrospective and closure took place after it ended, on 23 November, during
Sprint 2.

Until 2 December 2026 the iterations on the GitHub Project had other dates: Sprint 1 until 25 November, and
provisional dates for Sprint 2 (26 November – 9 December) and Sprint 3 (10 – 23 December). They were then
corrected to the course dates ([sprint-goals.md](../agile/sprint-goals.md)). The current state of every item
is on the [GitHub Project](https://github.com/users/SebastianoDruda/projects/4).

```mermaid
gantt
    title Weekwise — Sprints and releases (2026)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    todayMarker stroke-width:2px,stroke:#b12b38

    section Sprint 1 · v0.1.0 Usable Foundation
    US-01 – US-05 (16 SP, Done)          :done,    s1, 2026-11-11, 2026-11-18
    Release v0.1.0 (15 Nov)              :milestone, done, r1, 2026-11-15, 0d
    Review, Retrospective, closure (#37) :done,    e1, 2026-11-16, 2026-11-23

    section Sprint 2 · v0.2.2 Academic Planning
    Course Sprint 2                      :done,    c2, 2026-11-19, 2026-12-02
    US-06 – US-12 (24 SP, Done)          :done,    s2, 2026-11-23, 2026-11-24
    Review, Retrospective, release v0.2.2 :done,   e2, 2026-11-24, 2026-12-02
    Release v0.2.2 (1 Dec)               :milestone, done, r2, 2026-12-01, 0d

    section Sprint 3 · v1.0.0 Weekwise MVP
    US-13 – US-20, #39 – #42 (33 SP, Done) :done,  s3, 2026-12-03, 2026-12-03
    Release v1.0.0 (3 Dec)               :milestone, done, r3, 2026-12-03, 0d
    Audit, fixes, student sessions       :done,    a3, 2026-12-04, 2026-12-08
    Review, Retrospective (8 Dec)        :done,    e3, 2026-12-08, 2026-12-08
    Release v1.0.1 (8 Dec)               :milestone, done, r4, 2026-12-08, 0d
    Rest of the Sprint                   :         z3, 2026-12-09, 2026-12-16
```

| Sprint | Dates | Release | Stories | Story points | Status |
|---|---|---|---|---:|---|
| Sprint 1 | 11 – 18 Nov 2026 | [`v0.1.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0) — Usable Foundation | US-01 – US-05 | 16 | Closed 23 Nov: 16 of 16 SP done, released 15 Nov, Review and Retrospective held |
| Sprint 2 | 19 Nov – 2 Dec 2026 | [`v0.2.2`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.2.2) — Academic Planning | US-06 – US-12 (selected 23 Nov); #39 – #42 not selected | 24 | Closed 1 Dec: 24 of 24 SP done, merged 23 Nov, Review and Retrospective held, released after the Review |
| Sprint 3 | 3 – 16 Dec 2026 | [`v1.0.0`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.0) — Weekwise MVP, patch [`v1.0.1`](https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v1.0.1) | US-13 – US-20, #39 – #42 | 33 | 33 of 33 SP done; `v1.0.0` released 3 Dec, before the Review; Review and Retrospective held 8 Dec; `v1.0.1` released 8 Dec; ends 16 Dec |

Release plans: [v0.1.0](release-plans/v0.1.0-usable-foundation.md) ·
[v0.2.2](release-plans/v0.2.2-academic-planning.md) · [v1.0.0](release-plans/v1.0.0-mvp.md).
