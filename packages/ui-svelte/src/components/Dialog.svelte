<script lang="ts">
  import type { Snippet } from "svelte";
  import { dialogAction } from "../index.js";

  interface Props {
    open?: boolean;
    title?: string;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  }

  let { open = $bindable(false), title = "", header, footer, children }: Props = $props();
</script>

<dialog class="ns-dialog" use:dialogAction={{ open, onOpenChange: (v) => (open = v) }}>
  <header class="ns-dialog-header">
    {#if header}
      {@render header()}
    {:else if title}
      <h3 class="m-0 text-base font-semibold">{title}</h3>
    {/if}
    <button type="button" class="btn btn-ghost btn-sm" aria-label="Close" onclick={() => (open = false)}>×</button>
  </header>
  <div class="py-4">
    {@render children?.()}
  </div>
  {#if footer}
    <footer class="flex justify-end gap-2 pt-3 border-t">
      {@render footer()}
    </footer>
  {/if}
</dialog>
