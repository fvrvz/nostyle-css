import { useId, useMemo, useSyncExternalStore } from "react";
import { Check } from "lucide";
import { createCheckboxController } from "@nostyle/core/machines/controls";
import { Icon, type ReactIconInput } from "./Icon.js";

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
  className,
}: CheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const controller = useMemo(
    () =>
      createCheckboxController({
        id: controlId,
        ...(defaultChecked !== undefined ? { defaultChecked } : {}),
        ...(disabled !== undefined ? { disabled } : {}),
        ...(onCheckedChange !== undefined ? { onCheckedChange } : {}),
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
