import {
  createDateTimePickerController,
  type DateTimePickerOptions,
} from "@nostyle/core/machines/datetimepicker";
import type { HourCycle } from "@nostyle/core/machines/timepicker";
import { useEffect, useMemo, useState } from "react";

export interface DateTimePickerProps extends DateTimePickerOptions {
  label?: string;
  hourCycle?: HourCycle;
  className?: string;
}

/**
 * Region-aware React 19 DateTimePicker combining calendar date & time selection.
 */
export function DateTimePicker({
  label,
  defaultValue,
  defaultHour = 9,
  defaultMinute = 0,
  locale,
  format,
  hourCycle,
  onChange,
  className = "",
}: DateTimePickerProps) {
  const controller = useMemo(
    () =>
      createDateTimePickerController({
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        defaultHour,
        defaultMinute,
        ...(locale !== undefined ? { locale } : {}),
        ...(format !== undefined ? { format } : {}),
        ...(hourCycle !== undefined ? { hourCycle } : {}),
        ...(onChange !== undefined ? { onChange } : {}),
      }),
    [defaultValue, defaultHour, defaultMinute, locale, hourCycle]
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
      <input
        id={controller.id}
        type="datetime-local"
        className="input"
        value={controller.toIsoDateTime() ?? ""}
        onChange={(e) => {
          const [datePart, timePart] = e.currentTarget.value.split("T");
          if (datePart) controller.date.selectDate(datePart);
          if (timePart) {
            const [h, m] = timePart.split(":").map(Number);
            if (!Number.isNaN(h) && !Number.isNaN(m)) controller.time.setTime(h!, m!);
          }
        }}
      />
      <span className="text-xs text-muted" data-iso={state.isoDate ?? ""}>
        {controller.formatDisplay()}
      </span>
    </div>
  );
}
