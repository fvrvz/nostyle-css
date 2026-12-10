import { onCleanup, createSignal, type Accessor } from "solid-js";
import type { SubscribableStore } from "@nostyle/core";
import {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
} from "@nostyle/core/services";
import { createIconRegistry, type IconInput } from "@nostyle/core/icons";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeServiceOptions,
} from "@nostyle/core/theme";

export { THEME_PRESETS };

export function useCoreSignal<T>(store: SubscribableStore<T>): Accessor<T> {
  const [box, setBox] = createSignal({ value: store.getState() });
  const unsub = store.subscribe((next: T) => setBox({ value: next }));
  onCleanup(unsub);
  return () => box().value;
}

export function useTheme(options?: ThemeServiceOptions) {
  const service = createThemeService(options);
  const state = useCoreSignal(service);
  onCleanup(() => service.destroy());
  return {
    state,
    setMode: service.setMode,
    toggleMode: service.toggleMode,
    setPrimaryColor: service.setPrimaryColor,
    setTokens: service.setTokens,
    applyPreset: service.applyPreset,
    resetTokens: service.resetTokens,
  };
}

export {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
};
export const useDialogService = () => createDialogService();
export const useDrawerService = () => createDrawerService();
export const useConfirmService = () => createConfirmService();
export const useAlertService = () => createAlertService();
export const useToastService = () => createToastService();
export const useIconService = (initial?: Record<string, IconInput>) => createIconRegistry(initial);
