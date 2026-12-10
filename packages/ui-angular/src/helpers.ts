import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  createDialogController,
  type DialogCloseBehavior,
  type DialogController,
} from "@nostyle/core/machines/dialog";
import {
  createSelectController,
  type SelectController,
  type SelectOption,
} from "@nostyle/core/machines/select";
import {
  createTabsController,
  type TabItem,
  type TabsController,
} from "@nostyle/core/machines/tabs";

/**
 * Attaches Modern Web Guidance native <dialog> modal lifecycle to an Angular ElementRef<HTMLDialogElement>.
 */
export function attachNsDialog(
  dialog: HTMLDialogElement,
  options: {
    closedBy?: DialogCloseBehavior;
    onOpenChange?: (open: boolean) => void;
  } = {}
): {
  controller: DialogController;
  open: () => void;
  close: () => Promise<void>;
  destroy: () => void;
} {
  const closedBy = options.closedBy ?? "any";
  const controller = createDialogController({
    closedBy,
    ...(options.onOpenChange !== undefined
      ? { onOpenChange: options.onOpenChange }
      : {}),
  });
  dialog.setAttribute("closedby", closedBy);

  const onCancel = (e: Event) => {
    e.preventDefault();
    if (closedBy === "none") return;
    void controller.close(dialog);
  };

  dialog.addEventListener("cancel", onCancel);
  const unbind =
    closedBy === "any"
      ? bindDialogLightDismiss(dialog, () => void controller.close(dialog))
      : () => {};

  return {
    controller,
    open: () => controller.open(dialog),
    close: () => closeTopLayerDialog(dialog, undefined, () => void controller.close()),
    destroy: () => {
      dialog.removeEventListener("cancel", onCancel);
      unbind();
    },
  };
}

export function createNsTabs(items: TabItem[], defaultValue?: string): TabsController {
  return createTabsController({
    items,
    ...(defaultValue !== undefined ? { defaultValue } : {}),
  });
}

export function createNsSelect<TValue extends string = string>(
  options: SelectOption<TValue>[]
): SelectController<TValue> {
  return createSelectController({ options });
}
