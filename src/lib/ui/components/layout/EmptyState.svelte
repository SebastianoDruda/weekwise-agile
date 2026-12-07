<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    /** Short statement of what is missing, e.g. "No courses yet". */
    title: string;
    /** Heading level that fits the surrounding document outline. */
    level?: 2 | 3 | 4;
    /** Explanation and, where possible, the next step. */
    children: Snippet;
  }

  let { title, level = 2, children }: Props = $props();
</script>

<section class="empty-state" aria-label={title}>
  <svelte:element this={`h${level}`} class="empty-state__title">{title}</svelte:element>
  <div class="empty-state__body">
    {@render children()}
  </div>
</section>

<style>
  .empty-state {
    border: 1px dashed var(--ww-border-strong);
    border-radius: var(--ww-radius-lg);
    padding: var(--ww-space-6);
    background: var(--ww-surface);
  }

  .empty-state__title {
    margin: 0 0 var(--ww-space-2);
    font-size: var(--ww-text-base);
    font-weight: 650;
  }

  .empty-state__body {
    color: var(--ww-text-muted);
  }

  .empty-state__body :global(p) {
    margin: 0 0 var(--ww-space-3);
    max-width: 60ch;
  }

  .empty-state__body :global(p:last-child) {
    margin-bottom: 0;
  }
</style>
