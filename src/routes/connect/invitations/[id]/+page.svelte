<script lang="ts">
  import { onMount } from 'svelte';
  import { deserialize } from '$app/forms';
  import { invalidateAll } from '$app/navigation';
  import { resolve } from '$app/paths';
  import Copy from '@lucide/svelte/icons/copy';
  import Mail from '@lucide/svelte/icons/mail';
  import Share2 from '@lucide/svelte/icons/share-2';
  import {
    formatWhen,
    invitationText,
    mailtoHref,
    shareStatus,
    type ShareAction
  } from '#lib/domain/connect/invitations.ts';
  import Breadcrumbs from '#lib/ui/components/layout/Breadcrumbs.svelte';
  import PageHeader from '#lib/ui/components/layout/PageHeader.svelte';
  import Notice from '#lib/ui/components/status/Notice.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const invitation = $derived(data.invitation);
  const text = $derived(invitationText(invitation));
  const when = $derived(formatWhen(invitation));
  const id = $derived(String(invitation.id));
  const status = $derived(shareStatus(invitation));

  // Copy and Share need JavaScript and browser support, so they appear only when available;
  // without them the student selects the text by hand or uses the e-mail link.
  let canCopy = $state(false);
  let canShare = $state(false);
  let feedback = $state('');
  let textElement: HTMLElement | undefined = $state();

  onMount(() => {
    canCopy = typeof navigator.clipboard?.writeText === 'function';
    canShare = typeof navigator.share === 'function';
  });

  /** Tells the server what the student did, then reloads the page data for the new status. */
  async function record(action: ShareAction) {
    const body = new FormData();
    body.set('action', action);
    const response = await fetch('?/share', {
      method: 'POST',
      body,
      headers: { 'x-sveltekit-action': 'true' }
    });
    const result = deserialize(await response.text());
    if (result.type === 'success') await invalidateAll();
  }

  function selectText() {
    if (!textElement) return;
    const range = document.createRange();
    range.selectNodeContents(textElement);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      selectText();
      feedback =
        'Your browser did not allow copying. The text is now selected: press Ctrl+C (⌘C on a Mac) to copy it.';
      return;
    }
    await record('copied');
    feedback = 'Copied. Paste it into the chat or e-mail you use — Weekwise has not sent anything.';
  }

  async function shareText() {
    try {
      await navigator.share({ title: `Study session: ${invitation.topic}`, text });
    } catch (error) {
      feedback =
        error instanceof DOMException && error.name === 'AbortError'
          ? 'Sharing cancelled. Nothing was recorded.'
          : 'Your device could not open its share menu. Use Copy text instead.';
      return;
    }
    await record('shared');
    feedback =
      'Passed to your share menu. Weekwise cannot know whether the message was sent or read.';
  }
</script>

<svelte:head>
  <title>{invitation.topic} · Invitation · Weekwise</title>
</svelte:head>

<Breadcrumbs section="connect" current={invitation.topic} />

<Notice message={data.notice} />

<PageHeader title={invitation.topic} description="Study invitation · draft saved on this device">
  {#snippet actions()}
    <a class="button-secondary" href={resolve('/connect/invitations/[id]/edit', { id })}>
      Edit invitation
    </a>
  {/snippet}
</PageHeader>

<dl class="details">
  <div>
    <dt>Assignment</dt>
    <dd>
      {#if invitation.assignment}
        <a href={resolve('/work/assignments/[id]', { id: String(invitation.assignment.id) })}>
          {invitation.assignment.title}
        </a>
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
  <div>
    <dt>Status</dt>
    <dd>
      <span class="chip" class:chip--success={status.label !== 'Draft'}>{status.label}</span>
      <span class="status-detail">{status.detail}</span>
      {#if status.changedSince}
        <span class="status-detail status-detail--changed">
          You changed it afterwards: copy or share it again to pass on the current text.
        </span>
      {/if}
    </dd>
  </div>
</dl>

<section class="panel preview" aria-labelledby="preview-heading">
  <h2 id="preview-heading">Invitation text</h2>
  <p class="section-hint">
    This is the text your classmates will read. Send it with the chat or e-mail you already use.
  </p>
  <pre class="preview__text" bind:this={textElement}>{text}</pre>

  <div class="button-row share-actions">
    {#if canCopy}
      <button type="button" class="button-primary" onclick={copyText}>
        <Copy size={18} aria-hidden="true" />Copy text
      </button>
    {/if}
    {#if canShare}
      <button type="button" class="button-secondary" onclick={shareText}>
        <Share2 size={18} aria-hidden="true" />Share…
      </button>
    {/if}
    <!-- A mailto: address opens the student's own e-mail app; it is not a page navigation. -->
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
    <a class="button-secondary" href={mailtoHref(invitation)}>
      <Mail size={18} aria-hidden="true" />Open in e-mail app
    </a>
  </div>
  {#if !canCopy}
    <p class="meta">Select the text above and copy it with Ctrl+C (⌘C on a Mac).</p>
  {/if}
  <p class="meta">
    Weekwise never sends messages itself and does not know whether your classmates received them.
  </p>
  <p role="status" class="share-feedback">{feedback}</p>
</section>

<p class="remove">
  <a
    class="button-ghost button-ghost--danger"
    href={resolve('/connect/invitations/[id]/remove', { id })}
  >
    Delete invitation…
  </a>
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
    font-size: var(--ww-text-md);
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

  .share-actions {
    margin: var(--ww-space-4) 0 var(--ww-space-2);
  }

  .share-actions :global(svg) {
    margin-right: var(--ww-space-2);
  }

  .status-detail {
    display: block;
    margin-top: var(--ww-space-1);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
    font-weight: 400;
  }

  .status-detail--changed {
    color: var(--ww-warning);
    font-weight: 550;
  }

  .share-feedback:empty {
    display: none;
  }

  .share-feedback {
    margin: var(--ww-space-3) 0 0;
    font-weight: 550;
  }
</style>
