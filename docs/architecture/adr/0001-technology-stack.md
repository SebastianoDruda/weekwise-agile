# 0001 — Technology stack

- Status: accepted (Sprint 1 Planning, 2026-11-15)
- Date: 2026-11-15
- Deciders: Sebastiano Druda, Jacob Wieser, Tom Springer (Prince Kennedy and Mikias Eyob Woldetsadik
  were absent from that Planning; no confirmation is recorded)

## Context

The Product Vision asks for a web app that works on laptops and phones, runs locally for one user,
starts with a few commands, keeps its data between sessions, needs no accounts or external services, and
uses fixed, explainable rules. The release plans already point to SvelteKit and SQLite, and the draft CI
workflows expect Node.js with npm, a lockfile and Playwright. Sprint 1 needs a decision before any
application code can be reviewed and merged.

Options considered:

1. **SvelteKit and SQLite through Node's built-in `node:sqlite`.** One project for the interface and the
   server, form actions on the server that work without JavaScript in the browser, a local database file,
   and no native add-ons.
2. **SvelteKit and SQLite through `better-sqlite3`.** A mature library, but a native add-on that needs
   install scripts or ready-made binaries for every platform and Node version.
3. **React and Vite with a separate Node API.** Familiar to many developers, but two projects to connect
   and more code for forms and validation.
4. **Storage in the browser only (IndexedDB).** No server, but the data lives in one browser profile and
   is easily lost by clearing the site data, which goes against US-02 and US-12.

## Decision

Option 1.

| Concern | Choice |
|---|---|
| Runtime | Node.js 24 LTS (`.nvmrc`), npm with a committed `package-lock.json` |
| Web framework | SvelteKit 3 with Svelte 5 and TypeScript, `@sveltejs/adapter-node` |
| Persistence | SQLite file through the built-in `node:sqlite` module; schema versioned with migrations |
| Unit and data integration tests | Vitest |
| End-to-end and accessibility tests | Playwright with `@axe-core/playwright` |
| Static checks | `svelte-check` (TypeScript), ESLint, Prettier |

Domain rules (validation, the order of deadlines, and later the workload and priority rules) are plain
TypeScript modules that import no framework or database code, so they can be unit tested on their own.
Database access stays in modules that only run on the server.

## Consequences

- Every developer needs Node.js 24; `npm ci` installs everything without compiling native code.
- Forms use SvelteKit form actions and keep working without JavaScript in the browser, which helps people
  who use a keyboard or assistive technology.
- The local database file is in the `data/` folder, which Git ignores; tests use temporary files.
- The draft CI and E2E workflows can be turned on with the real npm scripts.
- Changing the stack later needs a new ADR that replaces this one.
