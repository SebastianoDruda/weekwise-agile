<script lang="ts">
  import '../app.css';
  import { tick } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import HardDrive from '@lucide/svelte/icons/hard-drive';
  import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
  import ListChecks from '@lucide/svelte/icons/list-checks';
  import Menu from '@lucide/svelte/icons/menu';
  import Users from '@lucide/svelte/icons/users';
  import X from '@lucide/svelte/icons/x';
  import favicon from '#lib/ui/assets/favicon.svg';
  import CloudIntro from '#lib/ui/components/layout/CloudIntro.svelte';
  import ThemeSwitch from '#lib/ui/components/layout/ThemeSwitch.svelte';
  import { isCurrentSection, mainSections } from '#lib/ui/navigation.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  /** One small icon per section; the text label always carries the meaning. */
  const icons = {
    '/': LayoutDashboard,
    '/work': ListChecks,
    '/planner': CalendarDays,
    '/connect': Users
  } as const;

  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement | undefined = $state();
  let sidebar: HTMLElement | undefined = $state();

  const currentSection = $derived(
    mainSections.find((section) => isCurrentSection(page.url.pathname, section.href))
  );

  async function openMenu() {
    menuOpen = true;
    await tick();
    focusFirstLink();
  }

  /**
   * Moves focus into the drawer. Right after it opens, Chromium can refuse the focus for a few
   * frames (seen with reduced motion, where the drawer appears without a transition), so the
   * move is retried briefly until it sticks.
   */
  function focusFirstLink(attempts = 10) {
    // A retry must never take the focus back after the drawer was closed again.
    if (!menuOpen) return;
    const link = sidebar?.querySelector<HTMLElement>('nav a');
    link?.focus();
    if (link && document.activeElement !== link && attempts > 0 && menuOpen) {
      requestAnimationFrame(() => focusFirstLink(attempts - 1));
    }
  }

  async function closeMenu(returnFocus = true) {
    menuOpen = false;
    if (!returnFocus) return;
    // Wait until the header is no longer inert, otherwise the button cannot take focus.
    await tick();
    menuButton?.focus();
  }

  // Choosing a destination closes the mobile menu; focus then follows SvelteKit's
  // normal navigation handling instead of jumping back to the menu button.
  let content: HTMLElement | undefined = $state();

  afterNavigate(({ type, to }) => {
    if (menuOpen) closeMenu(false);
    // The page scrolls inside the app card, not the window: start new pages at the top,
    // as a normal page load would (Back keeps the browser's own behaviour; anchors scroll).
    if (content && type !== 'popstate' && !to?.url.hash) content.scrollTop = 0;
  });

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuOpen) {
      event.preventDefault();
      closeMenu();
    }
  }

  $effect(() => {
    const desktop = window.matchMedia('(min-width: 56.25rem)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches && menuOpen) closeMenu(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<svelte:window onkeydown={onKeydown} />

<CloudIntro />

<a class="skip-link" href="#main">Skip to main content</a>

<div class="app-shell">
  <!-- Small screens: compact header with the menu button and the current section. -->
  <header class="mobile-header" inert={menuOpen}>
    <button
      bind:this={menuButton}
      type="button"
      class="menu-button"
      aria-expanded={menuOpen}
      aria-controls="sidebar"
      onclick={openMenu}
    >
      <Menu size={20} aria-hidden="true" />
      <span>Menu</span>
    </button>
    <a class="brand brand--compact" href={resolve('/')}>Weekwise</a>
    {#if currentSection}
      <span class="mobile-header__section" aria-hidden="true">{currentSection.label}</span>
    {/if}
  </header>

  {#if menuOpen}
    <!-- Decorative backdrop; Escape and the Close button are the accessible ways out. -->
    <div class="backdrop" aria-hidden="true" onclick={() => closeMenu()}></div>
  {/if}

  <aside id="sidebar" class="sidebar" class:sidebar--open={menuOpen} bind:this={sidebar}>
    <div class="sidebar__top">
      <a class="brand" href={resolve('/')}>
        <img class="brand__logo" src={favicon} alt="" width="28" height="28" />
        Weekwise
      </a>
      <button type="button" class="close-button" onclick={() => closeMenu()}>
        <X size={20} aria-hidden="true" />
        <span class="visually-hidden">Close menu</span>
      </button>
    </div>

    <nav aria-label="Main">
      <ul class="nav-list">
        {#each mainSections as section (section.href)}
          {@const current = isCurrentSection(page.url.pathname, section.href)}
          {@const Icon = icons[section.href]}
          <li>
            <a
              class="nav-link"
              href={resolve(section.href)}
              aria-current={current ? 'page' : undefined}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{section.label}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="sidebar__footer">
      <ThemeSwitch />
      <p class="sidebar__saved">
        <HardDrive size={16} aria-hidden="true" />
        Saved on this device
      </p>
      <a
        class="sidebar__backup"
        href={resolve('/backup')}
        aria-current={page.url.pathname.startsWith('/backup') ? 'page' : undefined}
      >
        Backup and restore
      </a>
    </div>
  </aside>

  <div class="content" inert={menuOpen} bind:this={content}>
    <main id="main" tabindex="-1">
      {@render children()}
    </main>
  </div>
</div>

<style>
  .skip-link {
    position: absolute;
    left: var(--ww-space-2);
    top: -10rem;
    z-index: 30;
    padding: var(--ww-space-3) var(--ww-space-4);
    background: var(--ww-surface);
    border: 2px solid var(--ww-focus);
    border-radius: var(--ww-radius-md);
    color: var(--ww-text);
    font-weight: 600;
  }

  .skip-link:focus {
    top: var(--ww-space-2);
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: var(--ww-space-2);
    color: var(--ww-text);
    font-size: var(--ww-text-lg);
    font-weight: 700;
    letter-spacing: -0.015em;
    text-decoration: none;
    min-height: var(--ww-control-height);
  }

  .brand__logo {
    display: block;
  }

  /* ---------- Sidebar ---------- */
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: var(--ww-space-6);
    background: var(--ww-surface);
    border-right: 1px solid var(--ww-border);
    padding: var(--ww-space-4) var(--ww-space-3);
    overflow-y: auto;
  }

  .sidebar__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 var(--ww-space-2);
  }

  .nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: var(--ww-space-1);
  }

  .nav-link {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--ww-space-3);
    min-height: var(--ww-control-height);
    padding: 0 var(--ww-space-3);
    border-radius: var(--ww-radius-md);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
    font-weight: 550;
    text-decoration: none;
  }

  .nav-link:hover {
    background: var(--ww-surface-muted);
    color: var(--ww-text);
  }

  /* Current section: light brand tint, red edge indicator and semibold label (not color alone). */
  .nav-link[aria-current='page'] {
    background: var(--ww-brand-tint);
    color: var(--ww-brand-text);
    font-weight: 650;
  }

  .nav-link[aria-current='page']::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8px;
    bottom: 8px;
    width: 3px;
    border-radius: 3px;
    background: var(--ww-brand);
  }

  .sidebar__footer {
    margin: auto 0 0;
    padding: var(--ww-space-3);
    color: var(--ww-text-muted);
    font-size: var(--ww-text-sm);
  }

  .sidebar__saved {
    display: flex;
    align-items: center;
    gap: var(--ww-space-2);
    margin: 0 0 var(--ww-space-1);
  }

  .sidebar__backup {
    display: inline-block;
    min-height: 24px;
    padding: 2px 0;
    font-weight: 600;
  }

  .sidebar__backup[aria-current='page'] {
    text-decoration-thickness: 2px;
  }

  .close-button,
  .menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--ww-space-2);
    min-width: var(--ww-control-height);
    min-height: var(--ww-control-height);
    padding: 0 var(--ww-space-3);
    border: 1px solid var(--ww-border-strong);
    border-radius: var(--ww-radius-md);
    background: var(--ww-surface);
    color: var(--ww-text);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  .close-button {
    padding: 0;
  }

  .close-button:hover,
  .menu-button:hover {
    background: var(--ww-surface-muted);
  }

  /* ---------- Content ---------- */
  main {
    max-width: var(--ww-content-max);
    margin: 0 auto;
    padding: var(--ww-space-6) var(--ww-space-4) var(--ww-space-12);
  }

  /* ---------- Small screens: header + drawer ---------- */
  .content {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .mobile-header {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: var(--ww-space-3);
    min-height: var(--ww-header-height);
    padding: var(--ww-space-2) var(--ww-space-4);
    background: var(--ww-surface);
    border-bottom: 1px solid var(--ww-border);
  }

  .brand--compact {
    font-size: var(--ww-text-base);
  }

  .mobile-header__section {
    margin-left: auto;
    color: var(--ww-text-muted);
    font-size: var(--ww-text-md);
    font-weight: 550;
  }

  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 20;
    background: var(--ww-scrim);
  }

  @media (max-width: 56.1875rem) {
    .sidebar {
      position: fixed;
      inset: 0 auto 0 0;
      z-index: 25;
      width: min(var(--ww-sidebar-width), 85vw);
      box-shadow: var(--ww-shadow-overlay);
      transform: translateX(-100%);
      visibility: hidden;
      transition:
        transform 180ms ease,
        visibility 0s linear 180ms;
    }

    .sidebar--open {
      transform: none;
      visibility: visible;
      transition: transform 180ms ease;
    }

    /* Reduced motion: no slide, and no delayed visibility that could block the focus move. */
    @media (prefers-reduced-motion: reduce) {
      .sidebar,
      .sidebar--open {
        transition: none;
      }
    }

    /* Without JavaScript the menu button cannot open the drawer: show the navigation inline. */
    :global(.no-js) .sidebar {
      position: static;
      width: auto;
      transform: none;
      visibility: visible;
      box-shadow: none;
      border-right: 0;
      border-bottom: 1px solid var(--ww-border);
    }

    :global(.no-js) .menu-button,
    :global(.no-js) .close-button {
      display: none;
    }
  }

  /*
   * ---------- The whole app sits in one rounded card on a fixed backdrop ----------
   * The card fills the screen and never moves; only the content inside it scrolls.
   */
  :global(html),
  :global(body) {
    height: 100%;
    overflow: hidden;
  }

  .app-shell {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 2 * var(--ww-shell-gap));
    height: calc(100dvh - 2 * var(--ww-shell-gap));
    margin: var(--ww-shell-gap);
    border-radius: var(--ww-radius-shell);
    background: var(--ww-bg);
    box-shadow: 0 24px 60px rgba(40, 6, 12, 0.28);
    /* clip, not hidden: hidden would break the sticky header and sidebar. */
    overflow: clip;
  }

  /* ---------- Large screens: persistent sidebar ---------- */
  @media (min-width: 56.25rem) {
    .app-shell {
      display: grid;
      grid-template-columns: var(--ww-sidebar-width) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      /* Keeps the sidebar column white for the full card height while the sidebar itself sticks. */
      background:
        linear-gradient(
          to right,
          var(--ww-surface) calc(var(--ww-sidebar-width) - 1px),
          var(--ww-border) calc(var(--ww-sidebar-width) - 1px) var(--ww-sidebar-width),
          transparent var(--ww-sidebar-width)
        ),
        var(--ww-bg);
    }

    .mobile-header,
    .close-button,
    .backdrop {
      display: none;
    }

    .sidebar {
      height: 100%;
      padding: var(--ww-space-6) var(--ww-space-4);
    }

    main {
      padding: var(--ww-space-10) var(--ww-space-10) var(--ww-space-12);
    }
  }
</style>
