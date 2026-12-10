import {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
} from "@nostyle/core/services";
import { createIconRegistry, type IconInput } from "@nostyle/core/icons";

export {
  createAlertService,
  createConfirmService,
  createDialogService,
  createDrawerService,
  createToastService,
};
export { createThemeService, THEME_PRESETS } from "@nostyle/core/theme";

export const useDialogService = () => createDialogService();
export const useDrawerService = () => createDrawerService();
export const useConfirmService = () => createConfirmService();
export const useAlertService = () => createAlertService();
export const useToastService = () => createToastService();
export const useIconService = (initial?: Record<string, IconInput>) => createIconRegistry(initial);
