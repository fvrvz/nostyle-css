<script lang="ts">
  import type { CommandItem } from "@nostyle/core/machines/command";
  interface Props {
    items: CommandItem[];
    placeholder?: string;
  }
  let { items, placeholder = "Type a command..." }: Props = $props();
  let query = $state("");
  const filtered = $derived(
    query.trim() ? items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase())) : items
  );
</script>

<div class="command">
  <input type="search" class="command-input" {placeholder} bind:value={query} />
  <div role="listbox" class="command-list">
    {#each filtered as item (item.id)}
      <button type="button" class="command-item" style="width:100%;border:0;background:transparent" onclick={() => item.onSelect?.()}>{item.label}</button>
    {/each}
  </div>
</div>
