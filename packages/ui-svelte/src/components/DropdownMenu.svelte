<script lang="ts">
  import type { MenuItem } from "@nostyle/core/machines/menu";
  interface Props {
    triggerLabel?: string;
    items: MenuItem[];
  }
  let { triggerLabel = "Menu", items }: Props = $props();
  let open = $state(false);
</script>

<div class="ns-popover-anchor">
  <button type="button" class="btn btn-outline" aria-expanded={open} onclick={() => { open = !open; }}>{triggerLabel}</button>
  {#if open}
    <div role="menu" class="ns-floating-popover ns-menu">
      {#each items as item (item.id)}
        <button
          type="button"
          role="menuitem"
          class="ns-menu-item"
          disabled={item.disabled ?? false}
          onclick={() => { item.onSelect?.(); open = false; }}
        >
          {item.label}
        </button>
      {/each}
    </div>
  {/if}
</div>
