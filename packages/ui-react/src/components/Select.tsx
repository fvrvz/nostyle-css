import { useId, useMemo, useSyncExternalStore } from "react";
import { Check, ChevronDown } from "lucide";
import {
  createSelectController,
  type SelectOption
} from "@fayso/ui-core/machines/select";
import { Icon, type ReactIconInput } from "./Icon.js";

export type { SelectOption };

export interface SelectProps<TValue extends string = string> {
  label?: string;
  options: SelectOption<TValue>[];
  value?: TValue | null;
  defaultValue?: TValue | null;
  placeholder?: string;
  onValueChange?: (value: TValue) => void;
  chevronIcon?: ReactIconInput;
  checkIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible Select / Combobox component backed by @fayso/ui-core.
 */
export function Select<TValue extends string = string>({
  label,
  options,
  value,
  defaultValue,
  placeholder = "Select an option",
  onValueChange,
  chevronIcon = ChevronDown,
  checkIcon = Check,
  className
}: SelectProps<TValue>) {
  const id = useId();
  const controller = useMemo(
    () =>
      createSelectController<TValue>({
        id,
        options,
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        ...(onValueChange !== undefined ? { onValueChange } : {})
      }),
    [id, options]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const selectedValue = value !== undefined ? value : state.value;
  const selectedOption = options.find((o) => o.value === selectedValue);
  const triggerProps = controller.getTriggerProps();

  return (
    <div className={`stack stack-sm relative ${className ?? ""}`.trim()}>
      {label ? (
        <label htmlFor={triggerProps.id} className="font-medium text-sm">
          {label}
        </label>
      ) : null}
      <button
        type="button"
        {...triggerProps}
        className="select-trigger"
        onClick={() => controller.toggle()}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", "Escape", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            controller.handleKeyDown(e.key);
          }
        }}
      >
        <span className={selectedOption ? "" : "text-muted"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <Icon icon={chevronIcon} size={16} />
      </button>

      {state.open ? (
        <div {...controller.getListboxProps()} className="select-content">
          {options.map((opt, idx) => {
            const optProps = controller.getOptionProps(opt, idx);
            const isSelected = selectedValue === opt.value;
            return (
              <div
                key={opt.value}
                {...optProps}
                aria-selected={isSelected}
                className="select-item"
                onMouseEnter={() => controller.highlight(idx)}
                onClick={() => {
                  if (opt.disabled) return;
                  if (value !== undefined) {
                    onValueChange?.(opt.value);
                    controller.close();
                  } else {
                    controller.select(opt.value);
                  }
                }}
              >
                <span>{opt.label}</span>
                {isSelected ? <Icon icon={checkIcon} size={15} /> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
