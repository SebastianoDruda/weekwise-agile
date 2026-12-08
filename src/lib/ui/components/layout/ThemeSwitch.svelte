<script lang="ts">
  import { onMount } from 'svelte';
  import Moon from '@lucide/svelte/icons/moon';
  import { applyTheme } from '#lib/ui/theme.ts';

  /** Off until the page is running: the saved theme was already applied by src/app.html. */
  let dark = $state(false);

  onMount(() => {
    dark = document.documentElement.dataset.theme === 'dark';
  });

  function toggle() {
    dark = !dark;
    applyTheme(dark ? 'dark' : 'light', document.documentElement, localStorage);
  }
</script>

<!-- A switch, not a checkbox: it acts at once. Without JavaScript it is hidden (no theme). -->
<button type="button" class="theme-switch" role="switch" aria-checked={dark} onclick={toggle}>
  <Moon size={16} aria-hidden="true" />
  <span class="theme-switch__label">Dark mode</span>
  <span class="theme-switch__track" aria-hidden="true">
    <span class="theme-switch__thumb"></span>
  </span>
</button>

<style>
  .theme-switch {
    display: flex;
    align-items: center;
    gap: var(--ww-space-2);
    width: 100%;
    min-height: 32px;
    margin: 0 0 var(--ww-space-1);
    padding: 2px 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .theme-switch__label {
    flex: 1;
    text-align: left;
  }

  .theme-switch__track {
    position: relative;
    flex: none;
    width: 34px;
    height: 20px;
    border-radius: 999px;
    background: var(--ww-switch-off);
    transition: background-color 150ms ease;
  }

  .theme-switch__thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 999px;
    background: var(--ww-switch-thumb);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: translate 150ms ease;
  }

  .theme-switch[aria-checked='true'] .theme-switch__track {
    background: var(--ww-brand);
  }

  .theme-switch[aria-checked='true'] .theme-switch__thumb {
    translate: 14px 0;
  }

  :global(.no-js) .theme-switch {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .theme-switch__track,
    .theme-switch__thumb {
      transition: none;
    }
  }

  @media (pointer: coarse) {
    .theme-switch {
      min-height: var(--ww-control-height);
    }
  }
</style>
