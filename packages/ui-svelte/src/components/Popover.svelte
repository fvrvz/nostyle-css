<script lang="ts">
  import type { Snippet } from "svelte";
  import { fade } from "svelte/transition";

  interface Props {
    triggerLabel?: string;
    open?: boolean;
    children?: Snippet;
  }

  let { triggerLabel = "Toggle Popover", open = $bindable(false), children }: Props = $props();
</script>

<div class="ns-popover-anchor">
  <button type="button" class="btn btn-outline" aria-expanded={open} onclick={() => (open = !open)}>
    {triggerLabel}
  </button>
  {#if open}
    <div class="ns-floating-popover card p-4 shadow-lg" role="dialog" transition:fade={{ duration: 140 }}>
      {@render children?.()}
    </div>
  {/if}
</div>
