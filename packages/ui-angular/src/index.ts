import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  createDialogController,
  type DialogCloseBehavior,
  type DialogController
} from "@fayso/ui-core/machines/dialog";
import {
  createTabsController,
  type TabItem,
  type TabsController
} from "@fayso/ui-core/machines/tabs";
import {
  createSelectController,
  type SelectController,
  type SelectOption
} from "@fayso/ui-core/machines/select";
import {
  createToastStore,
  type ToastStore
} from "@fayso/ui-core/machines/toast";
import {
  createIconRegistry,
  iconNodeToSvg,
  type IconInput,
  type IconRegistry,
  type LucideIconNode
} from "@fayso/ui-core/icons";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeService,
  type ThemeServiceOptions
} from "@fayso/ui-core/theme";

export { THEME_PRESETS };

/**
 * Angular-compatible injectable ThemeService wrapping @fayso/ui-core's ThemeService.
 */
export class NsThemeService {
  readonly service: ThemeService;
  constructor(options?: ThemeServiceOptions) {
    this.service = createThemeService(options);
  }
}

/**
 * Angular-compatible injectable IconService wrapping @fayso/ui-core's IconRegistry.
 */
export class NsIconService {
  readonly registry: IconRegistry;

  constructor(initial?: Record<string, IconInput>) {
    this.registry = createIconRegistry(initial);
  }

  register(name: string, icon: IconInput): void {
    this.registry.register(name, icon);
  }

  toSvg(
    nameOrNode: string | LucideIconNode,
    options?: { size?: number | string; ariaLabel?: string }
  ): string {
    if (Array.isArray(nameOrNode)) {
      return iconNodeToSvg(nameOrNode, options);
    }
    const entry = this.registry.get(nameOrNode);
    if (!entry) return "";
    if (entry.kind === "lucide") return iconNodeToSvg(entry.node, options);
    if (entry.kind === "svg") return entry.svg;
    return "";
  }
}

/**
 * Angular-compatible ToastService wrapping @fayso/ui-core's ToastStore.
 */
export class NsToastService {
  readonly store: ToastStore;
  constructor(defaultDurationMs = 4500) {
    this.store = createToastStore(defaultDurationMs);
  }
}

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
      : {})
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
    }
  };
}

export function createNsTabs(items: TabItem[], defaultValue?: string): TabsController {
  return createTabsController({
    items,
    ...(defaultValue !== undefined ? { defaultValue } : {})
  });
}

export function createNsSelect<TValue extends string = string>(
  options: SelectOption<TValue>[]
): SelectController<TValue> {
  return createSelectController({ options });
}
