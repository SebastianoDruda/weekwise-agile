<script lang="ts">
  import { onMount } from 'svelte';
  import favicon from '../assets/favicon.svg';

  /**
   * Welcome animation: clouds over the Weekwise sky part to reveal the app. Purely
   * decorative (hidden from assistive technology, never blocks clicks), plays once per
   * session, and is skipped entirely when the system asks for reduced motion. It runs on
   * CSS alone, so it also ends without JavaScript; with JavaScript it is removed afterwards.
   */
  let visible = $state(true);

  onMount(() => {
    const timer = setTimeout(() => (visible = false), 2000);
    return () => clearTimeout(timer);
  });

  const clouds = [
    { side: 'left', top: 8, size: 30, delay: 0, opacity: 0.95 },
    { side: 'left', top: 38, size: 42, delay: 60, opacity: 1 },
    { side: 'left', top: 70, size: 34, delay: 120, opacity: 0.9 },
    { side: 'right', top: 14, size: 38, delay: 40, opacity: 1 },
    { side: 'right', top: 46, size: 30, delay: 100, opacity: 0.92 },
    { side: 'right', top: 74, size: 44, delay: 20, opacity: 0.97 }
  ] as const;
</script>

{#if visible}
  <div class="intro" aria-hidden="true">
    {#each clouds as cloud, index (index)}
      <svg
        class={`cloud cloud--${cloud.side}`}
        style:top={`${cloud.top}%`}
        style:width={`${cloud.size}vw`}
        style:animation-delay={`${cloud.delay}ms`}
        style:opacity={cloud.opacity}
        viewBox="0 0 200 100"
        focusable="false"
      >
        <path
          d="M40 92h125a32 32 0 0 0 4-63.7A44 44 0 0 0 86 20 30 30 0 0 0 40 40a26 26 0 0 0 0 52z"
        />
      </svg>
    {/each}
    <div class="intro__brand">
      <img src={favicon} alt="" width="56" height="56" />
      <span>Weekwise</span>
    </div>
  </div>
{/if}

<style>
  .intro {
    position: fixed;
    inset: 0;
    z-index: 100;
    overflow: hidden;
    background: var(--ww-backdrop-solid) var(--ww-backdrop);
    pointer-events: none;
    animation: intro-out 1.7s ease forwards;
  }

  .cloud {
    position: absolute;
    height: auto;
    fill: #ffffff;
    filter: drop-shadow(0 12px 24px rgba(60, 8, 16, 0.25));
    animation: 1.5s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }

  .cloud--left {
    left: -6vw;
    animation-name: drift-left;
  }

  .cloud--right {
    right: -6vw;
    animation-name: drift-right;
  }

  .intro__brand {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    color: #ffffff;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    animation: brand 1.7s ease forwards;
  }

  .intro__brand img {
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(40, 6, 12, 0.35);
  }

  @keyframes drift-left {
    0%,
    20% {
      transform: translateX(0) scale(1);
    }
    100% {
      transform: translateX(-75vw) scale(1.15);
    }
  }

  @keyframes drift-right {
    0%,
    20% {
      transform: translateX(0) scale(1);
    }
    100% {
      transform: translateX(75vw) scale(1.15);
    }
  }

  @keyframes brand {
    0% {
      opacity: 0;
      transform: scale(0.92);
    }
    25%,
    55% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(1.04);
    }
  }

  @keyframes intro-out {
    0%,
    60% {
      opacity: 1;
      visibility: visible;
    }
    100% {
      opacity: 0;
      visibility: hidden;
    }
  }

  :global(.ww-intro-seen) .intro {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .intro {
      display: none;
    }
  }
</style>
