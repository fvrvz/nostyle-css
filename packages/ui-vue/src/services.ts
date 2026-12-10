import { onUnmounted, shallowRef, type ShallowRef } from "vue";
import {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
} from "@nostyle/core/services";
import {
  createIconRegistry,
  type IconInput,
} from "@nostyle/core/icons";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeServiceOptions,
} from "@nostyle/core/theme";

export { THEME_PRESETS };

export function useCoreStore<T>(store: {
  getState: () => T;
  subscribe: (fn: (s: T) => void) => () => void;
}): ShallowRef<T> {
  const state = shallowRef<T>(store.getState());
  const unsub = store.subscribe((next) => {
    state.value = next;
  });
  onUnmounted(unsub);
  return state;
}

export function useTheme(options?: ThemeServiceOptions) {
  const service = createThemeService(options);
  const state = useCoreStore(service);
  onUnmounted(() => service.destroy());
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

export const useDialogService = () => createDialogService();
export const useDrawerService = () => createDrawerService();
export const useConfirmService = () => createConfirmService();
export const useAlertService = () => createAlertService();
export const useToastService = () => createToastService();
export const useIconService = (initial?: Record<string, IconInput>) => createIconRegistry(initial);
