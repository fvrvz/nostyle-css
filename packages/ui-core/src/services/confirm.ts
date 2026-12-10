import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "../machines/store.js";

export interface ConfirmRequest {
  id: string;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "primary" | "danger";
}

export interface ConfirmService extends SubscribableStore<ConfirmRequest[]> {
  ask: (req: Omit<ConfirmRequest, "id">) => Promise<boolean>;
  resolve: (id: string, confirmed: boolean) => void;
}

export function createConfirmService(): ConfirmService {
  const store = createStore<ConfirmRequest[]>([]);
  const resolvers = new Map<string, (value: boolean) => void>();

  const resolve = (id: string, confirmed: boolean) => {
    const fn = resolvers.get(id);
    if (fn) {
      resolvers.delete(id);
      fn(confirmed);
    }
    store.setState((list) => list.filter((c) => c.id !== id));
  };

  return {
    getState: store.getState,
    subscribe: store.subscribe,
    ask: (req) => {
      const id = createId("ns-confirm");
      store.setState((list) => [...list, { ...req, id }]);
      return new Promise<boolean>((res) => {
        resolvers.set(id, res);
      });
    },
    resolve,
  };
}
