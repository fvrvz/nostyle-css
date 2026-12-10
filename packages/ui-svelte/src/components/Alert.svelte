<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    variant?: "info" | "success" | "warning" | "danger";
    title?: string;
    header?: Snippet;
    actions?: Snippet;
    children?: Snippet;
  }

  let { variant = "info", title = "", header, actions, children }: Props = $props();
</script>

<div class="alert" data-variant={variant} role={variant === "danger" ? "alert" : "status"}>
  <div class="ns-alert-body">
    {#if header}
      {@render header()}
    {:else if title}
      <div class="font-semibold text-sm">{title}</div>
    {/if}
    <div>{@render children?.()}</div>
    {#if actions}
      <div class="mt-2 flex gap-2">{@render actions()}</div>
    {/if}
  </div>
</div>
