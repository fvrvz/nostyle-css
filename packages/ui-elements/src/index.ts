export * from "@nostyle/core/timing";
export * from "./timing.js";
export * from "@nostyle/core/a11y";
export * from "@nostyle/core/machines/accordion";
export * from "@nostyle/core/machines/command";
export * from "@nostyle/core/machines/controls";
export * from "@nostyle/core/machines/datatable";
export * from "@nostyle/core/machines/datepicker";
export * from "@nostyle/core/machines/datetimepicker";
export * from "@nostyle/core/machines/dialog";
export * from "@nostyle/core/machines/drawer";
export * from "@nostyle/core/machines/menu";
export * from "@nostyle/core/machines/pagination";
export * from "@nostyle/core/machines/popover";
export * from "@nostyle/core/machines/select";
export * from "@nostyle/core/machines/slider";
export { createStore, type SubscribableStore } from "@nostyle/core";
export * from "@nostyle/core/machines/tabs";
export * from "@nostyle/core/machines/timepicker";
export * from "@nostyle/core/machines/toast";
export * from "@nostyle/core/machines/tooltip";
export {
  createThemeService,
  THEME_PRESETS,
  type ThemeMode,
  type ThemePreset,
  type ThemeService,
  type ThemeState,
} from "@nostyle/core/theme";
export {
  createDialogService,
  createDrawerService,
  createConfirmService,
  createAlertService,
  createToastService,
} from "@nostyle/core/services";
export { createIconRegistry, defaultIconRegistry } from "@nostyle/core/icons";

export { NsSwitchElement } from "./elements/switch.js";
export { NsButtonElement } from "./elements/button.js";
export { NsInputElement } from "./elements/input.js";
export { NsSelectElement } from "./elements/select.js";
export { NsDialogElement } from "./elements/dialog.js";
export { NsDrawerElement } from "./elements/drawer.js";
export { NsPopoverElement } from "./elements/popover.js";
export { NsTooltipElement } from "./elements/tooltip.js";
export { NsTabsElement } from "./elements/tabs.js";
export { NsAccordionElement } from "./elements/accordion.js";
export { NsAlertElement } from "./elements/alert.js";
export { NsToastElement } from "./elements/toast.js";
export { NsSliderElement } from "./elements/slider.js";
export { NsDatePickerElement } from "./elements/datepicker.js";
export { NsTimePickerElement } from "./elements/timepicker.js";
export { NsDateTimePickerElement } from "./elements/datetimepicker.js";
export { NsPaginationElement } from "./elements/pagination.js";
export { NsIconElement } from "./elements/icon.js";
export { NsCheckboxElement } from "./elements/checkbox.js";
export { NsRadioGroupElement } from "./elements/radiogroup.js";
export { NsTextareaElement } from "./elements/textarea.js";
export { NsCardElement } from "./elements/card.js";
export { NsBadgeElement } from "./elements/badge.js";
export { NsSkeletonElement } from "./elements/skeleton.js";
export { NsSpinnerElement } from "./elements/spinner.js";
export { NsProgressElement } from "./elements/progress.js";
export { NsAvatarElement } from "./elements/avatar.js";
export { NsBreadcrumbElement } from "./elements/breadcrumb.js";
export { NsKbdElement } from "./elements/kbd.js";
export { NsCommandPaletteElement } from "./elements/commandpalette.js";
export { NsTableElement } from "./elements/table.js";
export { NsDataTableElement } from "./elements/datatable.js";
export { NsDropdownMenuElement } from "./elements/dropdownmenu.js";

import { NsSwitchElement } from "./elements/switch.js";
import { NsButtonElement } from "./elements/button.js";
import { NsInputElement } from "./elements/input.js";
import { NsSelectElement } from "./elements/select.js";
import { NsDialogElement } from "./elements/dialog.js";
import { NsDrawerElement } from "./elements/drawer.js";
import { NsPopoverElement } from "./elements/popover.js";
import { NsTooltipElement } from "./elements/tooltip.js";
import { NsTabsElement } from "./elements/tabs.js";
import { NsAccordionElement } from "./elements/accordion.js";
import { NsAlertElement } from "./elements/alert.js";
import { NsToastElement } from "./elements/toast.js";
import { NsSliderElement } from "./elements/slider.js";
import { NsDatePickerElement } from "./elements/datepicker.js";
import { NsTimePickerElement } from "./elements/timepicker.js";
import { NsDateTimePickerElement } from "./elements/datetimepicker.js";
import { NsPaginationElement } from "./elements/pagination.js";
import { NsIconElement } from "./elements/icon.js";
import { NsCheckboxElement } from "./elements/checkbox.js";
import { NsRadioGroupElement } from "./elements/radiogroup.js";
import { NsTextareaElement } from "./elements/textarea.js";
import { NsCardElement } from "./elements/card.js";
import { NsBadgeElement } from "./elements/badge.js";
import { NsSkeletonElement } from "./elements/skeleton.js";
import { NsSpinnerElement } from "./elements/spinner.js";
import { NsProgressElement } from "./elements/progress.js";
import { NsAvatarElement } from "./elements/avatar.js";
import { NsBreadcrumbElement } from "./elements/breadcrumb.js";
import { NsKbdElement } from "./elements/kbd.js";
import { NsCommandPaletteElement } from "./elements/commandpalette.js";
import { NsTableElement } from "./elements/table.js";
import { NsDataTableElement } from "./elements/datatable.js";
import { NsDropdownMenuElement } from "./elements/dropdownmenu.js";

/**
 * Registers all NoStyle custom elements safely (idempotent).
 */
export function defineNoStyleElements(): void {
  const defs: Array<[string, CustomElementConstructor]> = [
    ["ns-switch", NsSwitchElement],
    ["ns-button", NsButtonElement],
    ["ns-input", NsInputElement],
    ["ns-select", NsSelectElement],
    ["ns-dialog", NsDialogElement],
    ["ns-drawer", NsDrawerElement],
    ["ns-popover", NsPopoverElement],
    ["ns-tooltip", NsTooltipElement],
    ["ns-tabs", NsTabsElement],
    ["ns-accordion", NsAccordionElement],
    ["ns-alert", NsAlertElement],
    ["ns-toast", NsToastElement],
    ["ns-slider", NsSliderElement],
    ["ns-datepicker", NsDatePickerElement],
    ["ns-timepicker", NsTimePickerElement],
    ["ns-datetimepicker", NsDateTimePickerElement],
    ["ns-pagination", NsPaginationElement],
    ["ns-icon", NsIconElement],
    ["ns-checkbox", NsCheckboxElement],
    ["ns-radiogroup", NsRadioGroupElement],
    ["ns-textarea", NsTextareaElement],
    ["ns-card", NsCardElement],
    ["ns-badge", NsBadgeElement],
    ["ns-skeleton", NsSkeletonElement],
    ["ns-spinner", NsSpinnerElement],
    ["ns-progress", NsProgressElement],
    ["ns-avatar", NsAvatarElement],
    ["ns-breadcrumb", NsBreadcrumbElement],
    ["ns-kbd", NsKbdElement],
    ["ns-commandpalette", NsCommandPaletteElement],
    ["ns-table", NsTableElement],
    ["ns-datatable", NsDataTableElement],
    ["ns-dropdownmenu", NsDropdownMenuElement],
  ];
  for (const [tag, ctor] of defs) {
    if (!customElements.get(tag)) {
      customElements.define(tag, ctor);
    }
  }
}
