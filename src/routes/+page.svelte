<script lang="ts">
  import { resolve } from '$app/paths';
  import DeadlineStatus from '#lib/ui/components/DeadlineStatus.svelte';
  import EmptyState from '#lib/ui/components/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/SampleBadge.svelte';
  import { formatDate } from '#lib/domain/dates.ts';
  import { formatEffort } from '#lib/domain/effort.ts';
  import { PRIORITY_RULES } from '#lib/domain/priorities.ts';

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
  const shownTasks = $derived(data.nextTasks.slice(0, NEXT_TASKS_SHOWN));
</script>

<svelte:head>
  <title>Overview · Weekwise</title>
</svelte:head>

<PageHeader
  title="Overview"
  description={`See what is coming next: your upcoming and overdue deadlines. Today is ${formatDate(data.today)}.`}
>
  {#snippet actions()}
    {#if data.hasCourses}
      <a class="button-primary" href={resolve('/work/assignments/new')}>Add assignment</a>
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
    <p>Use <strong>Add assignment</strong> above; assignments with a due date appear here.</p>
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
      Items marked “Sample” are fictional. <a href={resolve('/work/sample-data')}
        >Remove sample data…</a
      >
    </p>
  {/if}

  <section aria-labelledby="next-heading" class="next">
    <h2 id="next-heading">
      Next tasks {#if data.nextTasks.length > 0}<span class="count">({data.nextTasks.length})</span
        >{/if}
    </h2>
    {#if data.nextTasks.length === 0}
      <p class="section-hint">
        No open tasks. Break an assignment into tasks on its page to see here what to do next.
      </p>
    {:else}
      <details class="rules">
        <summary>How this order is made</summary>
        <ol>
          {#each PRIORITY_RULES as rule (rule)}<li>{rule}</li>{/each}
        </ol>
        <p>Weekwise never changes or completes a task on its own.</p>
      </details>
      <ol class="next-list card" aria-labelledby="next-heading">
        {#each shownTasks as task (task.taskId)}
          <li class="next-task" class:next-task--overdue={task.overdue}>
            <span class="next-task__rank" aria-hidden="true">{task.rank}</span>
            <div class="next-task__main">
              <a
                class="next-task__title"
                href={resolve('/work/assignments/[id]', { id: String(task.assignmentId) })}
              >
                {task.title}
              </a>
              <p class="next-task__meta">{task.assignmentTitle} — {task.reason}</p>
            </div>
          </li>
        {/each}
      </ol>
      {#if data.nextTasks.length > shownTasks.length}
        <p class="section-hint">
          And {data.nextTasks.length - shownTasks.length} more open
          {data.nextTasks.length - shownTasks.length === 1 ? 'task' : 'tasks'} in the same order.
        </p>
      {/if}
    {/if}
  </section>

  {#each groups as group (group.id)}
    {#if group.items.length > 0}
      <section aria-labelledby={`${group.id}-heading`}>
        <h2 id={`${group.id}-heading`}>
          {group.heading} <span class="count">({group.items.length})</span>
        </h2>
        <p class="section-hint">{group.hint}</p>
        <ol class="deadline-list card" aria-labelledby={`${group.id}-heading`}>
          {#each group.items as assignment (assignment.id)}
            <li class={`deadline deadline--${group.id}`}>
              <div class="deadline__main">
                <a
                  class="deadline__title"
                  href={resolve('/work/assignments/[id]', { id: String(assignment.id) })}
                >
                  {assignment.title}
                </a>
                {#if assignment.isSample}<SampleBadge />{/if}
                <p class="deadline__meta">
                  {assignment.courseName} · Effort: {formatEffort(assignment.effortMinutes)}
                </p>
              </div>
              <div class="deadline__when">
                <DeadlineStatus dueDate={assignment.dueDate} today={data.today} />
                <time datetime={assignment.dueDate}>{formatDate(assignment.dueDate)}</time>
              </div>
            </li>
          {/each}
        </ol>
      </section>
    {/if}
  {/each}

  {#if data.overdue.length === 0}
    <p class="all-clear">Nothing is overdue.</p>
  {/if}

  {#if data.hiddenArchived > 0}
    <p class="section-hint">
      {data.hiddenArchived}
      {data.hiddenArchived === 1
        ? 'assignment of an archived course is'
        : 'assignments of archived courses are'}
      not shown here. You can still find {data.hiddenArchived === 1 ? 'it' : 'them'} in
      <a href={resolve('/work')}>My Work</a>.
    </p>
  {/if}
{/if}

<style>
  .count {
    color: var(--ww-text-muted);
    font-weight: 400;
  }

  .section-hint {
    margin: 0 0 0.75rem;
    color: var(--ww-text-muted);
    max-width: 60ch;
  }

  .next {
    margin-bottom: 2.5rem;
  }

  .rules {
    margin: 0 0 0.75rem;
    color: var(--ww-text-muted);
    font-size: 0.9375rem;
  }

  .rules summary {
    display: inline-block;
    min-height: 24px;
    padding: 2px 0;
    color: var(--ww-brand-hover);
    font-weight: 600;
    text-decoration: underline;
    cursor: pointer;
  }

  .rules ol {
    margin: 0.5rem 0;
  }

  .rules p {
    margin: 0;
  }

  .next-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  .next-task {
    display: flex;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
  }

  .next-task + .next-task {
    border-top: 1px solid var(--ww-border);
  }

  .next-task--overdue {
    box-shadow: inset 4px 0 0 var(--ww-warning);
  }

  .next-task__rank {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 999px;
    background: var(--ww-surface-muted);
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }

  .next-task__main {
    min-width: 0;
  }

  .next-task__title {
    color: var(--ww-text);
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .next-task__title:hover {
    color: var(--ww-brand-hover);
    text-decoration: underline;
  }

  .next-task__meta {
    margin: 0.125rem 0 0;
    color: var(--ww-text-muted);
    font-size: 0.9375rem;
    overflow-wrap: anywhere;
  }

  .sample-note {
    margin: 0 0 1rem;
    color: var(--ww-text-muted);
  }

  .deadline-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
  }

  .deadline {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    padding: 0.75rem 1rem;
  }

  .deadline + .deadline {
    border-top: 1px solid var(--ww-border);
  }

  /* Overdue rows get an amber left edge in addition to their "… overdue" wording. */
  .deadline--overdue {
    box-shadow: inset 4px 0 0 var(--ww-warning);
  }

  .deadline__main {
    min-width: 0;
    flex: 1 1 16rem;
  }

  .deadline__title {
    color: var(--ww-text);
    font-weight: 600;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .deadline__title:hover {
    color: var(--ww-brand-hover);
    text-decoration: underline;
  }

  .deadline__meta {
    margin: 0.25rem 0 0;
    color: var(--ww-text-muted);
    font-size: 0.9375rem;
    overflow-wrap: anywhere;
  }

  .deadline__when {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    font-size: 0.9375rem;
  }

  .all-clear {
    margin: 1.5rem 0 0;
  }

  @media (max-width: 30rem) {
    .deadline__when {
      align-items: flex-start;
    }
  }
</style>
