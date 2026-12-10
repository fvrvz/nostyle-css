<script lang="ts">
  interface Props {
    columns: Array<{ key: string; label: string; sortable?: boolean }>;
    rows: Array<Record<string, unknown>>;
  }
  let { columns, rows }: Props = $props();
  let search = $state("");
  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  function onSearchInput(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { search = val; }, 250);
  }
  const filtered = $derived(
    search.trim()
      ? rows.filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(search.trim().toLowerCase())))
      : rows
  );
</script>

<div class="stack stack-sm">
  <input type="search" class="input" placeholder="Search..." value={search} oninput={onSearchInput} />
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
