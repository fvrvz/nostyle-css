import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface CalendarCell {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
  disabled: boolean;
}

export interface DatePickerState {
  open: boolean;
  selectedIso: string | null;
  viewYear: number;
  viewMonth: number; // 0-11
}

export interface DatePickerOptions {
  id?: string;
  defaultValue?: string | null;
  minIso?: string;
  maxIso?: string;
  /** BCP 47 locale tag (defaults to user's browser/system locale). */
  locale?: string;
  /** Override date formatting with Intl options or a custom formatter function. */
  format?: Intl.DateTimeFormatOptions | ((iso: string, locale: string) => string);
  onValueChange?: (iso: string) => void;
}

export interface DatePickerController extends SubscribableStore<DatePickerState> {
  readonly id: string;
  open: () => void;
  close: () => void;
  toggle: () => void;
  selectDate: (iso: string) => void;
  prevMonth: () => void;
  nextMonth: () => void;
  getMonthCells: () => CalendarCell[];
  formatDisplay: (locale?: string) => string;
}

function toIsoDate(year: number, monthZeroBased: number, day: number): string {
  const d = new Date(Date.UTC(year, monthZeroBased, day));
  return d.toISOString().slice(0, 10);
}

/**
 * Creates a headless locale-aware DatePicker controller with month grid generation & min/max bounds.
 */
export function createDatePickerController(
  options: DatePickerOptions = {}
): DatePickerController {
  const id = options.id ?? createId("ns-datepicker");
  const initialDate = options.defaultValue
    ? new Date(`${options.defaultValue}T00:00:00Z`)
    : new Date();

  const store = createStore<DatePickerState>({
    open: false,
    selectedIso: options.defaultValue ?? null,
    viewYear: initialDate.getUTCFullYear(),
    viewMonth: initialDate.getUTCMonth()
  });

  const isOutOfBounds = (iso: string): boolean => {
    if (options.minIso && iso < options.minIso) return true;
    if (options.maxIso && iso > options.maxIso) return true;
    return false;
  };

  const selectDate = (iso: string) => {
    if (isOutOfBounds(iso)) return;
    const d = new Date(`${iso}T00:00:00Z`);
    store.setState({
      open: false,
      selectedIso: iso,
      viewYear: d.getUTCFullYear(),
      viewMonth: d.getUTCMonth()
    });
    options.onValueChange?.(iso);
  };

  const prevMonth = () => {
    store.setState((s) => {
      const m = s.viewMonth - 1;
      return m < 0
        ? { ...s, viewYear: s.viewYear - 1, viewMonth: 11 }
        : { ...s, viewMonth: m };
    });
  };

  const nextMonth = () => {
    store.setState((s) => {
      const m = s.viewMonth + 1;
      return m > 11
        ? { ...s, viewYear: s.viewYear + 1, viewMonth: 0 }
        : { ...s, viewMonth: m };
    });
  };

  const getMonthCells = (): CalendarCell[] => {
    const { viewYear, viewMonth } = store.getState();
    const firstWeekday = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const daysInPrev = new Date(Date.UTC(viewYear, viewMonth, 0)).getUTCDate();

    const cells: CalendarCell[] = [];
    for (let i = firstWeekday - 1; i >= 0; i -= 1) {
      const day = daysInPrev - i;
      const iso = toIsoDate(viewYear, viewMonth - 1, day);
      cells.push({ iso, day, inCurrentMonth: false, disabled: isOutOfBounds(iso) });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = toIsoDate(viewYear, viewMonth, day);
      cells.push({ iso, day, inCurrentMonth: true, disabled: isOutOfBounds(iso) });
    }
    while (cells.length % 7 !== 0) {
      const nextDay = cells.length - (firstWeekday + daysInMonth) + 1;
      const iso = toIsoDate(viewYear, viewMonth + 1, nextDay);
      cells.push({ iso, day: nextDay, inCurrentMonth: false, disabled: isOutOfBounds(iso) });
    }
    return cells;
  };

  const resolvedLocale =
    options.locale ??
    (typeof Intl !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().locale
      : "en-US");

  const formatDisplay = (localeOverride?: string): string => {
    const iso = store.getState().selectedIso;
    if (!iso) return "";
    const activeLocale = localeOverride ?? resolvedLocale;
    if (typeof options.format === "function") {
      return options.format(iso, activeLocale);
    }
    const fmtOpts: Intl.DateTimeFormatOptions = options.format ?? {
      dateStyle: "medium",
    };
    return new Intl.DateTimeFormat(activeLocale, {
      ...fmtOpts,
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    open: () => store.setState((s) => ({ ...s, open: true })),
    close: () => store.setState((s) => ({ ...s, open: false })),
    toggle: () => store.setState((s) => ({ ...s, open: !s.open })),
    selectDate,
    prevMonth,
    nextMonth,
    getMonthCells,
    formatDisplay
  };
}
