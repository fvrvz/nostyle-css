<script lang="ts">
  import type { Snippet } from "svelte";
  interface Props {
    className?: string;
    children?: Snippet;
  }
  let { className = "", children }: Props = $props();
</script>

<div class={`card ns-card ${className}`.trim()}>
  {@render children?.()}
</div>
