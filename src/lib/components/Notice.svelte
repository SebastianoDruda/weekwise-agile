<script lang="ts">
  interface Props {
    message: string | null | undefined;
  }

  let { message }: Props = $props();
</script>

<!-- Always rendered, so screen readers announce messages that appear after enhanced submits. -->
<div role="status" class="notice-region">
  {#if message}
    <p class="notice">{message}</p>
  {/if}
</div>

<style>
  .notice {
    margin: 0 0 1.5rem;
    padding: 0.75rem 1rem;
    border-left: 4px solid #1e7b34;
    border-radius: var(--radius);
    background: var(--color-success-surface);
  }
</style>
