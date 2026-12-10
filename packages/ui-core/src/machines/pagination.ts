export interface PaginationOptions {
  page: number;
  totalPages: number;
  siblingCount?: number;
  /** Maximum numeric page buttons to display before collapsing with ellipsis (default: 3). */
  maxVisiblePages?: number;
}

export type PaginationToken = number | "ellipsis";

/**
 * Computes a compact, bounded list of page numbers (max 3-4 visible steps by default) and ellipsis tokens.
 */
export function getPaginationRange(
  options: PaginationOptions
): PaginationToken[] {
  const { page, totalPages, maxVisiblePages = 3 } = options;
  if (totalPages <= 0) return [];

  const cap = Math.max(3, maxVisiblePages);
  if (totalPages <= cap + 1) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const clamped = Math.max(1, Math.min(page, totalPages));

  if (clamped <= cap - 1) {
    const startPages = Array.from({ length: cap }, (_, i) => i + 1);
    return [...startPages, "ellipsis", totalPages];
  }

  if (clamped >= totalPages - (cap - 2)) {
    const endPages = Array.from(
      { length: cap },
      (_, i) => totalPages - cap + i + 1
    );
    return [1, "ellipsis", ...endPages];
  }

  return [1, "ellipsis", clamped - 1, clamped, clamped + 1, "ellipsis", totalPages];
}
