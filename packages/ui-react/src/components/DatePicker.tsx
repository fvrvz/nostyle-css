import { useId, useMemo, useSyncExternalStore } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide";
import { createDatePickerController } from "@fayso/ui-core/machines/datepicker";
import { Button } from "./Button.js";
import { Icon, type ReactIconInput } from "./Icon.js";

export interface DatePickerProps {
  label: string;
  value?: string | null;
  defaultValue?: string | null;
  minIso?: string;
  maxIso?: string;
  locale?: string;
  placeholder?: string;
  onValueChange?: (iso: string) => void;
  calendarIcon?: ReactIconInput;
  className?: string;
}

/**
 * Accessible locale-aware DatePicker component backed by @fayso/ui-core.
 */
export function DatePicker({
  label,
  value,
  defaultValue,
  minIso,
  maxIso,
  locale,
  placeholder = "Choose a date",
  onValueChange,
  calendarIcon = Calendar,
  className
}: DatePickerProps) {
  const id = useId();
  const controller = useMemo(
    () =>
      createDatePickerController({
        id,
        ...(defaultValue !== undefined ? { defaultValue } : {}),
        ...(minIso !== undefined ? { minIso } : {}),
        ...(maxIso !== undefined ? { maxIso } : {}),
        ...(onValueChange !== undefined ? { onValueChange } : {})
      }),
    [id]
  );

  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getState,
    controller.getState
  );

  const selected = value !== undefined ? value : state.selectedIso;
  const display = selected
    ? new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(
        new Date(`${selected}T00:00:00Z`)
      )
    : placeholder;

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(state.viewYear, state.viewMonth, 1)));

  const cells = controller.getMonthCells();

  return (
    <div className={`stack stack-sm relative ${className ?? ""}`.trim()}>
      <label htmlFor={`${id}-btn`} className="font-medium text-sm">
        {label}
      </label>
      <button
        id={`${id}-btn`}
        type="button"
        aria-expanded={state.open}
        className="select-trigger"
        onClick={() => controller.toggle()}
      >
        <span className={selected ? "" : "text-muted"}>{display}</span>
        <Icon icon={calendarIcon} size={16} />
      </button>

      {state.open ? (
        <div className="popover p-3" role="dialog" aria-label={`Choose ${label}`}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <Button
              size="icon"
              variant="ghost"
              aria-label="Previous month"
              onClick={() => controller.prevMonth()}
            >
              <Icon icon={ChevronLeft} size={16} />
            </Button>
            <span className="font-semibold text-sm">{monthLabel}</span>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Next month"
              onClick={() => controller.nextMonth()}
            >
              <Icon icon={ChevronRight} size={16} />
            </Button>
          </div>
          <div
            role="grid"
            aria-label={monthLabel}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
              gap: "0.25rem"
            }}
          >
            {cells.map((cell) => {
              const isSelected = selected === cell.iso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.disabled}
                  aria-selected={isSelected}
                  aria-label={cell.iso}
                  className={`btn btn-sm ${
                    isSelected ? "btn-primary" : "btn-ghost"
                  }`}
                  style={{
                    opacity: cell.inCurrentMonth ? 1 : 0.45,
                    padding: "0.35rem"
                  }}
                  onClick={() => {
                    if (value !== undefined) {
                      onValueChange?.(cell.iso);
                      controller.close();
                    } else {
                      controller.selectDate(cell.iso);
                    }
                  }}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
