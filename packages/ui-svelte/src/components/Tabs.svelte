<script lang="ts">
  interface TabDef {
    value: string;
    label: string;
    content: string;
  }

  interface Props {
    items: TabDef[];
    value?: string;
    ariaLabel?: string;
  }

  let { items = [], value = $bindable(""), ariaLabel = "Tabs" }: Props = $props();
  const active = $derived(value || items[0]?.value || "");
</script>

<div class="stack">
  <div class="tab-list" role="tablist" aria-label={ariaLabel}>
    {#each items as item (item.value)}
      <button
        type="button"
        role="tab"
        class="tab"
        aria-selected={active === item.value}
        onclick={() => (value = item.value)}
      >
        {item.label}
      </button>
    {/each}
  </div>
  {#each items as item (item.value)}
    <div role="tabpanel" hidden={active !== item.value}>{item.content}</div>
  {/each}
</div>
