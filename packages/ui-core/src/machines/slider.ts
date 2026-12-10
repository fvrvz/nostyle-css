import { createId } from "../a11y/index.js";
import { createStore, type SubscribableStore } from "./store.js";

export interface SliderState {
  value: number;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
}

export interface SliderOptions {
  id?: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
}

export interface SliderController extends SubscribableStore<SliderState> {
  readonly id: string;
  setValue: (value: number) => void;
  increment: (multiplier?: number) => void;
  decrement: (multiplier?: number) => void;
  getPercentage: () => number;
  handleKeyDown: (key: string) => boolean;
}

/**
 * Creates an accessible headless Slider controller with keyboard & step snapping.
 */
export function createSliderController(
  options: SliderOptions = {}
): SliderController {
  const id = options.id ?? createId("ns-slider");
  const min = options.min ?? 0;
  const max = options.max ?? 100;
  const step = Math.max(0.0001, options.step ?? 1);

  const clampAndSnap = (raw: number): number => {
    const clamped = Math.max(min, Math.min(max, raw));
    const steps = Math.round((clamped - min) / step);
    return Math.min(max, Number((min + steps * step).toFixed(6)));
  };

  const store = createStore<SliderState>({
    value: clampAndSnap(options.defaultValue ?? min),
    min,
    max,
    step,
    disabled: options.disabled ?? false,
  });

  const setValue = (raw: number) => {
    if (store.getState().disabled) return;
    const next = clampAndSnap(raw);
    if (next === store.getState().value) return;
    store.setState((s) => ({ ...s, value: next }));
    options.onValueChange?.(next);
  };

  const increment = (multiplier = 1) => {
    setValue(store.getState().value + step * multiplier);
  };

  const decrement = (multiplier = 1) => {
    setValue(store.getState().value - step * multiplier);
  };

  const getPercentage = (): number => {
    const s = store.getState();
    if (s.max <= s.min) return 0;
    return ((s.value - s.min) / (s.max - s.min)) * 100;
  };

  const handleKeyDown = (key: string): boolean => {
    switch (key) {
      case "ArrowRight":
      case "ArrowUp":
        increment(1);
        return true;
      case "ArrowLeft":
      case "ArrowDown":
        decrement(1);
        return true;
      case "PageUp":
        increment(10);
        return true;
      case "PageDown":
        decrement(10);
        return true;
      case "Home":
        setValue(min);
        return true;
      case "End":
        setValue(max);
        return true;
      default:
        return false;
    }
  };

  return {
    id,
    getState: store.getState,
    subscribe: store.subscribe,
    setValue,
    increment,
    decrement,
    getPercentage,
    handleKeyDown,
  };
}
