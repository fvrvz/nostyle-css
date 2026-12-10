<script lang="ts">
  import type { Snippet } from "svelte";
  import { fly } from "svelte/transition";

  interface Props {
    variant?: "info" | "success" | "warning" | "danger";
    title?: string;
    children?: Snippet;
  }

  let { variant = "info", title = "", children }: Props = $props();
</script>

<div class="ns-toast-item" data-variant={variant} role="status" transition:fly={{ y: 16, duration: 200 }}>
  <div class="flex-1 min-w-0">
    {#if title}
      <div class="text-sm font-semibold">{title}</div>
    {/if}
    {@render children?.()}
  </div>
</div>
