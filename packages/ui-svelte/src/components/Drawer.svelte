<script lang="ts">
  import type { Snippet } from "svelte";
  import { fade, fly } from "svelte/transition";
  import type { DrawerSide } from "@nostyle/core/machines/drawer";

  interface Props {
    open?: boolean;
    side?: DrawerSide;
    title?: string;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  }

  let {
    open = $bindable(false),
    side = "right",
    title = "",
    header,
    footer,
    children,
  }: Props = $props();

  const flyParams = $derived(
    side === "left"
      ? { x: -360, duration: 240 }
      : side === "right"
        ? { x: 360, duration: 240 }
        : side === "top"
          ? { y: -280, duration: 240 }
          : { y: 280, duration: 240 }
  );
</script>

{#if open}
  <div
    class="ns-drawer-backdrop"
    role="presentation"
    transition:fade={{ duration: 180 }}
    onclick={(e) => {
      if (e.target === e.currentTarget) open = false;
    }}
  >
    <aside
      class={`ns-drawer-panel ns-drawer-${side}`}
      role="dialog"
      aria-modal="true"
      transition:fly={flyParams}
    >
      <header class="flex items-center justify-between px-6 py-4 border-b">
        {#if header}
          {@render header()}
        {:else}
          <h3 class="m-0 text-base font-semibold">{title}</h3>
        {/if}
        <button type="button" class="ns-icon-btn" aria-label="Close drawer" onclick={() => (open = false)}>×</button>
      </header>
      <div class="p-6 flex-1 overflow-y-auto">
        {@render children?.()}
      </div>
      {#if footer}
        <footer class="flex justify-end gap-2 px-6 py-4 border-t">
          {@render footer()}
        </footer>
      {/if}
    </aside>
  </div>
{/if}
