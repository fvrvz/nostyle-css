<script lang="ts">
  interface Props {
    columns: Array<{ key: string; header: string }>;
    rows: Array<Record<string, unknown>>;
  }
  let { columns, rows }: Props = $props();
</script>

<div class="ns-table-wrap">
  <table class="ns-table">
    <thead>
      <tr>
        {#each columns as col (col.key)}<th>{col.header}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (i)}
        <tr>
          {#each columns as col (col.key)}<td>{String(row[col.key] ?? "")}</td>{/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
