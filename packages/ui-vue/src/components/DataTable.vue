<script setup lang="ts">
import { computed } from "vue";
import { createDataTableController } from "@nostyle/core/machines/datatable";
import { useCoreStore } from "../services.js";

export interface VueDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

const props = withDefaults(
  defineProps<{
    columns: VueDataTableColumn[];
    rows: Array<Record<string, unknown>>;
    pageSize?: number;
  }>(),
  {
    pageSize: 10,
  }
);

const ctrl = createDataTableController({
  rows: props.rows,
  pageSize: props.pageSize,
});
const state = useCoreStore(ctrl);
let searchTimer: ReturnType<typeof setTimeout> | undefined;
function onSearchInput(e: Event) {
  const val = (e.target as HTMLInputElement).value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => ctrl.setQuery(val), 250);
}
const pageRows = computed(() => {
  void state.value;
  return ctrl.getProcessedRows().pageRows;
});
</script>

<template>
  <div class="stack stack-sm">
    <input
      type="search"
      class="input"
      placeholder="Search..."
      :value="state.query"
      @input="onSearchInput"
    />
    <div class="ns-table-wrap">
      <table class="ns-table">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              :style="col.sortable ? { cursor: 'pointer' } : undefined"
              @click="col.sortable && ctrl.toggleSort(col.key)"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in pageRows" :key="i">
            <td v-for="col in columns" :key="col.key">{{ String(row[col.key] ?? "") }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
