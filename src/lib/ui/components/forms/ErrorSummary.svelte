<script lang="ts">
  interface Props {
    /** Field id → message, in the order the fields appear in the form. */
    errors: { fieldId: string; message: string }[];
  }

  let { errors }: Props = $props();
</script>

{#if errors.length > 0}
  <!-- Receives focus after a failed submission (see enhanceWithFocus), so the problems are
       read first; each link moves to the field concerned. -->
  <div class="error-summary" tabindex="-1" data-error-summary aria-labelledby="error-summary-title">
    <h2 id="error-summary-title">
      {errors.length === 1 ? 'There is a problem' : `There are ${errors.length} problems`}
    </h2>
    <ul>
      {#each errors as error (error.fieldId)}
        <li><a href={`#${error.fieldId}`}>{error.message}</a></li>
      {/each}
    </ul>
  </div>
{/if}

<style>
  .error-summary {
    margin: 0 0 var(--ww-space-6);
    padding: var(--ww-space-4) var(--ww-space-5);
    border: 2px solid var(--ww-error);
    border-radius: var(--ww-radius-lg);
    background: var(--ww-surface);
  }

  h2 {
    margin: 0 0 var(--ww-space-2);
    font-size: var(--ww-text-lg);
  }

  ul {
    margin: 0;
    padding-left: var(--ww-space-5);
    display: grid;
    gap: var(--ww-space-1);
  }

  /* Each link is at least 24 px high (WCAG 2.2 target size). */
  a {
    display: inline-block;
    min-height: 24px;
    padding: 2px 0;
    color: var(--ww-error);
    font-weight: 600;
  }
</style>
