<script lang="ts">
  import { resolve } from '$app/paths';
  import DeadlineStatus from '#lib/ui/components/DeadlineStatus.svelte';
  import EmptyState from '#lib/ui/components/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/SampleBadge.svelte';
  import { formatDate } from '#lib/domain/dates.ts';
  import { formatEffort } from '#lib/domain/effort.ts';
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
