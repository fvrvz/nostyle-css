<script lang="ts">
  interface Props {
    size?: "sm" | "md" | "lg";
    variant?: "ring" | "dots" | "bars";
    color?: "current" | "primary" | "muted" | "success" | "warning" | "danger";
    label?: string;
  }
  let { size = "md", variant = "ring", color = "current", label = "Loading" }: Props = $props();
</script>

<span role="status" aria-label={label} class={`ns-spinner ns-spinner-${size} ns-spinner-${color}`}>
  {#if variant === "ring"}
    <span class="ns-spinner-ring" aria-hidden="true"></span>
  {:else if variant === "dots"}
    <span class="ns-spinner-dots" aria-hidden="true"><span></span><span></span><span></span></span>
  {:else}
    <span class="ns-spinner-bars" aria-hidden="true"><span></span><span></span><span></span></span>
  {/if}
</span>
