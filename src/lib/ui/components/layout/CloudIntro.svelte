<script lang="ts">
  import favicon from '#lib/ui/assets/favicon.svg';

  /**
   * Opening animation: soft clouds over a light mist with the small logo in the middle; then the
   * clouds part towards the edges and the mist clears over the page. Pure CSS and already in the
   * server HTML (no flash of content), on every full page load (also Cmd+R), never above clicks
   * (pointer-events: none), decorative only (aria-hidden) and skipped with reduced motion.
   */
  let done = $state(false);

  /** Movement away from the centre of the screen, in vmax. */
  function away(x: number, y: number, distance: number) {
    const dx = x - 50;
    const dy = y - 50;
    const length = Math.hypot(dx, dy) || 1;
    return {
      tx: `${((dx / length) * distance).toFixed(1)}vmax`,
      ty: `${((dy / length) * distance).toFixed(1)}vmax`
    };
  }

  // Clouds: centre in % of the screen, width in vmax, mirrored or not. Large and dense, so they
  // overlap; slightly transparent so the layers show.
  const clouds = (
    [
      [2, 6, 60, false],
      [30, -2, 56, true],
      [58, 4, 62, false],
      [92, 8, 60, true],
      [-4, 36, 58, true],
      [22, 26, 50, false],
      [48, 20, 46, true],
      [76, 28, 52, false],
      [104, 40, 56, true],
      [10, 62, 54, false],
      [36, 52, 44, true],
      [64, 56, 46, false],
      [94, 66, 58, true],
      [0, 92, 64, true],
      [28, 84, 58, false],
      [58, 94, 62, true],
      [86, 96, 60, false]
    ] as const
  ).map(([x, y, size, flip], index) => ({
    x,
    y,
    size,
    flip,
    ...away(x, y, 80),
    delay: 950 + ((index * 47) % 220)
  }));

  // Mist: soft banks behind the clouds that fill the gaps.
  const mist = (
    [
      [20, 20, 60],
      [60, 14, 64],
      [90, 30, 56],
      [10, 56, 58],
      [50, 48, 50],
      [86, 64, 60],
      [30, 90, 62],
      [70, 92, 58]
    ] as const
  ).map(([x, y, size], index) => ({
    x,
    y,
    size,
    ...away(x, y, 60),
    delay: 950 + ((index * 41) % 160)
  }));
</script>

{#if !done}
  <div
    class="intro"
    aria-hidden="true"
    onanimationend={(event) => {
      if (event.target === event.currentTarget) done = true;
    }}
  >
    {#each mist as bank, index (index)}
      <span
        class="mist"
        style:left={`${bank.x}%`}
        style:top={`${bank.y}%`}
        style:width={`${bank.size}vmax`}
        style:height={`${bank.size}vmax`}
        style:--tx={bank.tx}
        style:--ty={bank.ty}
        style:animation-delay={`${bank.delay}ms`}
      ></span>
    {/each}
    {#each clouds as cloud, index (index)}
      <svg
        class="cloud"
        style:left={`${cloud.x}%`}
        style:top={`${cloud.y}%`}
        style:width={`${cloud.size}vmax`}
        style:--tx={cloud.tx}
        style:--ty={cloud.ty}
        style:--flip={cloud.flip ? -1 : 1}
        style:--delay={`${cloud.delay}ms`}
        viewBox="0 0 200 120"
        focusable="false"
      >
        <defs>
          <!-- One gradient for the whole cloud (userSpaceOnUse), so the circles merge. -->
          <linearGradient
            id={`ww-cloud-${index}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="14"
            x2="0"
            y2="116"
          >
            <stop offset="0%" style="stop-color: var(--ww-intro-cloud-top)" />
            <stop offset="70%" style="stop-color: var(--ww-intro-cloud-mid)" />
            <stop offset="100%" style="stop-color: var(--ww-intro-cloud-bottom)" />
          </linearGradient>
        </defs>
        <g fill={`url(#ww-cloud-${index})`}>
          <circle cx="62" cy="70" r="34" />
          <circle cx="100" cy="52" r="42" />
          <circle cx="142" cy="66" r="32" />
          <circle cx="170" cy="86" r="22" />
          <circle cx="34" cy="90" r="22" />
          <rect x="34" y="78" width="136" height="30" rx="15" />
        </g>
      </svg>
    {/each}
    <div class="brand">
      <img src={favicon} alt="" width="56" height="56" />
      <p>Planning your week…</p>
    </div>
  </div>
{/if}

<style>
  .intro {
    /* Weekwise sky: a light brand-tinted mist with white, warm-shadowed clouds. */
    --ww-intro-sky: #fbeff1;
    --ww-intro-cloud-top: #ffffff;
    --ww-intro-cloud-mid: #fff8f9;
    --ww-intro-cloud-bottom: #f4dfe3;
    --ww-intro-mist: 255 255 255;

    position: fixed;
    inset: 0;
    z-index: 100;
    overflow: hidden;
    pointer-events: none;
    background-color: var(--ww-intro-sky);
    animation: clear 2800ms linear forwards;
  }

  /* The same sky at night, so a dark page does not open on a bright flash. */
  :global(:root[data-theme='dark']) .intro {
    --ww-intro-sky: #1d0f13;
    --ww-intro-cloud-top: #3a2329;
    --ww-intro-cloud-mid: #2e1b20;
    --ww-intro-cloud-bottom: #211317;
    --ww-intro-mist: 24 14 18;
  }

  .mist {
    position: absolute;
    translate: -50% -50%;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgb(var(--ww-intro-mist) / 0.95) 0%,
      rgb(var(--ww-intro-mist) / 0.7) 50%,
      rgb(var(--ww-intro-mist) / 0) 100%
    );
    filter: blur(10px);
    animation: away 1600ms cubic-bezier(0.45, 0, 0.2, 1) forwards;
  }

  /* Soft edges, slightly transparent, a slow drift while the logo shows, then they part. */
  .cloud {
    position: absolute;
    height: auto;
    translate: -50% -50%;
    scale: var(--flip) 1;
    opacity: 0.94;
    filter: blur(5px) drop-shadow(0 10px 24px rgb(120 30 40 / 0.08));
    animation:
      drift 1400ms ease-in-out both,
      away 1500ms cubic-bezier(0.45, 0, 0.2, 1) forwards;
    animation-delay: 0ms, var(--delay);
  }

  .brand {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 10px;
    animation:
      breathe 900ms ease-in-out infinite alternate,
      brand-out 500ms ease-in 850ms forwards;
  }

  .brand img {
    border-radius: 14px;
    box-shadow: 0 8px 24px rgb(120 30 40 / 0.18);
  }

  .brand p {
    margin: 0;
    color: var(--ww-brand-text);
    font-size: var(--ww-text-sm);
    font-weight: 650;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  @keyframes drift {
    from {
      transform: translateX(calc(var(--flip) * -1.2vmax));
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes away {
    to {
      transform: translate(var(--tx), var(--ty)) scale(1.35);
      opacity: 0;
    }
  }

  @keyframes breathe {
    to {
      scale: 1.04;
    }
  }

  @keyframes brand-out {
    to {
      opacity: 0;
    }
  }

  /* The sky stays full, then turns transparent while clouds and mist drift away over the page. */
  @keyframes clear {
    0%,
    40% {
      background-color: var(--ww-intro-sky);
    }
    60%,
    99% {
      background-color: transparent;
      visibility: visible;
    }
    100% {
      background-color: transparent;
      visibility: hidden;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .intro {
      display: none;
    }
  }

  @media print {
    .intro {
      display: none;
    }
  }
</style>
