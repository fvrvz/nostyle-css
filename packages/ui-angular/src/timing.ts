import { DestroyRef, effect, inject, signal, type Signal } from "@angular/core";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * Angular v22 signal helper returning a debounced Signal using `effect((onCleanup) => ...)`.
 */
export function debouncedSignal<T>(source: Signal<T>, delayMs = 250): Signal<T> {
  const out = signal<T>(source());

  effect((onCleanup) => {
    const next = source();
    const timer = setTimeout(() => out.set(next), delayMs);
    onCleanup(() => clearTimeout(timer));
  });

  return out;
}

/**
 * Angular v22 signal helper returning a throttled Signal using `effect((onCleanup) => ...)`.
 */
export function throttledSignal<T>(source: Signal<T>, intervalMs = 250): Signal<T> {
  const out = signal<T>(source());
  let lastRun = 0;

  effect((onCleanup) => {
    const next = source();
    const now = Date.now();
    const remaining = intervalMs - (now - lastRun);
    if (remaining <= 0) {
      lastRun = now;
      out.set(next);
      return;
    }
    const timer = setTimeout(() => {
      lastRun = Date.now();
      out.set(next);
    }, remaining);
    onCleanup(() => clearTimeout(timer));
  });

  return out;
}

/**
 * Creates a debounced callback wired to `DestroyRef` when called inside an Angular injection context.
 */
export function debouncedCallback<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  const wrapped = debounce(fn, delayMs);
  const destroyRef = inject(DestroyRef, { optional: true });
  destroyRef?.onDestroy(() => wrapped.cancel());
  return wrapped;
}

/**
 * Creates a throttled callback wired to `DestroyRef` when called inside an Angular injection context.
 */
export function throttledCallback<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  const wrapped = throttle(fn, intervalMs);
  const destroyRef = inject(DestroyRef, { optional: true });
  destroyRef?.onDestroy(() => wrapped.cancel());
  return wrapped;
}
