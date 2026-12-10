import type { JSX } from "solid-js";
import { createDataTableController } from "@nostyle/core/machines/datatable";
import { useCoreSignal } from "../services.js";
import { Table } from "./table.js";

export interface SolidDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

export function DataTable(props: {
  columns: SolidDataTableColumn[];
  rows: Array<Record<string, unknown>>;
}): JSX.Element {
  const ctrl = createDataTableController({ rows: props.rows });
  const state = useCoreSignal(ctrl);
  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  const onSearchInput = (val: string) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => ctrl.setQuery(val), 250);
  };
  const pageRows = () => {
    void state();
    return ctrl.getProcessedRows().pageRows;
  };

  return (
    <div class="stack stack-sm">
      <input
        type="search"
        class="input"
        placeholder="Search..."
        value={state().query}
        onInput={(e) => onSearchInput(e.currentTarget.value)}
      />
      <Table
        columns={props.columns.map((c) => ({ key: c.key, header: c.label }))}
        rows={pageRows()}
      />
    </div>
  );
}
