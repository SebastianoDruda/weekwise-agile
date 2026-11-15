# Weekwise — 200 Additional Best Practices (101–300)

**Additive companion** to `WEEKWISE_100_HCI_SA_BEST_PRACTICES.md`.

Scope: Weekwise v0.2.2 academic planning and later v1.0.0 Connect features, local SQLite, SvelteKit/TypeScript, 3 two-week sprints.

These are actionable design and engineering review criteria, **not** a request to implement 200 changes at once. Audit before changing. Follow the approved Product Vision, active sprint, and Definition of Done. Avoid speculative cloud, AI, accounts, microservices or real-time chat.

## How to use with Claude

1. Read the existing 100-practice file, PRDs, active release plan and real code before making recommendations.
2. Mark each guideline: satisfied / needs action / future sprint / not applicable; attach evidence and affected file names.
3. Propose no more than 5–10 high-value improvements per iteration, with regression risks and acceptance checks.
4. Update the GitHub backlog with scoped changes; do not introduce new functionality outside approved release work.
5. Preserve local SQLite data, verified behaviors, working CI and the app’s ability to start with `npm run demo`.

## The 200 additional practices

### A. Visual hierarchy and product tone

101. **Restrained first impression.** The first viewport should show the student's next meaningful action, not a decorative hero or marketing slogan.
102. **One focal element per region.** Give each dashboard region one visual anchor; secondary numbers must not compete for attention.
103. **Purposeful visual contrast.** Reserve high-contrast surfaces and accent color for interaction, urgency, and selected state.
104. **Flat surfaces as default.** Use subtle borders for content grouping; reserve elevation for menus, popovers, and dialogs.
105. **No ornamental gradients.** Keep gradient decoration out of productive screens; do not obscure student information.
106. **Predictable heading rhythm.** Use a stable title, subtitle, controls, and content order on every top-level page.
107. **Visual weight matches consequence.** Destructive and irreversible actions should never look identical to harmless navigation.
108. **Avoid visual noise from badges.** Use status chips only for states that change a user's next decision.
109. **Limit simultaneous emphases.** Avoid combining bold, red, underlined, elevated, and animated styling for the same noncritical item.
110. **Quiet success states.** Celebrate task completion with a concise status change, not confetti or disruptive full-screen messages.

### B. Typography and scanning

111. **UI-first font hierarchy.** Use Inter Tight for navigation, forms, tables, and headings; do not use decorative serif text in dense workflows.
112. **Restrict type families.** Limit the interface to one primary UI family and an optional monospace for technical identifiers.
113. **Readable body measure.** Keep long instructional text to roughly 55–75 characters per line on wide screens.
114. **Numbers that compare cleanly.** Use tabular numerals for times, due dates, effort totals, and aligned dashboard metrics.
115. **Normal-case navigation.** Use title or sentence case for sidebar entries; avoid all-caps navigation labels.
116. **Stable text scale.** Define a small type ramp with explicit tokens instead of per-component custom font sizes.
117. **Comfortable text spacing.** Use body line height around 1.45–1.6; avoid cramped multiline assignment descriptions.
118. **Helpful text hierarchy.** Distinguish page title, section heading, field label, hint, and meta text with size and weight rather than color alone.
119. **Truncation with escape hatch.** Truncate long titles only when the full string remains discoverable on focus, opening, or expansion.
120. **No microscopic metadata.** Keep essential field descriptions readable at 14px or above rather than reducing them to tiny gray labels.

### C. Color, state, and semantic meaning

121. **Brand red is not an error.** Use brand red for active navigation and primary actions; use separate error copy and iconography for failures.
122. **Neutral surfaces dominate.** Maintain mostly white, off-white, and near-black surfaces so the red accent stays meaningful.
123. **Tokenized color semantics.** Reference semantic tokens such as surface, border, brand, warning, and error rather than hex codes in components.
124. **Text-on-tint verification.** Check foreground contrast on brand tints, disabled surfaces, hover states, and banners, not just on white.
125. **Overload has multiple signals.** Show overload amount and explanatory text beside color; never rely on a red progress bar alone.
126. **Course color is decorative.** Let users recognize courses by persistent names even if custom course colors are indistinguishable.
127. **Differentiate selected from hovered.** Sidebar selection remains recognizable when the pointer moves elsewhere.
128. **Subtle danger separation.** Position Delete and Reset away from primary Save, with explicit labels even if both use red-related colors.
129. **No colored data background wall.** Use restrained surface highlights for exceptions; avoid flooding planner rows with full saturated backgrounds.
130. **Theme parity by tokens.** If dark mode is implemented, map every semantic token explicitly rather than inverting colors mechanically.

### D. Sidebar navigation behavior

131. **Stable desktop width.** Keep an expanded sidebar near 248px so pages do not jump while navigating.
132. **Compact collapsed rail.** Provide a 72px icon rail only if each destination still has an accessible name and a discoverable tooltip.
133. **Two navigation groups maximum.** Keep primary destinations together and place Settings/Help in a quiet secondary footer group.
134. **Do not expose future pages.** Hide the Connect destination until its release exists; do not ship dead links or empty placeholders advertised as working.
135. **Sidebar state persistence.** Remember manual collapsed/expanded preference without letting transient mobile drawer state leak into desktop.
136. **Page title redundancy.** Show the page's visible heading in content even when the sidebar already indicates the selected destination.
137. **Mobile drawer escape route.** Close a mobile navigation drawer on Escape, outside click, or selection and return focus appropriately.
138. **Navigation not disguised as buttons.** Use actual links for page changes and actual buttons for local actions such as Collapse sidebar.
139. **Stable menu ordering.** Keep Overview, My Work, Planner, and Connect in a fixed order as features become available.
140. **Unobstructed scroll region.** Keep navigation independently scrollable if vertical height is limited; never clip Settings below the viewport.

### E. Layout, density, and spatial structure

141. **Single content grid.** Use the same page grid and maximum content width so adjacent modules feel like one product.
142. **Compact dashboard above the fold.** On a 1366×768 laptop, show the page title, important next task, and first meaningful work item without scrolling.
143. **Responsive content priority.** Put actionable work before decorative statistics when converting desktop columns into a mobile stack.
144. **Use spacing tokens.** Base layout gaps on a 4px spacing scale rather than hand-tuned arbitrary margins.
145. **Information groups have rhythm.** Separate unrelated concerns with meaningful whitespace, not repeated divider lines.
146. **Keep controls near outcomes.** Place filters near the list they affect and planning controls near the weekly grid.
147. **Avoid narrow data columns.** Give assignment titles flexible space before assigning width to icons and meta attributes.
148. **Date columns never drift.** Align day headers, capacity rows, and planned allocations to the same responsive grid.
149. **Sticky controls stay minimal.** Keep sticky headers small so they do not hide task cards at 200% zoom.
150. **Predictable page padding.** Use responsive outer gutters (e.g. 16px mobile, 24px tablet, 32px desktop) across all screens.

### F. Cards, lists, and dense information

151. **Choose list before card grid.** Use compact lists for many assignments; reserve cards for high-level summaries and major actions.
152. **One item equals one row.** Do not scatter one assignment's title, due date, progress, and action across unrelated panels.
153. **Meaningful row click targets.** Avoid making an entire row both a navigation target and a container of conflicting controls.
154. **Progress text beside bars.** Report completed/total task counts in addition to visual progress indicators.
155. **Sort by user intent.** Default assignment lists to relevant deadlines, not arbitrary creation order, and disclose the sort.
156. **Persist intentional filters.** Keep selected course and status filters during a session, but expose a visible clear-filters action.
157. **Stable list heights.** Use restrained row padding and align dates/actions to reduce scanning effort.
158. **No placeholder charts.** Do not add a chart unless it communicates a decision better than a single number or list.
159. **Readable overflow strategy.** On small screens, transform wide tables into stacked rows rather than shrinking all columns to illegibility.
160. **Meaningful loading placeholders.** Reserve roughly accurate content height during loading to avoid jumping scroll positions.

### G. Mobile, tablet, and pointer ergonomics

161. **Design for real laptop widths.** Validate at 1280×720 and 1366×768, not only large desktop screenshots.
162. **Mobile action placement.** Keep important form submit buttons reachable without hiding them behind the on-screen keyboard.
163. **Adaptive sidebar breakpoint.** Replace the persistent sidebar with a drawer when content would become cramped; decide from available space, not device label.
164. **Comfortable tap targets.** Aim for approximately 44px touch controls even when WCAG AA permits smaller targets under conditions.
165. **No hover-only instruction.** Anything revealed on desktop hover must also be available through tap or focus.
166. **Prevent accidental horizontal swipe.** Do not bind critical task deletion or schedule changes to ambiguous gestures.
167. **Zoom-safe controls.** Test with 200% browser text enlargement and avoid hard-coded heights that clip labels.
168. **Safe-area consideration.** Add appropriate mobile viewport inset padding around fixed controls and bottom sheets.
169. **Date entry across devices.** Prefer native accessible date input over a bespoke calendar grid unless a clear need exists.
170. **Touch-safe reorder alternative.** Provide up/down controls or a move menu when reordering tasks is supported.

### H. Micro-interactions and transition quality

171. **Fast interaction feedback.** Acknowledge clicks immediately with pressed, busy, or changed states before longer work completes.
172. **Motion budget.** Keep simple transitions around 120–180ms; avoid animation that slows repeated task edits.
173. **No attention theft.** Avoid automatically focusing unrelated UI after saving a task or adjusting capacity.
174. **Skeletons only for real waits.** Use simple placeholders for delayed data; avoid fake loading animation on immediate local responses.
175. **Focus restoration after overlays.** On closing a modal, return focus to the triggering control or the nearest surviving meaningful target.
176. **Clear completion affordance.** Use a checkbox and a subtle text update when work is completed; don't remove the item before the user sees the effect.
177. **No animation for urgency.** Indicate overdue work with text and a stable status marker, not pulsing warnings.
178. **Respect reduced motion.** Disable transforms, animated progress, and sliding drawers when reduced motion is requested.
179. **Consistent popover close.** Support Escape and outside interaction without discarding unsaved work unexpectedly.
180. **Theme transitions are restrained.** Prevent flash of incorrect theme on navigation or reload; avoid animating every background when switching.

### I. Content strategy and microcopy

181. **Use student language.** Prefer 'Assignment' and 'Study time' to generic project-management jargon in the product UI.
182. **Actionable button verbs.** Use 'Add assignment', 'Plan task', 'Copy invitation', and 'Export backup' rather than generic 'Proceed'.
183. **One concept per label.** Do not use 'Due', 'Planned', and 'Available' interchangeably; each describes different timing.
184. **Supportive warning tone.** Prefer '8 hours over your plan' to shaming statements about student productivity.
185. **Short actionable helper text.** A hint should explain a decision or expected format in one short sentence, not repeat the label.
186. **Avoid marketing in workspace.** Remove motivational slogans and growth language from everyday planning pages.
187. **Specific errors.** Write 'Choose a due date on or after…' instead of 'Something went wrong'.
188. **Honest feature naming.** Use 'Suggested next task' rather than 'AI coach' for a deterministic rule engine.
189. **Explicit offline meaning.** Explain 'Saved on this device' when users might assume that data syncs between computers.
190. **Verb tense indicates state.** Use 'Copied' only after success; use 'Ready to copy' before the clipboard action completes.

### J. Form mechanics and input ergonomics

191. **Group by decision.** Keep required title and deadline together; move optional tags and notes into secondary fields.
192. **Avoid required effort guesses.** Offer 'Not estimated' and let the student return later rather than forcing arbitrary hours.
193. **Inline edit discoverability.** Use labeled edit controls, not a hover-only pencil that appears unexpectedly.
194. **Numeric step precision.** Accept effort in a controlled unit, normalize to integer minutes, and show what was saved.
195. **Clear date interpretation.** Use localized display strings while keeping ISO date-only data out of timezone conversions.
196. **Stop invalid cross-field combinations.** Check that planned duration is consistent with chosen task, day, and remaining work before saving.
197. **Explain disabled actions.** If a Save or Apply action is unavailable, show the exact reason near the controls.
198. **Autofill not a surprise.** Set appropriate autocomplete attributes; do not invent identities or saved contacts.
199. **Keep submit close to context.** In long editor panels, keep a visible Save/Cancel pair without duplicated conflicting controls.
200. **Avoid silent field correction.** Do not normalize ambiguous times or titles without telling the user when semantics change.

### K. TaskBreak and workload interaction refinements

201. **Distinct assignment and task views.** Make the hierarchy visible when editing a nested task so the user knows which assignment it belongs to.
202. **Preserve manual task order.** Priority sorting must not silently rewrite the student's chosen breakdown order.
203. **Expose unscheduled effort.** Distinguish 'Estimated but not planned' from hours actually placed on calendar days.
204. **Allocation provenance.** Let users see which tasks contribute to a day's total, not only the numeric aggregate.
205. **Cross-week movement clarity.** When moving work outside the selected week, show the destination date before confirming.
206. **Upcoming deadline windows.** Offer near-term groupings such as Today, This week, and Later, with clear boundary rules.
207. **Overdue task context.** Show overdue assignments independently of whether today's capacity happens to be positive.
208. **No false precision.** Prefer approximate effort labels over detailed minute-by-minute forecasts when estimates are uncertain.
209. **Rescheduling keeps history honest.** Update the current plan without pretending earlier planned work was completed.
210. **Planning feedback on cancellation.** Cancelled edits must restore the last persisted allocations and warning state visually.

### L. Study Invitations and Opportunity Radar refinements

211. **Invitation starts in context.** Show the source assignment name when a draft was generated from existing course work.
212. **Preview before external handoff.** Offer a readable share preview that makes recipient-independent contents explicit.
213. **Meeting format clarity.** Distinguish online, on-campus, and unspecified meeting formats without inventing meeting links.
214. **Separate invitation notes.** Keep private notes out of the generated share text unless the student explicitly includes them.
215. **Draft status cannot imply acceptance.** Never use statuses such as 'Attending' or 'Confirmed' without actual verified participation.
216. **Opportunity freshness semantics.** Distinguish a saved entry's last-edited date from the original event date and deadline.
217. **Opportunity source link hygiene.** Display readable host names for external URLs and never make a link appear official without verification.
218. **Interest chips are editable.** Allow interests and categories to be renamed or removed without a full settings workflow.
219. **Expired opportunity treatment.** Keep past opportunities accessible in history while removing them from default upcoming results.
220. **Share channel neutrality.** Let users choose their messaging tool; don't prioritize or embed a single provider in the MVP.

### M. Advanced accessibility and inclusion

221. **Skip-to-content link.** Add an early visible-on-focus shortcut to jump past sidebar navigation.
222. **Focus order matches reading order.** Keep DOM order aligned with visual workflow instead of rearranging via CSS order values.
223. **Page-change announcements.** Update document title and move focus to the main heading when navigation requires it.
224. **Single clear main landmark.** Each page needs one main content region and sensible nested section headings.
225. **Accessible error summary.** On multi-field form failure, link a concise summary to the specific invalid controls.
226. **Overlays do not trap unexpectedly.** Constrain dialog focus while open, restore it on close, and avoid modal behavior for ordinary side panels.
227. **No reliance on text placeholders.** Use persistent labels because placeholders disappear as soon as students type.
228. **High-contrast focus edge cases.** Check focus rings against sidebar selection, brand-red buttons, dark surfaces, and tinted cards.
229. **Announce changes sparingly.** Throttle live-region announcements for rapid workload recalculation to avoid screen-reader overload.
230. **Alternative to graphical trends.** Any chart or progress visualization must have a useful textual summary of the same decision-relevant data.

### N. Local data durability and recovery

231. **Distinguish startup modes.** Fresh install, upgrade, and ordinary restart must have different, explicitly tested initialization behavior.
232. **Detect schema drift.** Fail with a helpful diagnostic if the database version is newer than the running application.
233. **Preserve deliberate emptiness.** A student who deletes every demo record must not receive demo records again on the next launch.
234. **Manage WAL artifacts.** Include relevant SQLite sidecar files in safe backup and shutdown decisions when WAL mode is enabled.
235. **Backup before destructive upgrades.** Create a known recovery point before any migration that changes existing data semantics.
236. **Fail early on unwritable directories.** Detect filesystem permission issues before rendering a fake-success workspace.
237. **Atomic local file export.** Generate exports from a consistent database snapshot rather than multiple inconsistent sequential reads.
238. **Isolate migration failures.** On migration failure, stop normal writes and explain recovery options rather than silently creating an empty database.
239. **Warn before restore replacement.** Show what collections will be replaced and whether currently stored content will disappear.
240. **Document storage location.** Explain exactly where the local database lives and how to move or preserve it between machines.

### O. Invariants and date modeling

241. **Explicit archival semantics.** Define whether archived courses still appear in deadlines, priorities, and existing task plans.
242. **No orphaned allocations.** Deleting or archiving tasks must have documented behavior for planned allocations and totals.
243. **One canonical effort unit.** Use integer minutes for stored values; convert only at input/output boundaries.
244. **Date-only calendar arithmetic.** Use local calendar-day comparisons for deadlines rather than elapsed milliseconds or ambiguous UTC timestamps.
245. **Week start policy is centralized.** Define Monday as the beginning of the week once and reuse it in UI and calculations.
246. **Handle daylight-saving transitions.** Date-only due dates must not shift when European daylight-saving time changes.
247. **Stable ordering across ties.** Apply explicit secondary sort keys to equal due dates and equal recommendation scores.
248. **Prevent duplicate task positions.** Reordering should use a deterministic, conflict-free position update strategy.
249. **Preserve completion through edits.** Renaming or estimating a task must not implicitly reopen it.
250. **Compute filtered totals consciously.** Decide and label whether totals include hidden items; avoid misleading '0' after filtering.

### P. SvelteKit and TypeScript boundaries

251. **Thin route files.** Keep page actions focused on orchestration; move substantial business rules into typed application services.
252. **Co-locate domain schemas.** Keep validation and parse semantics in versioned domain modules consumed by both service and tests.
253. **Avoid browser-only code during SSR.** Guard localStorage, navigator, and document usage behind client lifecycle boundaries.
254. **Use load functions deliberately.** Fetch the minimum data required for the current route rather than hydrating the full SQLite database.
255. **Type failures explicitly.** Return expected validation and domain failures as structured results rather than throwing indiscriminately.
256. **Disallow silent catch-all fallbacks.** Do not swallow exceptions into empty arrays or pretend an unavailable database has no assignments.
257. **Keep server secrets server-side.** Use SvelteKit's server-only path and private environment conventions as boundaries even without cloud services.
258. **Prefer framework-native forms.** Use standard forms and progressive enhancement rather than rebuilding form submission with ad hoc fetch wrappers.
259. **Avoid duplicate state copies.** Choose a single owner for edited forms and avoid stale derived stores when server data changes.
260. **Keep module imports acyclic.** Avoid domain-to-UI dependencies and runtime circular imports between planning and tasks.

### Q. Resilience and regression design

261. **Explicit failure taxonomy.** Distinguish validation, conflict, IO, corruption, unsupported format, and unexpected internal failures.
262. **Test restart persistence.** Verify important changes by closing and restarting the local server, not merely by refreshing the browser.
263. **Fault-injection for saves.** Simulate write failures and verify that the UI reports failure without falsely clearing drafts.
264. **Restore preview tests.** Confirm that restore previews never alter the active database before explicit confirmation.
265. **Regression fixtures for calendars.** Include leap years, month boundaries, DST weekends, and Monday/Sunday week navigation.
266. **Accessibility regression screenshots.** Compare focus, error, and empty states rather than only initial homepage appearance.
267. **Keyboard E2E paths.** Automate at least one no-mouse journey from course creation to planned task.
268. **Meaningful test names.** Name tests by student-observable outcomes and business invariants, not by private implementation details.
269. **No brittle timers in tests.** Replace arbitrary sleeps with visible state or network/IO assertions when testing asynchronous UI.
270. **Preserve a known demo scenario.** Keep deterministic fixture data covering an overloaded day, upcoming deadline, and incomplete task.

### R. Performance and resource efficiency

271. **Budget first-route code.** Track imported client code for Overview and prevent late R2 features from inflating R1 bundles.
272. **Avoid repeated aggregate queries.** Compute weekly totals from batched allocations rather than issuing one SQL query for each task card.
273. **Use targeted DB indexes.** Index common joins and date filters only after checking query plans and actual sample loads.
274. **Control derived recomputation.** Recalculate only affected weeks and related tasks after edits rather than every dashboard section.
275. **Abort obsolete searches.** Cancel or ignore stale filter results when a newer input has already been entered.
276. **Keep local font payload small.** Self-host only required font weights and subsets; avoid loading unused decorative families.
277. **Avoid icon library over-import.** Import individual icons or tree-shaken modules rather than bundling complete icon sets.
278. **Prevent layout shift from numbers.** Reserve stable space for changing hours, percentages, and overdue status indicators.
279. **Measure realistic workload.** Test with 100 courses, 1,000 assignments, and 5,000 tasks as a stress fixture, not as claimed product usage.
280. **Track interaction budgets.** Investigate slow responses, memory growth, and unnecessary rerenders rather than relying on a fast developer laptop.

### S. CI/CD and repository quality operations

281. **Separate setup checks from app checks.** Repository-only commits should run documentation checks even before the application is scaffolded.
282. **Fail fast in CI.** Run inexpensive format/type checks before resource-intensive browser tests.
283. **Pin toolchain explicitly.** Use one documented Node version and a lockfile, matching local scripts and Actions runners.
284. **Use least privilege tokens.** Give GitHub Actions jobs only the permissions required by that workflow.
285. **Prevent test database overlap.** Use isolated per-job database paths so parallel CI jobs cannot share mutable SQLite state.
286. **Protect release authenticity.** Generate tags only from reviewed, passing, committed code on the intended branch.
287. **Archive verification evidence.** Retain relevant test reports and failure traces as CI artifacts with sensible retention.
288. **No fake PR approvals.** Keep review attribution accurate; don't invent peer feedback for an automated change.
289. **Keep issue scope singular.** Do not mix unrelated design overhaul, migration, and feature delivery in one PR merely to finish faster.
290. **Record reasons for quality exceptions.** If a check must be waived, document the exceptional risk, owner, expiry, and follow-up Issue.

### T. Research, validation, and sustainable refinement

291. **Define task success before testing.** Write what counts as successfully adding, planning, and finding an assignment before participant sessions.
292. **Capture hesitation points.** Note where students pause or search for controls, not only whether they eventually finish.
293. **Separate observations from opinions.** Record what a participant did or said before summarizing the team's interpretation.
294. **No invented evidence.** Mark internal assumptions as assumptions until supported by actual feedback or test observations.
295. **Measure discoverability.** Ask new users to locate a deadline and the weekly capacity editor without step-by-step coaching.
296. **Compare wording variants.** Evaluate confusing navigation labels with a small observed task before renaming the whole product architecture.
297. **Keep issue evidence lightweight.** Link concise screenshots, reproduction steps, or research notes to improvements rather than creating long reports for small changes.
298. **Prioritize severe friction.** Fix lost work and task completion blockers before polishing nonessential visual details.
299. **Create explicit release cut criteria.** Decide which experience and reliability defects must be resolved before v0.2.2 and v1.0.0.
300. **Review with real devices.** Test at least one modest laptop, one mobile viewport, and keyboard-only use before calling a workflow complete.

## Prioritization for the current sprint

**Immediate audit for v0.2.2:** sidebar behavior, form clarity, allocation provenance, week/day consistency, local-data recovery, database/date invariants, regression tests.

**Keep ready for v1.0.0:** invitation boundaries, external sharing, opportunity source/freshness, interest matching and relevant data migrations.

**Future-only unless justified by measured problems:** full-scale data optimization, expanded themes, highly customized interactions, additional platforms.

## Reference standards

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility conformance and testable success criteria.
- [Nielsen Norman Group: 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — practical usability review.
- [web.dev: Core Web Vitals](https://web.dev/articles/vitals/) — load, interaction, and stability metrics.

Project-specific guidance is a design proposal, not a statement of current conformance.
