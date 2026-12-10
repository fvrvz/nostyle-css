import { Show, type JSX } from "solid-js";
import { createSliderController } from "@nostyle/core/machines/slider";
import { useCoreSignal } from "../services.js";

export function Slider(props: {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  onValueChange?: (v: number) => void;
}): JSX.Element {
  const ctrl = createSliderController({
    ...(props.min !== undefined ? { min: props.min } : {}),
    ...(props.max !== undefined ? { max: props.max } : {}),
    ...(props.step !== undefined ? { step: props.step } : {}),
    ...(props.defaultValue !== undefined ? { defaultValue: props.defaultValue } : {}),
    ...(props.onValueChange !== undefined ? { onValueChange: props.onValueChange } : {}),
  });
  const state = useCoreSignal(ctrl);

  return (
    <div class="stack stack-sm">
      <Show when={props.label}>
        <label for={ctrl.id} class="text-sm font-medium">
          {props.label}
        </label>
      </Show>
      <input
        id={ctrl.id}
        type="range"
        class="ns-slider-input w-full"
        min={String(state().min)}
        max={String(state().max)}
        step={String(state().step)}
        value={String(state().value)}
        onInput={(e) => ctrl.setValue(Number(e.currentTarget.value))}
      />
    </div>
  );
}
