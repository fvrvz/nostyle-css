import type { Ref } from "react";
import { createSliderController, type SliderOptions } from "@nostyle/core/machines/slider";
import { useEffect, useMemo, useState } from "react";

export interface SliderProps extends Omit<SliderOptions, "onValueChange"> {
  label?: string;
  value?: number;
  onValueChange?: (value: number) => void;
  showValue?: boolean;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * Accessible React 19 Slider component with keyboard support & step snapping.
 */
export function Slider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showValue = true,
  onValueChange,
  className = "",
  ref,
}: SliderProps) {
  const controller = useMemo(
    () => createSliderController({ defaultValue: value ?? defaultValue, min, max, step, disabled }),
    [min, max, step, disabled]
  );
  const [state, setState] = useState(() => controller.getState());

  useEffect(() => controller.subscribe(setState), [controller]);
  useEffect(() => {
    if (value !== undefined) controller.setValue(value);
  }, [value, controller]);

  const current = value ?? state.value;

  return (
    <div className={`ns-slider-field stack stack-sm ${className}`.trim()}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-sm">
          {label && (
            <label htmlFor={controller.id} className="font-medium">
              {label}
            </label>
          )}
          {showValue && <span className="text-muted tabular-nums">{current}</span>}
        </div>
      )}
      <input
        ref={ref}
        id={controller.id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        className="ns-slider-input w-full"
        onChange={(e) => {
          const next = Number(e.currentTarget.value);
          controller.setValue(next);
          onValueChange?.(next);
        }}
      />
    </div>
  );
}
