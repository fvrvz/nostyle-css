import type { ReactiveController, ReactiveControllerHost } from "lit";
import { debounce, throttle, type DebouncedFn, type ThrottledFn } from "@nostyle/core/timing";

/**
 * Lit ReactiveController for debounced callbacks with automatic `hostDisconnected` cleanup.
 */
export class DebounceController<TArgs extends unknown[]> implements ReactiveController {
  readonly run: DebouncedFn<TArgs>;

  constructor(host: ReactiveControllerHost, fn: (...args: TArgs) => void, delayMs = 250) {
    this.run = debounce(fn, delayMs);
    host.addController(this);
  }

  hostDisconnected(): void {
    this.run.cancel();
  }
}

/**
 * Lit ReactiveController for throttled callbacks with automatic `hostDisconnected` cleanup.
 */
export class ThrottleController<TArgs extends unknown[]> implements ReactiveController {
  readonly run: ThrottledFn<TArgs>;

  constructor(host: ReactiveControllerHost, fn: (...args: TArgs) => void, intervalMs = 250) {
    this.run = throttle(fn, intervalMs);
    host.addController(this);
  }

  hostDisconnected(): void {
    this.run.cancel();
  }
}
