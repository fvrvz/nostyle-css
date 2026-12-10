<script lang="ts">
  import { createDebouncedFn } from "../timing.js";
  interface Props {
    columns: Array<{ key: string; label: string; sortable?: boolean }>;
    rows: Array<Record<string, unknown>>;
  }
  let { columns, rows }: Props = $props();
  let search = $state("");
  const onSearchInput = createDebouncedFn((val: string) => {
    search = val;
  }, 250);
  const filtered = $derived(
    search.trim()
      ? rows.filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(search.trim().toLowerCase())))
      : rows
  );
</script>

<div class="stack stack-sm">
  <input type="search" class="input" placeholder="Search..." value={search} oninput={(e) => onSearchInput(e.currentTarget.value)} />
  <div class="ns-table-wrap">
    <table class="ns-table">
      <thead>
        <tr>{#each columns as col (col.key)}<th>{col.label}</th>{/each}</tr>
      </thead>
      <tbody>
        {#each filtered as row, i (i)}
          <tr>{#each columns as col (col.key)}<td>{String(row[col.key] ?? "")}</td>{/each}</tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
