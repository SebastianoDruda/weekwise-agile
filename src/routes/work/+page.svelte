<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { page } from '$app/state';
  import RouteModal from '#lib/ui/components/layout/RouteModal.svelte';
  import { openInModal } from '#lib/ui/modal.ts';
  import NewAssignmentPage from './assignments/new/+page.svelte';
  import SampleDataPage from './sample-data/+page.svelte';
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import DeadlineStatus from '#lib/ui/components/status/DeadlineStatus.svelte';
  import { deadlineStatus } from '#lib/domain/work/deadlines.ts';
  import TextField from '#lib/ui/components/forms/TextField.svelte';
  import { COURSE_NAME_MAX_LENGTH } from '#lib/domain/work/courses.ts';
  import { formatDate } from '#lib/domain/shared/dates.ts';
  import { formatEffort } from '#lib/domain/shared/effort.ts';
  import { formatProgress } from '#lib/domain/work/progress.ts';
  import { enhanceWithFocus } from '#lib/ui/forms.ts';
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  const addError = $derived(form?.action === 'add' ? form.message : null);
  /** Errors that do not belong to a single input (e.g. a course that no longer exists). */
  const generalError = $derived(
    form?.courseId === null && form?.action !== 'add' ? form.message : null
  );

  function failedFor(action: string, courseId: number): boolean {
    return form?.action === action && form?.courseId === courseId;
  }

  function assignmentCount(courseId: number): string {
    const count = data.assignmentCounts[courseId] ?? 0;
    return count === 1 ? '1 assignment' : `${count} assignments`;
  }

  const openAssignments = $derived(data.assignments.filter((a) => a.completedAt === null));
  const doneAssignments = $derived(data.assignments.filter((a) => a.completedAt !== null));
</script>

{#snippet assignmentRows(list: typeof data.assignments, labelledby: string)}
  <ul class="rows" aria-labelledby={labelledby}>
    {#each list as assignment (assignment.id)}
      {@const counts = data.taskCounts[assignment.id] ?? { total: 0, done: 0 }}
      <!-- Open assignments of active courses show how close their deadline is (student feedback P2). -->
      {@const current = assignment.completedAt === null && !assignment.courseArchived}
      <li
        class="a-row"
        class:a-row--overdue={current &&
          deadlineStatus(assignment.dueDate, data.today) === 'overdue'}
      >
        <div class="a-row__main">
          <a
            class="a-row__title"
            href={resolve('/work/assignments/[id]', { id: String(assignment.id) })}
          >
            {assignment.title}
          </a>
          {#if assignment.isSample}<SampleBadge />{/if}
          <p class="meta">
            {assignment.courseName}{#if assignment.courseArchived}
              (archived){/if} · Due
            <time datetime={assignment.dueDate}>{formatDate(assignment.dueDate)}</time>
            · Effort: {formatEffort(assignment.effortMinutes)}
          </p>
        </div>
        <div class="a-row__progress">
          {#if current}<DeadlineStatus dueDate={assignment.dueDate} today={data.today} />{/if}
          <span class="meta">{formatProgress(counts)}</span>
          {#if counts.total > 0}
            <span class="mini-bar" aria-hidden="true">
              <span style:width={`${Math.floor((counts.done / counts.total) * 100)}%`}></span>
            </span>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
{/snippet}

<svelte:head>
  <title>My Work · Weekwise</title>
</svelte:head>

<PageHeader title="My Work" description="Your courses and the assignments that belong to them.">
  {#snippet actions()}
    {#if data.activeCourses.length > 0}
      <a
        class="button-primary"
        href={resolve('/work/assignments/new')}
        onclick={(event) => openInModal(event, 'new-assignment')}
      >
        Add assignment
      </a>
    {/if}
  {/snippet}
</PageHeader>

<Notice message={data.notice}>
  {#if data.undoCourse}
    <form method="POST" action="?/restoreCourse" use:enhance>
      <input type="hidden" name="courseId" value={data.undoCourse.id} />
      <button type="submit" class="button-secondary button-sm">
        Undo<span class="visually-hidden"> archiving {data.undoCourse.name}</span>
      </button>
    </form>
  {/if}
</Notice>

{#if generalError || form?.action === 'archive'}
  <p class="error-banner" role="alert">{form?.message}</p>
{/if}

{#if data.summary.sampleCourses > 0}
  <aside class="sample-info" aria-label="Sample data">
    <p>
      <strong>Sample data is loaded.</strong> Records marked “Sample” are fictional examples for trying
      out Weekwise.
    </p>
    <a href={resolve('/work/sample-data')} onclick={(event) => openInModal(event, 'sample-data')}>
      Remove sample data…
    </a>
  </aside>
{/if}

<section aria-labelledby="assignments-heading">
  <h2 id="assignments-heading" class="first-heading">Assignments</h2>

  {#if data.activeCourses.length + data.archivedCourses.length > 1}
    <form method="GET" class="course-filter" data-sveltekit-keepfocus>
      <label for="course-filter">Filter by course</label>
      <select id="course-filter" name="course">
        <option value="">All courses</option>
        {#each [...data.activeCourses, ...data.archivedCourses] as course (course.id)}
          <option value={course.id} selected={data.courseFilter === course.id}>
            {course.name}
          </option>
        {/each}
      </select>
      <button type="submit" class="button-secondary button-sm">Show</button>
    </form>
  {/if}

  {#if openAssignments.length === 0 && doneAssignments.length > 0}
    <p class="section-hint">Every assignment is done.</p>
  {:else if openAssignments.length === 0 && data.courseFilter !== null}
    <p class="section-hint">No assignments in this course yet.</p>
  {:else if openAssignments.length === 0}
    <EmptyState title="No assignments yet" level={3}>
      {#if data.activeCourses.length > 0}
        <p>Add an assignment with its due date to see it here and on the Overview.</p>
      {:else}
        <p>Add a course first (below); every assignment belongs to a course.</p>
      {/if}
    </EmptyState>
  {:else}
    {@render assignmentRows(openAssignments, 'assignments-heading')}
  {/if}
</section>

{#if doneAssignments.length > 0}
  <section aria-labelledby="completed-heading">
    <h2 id="completed-heading">Completed</h2>
    {@render assignmentRows(doneAssignments, 'completed-heading')}
  </section>
{/if}

<section aria-labelledby="courses-heading">
  <h2 id="courses-heading">Courses</h2>

  <div class="add-course panel">
    <h3 id="add-course-heading">Add a course</h3>
    <form
      method="POST"
      action="?/addCourse"
      aria-labelledby="add-course-heading"
      use:enhance={enhanceWithFocus}
      novalidate
      class="inline-form"
    >
      <TextField
        id="new-course-name"
        name="name"
        label="Course name"
        hint={`For example “Agile Practices and Processes”. Up to ${COURSE_NAME_MAX_LENGTH} characters.`}
        value={form?.action === 'add' ? form.name : ''}
        error={addError}
        autocomplete="off"
      />
      <button type="submit" class="button-secondary">Add course</button>
    </form>
  </div>

  {#if data.activeCourses.length === 0}
    {#if data.summary.courses === 0}
      <EmptyState title="No courses yet" level={3}>
        <p>Add your first course with the form above. Courses are saved on this computer.</p>
        <p>Want to look around first? Load a few clearly labeled, fictional sample courses.</p>
        <form method="POST" action="?/loadSample" use:enhance>
          <button type="submit" class="button-secondary">Load sample data</button>
        </form>
      </EmptyState>
    {:else}
      <EmptyState title="No active courses" level={3}>
        <p>All your courses are archived. Restore one below or add a new course above.</p>
      </EmptyState>
    {/if}
  {:else}
    <ul class="rows course-list" aria-labelledby="courses-heading">
      {#each data.activeCourses as course (course.id)}
        {@const renameFailed = failedFor('rename', course.id)}
        <li class="course-row">
          <p class="course-row__name">
            <span class="course-name">{course.name}</span>
            {#if course.isSample}<SampleBadge />{/if}
            <span class="course-count">{assignmentCount(course.id)}</span>
          </p>
          <div class="course-row__actions">
            <a
              class="button-ghost"
              href={resolve(`/work/assignments/new?course=${course.id}`)}
              onclick={(event) => openInModal(event, 'new-assignment')}
            >
              Add assignment<span class="visually-hidden"> to {course.name}</span>
            </a>
            <details open={renameFailed}>
              <summary class="button-ghost">
                Rename<span class="visually-hidden"> {course.name}</span>
              </summary>
              <form
                method="POST"
                action="?/renameCourse"
                use:enhance={enhanceWithFocus}
                novalidate
                class="rename-form"
              >
                <input type="hidden" name="courseId" value={course.id} />
                <TextField
                  id={`rename-${course.id}`}
                  name="name"
                  label={`New name for ${course.name}`}
                  value={renameFailed ? form?.name : course.name}
                  error={renameFailed ? form?.message : null}
                  autocomplete="off"
                />
                <button type="submit" class="button-primary">Save name</button>
              </form>
            </details>
            <form method="POST" action="?/archiveCourse" use:enhance>
              <input type="hidden" name="courseId" value={course.id} />
              <button type="submit" class="button-ghost">
                Archive<span class="visually-hidden"> {course.name}</span>
              </button>
            </form>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</section>

{#if data.archivedCourses.length > 0}
  <section aria-labelledby="archived-heading">
    <h2 id="archived-heading">Archived courses</h2>
    <p class="section-hint">
      Archived courses are kept together with everything that belongs to them. Restore a course to
      use it again.
    </p>
    <ul class="rows course-list" aria-labelledby="archived-heading">
      {#each data.archivedCourses as course (course.id)}
        {@const restoreFailed = failedFor('restore', course.id)}
        <li class="course-row">
          <p class="course-row__name">
            <span class="course-name">{course.name}</span>
            {#if course.isSample}<SampleBadge />{/if}
            <span class="course-count">{assignmentCount(course.id)} kept</span>
          </p>
          <div class="course-row__actions">
            <form method="POST" action="?/restoreCourse" use:enhance>
              <input type="hidden" name="courseId" value={course.id} />
              <button type="submit" class="button-ghost">
                Restore<span class="visually-hidden"> {course.name}</span>
              </button>
            </form>
            {#if (data.assignmentCounts[course.id] ?? 0) === 0}
              <a
                class="button-ghost"
                href={resolve('/work/courses/[id]/remove', { id: String(course.id) })}
              >
                Delete<span class="visually-hidden"> {course.name}</span>
              </a>
            {/if}
          </div>
          {#if restoreFailed}
            <p class="row-error" role="alert">{form?.message}</p>
          {/if}
        </li>
      {/each}
    </ul>
  </section>
{/if}

{#if page.state.modal?.key === 'new-assignment'}
  <RouteModal label="Add an assignment" onclose={() => history.back()}>
    <NewAssignmentPage
      data={page.state.modal.data as ComponentProps<typeof NewAssignmentPage>['data']}
      form={page.form as ComponentProps<typeof NewAssignmentPage>['form']}
      params={{} as ComponentProps<typeof NewAssignmentPage>['params']}
    />
  </RouteModal>
{/if}
{#if page.state.modal?.key === 'sample-data'}
  <RouteModal label="Remove sample data" onclose={() => history.back()}>
    <SampleDataPage
      data={page.state.modal.data as ComponentProps<typeof SampleDataPage>['data']}
      form={page.form as ComponentProps<typeof SampleDataPage>['form']}
      params={{} as ComponentProps<typeof SampleDataPage>['params']}
    />
  </RouteModal>
{/if}

<style>
  section + section {
    margin-top: 2.5rem;
  }

  .sample-info {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-2) var(--ww-space-4);
    margin-bottom: var(--ww-space-6);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-info-border);
    border-radius: var(--ww-radius-md);
    background: var(--ww-info-tint);
  }

  .sample-info p {
    margin: 0;
  }

  .error-banner,
  .row-error {
    margin: 0 0 1rem;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--ww-error);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-error-tint);
    font-weight: 600;
  }

  .row-error {
    flex-basis: 100%;
    margin: 0.5rem 0 0;
  }

  .course-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .course-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.25rem 1rem;
  }

  .course-row__name {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .course-name {
    font-weight: 600;
  }

  .course-count {
    display: block;
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
  }

  .first-heading {
    margin-top: 0;
  }

  .add-course {
    margin-bottom: var(--ww-space-4);
  }

  .inline-form {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0 var(--ww-space-3);
  }

  .inline-form :global(.field) {
    flex: 1 1 18rem;
    margin-bottom: 0;
  }

  .inline-form :global(.field__control) {
    max-width: none;
  }

  .inline-form button {
    margin-top: var(--ww-space-3);
  }

  .a-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-1) var(--ww-space-4);
  }

  .a-row--overdue {
    box-shadow: inset 3px 0 0 var(--ww-warning);
  }

  .a-row__main {
    min-width: 0;
    flex: 1 1 18rem;
  }

  .a-row__title {
    color: var(--ww-text);
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .a-row__title:hover {
    color: var(--ww-brand-hover);
    text-decoration: underline;
  }

  .a-row__progress {
    display: grid;
    justify-items: end;
    gap: var(--ww-space-1);
  }

  .mini-bar {
    display: block;
    width: 6rem;
    height: 4px;
    border-radius: 999px;
    background: var(--ww-surface-muted);
    overflow: hidden;
  }

  .mini-bar span {
    display: block;
    height: 100%;
    background: var(--ww-success);
  }

  .course-row__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.125rem;
    align-items: flex-start;
  }

  details[open] {
    flex-basis: 100%;
  }

  summary {
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: '▸';
    margin-left: 0.375rem;
  }

  details[open] summary::after {
    content: '▾';
  }

  .rename-form {
    margin-top: 0.75rem;
    padding: 1rem;
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface-muted);
  }

  .course-filter select {
    min-width: 0;
    max-width: 100%;
  }

  .course-filter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ww-space-2);
    margin-bottom: var(--ww-space-3);
  }
</style>
