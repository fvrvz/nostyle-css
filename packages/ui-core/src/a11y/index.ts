let idCounter = 0;

/**
 * Generates a deterministic-prefix unique ID for ARIA attribute wiring.
 */
export function createId(prefix = "ns"): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/**
 * Resets the internal ID counter (intended for deterministic unit tests).
 */
export function resetIdCounter(): void {
  idCounter = 0;
}

export type Orientation = "horizontal" | "vertical";

export interface RovingFocusOptions {
  /** Current active index. */
  currentIndex: number;
  /** Total item count. */
  itemCount: number;
  /** Keyboard orientation. Defaults to "horizontal". */
  orientation?: Orientation;
  /** Whether navigation wraps at boundaries. Defaults to true. */
  loop?: boolean;
  /** Optional predicate to skip disabled indices. */
  isDisabled?: (index: number) => boolean;
}

/**
 * Computes the next focusable index for roving-tabindex keyboard navigation.
 * Returns null when the key is not a navigation key or no enabled item exists.
 */
export function getNextRovingIndex(
  key: string,
  options: RovingFocusOptions
): number | null {
  const {
    currentIndex,
    itemCount,
    orientation = "horizontal",
    loop = true,
    isDisabled
  } = options;

  if (itemCount <= 0) return null;

  const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";

  let step = 0;
  let target = currentIndex;

  if (key === nextKey) {
    step = 1;
    target = currentIndex + 1;
  } else if (key === prevKey) {
    step = -1;
    target = currentIndex - 1;
  } else if (key === "Home") {
    step = 1;
    target = 0;
  } else if (key === "End") {
    step = -1;
    target = itemCount - 1;
  } else {
    return null;
  }

  for (let i = 0; i < itemCount; i += 1) {
    if (loop) {
      target = ((target % itemCount) + itemCount) % itemCount;
    } else if (target < 0 || target >= itemCount) {
      return null;
    }

    if (!isDisabled || !isDisabled(target)) {
      return target;
    }
    target += step;
  }

  return null;
}

/**
 * Data attribute helper converting a boolean to "true" or undefined for clean DOM attributes.
 */
export function dataAttr(condition: boolean | undefined): "" | undefined {
  return condition ? "" : undefined;
}
