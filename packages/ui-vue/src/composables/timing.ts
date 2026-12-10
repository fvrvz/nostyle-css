import { getCurrentScope, onScopeDispose, onWatcherCleanup, ref, watch, type Ref, type WatchSource } from "vue";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * Vue 3.5+ composable returning a debounced Ref synced to `source`, using `onWatcherCleanup`.
 */
export function useDebouncedRef<T>(source: WatchSource<T>, delayMs = 250): Ref<T> {
  const initial = typeof source === "function" ? (source as () => T)() : source.value;
  const debounced = ref(initial) as Ref<T>;

  watch(source, (next) => {
    const timer = setTimeout(() => {
      debounced.value = next;
    }, delayMs);
    onWatcherCleanup(() => clearTimeout(timer));
  });

  return debounced;
}

/**
 * Vue 3.5+ composable returning a throttled Ref synced to `source`.
 */
export function useThrottledRef<T>(source: WatchSource<T>, intervalMs = 250): Ref<T> {
  const initial = typeof source === "function" ? (source as () => T)() : source.value;
  const throttled = ref(initial) as Ref<T>;
  let lastRun = 0;

  watch(source, (next) => {
    const now = Date.now();
    const remaining = intervalMs - (now - lastRun);
    if (remaining <= 0) {
      lastRun = now;
      throttled.value = next;
      return;
    }
    const timer = setTimeout(() => {
      lastRun = Date.now();
      throttled.value = next;
    }, remaining);
    onWatcherCleanup(() => clearTimeout(timer));
  });

  return throttled;
}

/**
 * Vue composable returning a debounced function that auto-cancels on scope disposal.
 */
export function useDebouncedFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  const wrapped = debounce(fn, delayMs);
  if (getCurrentScope()) onScopeDispose(() => wrapped.cancel());
  return wrapped;
}

/**
 * Vue composable returning a throttled function that auto-cancels on scope disposal.
 */
export function useThrottledFn<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  const wrapped = throttle(fn, intervalMs);
  if (getCurrentScope()) onScopeDispose(() => wrapped.cancel());
  return wrapped;
}
