# Changelog

All notable changes to Weekwise are recorded here, one section per release (one release per Sprint).
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Detailed release notes live
in [docs/releases/](docs/releases/). Version numbers are agreed by the team (see the
[release process](docs/agile/release-process.md)).

## [Unreleased]

Nothing yet. Sprint 2 is planned as **v0.2.2 — Academic Planning**.

## [0.1.0] — 2026-11-15 — Sprint 1: Usable Foundation

Release notes: [docs/releases/v0.1.0.md](docs/releases/v0.1.0.md).

### Added

- Navigation with Overview, My Work and Planner: sidebar on large screens, accessible menu drawer on
  small screens, skip link, visible focus, empty states (US-01).
- Local SQLite storage with versioned migrations; labeled sample data that can be loaded and removed
  (US-02).
- Course management: add, rename, archive, restore (US-03).
- Assignments with title, course, due date, optional effort and notes; details and editing (US-04).
- Overview of overdue and upcoming deadlines in date order (US-05).
- Weekwise design system: tokens, light palette with brand red, Inter Tight (#38).
- `npm run demo`; CI with type checks, lint, unit, integration, end-to-end and accessibility tests;
  tag-triggered release workflow.

[Unreleased]: https://github.com/SebastianoDruda/weekwise-agile/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/SebastianoDruda/weekwise-agile/releases/tag/v0.1.0
