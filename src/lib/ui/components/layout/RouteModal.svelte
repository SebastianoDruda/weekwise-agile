<script lang="ts">
  import type { Snippet } from 'svelte';
  import X from '@lucide/svelte/icons/x';

  interface Props {
    /** Accessible name of the dialog, usually the title of the page inside it. */
    label: string;
    /** Called when the student closes the dialog (Escape, Close or a click outside). */
    onclose: () => void;
    children: Snippet;
  }

  let { label, onclose, children }: Props = $props();
  let dialog: HTMLDialogElement | undefined = $state();
  /** True while the dialog is removed because the page changed, not because of the student. */
  let leaving = false;

  $effect(() => {
    dialog?.showModal();
    return () => {
      leaving = true;
      if (dialog?.open) dialog.close();
    };
  });

  function handleClose() {
    if (!leaving) onclose();
  }

  function handleClick(event: MouseEvent) {
    // A click on the backdrop (outside the content box) closes the dialog.
    if (event.target === dialog) dialog?.close();
  }
</script>

<!-- Escape and the Close button are the keyboard ways out; the backdrop click is an extra. -->
<dialog
  bind:this={dialog}
  class="route-modal"
  aria-label={label}
  onclose={handleClose}
  onclick={handleClick}
>
  <div class="route-modal__body">
    <button type="button" class="route-modal__close" onclick={() => dialog?.close()}>
      <X size={20} aria-hidden="true" />
      <span class="visually-hidden">Close</span>
    </button>
    {@render children()}
  </div>
</dialog>

<style>
  .route-modal {
    width: min(40rem, calc(100vw - 2rem));
    max-height: calc(100vh - 2rem);
    margin: auto;
    padding: 0;
    border: 0;
    border-radius: var(--ww-radius-xl);
    background: var(--ww-bg);
    color: var(--ww-text);
    box-shadow: var(--ww-shadow-overlay);
  }

  .route-modal::backdrop {
    background: rgba(24, 27, 36, 0.45);
  }

  .route-modal__body {
    position: relative;
    padding: var(--ww-space-6);
  }

  .route-modal__close {
    position: absolute;
    top: var(--ww-space-3);
    right: var(--ww-space-3);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--ww-control-height);
    height: var(--ww-control-height);
    border: 0;
    border-radius: var(--ww-radius-md);
    background: transparent;
    color: var(--ww-text-muted);
    cursor: pointer;
  }

  .route-modal__close:hover {
    background: var(--ww-surface-muted);
    color: var(--ww-text);
  }

  /* Inside a dialog the page's own breadcrumbs and back links are not needed. */
  .route-modal :global(nav[aria-label='Breadcrumb']),
  .route-modal :global(.back) {
    display: none;
  }

  .route-modal :global(.page-header) {
    margin-bottom: var(--ww-space-5);
    padding-right: var(--ww-space-10);
  }

  .route-modal :global(h1) {
    font-size: 1.5rem;
  }

  .route-modal :global(.assignment-form),
  .route-modal :global(.session-form) {
    max-width: none;
    padding: 0;
    border: 0;
    background: transparent;
  }
</style>
