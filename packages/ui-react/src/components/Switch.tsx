import { useId, useMemo, useSyncExternalStore } from "react";
import { createSwitchController } from "@nostyle/core/machines/controls";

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
 * Accessible binary Switch control powered by @nostyle/core.
 */
export function Switch({
  id,
  label,
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  className,
}: SwitchProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const controller = useMemo(
    () =>
      createSwitchController({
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
