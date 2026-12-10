import {
  createTimePickerController,
  type TimePickerOptions,
} from "@nostyle/core/machines/timepicker";
import { useEffect, useMemo, useState } from "react";

export interface TimePickerProps extends TimePickerOptions {
  label?: string;
  className?: string;
}

/**
 * Region-aware React 19 TimePicker with 12h/24h auto-detection & override prop.
 */
export function TimePicker({
  label,
  defaultHour = 9,
  defaultMinute = 0,
  locale,
  hourCycle,
  onTimeChange,
  className = "",
}: TimePickerProps) {
  const controller = useMemo(
    () =>
      createTimePickerController({
        defaultHour,
        defaultMinute,
        ...(locale !== undefined ? { locale } : {}),
        ...(hourCycle !== undefined ? { hourCycle } : {}),
        ...(onTimeChange !== undefined ? { onTimeChange } : {}),
      }),
    [defaultHour, defaultMinute, locale, hourCycle]
  );
  const [state, setState] = useState(() => controller.getState());

  useEffect(() => controller.subscribe(setState), [controller]);

  return (
    <div className={`stack stack-sm ${className}`.trim()}>
      {label && (
        <label htmlFor={controller.id} className="text-sm font-medium">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <input
          id={controller.id}
          type="time"
          className="input"
          value={controller.toIsoTime()}
          onChange={(e) => {
            const [h, m] = e.currentTarget.value.split(":").map(Number);
            if (!Number.isNaN(h) && !Number.isNaN(m)) controller.setTime(h!, m!);
          }}
        />
        <span className="text-xs text-muted whitespace-nowrap">
          {controller.formatDisplay()} ({state.hourCycle}h)
        </span>
      </div>
    </div>
  );
}
