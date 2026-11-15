<script lang="ts">
  import '../app.css';
  import favicon from '#lib/assets/favicon.svg';
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import { isCurrentSection, mainSections } from '#lib/navigation.ts';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#main">Skip to main content</a>

<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href={resolve('/')}>Weekwise</a>
    <nav aria-label="Main">
      <ul class="nav-list">
        {#each mainSections as section (section.href)}
          {@const current = isCurrentSection(page.url.pathname, section.href)}
          <li>
            <a
              class="nav-link"
              href={resolve(section.href)}
              aria-current={current ? 'page' : undefined}
            >
              {section.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1">
  {@render children()}
</main>

<style>
  .skip-link {
    position: absolute;
    left: 0.5rem;
    top: -10rem;
    z-index: 10;
    padding: 0.75rem 1rem;
    background: var(--color-surface);
    border: 2px solid var(--color-primary-strong);
    border-radius: var(--radius);
    font-weight: 600;
  }

  .skip-link:focus {
    top: 0.5rem;
  }

  .site-header {
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
  }

  .site-header__inner {
    max-width: var(--content-width);
    margin: 0 auto;
    padding: 0.5rem var(--space);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
  }

  .brand {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--color-text);
    text-decoration: none;
    padding: 0.5rem 0;
  }

  .nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 0.25rem;
  }

  .nav-link {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
    padding: 0 0.875rem;
    border-radius: var(--radius);
    color: var(--color-text);
    text-decoration: none;
    font-weight: 500;
  }

  .nav-link:hover {
    background: var(--color-surface-muted);
  }

  /* The current section is marked by weight and an underline bar, not by color alone. */
  .nav-link[aria-current='page'] {
    font-weight: 700;
    color: var(--color-primary-strong);
    box-shadow: inset 0 -3px 0 var(--color-primary);
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  main {
    max-width: var(--content-width);
    margin: 0 auto;
    padding: 1.5rem var(--space) 3rem;
  }

  @media (max-width: 40rem) {
    .site-header__inner {
      flex-direction: column;
      align-items: stretch;
    }

    .nav-list {
      width: 100%;
    }

    .nav-list li {
      flex: 1;
    }

    .nav-link {
      width: 100%;
      justify-content: center;
      padding: 0 0.5rem;
    }
  }
</style>
