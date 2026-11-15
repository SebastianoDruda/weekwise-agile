# 0001 — Technology stack

- Status: proposed (to be accepted or changed by the whole team at Sprint 1 Planning)
- Date: 2026-11-15
- Deciders: proposed by Sebastiano Druda; acceptance pending from the team

## Context

The Product Vision asks for a responsive web application that runs locally for one user, starts with a
small number of commands, keeps its data between sessions, needs no accounts or external services, and
uses deterministic, explainable rules. The release plans already name SvelteKit and SQLite as a likely
direction, and the draft CI workflows assume a Node.js toolchain with npm, a lockfile and Playwright.
Sprint 1 needs a decision before any application code can be reviewed and merged.

Options considered:

1. **SvelteKit + SQLite (Node's built-in `node:sqlite`)** — one project for UI and server, server-side
   form actions that work without client JavaScript, file-based local database, no native add-ons.
2. **SvelteKit + SQLite via `better-sqlite3`** — mature API, but a native add-on that needs install
   scripts or prebuilt binaries for every platform and Node version.
3. **React + Vite with a separate Node API** — familiar to many developers, but two projects to
   wire together and more boilerplate for forms and validation.
4. **Browser-only storage (IndexedDB)** — no server, but data lives inside one browser profile and is
   easy to lose by clearing site data, which conflicts with US-02 and US-12.

## Decision

Proposed: option 1.

| Concern | Choice |
|---|---|
| Runtime | Node.js 24 LTS (`.nvmrc`), npm with a committed `package-lock.json` |
| Web framework | SvelteKit 3 with Svelte 5 and TypeScript, `@sveltejs/adapter-node` |
| Persistence | SQLite file through the built-in `node:sqlite` module; schema versioned with migrations |
| Unit and data integration tests | Vitest |
| End-to-end and accessibility tests | Playwright with `@axe-core/playwright` |
| Static checks | `svelte-check` (TypeScript), ESLint, Prettier |

Domain rules (validation, deadline ordering, later workload and priority rules) live in plain
TypeScript modules without framework or database imports, so they can be unit tested in isolation.
Database access stays in server-only modules.

## Consequences

- Every developer needs Node.js 24; `npm ci` installs everything without native compilation.
- Forms use SvelteKit form actions and keep working without client JavaScript (progressive
  enhancement), which helps keyboard and assistive-technology users.
- The local database file lives in the git-ignored `data/` folder; tests use temporary files.
- The draft CI and E2E workflows can be activated with the real npm scripts.
- If the team rejects this proposal, the ADR is marked *superseded* and the scaffold is replaced before
  more stories are built on it.
