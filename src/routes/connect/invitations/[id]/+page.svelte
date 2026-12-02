<script lang="ts">
  import { resolve } from '$app/paths';
  import { formatWhen, invitationText } from '#lib/domain/connect/invitations.ts';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const invitation = $derived(data.invitation);
  const text = $derived(invitationText(invitation));
  const when = $derived(formatWhen(invitation));
  const id = $derived(String(invitation.id));
</script>

<svelte:head>
  <title>{invitation.topic} · Invitation · Weekwise</title>
</svelte:head>

<Breadcrumbs section="connect" current={invitation.topic} />

<Notice message={data.notice} />

<PageHeader title={invitation.topic} description="Study invitation · draft saved on this device">
  {#snippet actions()}
    <a class="button-secondary" href={resolve('/connect/invitations/[id]/edit', { id })}
      >Edit invitation</a
    >
  {/snippet}
</PageHeader>

<dl class="details">
  <div>
    <dt>Assignment</dt>
    <dd>
      {#if invitation.assignment}
        <a href={resolve('/work/assignments/[id]', { id: String(invitation.assignment.id) })}
          >{invitation.assignment.title}</a
        >
        ({invitation.assignment.courseName})
      {:else}
        None — a topic only
      {/if}
    </dd>
  </div>
  <div>
    <dt>When</dt>
    <dd>{when ?? 'Not set yet'}</dd>
  </div>
  <div>
    <dt>Where</dt>
    <dd>{invitation.place || 'Not set yet'}</dd>
  </div>
</dl>

<section class="panel preview" aria-labelledby="preview-heading">
  <h2 id="preview-heading">Invitation text</h2>
  <p class="section-hint">This is the text your classmates will read.</p>
  <pre class="preview__text">{text}</pre>
</section>

<p class="remove">
  <a
    class="button-ghost button-ghost--danger"
    href={resolve('/connect/invitations/[id]/remove', { id })}>Delete invitation…</a
  >
</p>

<style>
  .details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: var(--ww-space-4);
    margin: 0 0 var(--ww-space-6);
  }

  .details dt {
    color: var(--ww-text-muted);
    font-size: 0.875rem;
  }

  .details dd {
    margin: var(--ww-space-1) 0 0;
    font-weight: 550;
    overflow-wrap: anywhere;
  }

  .preview {
    max-width: 40rem;
  }

  .preview__text {
    margin: 0;
    padding: var(--ww-space-4);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface-muted);
    font: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .remove {
    margin-top: var(--ww-space-8);
  }
</style>
