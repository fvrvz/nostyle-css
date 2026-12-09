import type { SubscribableStore } from "@fayso/ui-core";
import {
  bindDialogLightDismiss,
  closeTopLayerDialog,
  type DialogCloseBehavior
} from "@fayso/ui-core/machines/dialog";
import {
  defaultIconRegistry,
  iconNodeToSvg,
  type IconRegistry,
  type LucideIconNode
} from "@fayso/ui-core/icons";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeServiceOptions,
  type ThemeState
} from "@fayso/ui-core/theme";

export { THEME_PRESETS };

/**
 * Creates a Svelte-compatible reactive theme store wrapping @fayso/ui-core's ThemeService.
 */
export function createSvelteTheme(options?: ThemeServiceOptions) {
  const service = createThemeService(options);
  const store = toSvelteStore<ThemeState>(service);
  return {
    subscribe: store.subscribe,
    setMode: service.setMode,
    toggleMode: service.toggleMode,
    setPrimaryColor: service.setPrimaryColor,
    setTokens: service.setTokens,
    applyPreset: service.applyPreset,
    resetTokens: service.resetTokens,
    destroy: service.destroy
  };
}

export interface SvelteReadable<T> {
  subscribe: (run: (value: T) => void) => () => void;
}

/**
 * Adapts any @fayso/ui-core SubscribableStore into a Svelte-compatible readable store ($store).
 */
export function toSvelteStore<T>(store: SubscribableStore<T>): SvelteReadable<T> {
  return {
    subscribe(run: (value: T) => void): () => void {
      run(store.getState());
      return store.subscribe(run);
    }
  };
}

export interface DialogActionParams {
  open: boolean;
  closedBy?: DialogCloseBehavior;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Svelte action (`use:dialogAction`) for native <dialog> top-layer modal behavior (MWG dialog guide).
 */
export function dialogAction(
  node: HTMLDialogElement,
  params: DialogActionParams
) {
  let current = params;
  let unbindLightDismiss = () => {};

  const sync = (next: DialogActionParams) => {
    current = next;
    node.setAttribute("closedby", next.closedBy ?? "any");
    if (next.open && !node.open) {
      node.removeAttribute("data-closing");
      if (typeof node.showModal === "function") node.showModal();
      else node.setAttribute("open", "");
    } else if (!next.open && node.open) {
      void closeTopLayerDialog(node);
    }
  };

  const handleCancel = (e: Event) => {
    e.preventDefault();
    if (current.closedBy === "none") return;
    void closeTopLayerDialog(node, undefined, () => current.onOpenChange?.(false));
  };

  node.addEventListener("cancel", handleCancel);
  if ((params.closedBy ?? "any") === "any") {
    unbindLightDismiss = bindDialogLightDismiss(node, () => {
      void closeTopLayerDialog(node, undefined, () =>
        current.onOpenChange?.(false)
      );
    });
  }

  sync(params);

  return {
    update(next: DialogActionParams) {
      sync(next);
    },
    destroy() {
      node.removeEventListener("cancel", handleCancel);
      unbindLightDismiss();
    }
  };
}

/**
 * Renders a Lucide IconNode or registered icon from IconRegistry as an accessible SVG string.
 */
export function renderSvelteIcon(
  input: LucideIconNode | string,
  options: {
    size?: number | string;
    strokeWidth?: number;
    ariaLabel?: string;
    registry?: IconRegistry;
  } = {}
): string {
  if (Array.isArray(input)) {
    return iconNodeToSvg(input, options);
  }
  const entry = (options.registry ?? defaultIconRegistry).get(input);
  if (!entry) return "";
  if (entry.kind === "lucide") return iconNodeToSvg(entry.node, options);
  if (entry.kind === "svg") return entry.svg;
  return "";
}
