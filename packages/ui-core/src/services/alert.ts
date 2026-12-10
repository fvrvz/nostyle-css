import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "../machines/store.js";
import type { ToastVariant } from "../machines/toast.js";

export interface AlertRequest {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  component?: unknown;
}

export interface AlertService extends SubscribableStore<AlertRequest[]> {
  show: (req: Omit<AlertRequest, "id">) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

export function createAlertService(): AlertService {
  const store = createStore<AlertRequest[]>([]);
  return {
    getState: store.getState,
    subscribe: store.subscribe,
    show: (req) => {
      const id = createId("ns-alert-svc");
      store.setState((list) => [...list, { ...req, id }]);
      return id;
    },
    dismiss: (id) => store.setState((list) => list.filter((a) => a.id !== id)),
    clear: () => store.setState([]),
  };
}
