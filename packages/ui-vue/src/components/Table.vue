<script setup lang="ts">
export interface VueTableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
  key: keyof T & string;
  header: string;
}

defineProps<{
  columns: VueTableColumn[];
  rows: Array<Record<string, unknown>>;
}>();
</script>

<template>
  <div class="ns-table-wrap">
    <table class="ns-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <td v-for="col in columns" :key="col.key">{{ String(row[col.key] ?? "") }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
