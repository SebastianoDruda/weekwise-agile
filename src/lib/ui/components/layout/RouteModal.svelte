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
  let dirty = $state(false);
  let confirmDiscard = $state(false);
  let cancelButton: HTMLButtonElement | undefined = $state();

  $effect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog?.showModal();
    return () => {
      leaving = true;
      if (dialog?.open) dialog.close();
      if (trigger?.isConnected) {
        queueMicrotask(() => trigger.focus());
      }
    };
  });

  function handleClose() {
    if (!leaving) onclose();
  }

  function handleCancel(event: Event) {
    if (!dirty) return;
    event.preventDefault();
    confirmDiscard = true;
    queueMicrotask(() => cancelButton?.focus());
  }

  /**
   * Chrome lets a second Escape close a dialog even when the first `cancel` was prevented
   * (no user activation in between). Stopping the key itself keeps unsaved input safe.
   */
  function handleKeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !dirty) return;
    event.preventDefault();
    confirmDiscard = true;
    queueMicrotask(() => cancelButton?.focus());
  }

  function requestClose() {
    if (!dirty) {
      dialog?.close();
      return;
    }
    confirmDiscard = true;
    queueMicrotask(() => cancelButton?.focus());
  }

  function handleClick(event: MouseEvent) {
    // A click on the backdrop (outside the content box) closes the dialog unless edits exist.
    if (event.target === dialog && !dirty) dialog?.close();
  }

  function discardAndClose() {
    dirty = false;
    confirmDiscard = false;
    dialog?.close();
  }
</script>

<!-- Escape and the Close button are the keyboard ways out; the backdrop click is an extra. -->
<dialog
  bind:this={dialog}
  class="route-modal"
  aria-label={label}
  oncancel={handleCancel}
  onkeydown={handleKeydown}
  onclose={handleClose}
  onclick={handleClick}
>
  <div
    class="route-modal__body"
    oninput={() => {
      dirty = true;
      confirmDiscard = false;
    }}
    onchange={() => {
      dirty = true;
      confirmDiscard = false;
    }}
    onsubmit={() => {
      dirty = false;
      confirmDiscard = false;
    }}
  >
    <button type="button" class="route-modal__close" onclick={requestClose}>
      <X size={20} aria-hidden="true" />
      <span class="visually-hidden">Close</span>
    </button>
    {#if confirmDiscard}
      <div class="route-modal__guard" role="alertdialog" aria-label="Unsaved changes">
        <p>You have unsaved changes. Close without saving?</p>
        <div class="button-row">
          <button
            bind:this={cancelButton}
            type="button"
            class="button-secondary button-sm"
            onclick={() => {
              confirmDiscard = false;
            }}
          >
            Keep editing
          </button>
          <button type="button" class="button-danger button-sm" onclick={discardAndClose}>
            Close without saving
          </button>
        </div>
      </div>
    {/if}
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
    font-size: var(--ww-text-2xl);
  }

  .route-modal :global(.assignment-form),
  .route-modal :global(.session-form) {
    max-width: none;
    padding: 0;
    border: 0;
    background: transparent;
  }

  .route-modal__guard {
    margin: 0 0 var(--ww-space-4);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-warning);
    border-radius: var(--ww-radius-md);
    background: var(--ww-warning-tint);
  }

  .route-modal__guard p {
    margin: 0 0 var(--ww-space-3);
    font-weight: 600;
  }
</style>
