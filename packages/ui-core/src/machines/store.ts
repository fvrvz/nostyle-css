export type Listener<T> = (state: T) => void;

export interface SubscribableStore<T> {
  /** Returns the current immutable state snapshot. */
  getState: () => T;
  /** Subscribes to state changes and returns an unsubscribe function. */
  subscribe: (listener: Listener<T>) => () => void;
}

/**
 * Creates a lightweight, framework-agnostic reactive store.
 * Compatible with React's useSyncExternalStore, Vue refs, Svelte stores, and Solid signals.
 */
export function createStore<T>(initialState: T): {
  getState: () => T;
  setState: (updater: T | ((prev: T) => T)) => void;
  subscribe: (listener: Listener<T>) => () => void;
} {
  let state = initialState;
  const listeners = new Set<Listener<T>>();

  const getState = (): T => state;

  const setState = (updater: T | ((prev: T) => T)): void => {
    const next =
      typeof updater === "function"
        ? (updater as (prev: T) => T)(state)
        : updater;
    if (Object.is(state, next)) return;
    state = next;
    for (const listener of listeners) {
      listener(state);
    }
  };

  const subscribe = (listener: Listener<T>): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return { getState, setState, subscribe };
}
