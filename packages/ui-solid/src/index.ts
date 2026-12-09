import {
  createEffect,
  createSignal,
  onCleanup,
  type Accessor
} from "solid-js";
import type { SubscribableStore } from "@fayso/ui-core";
import {
  defaultIconRegistry,
  iconNodeToSvg,
  type IconRegistry,
  type LucideIconNode
} from "@fayso/ui-core/icons";
import { createSwitchController } from "@fayso/ui-core/machines/controls";
import { createTabsController, type TabItem } from "@fayso/ui-core/machines/tabs";
import {
  createThemeService,
  THEME_PRESETS,
  type ThemeServiceOptions
} from "@fayso/ui-core/theme";

export { THEME_PRESETS };

/**
 * Creates a SolidJS reactive theme accessor wrapping @fayso/ui-core's ThemeService.
 */
export function useNsTheme(options?: ThemeServiceOptions) {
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
    resetTokens: service.resetTokens
  };
}

/**
 * Subscribes a @fayso/ui-core store to a SolidJS fine-grained Accessor signal.
 */
export function useCoreSignal<T>(store: SubscribableStore<T>): Accessor<T> {
  const [box, setBox] = createSignal({ value: store.getState() });
  const unsub = store.subscribe((next: T) => setBox({ value: next }));
  onCleanup(unsub);
  return () => box().value;
}

export interface SolidButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaDisabled?: boolean;
  onClick?: (e: MouseEvent) => void;
  label?: string;
}

/**
 * Accessible SolidJS Button defaulting to type="button" (MWG forms guideline).
 */
export function NsButton(props: SolidButtonProps): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = props.type ?? "button";
  btn.className = [
    "btn",
    `btn-${props.variant ?? "primary"}`,
    props.size && props.size !== "md" ? `btn-${props.size}` : ""
  ]
    .filter(Boolean)
    .join(" ");

  if (props.disabled) btn.disabled = true;
  if (props.ariaDisabled) btn.setAttribute("aria-disabled", "true");
  if (props.label) btn.textContent = props.label;

  btn.addEventListener("click", (e) => {
    if (props.disabled || props.ariaDisabled) {
      e.preventDefault();
      return;
    }
    props.onClick?.(e);
  });

  return btn;
}

/**
 * Accessible SolidJS Switch powered by @fayso/ui-core and reactive Solid signals.
 */
export function NsSwitch(props: {
  label?: string;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}): HTMLDivElement {
  const ctrl = createSwitchController({
    ...(props.defaultChecked !== undefined
      ? { defaultChecked: props.defaultChecked }
      : {}),
    ...(props.onCheckedChange !== undefined
      ? { onCheckedChange: props.onCheckedChange }
      : {})
  });
  const state = useCoreSignal(ctrl);

  const wrap = document.createElement("div");
  wrap.className = "cluster";

  const btn = document.createElement("button");
  btn.id = ctrl.id;
  btn.type = "button";
  btn.setAttribute("role", "switch");
  btn.className = "switch";

  const thumb = document.createElement("span");
  thumb.className = "switch-thumb";
  btn.appendChild(thumb);

  createEffect(
    () => state().checked,
    (checked) => {
      btn.setAttribute("aria-checked", String(checked));
      btn.setAttribute("data-state", checked ? "checked" : "unchecked");
    }
  );

  btn.addEventListener("click", () => ctrl.toggle());
  wrap.appendChild(btn);

  if (props.label) {
    const lbl = document.createElement("label");
    lbl.htmlFor = ctrl.id;
    lbl.className = "text-sm";
    lbl.textContent = props.label;
    wrap.appendChild(lbl);
  }

  return wrap;
}

/**
 * Accessible SolidJS Tabs powered by @fayso/ui-core and reactive Solid signals.
 */
export function NsTabs(props: {
  ariaLabel: string;
  items: Array<TabItem & { label: string; content: string }>;
}): HTMLDivElement {
  const ctrl = createTabsController({ items: props.items });
  const state = useCoreSignal(ctrl);

  const root = document.createElement("div");
  root.className = "stack";

  const list = document.createElement("div");
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", props.ariaLabel);
  list.className = "tab-list";
  root.appendChild(list);

  for (const item of props.items) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.className = "tab";
    tab.textContent = item.label;
    tab.addEventListener("click", () => ctrl.select(item.value));

    const panel = document.createElement("div");
    panel.setAttribute("role", "tabpanel");
    panel.textContent = item.content;

    createEffect(
      () => state().value === item.value,
      (selected) => {
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("data-state", selected ? "active" : "inactive");
        tab.tabIndex = selected ? 0 : -1;
        panel.hidden = !selected;
      }
    );

    list.appendChild(tab);
    root.appendChild(panel);
  }

  return root;
}

export function renderSolidIconSvg(
  input: LucideIconNode | string,
  options: {
    size?: number | string;
    ariaLabel?: string;
    registry?: IconRegistry;
  } = {}
): string {
  if (Array.isArray(input)) return iconNodeToSvg(input, options);
  const entry = (options.registry ?? defaultIconRegistry).get(input);
  if (!entry) return "";
  if (entry.kind === "lucide") return iconNodeToSvg(entry.node, options);
  if (entry.kind === "svg") return entry.svg;
  return "";
}
