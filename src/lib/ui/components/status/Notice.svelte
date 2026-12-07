<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    message: string | null | undefined;
    /** An optional action that belongs to the message, such as Undo. */
    children?: Snippet;
  }

  let { message, children }: Props = $props();
</script>

<!-- Always rendered, so screen readers announce messages that appear after enhanced submits. -->
<div role="status" class="notice-region">
  {#if message}
    <div class="notice">
      <p class="notice__text">{message}</p>
      {@render children?.()}
    </div>
  {/if}
</div>

<style>
  .notice {
    margin: 0 0 var(--ww-space-6);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid var(--ww-success-border);
    border-left: 4px solid var(--ww-success);
    border-radius: var(--ww-radius-md);
    background: var(--ww-success-tint);
    color: var(--ww-text);
  }

  .notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ww-space-2) var(--ww-space-4);
  }

  .notice__text {
    margin: 0;
  }
</style>
