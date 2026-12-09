import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type DialogCloseBehavior = "any" | "closerequest" | "none";

export interface DialogState {
  open: boolean;
  closing: boolean;
  modal: boolean;
  closedBy: DialogCloseBehavior;
}

export interface DialogOptions {
  id?: string;
  defaultOpen?: boolean;
  modal?: boolean;
  closedBy?: DialogCloseBehavior;
  onOpenChange?: (open: boolean) => void;
}

export interface DialogController extends SubscribableStore<DialogState> {
  readonly id: string;
  readonly titleId: string;
  readonly descriptionId: string;
  open: (el?: HTMLDialogElement | null) => void;
  close: (el?: HTMLDialogElement | null) => Promise<void>;
  toggle: (el?: HTMLDialogElement | null) => void;
  setOpen: (next: boolean, el?: HTMLDialogElement | null) => void;
  getDialogProps: () => {
    id: string;
    "aria-labelledby": string;
    "aria-describedby": string;
    "data-state": "open" | "closed";
    "data-closing": "" | undefined;
    closedby: DialogCloseBehavior;
  };
}

let cachedSupportsDisplayTransition: boolean | undefined;

/**
 * Probes whether the browser actually delays display:none transitions (Safari/Chrome),
 * avoiding Firefox's false-positive CSS.supports('transition-behavior', 'allow-discrete').
 */
export function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

/**
 * Returns true if native top-layer exit animations (overlay + discrete display) work.
 */
export function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

/**
 * Closes a native <dialog> while honoring exit animations in browsers lacking overlay/discrete display.
 */
export async function closeTopLayerDialog(
  dialog: HTMLDialogElement,
  onStartClosing?: () => void,
  onFinished?: () => void
): Promise<void> {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    onStartClosing?.();
    dialog.setAttribute("data-closing", "");
    const animations =
      typeof dialog.getAnimations === "function"
        ? dialog.getAnimations({ subtree: true })
        : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise<void>((resolve) => setTimeout(resolve, 600))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
  onFinished?.();
}

/**
 * Progressive-enhancement light-dismiss fallback for <dialog closedby="any">
 * when HTMLDialogElement.prototype.closedBy is unsupported.
 * Requires both pointerdown and pointerup outside the dialog box so text-selection
 * drags ending on the backdrop do not accidentally dismiss the dialog.
 */
export function bindDialogLightDismiss(
  dialog: HTMLDialogElement,
  onClose?: () => void
): () => void {
  if (typeof HTMLDialogElement === "undefined" || "closedBy" in HTMLDialogElement.prototype) {
    return () => {};
  }

  const isOutside = (e: PointerEvent): boolean => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  let pressedOutside = false;
  const onDown = (e: PointerEvent) => {
    pressedOutside = isOutside(e);
  };
  const onUp = (e: PointerEvent) => {
    if (pressedOutside && isOutside(e)) {
      if (onClose) onClose();
      else void closeTopLayerDialog(dialog);
    }
  };

  dialog.addEventListener("pointerdown", onDown);
  dialog.addEventListener("pointerup", onUp);
  return () => {
    dialog.removeEventListener("pointerdown", onDown);
    dialog.removeEventListener("pointerup", onUp);
  };
}

/**
 * Creates a headless dialog controller aligned with native <dialog> top-layer semantics.
 */
export function createDialogController(
  options: DialogOptions = {}
): DialogController {
  const id = options.id ?? createId("ns-dialog");
  const titleId = `${id}-title`;
  const descriptionId = `${id}-desc`;

  const store = createStore<DialogState>({
    open: options.defaultOpen ?? false,
    closing: false,
    modal: options.modal ?? true,
    closedBy: options.closedBy ?? "any"
  });

  const open = (el?: HTMLDialogElement | null): void => {
    const state = store.getState();
    if (el) {
      el.removeAttribute("data-closing");
      if (!el.open) {
        if (state.modal && typeof el.showModal === "function") {
          el.showModal();
        } else if (typeof el.show === "function") {
          el.show();
        } else {
          el.setAttribute("open", "");
        }
      }
    }
    store.setState((prev) => ({ ...prev, open: true, closing: false }));
    options.onOpenChange?.(true);
  };

  const close = async (el?: HTMLDialogElement | null): Promise<void> => {
    if (el && el.open) {
      await closeTopLayerDialog(
        el,
        () => store.setState((prev) => ({ ...prev, closing: true })),
        () => {
          store.setState((prev) => ({ ...prev, open: false, closing: false }));
          options.onOpenChange?.(false);
        }
      );
      return;
    }

    store.setState((prev) => ({ ...prev, open: false, closing: false }));
    options.onOpenChange?.(false);
  };

  const setOpen = (next: boolean, el?: HTMLDialogElement | null): void => {
    if (next) open(el);
    else void close(el);
  };

  const toggle = (el?: HTMLDialogElement | null): void => {
    setOpen(!store.getState().open, el);
  };

  const getDialogProps = () => {
    const s = store.getState();
    return {
      id,
      "aria-labelledby": titleId,
      "aria-describedby": descriptionId,
      "data-state": (s.open ? "open" : "closed") as "open" | "closed",
      "data-closing": (s.closing ? "" : undefined) as "" | undefined,
      closedby: s.closedBy
    };
  };

  return {
    id,
    titleId,
    descriptionId,
    getState: store.getState,
    subscribe: store.subscribe,
    open,
    close,
    toggle,
    setOpen,
    getDialogProps
  };
}
