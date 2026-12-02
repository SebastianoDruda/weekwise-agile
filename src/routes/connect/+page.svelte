<script lang="ts">
  import { resolve } from '$app/paths';
  import { formatWhen } from '#lib/domain/connect/invitations.ts';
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
  description="Prepare invitations to study with classmates. Weekwise keeps them on this device and never sends anything itself."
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

<style>
  .row-title {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
</style>
