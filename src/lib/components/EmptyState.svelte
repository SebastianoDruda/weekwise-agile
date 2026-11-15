<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    /** Short statement of what is missing, e.g. "No courses yet". */
    title: string;
    /** Heading level that fits the surrounding document outline. */
    level?: 2 | 3;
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
    border: 2px dashed var(--color-border);
    border-radius: var(--radius);
    padding: 1.5rem;
    background: var(--color-surface-muted);
  }

  .empty-state__title {
    margin: 0 0 0.5rem;
    font-size: 1.125rem;
  }

  .empty-state__body :global(p) {
    margin: 0 0 0.75rem;
    max-width: 60ch;
  }

  .empty-state__body :global(p:last-child) {
    margin-bottom: 0;
  }
</style>
