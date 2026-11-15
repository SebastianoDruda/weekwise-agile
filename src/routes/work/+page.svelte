<script lang="ts">
  import { enhance } from '$app/forms';
  import { resolve } from '$app/paths';
  import EmptyState from '#lib/components/EmptyState.svelte';
  import Notice from '#lib/components/Notice.svelte';
  import SampleBadge from '#lib/components/SampleBadge.svelte';
  import TextField from '#lib/components/TextField.svelte';
  import { COURSE_NAME_MAX_LENGTH } from '#lib/domain/courses.ts';
  import { enhanceWithFocus } from '#lib/forms.ts';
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
</script>

<svelte:head>
  <title>My Work · Weekwise</title>
</svelte:head>

<h1>My Work</h1>
<p class="lead">Your courses and the assignments that belong to them.</p>

<Notice message={data.notice} />

{#if generalError || form?.action === 'archive'}
  <p class="error-banner" role="alert">{form?.message}</p>
{/if}

{#if data.summary.sampleCourses > 0}
  <aside class="sample-info" aria-label="Sample data">
    <p>
      <strong>Sample data is loaded.</strong> Records marked “Sample” are fictional examples for trying
      out Weekwise.
    </p>
    <a href={resolve('/work/sample-data')}>Remove sample data…</a>
  </aside>
{/if}

<section aria-labelledby="add-course-heading">
  <h2 id="add-course-heading">Add a course</h2>
  <form method="POST" action="?/addCourse" use:enhance={enhanceWithFocus} novalidate>
    <TextField
      id="new-course-name"
      name="name"
      label="Course name"
      hint={`For example “Agile Practices and Processes”. Up to ${COURSE_NAME_MAX_LENGTH} characters.`}
      value={form?.action === 'add' ? form.name : ''}
      error={addError}
      autocomplete="off"
    />
    <button type="submit" class="button-primary">Add course</button>
  </form>
</section>

<section aria-labelledby="courses-heading">
  <h2 id="courses-heading">Courses</h2>

  {#if data.activeCourses.length === 0}
    {#if data.summary.courses === 0}
      <EmptyState title="No courses yet" level={3}>
        <p>Add your first course above. Courses are saved on this computer.</p>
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
    <ul class="course-list" aria-labelledby="courses-heading">
      {#each data.activeCourses as course (course.id)}
        {@const renameFailed = failedFor('rename', course.id)}
        <li class="course-row">
          <p class="course-row__name">
            <span class="course-name">{course.name}</span>
            {#if course.isSample}<SampleBadge />{/if}
          </p>
          <div class="course-row__actions">
            <details open={renameFailed}>
              <summary class="button-secondary">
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
              <button type="submit" class="button-secondary">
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
    <ul class="course-list" aria-labelledby="archived-heading">
      {#each data.archivedCourses as course (course.id)}
        {@const restoreFailed = failedFor('restore', course.id)}
        <li class="course-row">
          <p class="course-row__name">
            <span class="course-name">{course.name}</span>
            {#if course.isSample}<SampleBadge />{/if}
          </p>
          <div class="course-row__actions">
            <form method="POST" action="?/restoreCourse" use:enhance>
              <input type="hidden" name="courseId" value={course.id} />
              <button type="submit" class="button-secondary">
                Restore<span class="visually-hidden"> {course.name}</span>
              </button>
            </form>
          </div>
          {#if restoreFailed}
            <p class="row-error" role="alert">{form?.message}</p>
          {/if}
        </li>
      {/each}
    </ul>
  </section>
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
    gap: 0.5rem 1rem;
    margin-bottom: 1.5rem;
    padding: 0.75rem 1rem;
    border: 1px solid #8a6d00;
    border-radius: var(--radius);
    background: var(--color-warning-surface);
  }

  .sample-info p {
    margin: 0;
  }

  .error-banner,
  .row-error {
    margin: 0 0 1rem;
    padding: 0.75rem 1rem;
    border-left: 4px solid var(--color-danger);
    border-radius: var(--radius);
    background: var(--color-danger-surface);
    font-weight: 600;
  }

  .row-error {
    flex-basis: 100%;
    margin: 0.5rem 0 0;
  }

  .section-hint {
    margin: 0 0 1rem;
    color: var(--color-text-muted);
    max-width: 60ch;
  }

  .course-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
  }

  .course-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    padding: 0.75rem 1rem;
  }

  .course-row + .course-row {
    border-top: 1px solid var(--color-border);
  }

  .course-row__name {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .course-name {
    font-weight: 600;
  }

  .course-row__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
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
    margin-left: 0.5rem;
  }

  details[open] summary::after {
    content: '▾';
  }

  .rename-form {
    margin-top: 0.75rem;
    padding: 1rem;
    border-radius: var(--radius);
    background: var(--color-surface-muted);
  }
</style>
