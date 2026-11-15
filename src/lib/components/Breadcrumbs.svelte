<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';

  interface Props {
    /** Optional intermediate page; `href` is already resolved by the caller with resolve(). */
    parent?: { label: string; href: ResolvedPathname };
    current: string;
  }

  let { parent, current }: Props = $props();
</script>

<!-- Shows where the page sits inside My Work and offers a way back. -->
<nav aria-label="Breadcrumb" class="breadcrumbs">
  <ol>
    <li><a href={resolve('/work')}>My Work</a></li>
    {#if parent}
      <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by the caller (typed ResolvedPathname) -->
      <li><a href={parent.href}>{parent.label}</a></li>
    {/if}
    <li><span aria-current="page">{current}</span></li>
  </ol>
</nav>

<style>
  .breadcrumbs ol {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin: 0 0 1rem;
    padding: 0;
    list-style: none;
    font-size: 0.9375rem;
  }

  .breadcrumbs li {
    overflow-wrap: anywhere;
  }

  .breadcrumbs li + li::before {
    content: '›';
    margin-right: 0.25rem;
    color: var(--color-text-muted);
  }

  a {
    display: inline-block;
    padding: 0.5rem 0;
  }

  span {
    display: inline-block;
    padding: 0.5rem 0;
    color: var(--color-text-muted);
  }
</style>
