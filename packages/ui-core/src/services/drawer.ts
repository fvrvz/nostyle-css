import { createId } from "../a11y/index.js";
import type { DrawerSide } from "../machines/drawer.js";
import { createStore, type SubscribableStore } from "../machines/store.js";
import type { DialogRequest } from "./dialog.js";

export interface DrawerRequest extends DialogRequest {
  side: DrawerSide;
}

export interface DrawerService extends SubscribableStore<DrawerRequest[]> {
  open: (req: Omit<DrawerRequest, "id" | "side"> & { side?: DrawerSide }) => string;
  close: (id: string) => void;
  closeAll: () => void;
}

export function createDrawerService(): DrawerService {
  const store = createStore<DrawerRequest[]>([]);
  return {
    getState: store.getState,
    subscribe: store.subscribe,
    open: (req) => {
      const id = createId("ns-drw-svc");
      store.setState((list) => [...list, { ...req, side: req.side ?? "right", id }]);
      return id;
    },
    close: (id) => store.setState((list) => list.filter((d) => d.id !== id)),
    closeAll: () => store.setState([]),
  };
}
