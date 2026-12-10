import { createEffect, createSignal, onCleanup, type Accessor } from "solid-js";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * SolidJS reactive primitive returning a debounced Accessor synced to `source` with `onCleanup`.
 */
export function useDebouncedSignal<T>(source: Accessor<T>, delayMs = 250): Accessor<T> {
  const [debounced, setDebounced] = createSignal<T>(source());

  createEffect(() => {
    const next = source();
    const timer = setTimeout(() => setDebounced(() => next), delayMs);
    onCleanup(() => clearTimeout(timer));
  });

  return debounced;
}

/**
 * SolidJS reactive primitive returning a throttled Accessor synced to `source` with `onCleanup`.
 */
export function useThrottledSignal<T>(source: Accessor<T>, intervalMs = 250): Accessor<T> {
  const [throttled, setThrottled] = createSignal<T>(source());
  let lastRun = 0;

  createEffect(() => {
    const next = source();
    const now = Date.now();
    const remaining = intervalMs - (now - lastRun);
    if (remaining <= 0) {
      lastRun = now;
      setThrottled(() => next);
      return;
    }
    const timer = setTimeout(() => {
      lastRun = Date.now();
      setThrottled(() => next);
    }, remaining);
    onCleanup(() => clearTimeout(timer));
  });

  return throttled;
}

export function useDebouncedFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  const wrapped = debounce(fn, delayMs);
  onCleanup(() => wrapped.cancel());
  return wrapped;
}

export function useThrottledFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  const wrapped = throttle(fn, intervalMs);
  onCleanup(() => wrapped.cancel());
  return wrapped;
}
