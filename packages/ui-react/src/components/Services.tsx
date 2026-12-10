import {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
  type AlertService,
  type ConfirmService,
  type DialogService,
  type DrawerService,
} from "@nostyle/core/services";
import type { ToastStore } from "@nostyle/core/machines/toast";
import { createContext, useContext, useMemo, type ReactNode } from "react";

export interface NoStyleServices {
  dialog: DialogService;
  drawer: DrawerService;
  confirm: ConfirmService;
  alert: AlertService;
  toast: ToastStore;
}

const ServicesContext = createContext<NoStyleServices | null>(null);

export function NoStyleProvider({ children }: { children: ReactNode }) {
  const services = useMemo<NoStyleServices>(
    () => ({
      dialog: createDialogService(),
      drawer: createDrawerService(),
      confirm: createConfirmService(),
      alert: createAlertService(),
      toast: createToastService(),
    }),
    []
  );
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}

function useServices(): NoStyleServices {
  const ctx = useContext(ServicesContext);
  if (!ctx) {
    return {
      dialog: createDialogService(),
      drawer: createDrawerService(),
      confirm: createConfirmService(),
      alert: createAlertService(),
      toast: createToastService(),
    };
  }
  return ctx;
}

export const useDialogService = () => useServices().dialog;
export const useDrawerService = () => useServices().drawer;
export const useConfirmService = () => useServices().confirm;
export const useAlertService = () => useServices().alert;
export const useToastService = () => useServices().toast;
