<script lang="ts">
  import { resolve } from '$app/paths';
  import Breadcrumbs from '#lib/ui/components/Breadcrumbs.svelte';
  import DeadlineStatus from '#lib/ui/components/DeadlineStatus.svelte';
  import Notice from '#lib/ui/components/Notice.svelte';
  import PageHeader from '#lib/ui/components/PageHeader.svelte';
  import SampleBadge from '#lib/ui/components/SampleBadge.svelte';
  import { formatDate } from '#lib/domain/dates.ts';
  import { formatEffort } from '#lib/domain/effort.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const assignment = $derived(data.assignment);
</script>

<svelte:head>
  <title>{assignment.title} · Weekwise</title>
</svelte:head>

<Breadcrumbs current={assignment.title} />

<Notice message={data.notice} />

<PageHeader title={assignment.title}>
  {#snippet badge()}
    {#if assignment.isSample}<SampleBadge />{/if}
  {/snippet}
  {#snippet actions()}
    <a
      class="button-primary"
      href={resolve('/work/assignments/[id]/edit', { id: String(assignment.id) })}
    >
      Edit assignment
    </a>
  {/snippet}
</PageHeader>

<dl class="details">
  <div>
    <dt>Course</dt>
    <dd>
      {assignment.courseName}
      {#if assignment.courseArchived}<span class="muted">(archived course)</span>{/if}
    </dd>
  </div>
  <div>
    <dt>Due date</dt>
    <dd>
      <time datetime={assignment.dueDate}>{formatDate(assignment.dueDate)}</time>
      <DeadlineStatus dueDate={assignment.dueDate} today={data.today} />
    </dd>
  </div>
  <div>
    <dt>Estimated effort</dt>
    <dd>{formatEffort(assignment.effortMinutes)}</dd>
  </div>
  <div>
    <dt>Notes</dt>
    <dd class="notes">
      {#if assignment.notes}{assignment.notes}{:else}<span class="muted">No notes</span>{/if}
    </dd>
  </div>
</dl>

<p><a href={resolve('/work')}>Back to My Work</a></p>

<style>
  .details {
    display: grid;
    gap: 0;
    margin: 1rem 0 1.5rem;
    max-width: 40rem;
    border: 1px solid var(--ww-border);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  .details div {
    display: grid;
    grid-template-columns: minmax(8rem, 12rem) 1fr;
    gap: 0.25rem 1rem;
    padding: 0.75rem 1rem;
  }

  .details div + div {
    border-top: 1px solid var(--ww-border);
  }

  dt {
    font-weight: 600;
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .notes {
    /* Notes keep the student's line breaks; Svelte escapes the text, so no HTML is run. */
    white-space: pre-line;
  }

  .muted {
    color: var(--ww-text-muted);
  }

  @media (max-width: 30rem) {
    .details div {
      grid-template-columns: 1fr;
    }
  }
</style>
