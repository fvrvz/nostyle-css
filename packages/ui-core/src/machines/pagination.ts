export interface PaginationOptions {
  page: number;
  totalPages: number;
  siblingCount?: number;
}

export type PaginationToken = number | "ellipsis";

/**
 * Computes a clean, bounded list of page numbers and ellipsis tokens for Pagination UI.
 */
export function getPaginationRange(
  options: PaginationOptions
): PaginationToken[] {
  const { page, totalPages, siblingCount = 1 } = options;
  if (totalPages <= 0) return [];

  const totalPageNumbers = siblingCount * 2 + 5;
  if (totalPageNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, totalPages);

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftCount = 3 + 2 * siblingCount;
    const leftRange = Array.from({ length: leftCount }, (_, i) => i + 1);
    return [...leftRange, "ellipsis", totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightCount = 3 + 2 * siblingCount;
    const rightRange = Array.from(
      { length: rightCount },
      (_, i) => totalPages - rightCount + i + 1
    );
    return [1, "ellipsis", ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, i) => leftSibling + i
  );
  return [1, "ellipsis", ...middleRange, "ellipsis", totalPages];
}
