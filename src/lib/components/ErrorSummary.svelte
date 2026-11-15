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
    margin: 0 0 1.5rem;
    padding: 1rem 1.25rem;
    border: 3px solid var(--color-danger);
    border-radius: var(--radius);
    background: var(--color-surface);
  }

  h2 {
    margin: 0 0 0.5rem;
    font-size: 1.125rem;
  }

  ul {
    margin: 0;
    padding-left: 1.25rem;
  }

  a {
    color: var(--color-danger);
    font-weight: 600;
  }
</style>
