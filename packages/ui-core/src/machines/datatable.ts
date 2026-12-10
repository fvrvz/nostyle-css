import { createStore, type SubscribableStore } from "./store.js";

export type SortDirection = "asc" | "desc" | "none";

export interface DataTableState {
  query: string;
  sortKey: string | null;
  sortDir: SortDirection;
  page: number;
  pageSize: number;
}

export interface DataTableOptions<T> {
  rows: T[];
  pageSize?: number;
  getSearchText?: (row: T) => string;
  getSortValue?: (row: T, key: string) => string | number;
}

export interface DataTableController<T> extends SubscribableStore<DataTableState> {
  setQuery: (query: string) => void;
  toggleSort: (key: string) => void;
  setPage: (page: number) => void;
  setRows: (rows: T[]) => void;
  getProcessedRows: () => {
    pageRows: T[];
    totalRows: number;
    totalPages: number;
  };
}

/**
 * Creates a headless DataTable controller with search filtering, sorting, and pagination.
 */
export function createDataTableController<T>(
  options: DataTableOptions<T>
): DataTableController<T> {
  let allRows = options.rows;
  const pageSize = Math.max(1, Math.floor(options.pageSize ?? 10));
  const store = createStore<DataTableState>({
    query: "",
    sortKey: null,
    sortDir: "none",
    page: 1,
    pageSize
  });

  const setQuery = (query: string) => {
    store.setState((s) => ({ ...s, query, page: 1 }));
  };

  const toggleSort = (key: string) => {
    store.setState((s) => {
      if (s.sortKey !== key) return { ...s, sortKey: key, sortDir: "asc", page: 1 };
      const nextDir: SortDirection =
        s.sortDir === "asc" ? "desc" : s.sortDir === "desc" ? "none" : "asc";
      return {
        ...s,
        sortKey: nextDir === "none" ? null : key,
        sortDir: nextDir,
        page: 1
      };
    });
  };

  const setPage = (page: number) => {
    store.setState((s) => ({ ...s, page: Math.max(1, page) }));
  };

  const setRows = (rows: T[]) => {
    allRows = rows;
    store.setState((s) => ({ ...s, page: 1 }));
  };

  const getProcessedRows = () => {
    const s = store.getState();
    const q = s.query.trim().toLowerCase();

    let filtered = allRows;
    if (q && options.getSearchText) {
      filtered = allRows.filter((r) =>
        options.getSearchText!(r).toLowerCase().includes(q)
      );
    }

    let sorted = filtered;
    if (s.sortKey && s.sortDir !== "none" && options.getSortValue) {
      const key = s.sortKey;
      const mult = s.sortDir === "asc" ? 1 : -1;
      sorted = [...filtered].sort((a, b) => {
        const av = options.getSortValue!(a, key);
        const bv = options.getSortValue!(b, key);
        if (av < bv) return -1 * mult;
        if (av > bv) return 1 * mult;
        return 0;
      });
    }

    const totalRows = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalRows / s.pageSize));
    const safePage = Math.min(s.page, totalPages);
    const start = (safePage - 1) * s.pageSize;
    return {
      pageRows: sorted.slice(start, start + s.pageSize),
      totalRows,
      totalPages
    };
  };

  return {
    getState: store.getState,
    subscribe: store.subscribe,
    setQuery,
    toggleSort,
    setPage,
    setRows,
    getProcessedRows
  };
}
