# Weekwise — 100 HCI & Software Architecture Best Practices

**Scope:** Weekwise, a local-first, single-user student planner with courses, assignments, task breakdown, weekly capacity, workload warnings, and optional invitations, opportunities, and explainable recommendations.

**Instructions for Claude:** Audit the actual repository against these practices. Apply them incrementally, starting with the active sprint and any defects affecting users or data integrity. Preserve functioning features, the GitHub backlog, and existing data. Do not treat this checklist as authorization to rebuild the application, introduce cloud services, or implement features outside the current sprint. For each proposed change, provide the affected files, rationale, regression risks, and how to verify it. Distinguish *already satisfied*, *needs improvement*, *not applicable*, and *future scope*. Follow project PRDs and accepted architecture decisions if a guideline conflicts with them.

## Human–Computer Interaction — 50 practices

### A. Information architecture and discoverability

1. **Task-focused navigation:** Keep primary navigation aligned with students' goals: Overview, My Work, Planner, and Connect only when released.
2. **Clear current location:** Highlight the active page and use stable, understandable page names across desktop and mobile.
3. **One obvious primary action:** Make “Add assignment”, “Add task”, or “Plan work” visually prominent in its relevant context.
4. **Progressive disclosure:** Ask for a title and due date first; reveal estimates, tags, and advanced options only when needed.
5. **Context preservation:** Return users to the same course, assignment, week, or filter after editing a record.
6. **Consistent component language:** Reuse the same buttons, field labels, icons, and terminology in all modules.
7. **Meaningful information hierarchy:** Prioritize next actions, urgent deadlines, and workload health over decorative metrics.
8. **Actionable empty states:** Explain how to add the first course, assignment, task, or opportunity instead of showing a blank screen.
9. **Direct relationships:** Allow navigation from a deadline to its assignment, from an assignment to its tasks, and from a recommendation to its source.
10. **Avoid dashboard overload:** Show only the most decision-relevant indicators; move detailed history and settings into secondary views.

### B. Forms, feedback, and error prevention

11. **Inline field validation:** Explain invalid titles, dates, and durations beside the specific field, not only in a global alert.
12. **Explicit save feedback:** Show whether a change is saved, being saved, or failed; never imply persistence before confirmation.
13. **Safe destructive actions:** Confirm deleting assignments, tasks, invitations, and saved opportunities; explain what related data will be affected.
14. **Reversible low-risk interactions:** Offer undo when practical for completing tasks, changing plans, or dismissing suggestions.
15. **Preserve draft input:** Do not clear a form after validation failure or failed save; preserve edits where feasible.
16. **Correct form defaults:** Preselect sensible values without inventing study hours, estimates, or dates the student never entered.
17. **Consistent date presentation:** Show familiar, unambiguous dates and distinguish deadlines from scheduled study days.
18. **Explicit time units:** Label estimates and capacity in minutes or hours and convert consistently in all forms and summaries.
19. **Prevent accidental duplicate actions:** Disable or guard repeated submissions while a save is processing.
20. **Explain missing information:** Show “Not estimated” or “Availability not set” instead of displaying an incorrect zero.

### C. TaskBreak and weekly planning

21. **Keep task decomposition lightweight:** Let students add, reorder, edit, and complete subtasks without forcing a complex project template.
22. **Visible assignment progress:** Base progress on completed subtasks, and clearly define behavior when an assignment has none.
23. **Transparent workload totals:** Display planned work, available time, and the difference using the same underlying calculation.
24. **Overload warnings with actions:** Show exactly how much capacity is exceeded and what the student can change.
25. **Preserve explicit unknown capacity:** Distinguish a day with zero available time from a day whose capacity is not configured.
26. **Avoid double-counted effort:** Once tasks have their own estimates, do not add the assignment-level estimate again to weekly totals.
27. **Prevent over-allocation:** Warn or reject when the combined planned portions of a task exceed its estimated remaining work, according to the documented rule.
28. **Predictable week boundaries:** Use Monday–Sunday weeks and make navigation between weeks preserve the relevant context.
29. **Visible rescheduling effects:** When work moves between days, immediately update both days' totals and any overload indicators.
30. **Planning without drag-and-drop:** Always provide keyboard-accessible controls for choosing or changing a planned date.

### D. Guidance, study invitations, and opportunities

31. **Explain every priority suggestion:** State the observable factors—deadline, effort, or available time—in ordinary language.
32. **Never disguise rules as AI:** Describe deterministic recommendations as suggestions, not intelligent predictions or verified outcomes.
33. **Keep decisions in user control:** Recommendations must never silently reschedule tasks, mark them done, or change priorities.
34. **Non-destructive what-if preview:** Visually separate hypothetical workload changes from persisted plans; require explicit Apply.
35. **Honest invitation status:** Use Draft, Copied, or Shared by user; never claim delivery or acceptance by classmates.
36. **Invitation privacy by default:** Do not automatically include phone numbers, personal contact details, or full assignment descriptions.
37. **Share fallback:** Provide selectable invitation text and copy support even when the device cannot open a native share sheet.
38. **Honest opportunity sources:** Clearly label fictional demo entries and distinguish saved opportunities from verified live listings.
39. **Explain opportunity relevance:** Show which interests or tags matched, and say when there is insufficient information to recommend a match.
40. **Intentional external navigation:** Make outbound opportunity links recognizable and warn before leaving the local application when appropriate.

### E. Accessibility, responsive design, and usability validation

41. **Keyboard-first usability:** Every interactive control must work without a mouse, with a logical tab order and no keyboard traps.
42. **Visible focus states:** Show a high-contrast focus indicator that remains visible under sticky headers and dialogs.
43. **Semantic HTML first:** Use native buttons, links, form controls, headings, and lists instead of clickable generic containers.
44. **Accessible form naming:** Give each input a programmatic label, with errors and instructions associated to the correct control.
45. **Accessible dynamic feedback:** Announce important save results, validation errors, and workload updates to assistive technology without excessive noise.
46. **Contrast and non-color cues:** Meet WCAG 2.2 AA color-contrast requirements and pair warning colors with labels or icons.
47. **Comfortable touch targets:** Meet WCAG 2.2 AA target-size rules and prefer generous spacing for small mobile actions.
48. **Responsive and reflow-safe layouts:** Avoid horizontal page scrolling at narrow widths; let dense schedules switch to a list view.
49. **Theme preference persistence:** Start in the product's specified light theme and preserve explicit dark-mode choices without flashes of the wrong theme.
50. **Usability checks on real flows:** Test “add assignment → break down → plan → review warning” with students, keyboard, and mobile viewport; record findings rather than inventing results.

## Software Architecture — 50 practices

### F. Architecture boundaries and domain modeling

51. **Modular monolith first:** Use SvelteKit as one deployable application; avoid microservices, message queues, or distributed infrastructure.
52. **Separate UI from domain rules:** Keep priority rankings, workload calculations, and progress logic outside Svelte components.
53. **Server-only persistence access:** Keep SQLite and filesystem calls in server-only modules; never expose database objects to browser bundles.
54. **Explicit application operations:** Group actions around use cases such as CreateAssignment, PlanTask, and ExportWorkspace instead of generic CRUD abstraction everywhere.
55. **Clear module ownership:** Organize code around courses, assignments, tasks, planning, opportunities, and invitations with stable boundaries.
56. **Use TypeScript strictness:** Define concrete types for entities, operations, and results; avoid `any` and unexplained non-null assertions.
57. **Validate at trust boundaries:** Validate data on server input, JSON import, and persistence boundaries, not only in browser forms.
58. **Domain rules as pure functions:** Make calculations deterministic and testable without a database, browser, clock, or network where possible.
59. **Stable entity identifiers:** Use IDs that survive sorting, edits, export/import, and linked assignments or invitations.
60. **Avoid premature abstractions:** Introduce interfaces or generic services only when they solve an actual coupling, testing, or extension problem.

### G. SQLite, migrations, and data integrity

61. **Versioned migrations:** Apply schema changes sequentially, record migration versions, and test upgrades from the previous release database.
62. **Enable SQLite foreign keys:** Explicitly set and verify `PRAGMA foreign_keys = ON` for every database connection.
63. **Use database constraints:** Enforce required fields, valid ranges, unique identifiers, and relationship rules at the database level.
64. **Transactional multi-record writes:** Use transactions for imports, changing allocations, and operations that modify related records together.
65. **Prepared statements only:** Parameterize user data in SQL rather than concatenating titles, IDs, or filter values into queries.
66. **Safe first-run initialization:** Seed clearly labeled demo data only for a genuinely new workspace; never overwrite an existing or emptied workspace.
67. **Non-destructive migrations:** Preserve existing student records through upgrades; make destructive schema changes explicit and backed up.
68. **Strict backup schemas:** Use versioned JSON exports with structural and relational validation before restore is permitted.
69. **Atomic restore behavior:** Preview replacement counts, obtain confirmation, and either import everything successfully or change nothing.
70. **Correct time representation:** Keep academic deadlines as date-only values and time effort as integer minutes to avoid timezone and rounding errors.

### H. Privacy, security, and local reliability

71. **Local-first by design:** Do not require accounts, third-party AI services, cloud storage, or remote APIs for core flows.
72. **No secret data in Git:** Ignore SQLite files, backups, `.env` values, tokens, and machine-specific paths; scan changes before committing.
73. **Keep user data out of diagnostics:** Avoid logging personal assignment notes, invitation text, raw imports, or complete database dumps.
74. **Safe outbound URLs:** Validate protocols and never render user-provided opportunity links as executable HTML or scripts.
75. **Use safe framework rendering:** Prefer normal Svelte text interpolation; treat any raw HTML rendering as a security-sensitive exception.
76. **Protect state-changing requests:** Use SvelteKit's supported server action and cross-site request protections; do not disable security checks for convenience.
77. **Bound untrusted inputs:** Limit field lengths, JSON backup size, nested collections, and other data that could exhaust local memory.
78. **Clear concurrency expectations:** Design for one local user, handle overlapping save requests correctly, and avoid pretending it is a collaborative multiuser server.
79. **Graceful failure states:** Display actionable messages for locked databases, invalid restores, unavailable clipboard access, and failed writes.
80. **Separate reset from startup:** `npm run demo` must preserve data; `demo:reset` must be explicit and create a recoverable backup when feasible.

### I. Testing, CI, and quality gates

81. **Unit-test domain rules:** Cover overdue status, stable tie-breaking, unknown estimates, overload arithmetic, and task progress.
82. **Test boundary values:** Include zero capacity, missing deadlines, leap days, cross-year weeks, empty collections, and large estimates.
83. **Test database operations:** Verify foreign-key enforcement, archive behavior, transaction rollback, and persistence after process restart.
84. **Test migrations and backup compatibility:** Use a previous-version database fixture and prove that upgrades keep its records usable.
85. **Automate critical browser paths:** Cover adding a course and assignment, completing subtasks, planning a week, and reacting to overload warnings.
86. **Run accessibility checks:** Use automated axe checks plus manual keyboard, focus, and screen-reader spot checks; automation alone is insufficient.
87. **Isolate test databases:** Use temporary per-test data paths; never allow E2E or CI cleanup to mutate the developer's real workspace.
88. **Make CI a merge gate:** Run install, type checking, linting, unit/integration tests, build, and feasible E2E checks before merging.
89. **Keep CI reproducible:** Pin the supported Node version, commit the lockfile, use `npm ci`, and avoid dependence on undeclared local tools.
90. **Treat failures as blockers:** Do not disable tests, weaken TypeScript, or bypass failing status checks to make a PR appear complete.

### J. Performance, maintainability, and incremental delivery

91. **Optimize only measured bottlenecks:** Profile real interactions before adding caches, memoization, background workers, or complex state infrastructure.
92. **Avoid unnecessary database round-trips:** Fetch and aggregate week-specific planning data efficiently, with indexes justified by actual queries.
93. **Minimize client JavaScript:** Prefer server loading and form actions when suitable; keep the first usable screen fast on ordinary laptops.
94. **Single source of derived truth:** Calculate workload, remaining effort, and assistant explanations from shared domain logic rather than duplicated UI formulas.
95. **Use small, cohesive components:** Extract components when they are reused or have independent interaction logic, not solely to minimize line counts.
96. **Document architecture decisions:** Record significant trade-offs—local-only model, SQLite, date-only semantics, and recommendation weights—in short ADRs.
97. **Small linked pull requests:** Implement one coherent backlog item or reviewable slice per PR, referencing its stable user-story ID and acceptance criteria.
98. **Conventional commits with honest attribution:** Use meaningful commit messages and configured Git identity; never fabricate history, reviews, or human-only authorship.
99. **Keep the README executable:** Document exact setup, local URL, test commands, demo reset, data location, limitations, and troubleshooting; validate instructions on a clean checkout.
100. **Release only verified increments:** Tag releases after their agreed stories meet the Definition of Done, checks pass, regressions are reviewed, and release notes match actual behavior.

## Recommended application order

1. **During v0.2.2 (academic planning):** Prioritize practices 11–30, 41–50, 51–70, 81–90, and 94.
2. **Before v1.0.0 (connected and decision support):** Prioritize practices 31–40, 71–80, and migration/backup regression checks.
3. **Always:** Prefer a small validated improvement to a large rewrite; do not add features or dependencies merely to satisfy checklist items.

## Reference standards

- W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/
- W3C, WCAG 2.2 quick reference: https://www.w3.org/WAI/WCAG22/quickref/
- OWASP, Input Validation Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
- SvelteKit, server-only modules: https://svelte.dev/e/kit/server_only_import
- SQLite, foreign key support: https://www.sqlite.org/foreignkeys.html
- SQLite, transactions: https://www.sqlite.org/lang_transaction.html
