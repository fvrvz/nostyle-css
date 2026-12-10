import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export type HourCycle = "12" | "24";

export interface TimePickerState {
  open: boolean;
  hour: number; // 0-23
  minute: number; // 0-59
  hourCycle: HourCycle;
}

export interface TimePickerOptions {
  id?: string;
  defaultHour?: number;
  defaultMinute?: number;
  locale?: string;
  hourCycle?: HourCycle;
  minuteStep?: number;
  onTimeChange?: (value: { hour: number; minute: number; iso: string }) => void;
}

export interface TimePickerController extends SubscribableStore<TimePickerState> {
  readonly id: string;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setTime: (hour: number, minute: number) => void;
  togglePeriod: () => void;
  toIsoTime: () => string;
  formatDisplay: (localeOverride?: string) => string;
}

export function detectRegionHourCycle(locale?: string): HourCycle {
  if (typeof Intl === "undefined") return "12";
  const resolved = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions();
  return resolved.hour12 ? "12" : "24";
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Creates a headless region-aware TimePicker controller with 12h/24h auto-detection and override support.
 */
export function createTimePickerController(
  options: TimePickerOptions = {}
): TimePickerController {
  const id = options.id ?? createId("ns-timepicker");
  const resolvedLocale =
    options.locale ??
    (typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().locale
      : "en-US");
  const defaultCycle = options.hourCycle ?? detectRegionHourCycle(resolvedLocale);

  const store = createStore<TimePickerState>({
    open: false,
    hour: Math.max(0, Math.min(23, options.defaultHour ?? 9)),
    minute: Math.max(0, Math.min(59, options.defaultMinute ?? 0)),
    hourCycle: defaultCycle,
  });

  const toIsoTime = (): string => {
    const s = store.getState();
    return `${pad2(s.hour)}:${pad2(s.minute)}`;
  };

  const setTime = (hour: number, minute: number) => {
    const h = Math.max(0, Math.min(23, Math.floor(hour)));
    const m = Math.max(0, Math.min(59, Math.floor(minute)));
    store.setState((s) => ({ ...s, hour: h, minute: m }));
    options.onTimeChange?.({ hour: h, minute: m, iso: `${pad2(h)}:${pad2(m)}` });
  };

  const togglePeriod = () => {
    const { hour, minute } = store.getState();
    const nextHour = (hour + 12) % 24;
    setTime(nextHour, minute);
  };

  const formatDisplay = (localeOverride?: string): string => {
    const s = store.getState();
    const d = new Date(Date.UTC(2026, 0, 1, s.hour, s.minute, 0));
    return new Intl.DateTimeFormat(localeOverride ?? resolvedLocale, {
      hour: "numeric",
      minute: "2-digit",
      hour12: s.hourCycle === "12",
      timeZone: "UTC",
    }).format(d);
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open: () => store.setState((s) => ({ ...s, open: true })),
    close: () => store.setState((s) => ({ ...s, open: false })),
    toggle: () => store.setState((s) => ({ ...s, open: !s.open })),
    setTime,
    togglePeriod,
    toIsoTime,
    formatDisplay,
  };
}
