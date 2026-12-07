<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { page } from '$app/state';
  import RouteModal from '#lib/ui/components/layout/RouteModal.svelte';
  import { openInModal } from '#lib/ui/modal.ts';
  import NewAssignmentPage from './work/assignments/new/+page.svelte';
  import SampleDataPage from './work/sample-data/+page.svelte';
  import { resolve } from '$app/paths';
  import DeadlineStatus from '#lib/ui/components/status/DeadlineStatus.svelte';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import { daysBetween, formatDate } from '#lib/domain/shared/dates.ts';
  import { formatEffort } from '#lib/domain/shared/effort.ts';
  import { formatDayShort } from '#lib/domain/shared/weeks.ts';
  import { PRIORITY_RULES } from '#lib/domain/planner/priorities.ts';
  import { SUGGESTION_RULES } from '#lib/domain/planner/suggestion.ts';

  /** The Overview shows the first few; the full order is the same everywhere. */
  const NEXT_TASKS_SHOWN = 5;
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const groups = $derived([
    {
      id: 'overdue',
      heading: 'Overdue',
      hint: 'The due date has passed. Check whether these still need work.',
      items: data.overdue
    },
    {
      id: 'upcoming',
      heading: 'Upcoming',
      hint: 'Due today or later, the earliest first.',
      items: data.upcoming
    }
  ]);
  const total = $derived(data.overdue.length + data.upcoming.length);
  const dueThisWeek = $derived(
    data.upcoming.filter((item) => daysBetween(data.today, item.dueDate) <= 7).length
  );
  const shownTasks = $derived(data.nextTasks.slice(0, NEXT_TASKS_SHOWN));
</script>

<svelte:head>
  <title>Overview · Weekwise</title>
</svelte:head>

<PageHeader title="Overview" description={`Today is ${formatDate(data.today)}.`}>
  {#snippet actions()}
    {#if data.hasActiveCourses}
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

{#if !data.hasCourses}
  <EmptyState title="Nothing to show yet">
    <p>
      Your deadlines will appear here once you have added courses and assignments in
      <a href={resolve('/work')}>My Work</a>. You can also load clearly labeled sample data there to
      try Weekwise out.
    </p>
  </EmptyState>
{:else if total === 0}
  <EmptyState title="No deadlines yet">
    {#if data.hasActiveCourses}
      <p>Use <strong>Add assignment</strong> above; assignments with a due date appear here.</p>
    {:else}
      <p>
        Every course is archived. Restore one or add a new course in
        <a href={resolve('/work')}>My Work</a> to add assignments.
      </p>
    {/if}
    {#if data.hiddenArchived > 0}
      <p>
        {data.hiddenArchived}
        {data.hiddenArchived === 1 ? 'assignment belongs' : 'assignments belong'} to archived courses
        and {data.hiddenArchived === 1 ? 'is' : 'are'} not shown here.
      </p>
    {/if}
  </EmptyState>
{:else}
  {#if data.hasSampleData}
    <p class="sample-note">
      Items marked “Sample” are fictional. <a
        href={resolve('/work/sample-data')}
        onclick={(event) => openInModal(event, 'sample-data')}
      >
        Remove sample data…
      </a>
    </p>
  {/if}

  <ul class="stats" aria-label="At a glance">
    <li class="stat" class:stat--warning={data.overdue.length > 0}>
      <span class="stat__value">{data.overdue.length}</span>
      <span class="stat__label">overdue</span>
    </li>
    <li class="stat">
      <span class="stat__value">{dueThisWeek}</span>
      <span class="stat__label">due in the next 7 days</span>
    </li>
    <li class="stat">
      <span class="stat__value">{data.nextTasks.length}</span>
      <span class="stat__label">open {data.nextTasks.length === 1 ? 'task' : 'tasks'}</span>
    </li>
  </ul>

  {#if data.suggestion}
    {@const need = data.suggestion.need}
    <section class="suggestion" aria-labelledby="suggestion-heading">
      <h2 id="suggestion-heading" class="suggestion__label">Suggested next</h2>
      <p class="suggestion__task">
        <a
          class="row__title"
          href={resolve('/work/assignments/[id]', { id: String(need.assignmentId) })}
        >
          {need.nextTask.title}
        </a>
      </p>
      <p class="meta">{need.assignmentTitle} · task {need.nextTask.position}</p>
      <p class="suggestion__decided">
        <strong>Why this one:</strong>
        {data.suggestion.decidedBy}
      </p>
      <ul class="suggestion__reasons" aria-label="Reasons">
        {#each data.suggestion.reasons as reason, i (i)}<li>{reason}</li>{/each}
      </ul>
      <details class="rules">
        <summary>How this suggestion is made</summary>
        <ol>
          {#each SUGGESTION_RULES as rule (rule)}<li>{rule}</li>{/each}
        </ol>
        <p>
          It is only a suggestion: you decide what to do. Weekwise does not plan or move anything.
        </p>
      </details>
    </section>
  {/if}

  <div class="columns">
    <section aria-labelledby="next-heading">
      <div class="section-head">
        <h2 id="next-heading">
          Next tasks{#if data.nextTasks.length > 0}<span class="count">
              ({data.nextTasks.length})
            </span>{/if}
        </h2>
      </div>
      {#if data.nextTasks.length === 0}
        <p class="section-hint">
          No open tasks. Break an assignment into tasks on its page to see here what to do next.
        </p>
      {:else}
        <ol class="rows" aria-labelledby="next-heading">
          {#each shownTasks as task (task.taskId)}
            <li class="row" class:row--overdue={task.overdue}>
              <span class="rank" aria-hidden="true">{task.rank}</span>
              <div class="row__main">
                <a
                  class="row__title"
                  href={resolve('/work/assignments/[id]', { id: String(task.assignmentId) })}
                >
                  {task.title}
                </a>
                <p class="meta">{task.assignmentTitle} · task {task.position}</p>
              </div>
              <DeadlineStatus dueDate={task.dueDate} today={data.today} />
            </li>
          {/each}
        </ol>
        {#if data.nextTasks.length > shownTasks.length}
          <p class="meta more">
            And {data.nextTasks.length - shownTasks.length} more in the same order.
          </p>
        {/if}
        <details class="rules">
          <summary>How this order is made</summary>
          <ol>
            {#each PRIORITY_RULES as rule (rule)}<li>{rule}</li>{/each}
          </ol>
          <p>Weekwise never changes or completes a task on its own.</p>
        </details>
      {/if}
    </section>

    <section aria-labelledby="deadlines-heading">
      <div class="section-head">
        <h2 id="deadlines-heading">Deadlines</h2>
      </div>
      {#each groups as group (group.id)}
        {#if group.items.length > 0}
          <h3 id={`${group.id}-heading`} class="group-title">
            {group.heading} <span class="count">({group.items.length})</span>
          </h3>
          <ol class="rows" aria-labelledby={`${group.id}-heading`}>
            {#each group.items as assignment (assignment.id)}
              <li class="row" class:row--overdue={group.id === 'overdue'}>
                <div class="row__main">
                  <a
                    class="row__title"
                    href={resolve('/work/assignments/[id]', { id: String(assignment.id) })}
                  >
                    {assignment.title}
                  </a>
                  {#if assignment.isSample}<SampleBadge />{/if}
                  <p class="meta">
                    {assignment.courseName} ·
                    <time datetime={assignment.dueDate}>{formatDayShort(assignment.dueDate)}</time>
                    · Effort: {formatEffort(assignment.effortMinutes)}
                  </p>
                </div>
                <DeadlineStatus dueDate={assignment.dueDate} today={data.today} />
              </li>
            {/each}
          </ol>
        {/if}
      {/each}

      {#if data.overdue.length === 0}
        <p class="meta all-clear">Nothing is overdue.</p>
      {/if}

      {#if data.hiddenArchived > 0}
        <p class="meta all-clear">
          {data.hiddenArchived}
          {data.hiddenArchived === 1
            ? 'assignment of an archived course is'
            : 'assignments of archived courses are'}
          not shown here. You can still find {data.hiddenArchived === 1 ? 'it' : 'them'} in
          <a href={resolve('/work')}>My Work</a>.
        </p>
      {/if}
    </section>
  </div>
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
  .sample-note {
    margin: 0 0 var(--ww-space-5);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-body-sm);
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--ww-space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .stat {
    display: grid;
    gap: 0.125rem;
    padding: var(--ww-space-4);
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .stat--warning {
    border-color: var(--ww-warning);
    background: var(--ww-warning-tint);
  }

  .stat__value {
    font-size: var(--ww-text-3xl);
    font-weight: 700;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .stat__label {
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
  }

  .suggestion {
    margin: var(--ww-space-5) 0 0;
    padding: var(--ww-space-4) var(--ww-space-5);
    border: 1px solid var(--ww-border);
    border-left: 4px solid var(--ww-brand);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .suggestion__label {
    margin: 0 0 var(--ww-space-1);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
    font-weight: 650;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .suggestion__task {
    margin: 0;
    font-size: var(--ww-text-lg);
  }

  .suggestion__decided {
    margin: var(--ww-space-3) 0 var(--ww-space-1);
  }

  .suggestion__reasons {
    margin: 0;
    padding-left: var(--ww-space-5);
  }

  .columns {
    display: grid;
    gap: 0 var(--ww-space-8);
  }

  .group-title {
    margin: 0 0 var(--ww-space-2);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
    font-weight: 650;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .group-title .count {
    font-weight: 650;
  }

  .rows + .group-title {
    margin-top: var(--ww-space-5);
  }

  .row {
    display: flex;
    align-items: flex-start;
    gap: var(--ww-space-3);
  }

  .row--overdue {
    box-shadow: inset 3px 0 0 var(--ww-warning);
  }

  .row__main {
    flex: 1;
    min-width: 0;
  }

  .row__title {
    color: var(--ww-text);
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .row__title:hover {
    color: var(--ww-brand-hover);
    text-decoration: underline;
  }

  .rank {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    margin-top: 0.0625rem;
    border-radius: 999px;
    background: var(--ww-surface-muted);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }

  .more {
    margin-top: var(--ww-space-2);
  }

  .rules {
    margin-top: var(--ww-space-3);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
  }

  .rules summary {
    display: inline-block;
    min-height: 24px;
    padding: 2px 0;
    color: var(--ww-brand-hover);
    font-weight: 600;
    cursor: pointer;
  }

  .rules ol {
    margin: var(--ww-space-2) 0;
    padding-left: var(--ww-space-5);
  }

  .rules p {
    margin: 0;
  }

  .all-clear {
    margin-top: var(--ww-space-3);
  }

  @media (max-width: 30rem) {
    .stats {
      grid-template-columns: 1fr;
    }

    .stat {
      grid-template-columns: auto 1fr;
      align-items: baseline;
      gap: var(--ww-space-2);
      padding: var(--ww-space-3) var(--ww-space-4);
    }

    .stat__value {
      font-size: var(--ww-text-xl);
    }

    .row {
      flex-wrap: wrap;
    }
  }
</style>
