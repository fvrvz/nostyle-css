import { createId } from "../a11y/index.js";
import { createDatePickerController, type DatePickerOptions } from "./datepicker.js";
import { createStore, type SubscribableStore } from "./store.js";
import { createTimePickerController, type HourCycle } from "./timepicker.js";

export interface DateTimePickerState {
  open: boolean;
  isoDate: string | null;
  hour: number;
  minute: number;
  hourCycle: HourCycle;
}

export interface DateTimePickerOptions extends DatePickerOptions {
  defaultHour?: number;
  defaultMinute?: number;
  hourCycle?: HourCycle;
  onChange?: (isoDateTime: string) => void;
}

export interface DateTimePickerController extends SubscribableStore<DateTimePickerState> {
  readonly id: string;
  readonly date: ReturnType<typeof createDatePickerController>;
  readonly time: ReturnType<typeof createTimePickerController>;
  open: () => void;
  close: () => void;
  toggle: () => void;
  toIsoDateTime: () => string | null;
  formatDisplay: (localeOverride?: string) => string;
}

/**
 * Creates a combined region-aware DateTimePicker controller.
 */
export function createDateTimePickerController(
  options: DateTimePickerOptions = {}
): DateTimePickerController {
  const id = options.id ?? createId("ns-datetimepicker");
  const date = createDatePickerController({
    defaultValue: options.defaultValue ?? new Date().toISOString().slice(0, 10),
    ...(options.minIso !== undefined ? { minIso: options.minIso } : {}),
    ...(options.maxIso !== undefined ? { maxIso: options.maxIso } : {}),
    ...(options.locale !== undefined ? { locale: options.locale } : {}),
    ...(options.format !== undefined ? { format: options.format } : {}),
  });
  const time = createTimePickerController({
    defaultHour: options.defaultHour ?? 9,
    defaultMinute: options.defaultMinute ?? 0,
    ...(options.locale !== undefined ? { locale: options.locale } : {}),
    ...(options.hourCycle !== undefined ? { hourCycle: options.hourCycle } : {}),
  });

  const store = createStore<DateTimePickerState>({
    open: false,
    isoDate: date.getState().selectedIso,
    hour: time.getState().hour,
    minute: time.getState().minute,
    hourCycle: time.getState().hourCycle,
  });

  const sync = () => {
    const ds = date.getState();
    const ts = time.getState();
    store.setState((s) => ({
      ...s,
      isoDate: ds.selectedIso,
      hour: ts.hour,
      minute: ts.minute,
      hourCycle: ts.hourCycle,
    }));
    if (ds.selectedIso) {
      options.onChange?.(`${ds.selectedIso}T${time.toIsoTime()}`);
    }
  };

  date.subscribe(sync);
  time.subscribe(sync);

  const toIsoDateTime = (): string | null => {
    const iso = store.getState().isoDate;
    return iso ? `${iso}T${time.toIsoTime()}` : null;
  };

  const formatDisplay = (localeOverride?: string): string => {
    const dateStr = date.formatDisplay(localeOverride);
    const timeStr = time.formatDisplay(localeOverride);
    return dateStr ? `${dateStr}, ${timeStr}` : timeStr;
  };

  return {
    id,
    date,
    time,
    getState: store.getState,
    subscribe: store.subscribe,
    open: () => store.setState((s) => ({ ...s, open: true })),
    close: () => store.setState((s) => ({ ...s, open: false })),
    toggle: () => store.setState((s) => ({ ...s, open: !s.open })),
    toIsoDateTime,
    formatDisplay,
  };
}
