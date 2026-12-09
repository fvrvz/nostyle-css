import { useId, useMemo, useSyncExternalStore } from "react";
import { Check } from "lucide";
import {
  createCheckboxController,
  createRadioGroupController,
  createSwitchController
} from "@fayso/ui-core/machines/controls";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface SwitchProps {
  id?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

/**
 * Accessible binary Switch control powered by @fayso/ui-core.
 */
export function Switch({
  id,
  label,
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  className
}: SwitchProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const controller = useMemo(
    () =>
      createSwitchController({
        id: controlId,
        ...(defaultChecked !== undefined ? { defaultChecked } : {}),
        ...(disabled !== undefined ? { disabled } : {}),
        ...(onCheckedChange !== undefined ? { onCheckedChange } : {})
      }),
    [controlId]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const isChecked = checked ?? state.checked;
  const props = controller.getSwitchProps();

  const handleClick = () => {
    if (disabled) return;
    if (checked !== undefined) {
      onCheckedChange?.(!checked);
    } else {
      controller.toggle();
    }
  };

  return (
    <div className={`cluster ${className ?? ""}`.trim()}>
      <button
        {...props}
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        disabled={disabled}
        className="switch"
        onClick={handleClick}
      >
        <span className="switch-thumb" />
      </button>
      {label ? (
        <label htmlFor={controlId} className="text-sm cursor-pointer">
          {label}
        </label>
      ) : null}
    </div>
  );
}

export interface CheckboxProps {
  id?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  checkIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible Checkbox control with Lucide Check icon (overridable via checkIcon).
 */
export function Checkbox({
  id,
  label,
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  checkIcon = Check,
  className
}: CheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const controller = useMemo(
    () =>
      createCheckboxController({
        id: controlId,
        ...(defaultChecked !== undefined ? { defaultChecked } : {}),
        ...(disabled !== undefined ? { disabled } : {}),
        ...(onCheckedChange !== undefined ? { onCheckedChange } : {})
      }),
    [controlId]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const isChecked = checked ?? state.checked;
  const props = controller.getCheckboxProps();

  const handleClick = () => {
    if (disabled) return;
    if (checked !== undefined) {
      onCheckedChange?.(!checked);
    } else {
      controller.toggle();
    }
  };

  return (
    <div className={`cluster ${className ?? ""}`.trim()}>
      <button
        {...props}
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        disabled={disabled}
        className="checkbox"
        onClick={handleClick}
      >
        {isChecked ? <Icon icon={checkIcon} size={13} strokeWidth={3} /> : null}
      </button>
      {label ? (
        <label htmlFor={controlId} className="text-sm cursor-pointer">
          {label}
        </label>
      ) : null}
    </div>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  legend: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/**
 * Accessible RadioGroup wrapped in semantic <fieldset> + <legend> (MWG forms guideline).
 */
export function RadioGroup({
  legend,
  options,
  value,
  defaultValue,
  onValueChange,
  className
}: RadioGroupProps) {
  const id = useId();
  const controller = useMemo(
    () =>
      createRadioGroupController({
        id,
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        ...(onValueChange !== undefined ? { onValueChange } : {})
      }),
    [id]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const currentValue = value ?? state.value;

  return (
    <fieldset
      {...controller.getGroupProps()}
      className={`stack stack-sm ${className ?? ""}`.trim()}
      style={{ border: 0, padding: 0, margin: 0 }}
    >
      <legend className="font-medium text-sm mb-2">{legend}</legend>
      {options.map((opt) => {
        const itemId = `${id}-${opt.value}`;
        const checked = currentValue === opt.value;
        return (
          <div key={opt.value} className="cluster">
            <button
              id={itemId}
              {...controller.getItemProps(opt.value, opt.disabled)}
              aria-checked={checked}
              data-state={checked ? "checked" : "unchecked"}
              className="radio"
              onClick={() => {
                if (opt.disabled) return;
                if (value !== undefined) onValueChange?.(opt.value);
                else controller.select(opt.value);
              }}
            >
              {checked ? (
                <span
                  style={{
                    width: "0.5rem",
                    height: "0.5rem",
                    borderRadius: "9999px",
                    background: "currentColor"
                  }}
                />
              ) : null}
            </button>
            <label htmlFor={itemId} className="text-sm cursor-pointer">
              {opt.label}
            </label>
          </div>
        );
      })}
    </fieldset>
  );
}
