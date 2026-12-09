import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface ToggleState {
  checked: boolean;
  disabled: boolean;
}

export interface ToggleOptions {
  id?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export interface ToggleController extends SubscribableStore<ToggleState> {
  readonly id: string;
  toggle: () => void;
  setChecked: (checked: boolean) => void;
  setDisabled: (disabled: boolean) => void;
  getSwitchProps: () => {
    id: string;
    role: "switch";
    type: "button";
    "aria-checked": boolean;
    "aria-disabled": boolean | undefined;
    disabled: boolean;
    "data-state": "checked" | "unchecked";
  };
  getCheckboxProps: () => {
    id: string;
    role: "checkbox";
    type: "button";
    "aria-checked": boolean;
    "aria-disabled": boolean | undefined;
    disabled: boolean;
    "data-state": "checked" | "unchecked";
  };
}

function createBinaryControl(options: ToggleOptions = {}): ToggleController {
  const id = options.id ?? createId("ns-control");
  const store = createStore<ToggleState>({
    checked: options.defaultChecked ?? false,
    disabled: options.disabled ?? false
  });

  const setChecked = (checked: boolean): void => {
    const s = store.getState();
    if (s.disabled || s.checked === checked) return;
    store.setState((prev) => ({ ...prev, checked }));
    options.onCheckedChange?.(checked);
  };

  const toggle = (): void => {
    setChecked(!store.getState().checked);
  };

  const setDisabled = (disabled: boolean): void => {
    store.setState((prev) => ({ ...prev, disabled }));
  };

  const baseProps = () => {
    const s = store.getState();
    return {
      id,
      type: "button" as const,
      "aria-checked": s.checked,
      "aria-disabled": s.disabled ? true : undefined,
      disabled: s.disabled,
      "data-state": (s.checked ? "checked" : "unchecked") as
        | "checked"
        | "unchecked"
    };
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    toggle,
    setChecked,
    setDisabled,
    getSwitchProps: () => ({ role: "switch" as const, ...baseProps() }),
    getCheckboxProps: () => ({ role: "checkbox" as const, ...baseProps() })
  };
}

/** Creates a headless accessible Switch controller. */
export const createSwitchController = (options?: ToggleOptions) =>
  createBinaryControl(options);

/** Creates a headless accessible Checkbox controller. */
export const createCheckboxController = (options?: ToggleOptions) =>
  createBinaryControl(options);

export interface RadioGroupState {
  value: string | null;
}

export interface RadioGroupOptions {
  id?: string;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
}

export interface RadioGroupController extends SubscribableStore<RadioGroupState> {
  readonly id: string;
  select: (value: string) => void;
  getGroupProps: () => {
    id: string;
    role: "radiogroup";
  };
  getItemProps: (value: string, disabled?: boolean) => {
    role: "radio";
    type: "button";
    "aria-checked": boolean;
    "aria-disabled": boolean | undefined;
    disabled: boolean;
    "data-state": "checked" | "unchecked";
  };
}

/**
 * Creates a headless accessible RadioGroup controller.
 */
export function createRadioGroupController(
  options: RadioGroupOptions = {}
): RadioGroupController {
  const id = options.id ?? createId("ns-radiogroup");
  const store = createStore<RadioGroupState>({
    value: options.defaultValue ?? null
  });

  const select = (value: string): void => {
    if (store.getState().value === value) return;
    store.setState({ value });
    options.onValueChange?.(value);
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    select,
    getGroupProps: () => ({ id, role: "radiogroup" as const }),
    getItemProps: (value: string, disabled?: boolean) => {
      const checked = store.getState().value === value;
      return {
        role: "radio" as const,
        type: "button" as const,
        "aria-checked": checked,
        "aria-disabled": disabled ? true : undefined,
        disabled: Boolean(disabled),
        "data-state": (checked ? "checked" : "unchecked") as
          | "checked"
          | "unchecked"
      };
    }
  };
}
