import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type ToastVariant = "info" | "success" | "warning" | "danger";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  durationMs: number;
}

export interface ToastInput {
  id?: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

export interface ToastStoreState {
  toasts: ToastItem[];
}

export interface ToastStore extends SubscribableStore<ToastStoreState> {
  push: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

/**
 * Creates a framework-agnostic Toast notification queue with optional auto-dismiss timers.
 */
export function createToastStore(defaultDurationMs = 4500): ToastStore {
  const store = createStore<ToastStoreState>({ toasts: [] });
  const timers = new Map<string, ReturnType<typeof setTimeout>>();

  const dismiss = (id: string): void => {
    const timer = timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      timers.delete(id);
    }
    store.setState((s) => ({
      toasts: s.toasts.filter((t) => t.id !== id)
    }));
  };

  const push = (input: ToastInput): string => {
    const id = input.id ?? createId("ns-toast");
    const durationMs = input.durationMs ?? defaultDurationMs;
    const item: ToastItem = {
      id,
      title: input.title,
      variant: input.variant ?? "info",
      durationMs,
      ...(input.description !== undefined
        ? { description: input.description }
        : {})
    };

    store.setState((s) => ({
      toasts: [...s.toasts, item]
    }));

    if (durationMs > 0) {
      const timer = setTimeout(() => dismiss(id), durationMs);
      timers.set(id, timer);
    }

    return id;
  };

  const clear = (): void => {
    for (const timer of timers.values()) {
      clearTimeout(timer);
    }
    timers.clear();
    store.setState({ toasts: [] });
  };

  return {
    getState: store.getState,
    subscribe: store.subscribe,
    push,
    dismiss,
    clear
  };
}
