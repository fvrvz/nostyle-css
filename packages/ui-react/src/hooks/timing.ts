import { useEffect, useMemo, useRef, useState } from "react";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * React 19 hook returning a debounced copy of `value` after `delayMs`.
 */
export function useDebouncedValue<T>(value: T, delayMs = 250): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

/**
 * React 19 hook returning a throttled copy of `value` at most once per `intervalMs`.
 */
export function useThrottledValue<T>(value: T, intervalMs = 250): T {
  const [throttled, setThrottled] = useState<T>(value);
  const lastRunRef = useRef<number>(0);

  useEffect(() => {
    const now = Date.now();
    const remaining = intervalMs - (now - lastRunRef.current);
    if (remaining <= 0) {
      lastRunRef.current = now;
      setThrottled(value);
      return;
    }
    const timer = setTimeout(() => {
      lastRunRef.current = Date.now();
      setThrottled(value);
    }, remaining);
    return () => clearTimeout(timer);
  }, [value, intervalMs]);

  return throttled;
}

/**
 * React 19 hook returning a stable debounced callback that auto-cancels on unmount.
 */
export function useDebouncedCallback<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const wrapped = useMemo(
    () => debounce((...args: TArgs) => fnRef.current(...args), delayMs),
    [delayMs]
  );

  useEffect(() => () => wrapped.cancel(), [wrapped]);
  return wrapped;
}

/**
 * React 19 hook returning a stable throttled callback that auto-cancels on unmount.
 */
export function useThrottledCallback<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const wrapped = useMemo(
    () => throttle((...args: TArgs) => fnRef.current(...args), intervalMs),
    [intervalMs]
  );

  useEffect(() => () => wrapped.cancel(), [wrapped]);
  return wrapped;
}
