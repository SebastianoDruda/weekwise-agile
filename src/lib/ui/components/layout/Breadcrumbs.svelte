<script lang="ts">
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';

  interface Props {
    /** The section the page belongs to; My Work unless said otherwise. */
    section?: 'work' | 'connect';
    /** Optional intermediate page; `href` is already resolved by the caller with resolve(). */
    parent?: { label: string; href: ResolvedPathname };
    current: string;
  }

  let { section = 'work', parent, current }: Props = $props();
</script>

<!-- Shows where the page sits inside its section and offers a way back. -->
<nav aria-label="Breadcrumb" class="breadcrumbs">
  <ol>
    <li>
      {#if section === 'connect'}
        <a href={resolve('/connect')}>Connect</a>
      {:else}
        <a href={resolve('/work')}>My Work</a>
      {/if}
    </li>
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
    font-size: var(--ww-text-body-sm);
  }

  .breadcrumbs li {
    overflow-wrap: anywhere;
  }

  .breadcrumbs li + li::before {
    content: '›';
    margin-right: 0.25rem;
    color: var(--ww-text-muted);
  }

  a {
    display: inline-block;
    padding: 0.5rem 0;
  }

  span {
    display: inline-block;
    padding: 0.5rem 0;
    color: var(--ww-text-muted);
  }
</style>
