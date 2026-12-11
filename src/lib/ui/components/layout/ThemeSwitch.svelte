<script lang="ts">
  import { onMount } from 'svelte';
  import Moon from '@lucide/svelte/icons/moon';
  import Sun from '@lucide/svelte/icons/sun';
  import { applyTheme } from '#lib/ui/theme.ts';

  let dark = $state(false);

  onMount(() => {
    dark = document.documentElement.dataset.theme === 'dark';
  });

  function toggle() {
    dark = !dark;
    applyTheme(dark ? 'dark' : 'light', document.documentElement, localStorage);
  }
</script>

<button type="button" class="theme-button" onclick={toggle}>
  {#if dark}
    <Sun size={19} aria-hidden="true" />
    <span>Light mode</span>
  {:else}
    <Moon size={19} aria-hidden="true" />
    <span>Dark mode</span>
  {/if}
</button>

<style>
  .theme-button {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 32px;
    margin: 0 0 var(--ww-space-1);
    padding: 2px 0;
    border: 0;
    border-radius: var(--ww-radius-md);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background-color 150ms ease;
  }

  .theme-button:hover {
    background: var(--ww-surface-muted);
  }

  .theme-button:focus-visible {
    outline: 2px solid var(--ww-focus);
    outline-offset: 2px;
  }

  :global(.no-js) .theme-button {
    display: none;
  }

  @media (pointer: coarse) {
    .theme-button {
      min-height: var(--ww-control-height);
    }
  }
</style>
