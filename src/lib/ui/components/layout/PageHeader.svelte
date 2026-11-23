<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    /** One short sentence under the title. */
    description?: string;
    /** Extra content in the title row, e.g. a "Sample" label. */
    badge?: Snippet;
    /** The page's primary action (at most one primary button). */
    actions?: Snippet;
  }

  let { title, description, badge, actions }: Props = $props();
</script>

<header class="page-header">
  <div class="page-header__text">
    <h1>
      {title}{#if badge}{@render badge()}{/if}
    </h1>
    {#if description}<p class="lead">{description}</p>{/if}
  </div>
  {#if actions}
    <div class="page-header__actions">{@render actions()}</div>
  {/if}
</header>

<style>
  .page-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--ww-space-4);
    margin-bottom: var(--ww-space-8);
  }

  .page-header__text {
    min-width: 0;
    flex: 1 1 20rem;
  }

  h1 {
    overflow-wrap: anywhere;
  }

  .page-header__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ww-space-3);
  }
</style>
