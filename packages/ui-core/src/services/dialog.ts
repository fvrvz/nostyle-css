import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "../machines/store.js";

export interface DialogRequest {
  id: string;
  title: string;
  description?: string;
  component?: unknown;
  props?: Record<string, unknown>;
}

export interface DialogService extends SubscribableStore<DialogRequest[]> {
  open: (req: Omit<DialogRequest, "id">) => string;
  close: (id: string) => void;
  closeAll: () => void;
}

export function createDialogService(): DialogService {
  const store = createStore<DialogRequest[]>([]);
  return {
    getState: store.getState,
    subscribe: store.subscribe,
    open: (req) => {
      const id = createId("ns-dlg-svc");
      store.setState((list) => [...list, { ...req, id }]);
      return id;
    },
    close: (id) => store.setState((list) => list.filter((d) => d.id !== id)),
    closeAll: () => store.setState([]),
  };
}
