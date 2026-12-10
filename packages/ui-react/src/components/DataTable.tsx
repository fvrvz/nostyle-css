import { useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowUpDown } from "lucide";
import { createDataTableController } from "@nostyle/core/machines/datatable";
import { Icon } from "./Icon.js";
import { Pagination } from "./Pagination.js";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  caption?: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  getSearchText?: (row: T) => string;
  searchPlaceholder?: string;
  pageSize?: number;
  className?: string;
}

/**
 * Accessible DataTable with <search> filtering, sortable <th aria-sort>, and Pagination.
 */
export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
  getSearchText,
  searchPlaceholder = "Filter rows...",
  pageSize = 10,
  className
}: DataTableProps<T>) {
  const controller = useMemo(
    () =>
      createDataTableController<T>({
        rows,
        pageSize,
        ...(getSearchText !== undefined ? { getSearchText } : {}),
        getSortValue: (row, key) => {
          const col = columns.find((c) => c.key === key);
          return col?.sortValue ? col.sortValue(row) : "";
        }
      }),
    [rows, pageSize, columns, getSearchText]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const [searchValue, setSearchValue] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { pageRows, totalPages } = controller.getProcessedRows();

  return (
    <div className={`stack ${className ?? ""}`.trim()}>
      {getSearchText ? (
        <div role="search">
          <input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="input"
            value={searchValue}
            onChange={(e) => {
              const val = e.target.value;
              setSearchValue(val);
              clearTimeout(debounceRef.current);
              debounceRef.current = setTimeout(() => controller.setQuery(val), 250);
            }}
          />
        </div>
      ) : null}

      <div className="table-wrap">
        <table className="table">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr>
              {columns.map((col) => {
                const isSorted = state.sortKey === col.key;
                const ariaSort = isSorted
                  ? state.sortDir === "asc"
                    ? "ascending"
                    : state.sortDir === "desc"
                      ? "descending"
                      : "none"
                  : undefined;
                return (
                  <th key={col.key} scope="col" aria-sort={ariaSort}>
                    {col.sortable ? (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => controller.toggleSort(col.key)}
                      >
                        <span>{col.header}</span>
                        <Icon icon={ArrowUpDown} size={14} />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-muted text-center">
                  No matching records.
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => (
                <tr key={getRowKey(row, idx)}>
                  {columns.map((col) => (
                    <td key={col.key}>{col.render(row)}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <Pagination
          page={state.page}
          totalPages={totalPages}
          onPageChange={(p) => controller.setPage(p)}
        />
      ) : null}
    </div>
  );
}
