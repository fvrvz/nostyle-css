<script lang="ts">
  import type { Snippet } from "svelte";
  interface Props {
    variant?: "primary" | "success" | "warning" | "danger" | "neutral";
    children?: Snippet;
  }
  let { variant = "primary", children }: Props = $props();
</script>

<span class={`badge badge-${variant}`}>
  {@render children?.()}
</span>
