import { onDestroy } from "svelte";
import { writable, type Readable } from "svelte/store";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * Creates a debounced Svelte Readable store + setter that cleans up automatically on component destroy.
 */
export function createDebouncedStore<T>(
  initial: T,
  delayMs = 250
): { value: Readable<T>; set: (next: T) => void; cancel: () => void } {
  const store = writable<T>(initial);
  const debouncedSet = debounce((next: T) => store.set(next), delayMs);
  try {
    onDestroy(() => debouncedSet.cancel());
  } catch {
    // Called outside component initialization
  }
  return {
    value: { subscribe: store.subscribe },
    set: debouncedSet,
    cancel: debouncedSet.cancel,
  };
}

/**
 * Creates a throttled Svelte Readable store + setter that cleans up automatically on component destroy.
 */
export function createThrottledStore<T>(
  initial: T,
  intervalMs = 250
): { value: Readable<T>; set: (next: T) => void; cancel: () => void } {
  const store = writable<T>(initial);
  const throttledSet = throttle((next: T) => store.set(next), intervalMs);
  try {
    onDestroy(() => throttledSet.cancel());
  } catch {
    // Called outside component initialization
  }
  return {
    value: { subscribe: store.subscribe },
    set: throttledSet,
    cancel: throttledSet.cancel,
  };
}

export function createDebouncedFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  const wrapped = debounce(fn, delayMs);
  try {
    onDestroy(() => wrapped.cancel());
  } catch {
    // Called outside component initialization
  }
  return wrapped;
}

export function createThrottledFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  const wrapped = throttle(fn, intervalMs);
  try {
    onDestroy(() => wrapped.cancel());
  } catch {
    // Called outside component initialization
  }
  return wrapped;
}
