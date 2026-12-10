import { For, type JSX } from "solid-js";
import { getPaginationRange } from "@nostyle/core/machines/pagination";

export function Pagination(props: {
  page: number;
  totalPages: number;
  maxVisiblePages?: number;
  onPageChange?: (page: number) => void;
}): JSX.Element {
  const tokens = () =>
    getPaginationRange({
      page: props.page,
      totalPages: props.totalPages,
      maxVisiblePages: props.maxVisiblePages ?? 3,
    });

  return (
    <nav class="pagination" aria-label="Pagination">
      <For each={tokens()}>
        {(t) =>
          t === "ellipsis" ? (
            <span class="px-2 text-muted">…</span>
          ) : (
            <button
              type="button"
              class="page-item"
              aria-current={t === props.page ? "page" : undefined}
              onClick={() => props.onPageChange?.(t)}
            >
              {t}
            </button>
          )
        }
      </For>
    </nav>
  );
}
