import { ChevronLeft, ChevronRight } from "lucide";
import { getPaginationRange } from "@fayso/ui-core/machines/pagination";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface PaginationProps {
  page: number;
  totalPages: number;
  siblingCount?: number;
  onPageChange: (page: number) => void;
  prevIcon?: ReactIconInput;
  nextIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible Pagination navigation component with aria-current="page" and Lucide icons.
 */
export function Pagination({
  page,
  totalPages,
  siblingCount = 1,
  onPageChange,
  prevIcon = ChevronLeft,
  nextIcon = ChevronRight,
  className
}: PaginationProps) {
  const tokens = getPaginationRange({ page, totalPages, siblingCount });

  return (
    <nav aria-label="Pagination" className={`pagination ${className ?? ""}`.trim()}>
      <button
        type="button"
        className="page-item"
        disabled={page <= 1}
        aria-label="Previous page"
        onClick={() => onPageChange(Math.max(1, page - 1))}
      >
        <Icon icon={prevIcon} size={16} />
      </button>

      {tokens.map((token, idx) =>
        token === "ellipsis" ? (
          <span key={`e-${idx}`} className="px-2 text-muted" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={token}
            type="button"
            className="page-item"
            aria-current={token === page ? "page" : undefined}
            aria-label={`Page ${token}`}
            onClick={() => onPageChange(token)}
          >
            {token}
          </button>
        )
      )}

      <button
        type="button"
        className="page-item"
        disabled={page >= totalPages}
        aria-label="Next page"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
      >
        <Icon icon={nextIcon} size={16} />
      </button>
    </nav>
  );
}
