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
    margin: 0 0 var(--ww-space-6);
    padding: var(--ww-space-3) var(--ww-space-4);
    border: 1px solid #b7dcc7;
    border-left: 4px solid var(--ww-success);
    border-radius: var(--ww-radius-md);
    background: var(--ww-success-tint);
    color: var(--ww-text);
  }
</style>
