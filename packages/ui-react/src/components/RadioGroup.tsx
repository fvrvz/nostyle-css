import { useId, useMemo, useSyncExternalStore } from "react";
import { createRadioGroupController } from "@nostyle/core/machines/controls";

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
  className,
}: RadioGroupProps) {
  const id = useId();
  const controller = useMemo(
    () =>
      createRadioGroupController({
        id,
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        ...(onValueChange !== undefined ? { onValueChange } : {}),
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
          <div key={opt.value} className="ns-control-row">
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
                    background: "currentColor",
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
