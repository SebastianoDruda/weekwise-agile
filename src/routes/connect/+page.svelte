<script lang="ts">
  import { resolve } from '$app/paths';
  import { formatWhen } from '#lib/domain/connect/invitations.ts';
  import { categoryLabel, deadlineText } from '#lib/domain/connect/opportunities.ts';
  import { formatDayShort } from '#lib/domain/shared/weeks.ts';
  import SampleBadge from '#lib/ui/components/status/SampleBadge.svelte';
  import EmptyState from '#lib/ui/components/layout/EmptyState.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Connect · Weekwise</title>
</svelte:head>

<Notice message={data.notice} />

<PageHeader
  title="Connect"
  description="Prepare invitations to study with classmates and keep a list of opportunities. Everything stays on this device; Weekwise never sends anything itself."
>
  {#snippet actions()}
    <a class="button-primary" href={resolve('/connect/invitations/new')}>New invitation</a>
  {/snippet}
</PageHeader>

<section aria-labelledby="invitations-heading">
  <div class="section-head">
    <h2 id="invitations-heading">
      Study invitations{#if data.invitations.length > 0}<span class="count"
          >({data.invitations.length})</span
        >{/if}
    </h2>
  </div>
  {#if data.invitations.length === 0}
    <EmptyState title="No invitations yet" level={3}>
      <p>
        Choose <strong>New invitation</strong> to ask classmates to study together, about one of your
        assignments or any topic. You can also start from an assignment’s page.
      </p>
    </EmptyState>
  {:else}
    <ul class="rows" aria-labelledby="invitations-heading">
      {#each data.invitations as invitation (invitation.id)}
        {@const when = formatWhen(invitation)}
        <li>
          <a
            class="row-title"
            href={resolve('/connect/invitations/[id]', { id: String(invitation.id) })}
            >{invitation.topic}</a
          >
          <p class="meta">
            {when ?? 'Date not set'}{#if invitation.place}
              · {invitation.place}{/if}{#if invitation.assignment}
              · {invitation.assignment.title} ({invitation.assignment.courseName}){/if}
          </p>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<section
  id="opportunities"
  class="opportunities"
  aria-labelledby="opportunities-heading"
  tabindex="-1"
>
  <div class="section-head">
    <h2 id="opportunities-heading">
      Saved opportunities{#if data.opportunities.length > 0}<span class="count"
          >({data.opportunities.length})</span
        >{/if}
    </h2>
    <a class="button-secondary button-sm" href={resolve('/connect/opportunities/new')}
      >Save an opportunity</a
    >
  </div>
  {#if data.opportunities.length === 0}
    <EmptyState title="No saved opportunities yet" level={3}>
      <p>
        Keep workshops, internships, events and similar offers here, with their deadline and link,
        so you can come back to them later.
      </p>
    </EmptyState>
  {:else}
    <ul class="rows" aria-labelledby="opportunities-heading">
      {#each data.opportunities as opportunity (opportunity.id)}
        <li>
          <a
            class="row-title"
            href={resolve('/connect/opportunities/[id]', { id: String(opportunity.id) })}
            >{opportunity.title}</a
          >{#if opportunity.isSample}<SampleBadge />{/if}
          <p class="meta">
            {categoryLabel(opportunity.category)} ·
            {#if opportunity.deadline}<time datetime={opportunity.deadline}
                >{formatDayShort(opportunity.deadline)}</time
              > ·
            {/if}{deadlineText(opportunity.deadline, data.today)}
          </p>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .opportunities {
    margin-top: var(--ww-space-10);
  }

  .row-title {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
</style>
