export interface DebouncedFn<TArgs extends unknown[]> {
  (...args: TArgs): void;
  cancel: () => void;
  flush: () => void;
}

export interface ThrottledFn<TArgs extends unknown[]> {
  (...args: TArgs): void;
  cancel: () => void;
}

/**
 * Delays invoking `fn` until `delayMs` have elapsed since the last call.
 */
export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs = 250
): DebouncedFn<TArgs> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastArgs: TArgs | undefined;

  const cancel = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    lastArgs = undefined;
  };

  const flush = () => {
    if (timer !== undefined && lastArgs !== undefined) {
      const args = lastArgs;
      cancel();
      fn(...args);
    }
  };

  const wrapped = ((...args: TArgs) => {
    lastArgs = args;
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      const callArgs = lastArgs;
      lastArgs = undefined;
      if (callArgs !== undefined) fn(...callArgs);
    }, delayMs);
  }) as DebouncedFn<TArgs>;

  wrapped.cancel = cancel;
  wrapped.flush = flush;
  return wrapped;
}

/**
 * Invokes `fn` at most once per `intervalMs`, with a trailing invocation if called during cooldown.
 */
export function throttle<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  intervalMs = 250
): ThrottledFn<TArgs> {
  let lastRun = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let trailingArgs: TArgs | undefined;

  const cancel = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    trailingArgs = undefined;
  };

  const wrapped = ((...args: TArgs) => {
    const now = Date.now();
    const remaining = intervalMs - (now - lastRun);
    if (remaining <= 0) {
      cancel();
      lastRun = now;
      fn(...args);
    } else {
      trailingArgs = args;
      if (timer === undefined) {
        timer = setTimeout(() => {
          timer = undefined;
          lastRun = Date.now();
          const callArgs = trailingArgs;
          trailingArgs = undefined;
          if (callArgs !== undefined) fn(...callArgs);
        }, remaining);
      }
    }
  }) as ThrottledFn<TArgs>;

  wrapped.cancel = cancel;
  return wrapped;
}
