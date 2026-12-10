import { ChangeDetectionStrategy, Component, input, model, type InputSignal, type ModelSignal } from "@angular/core";

export interface AngularRadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: "ns-radiogroup",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="stack stack-sm" style="border:0;padding:0;margin:0">
      <legend class="font-medium text-sm mb-2">{{ legend() }}</legend>
      @for (opt of options(); track opt.value) {
        <div class="ns-control-row">
          <button
            type="button"
            role="radio"
            class="radio"
            [attr.aria-checked]="value() === opt.value"
            [attr.data-state]="value() === opt.value ? 'checked' : 'unchecked'"
            [disabled]="opt.disabled ?? false"
            (click)="select(opt.value, opt.disabled)"
          ></button>
          <span class="text-sm">{{ opt.label }}</span>
        </div>
      }
    </fieldset>
  `,
})
export class RadioGroup {
  readonly legend: InputSignal<string> = input.required<string>();
  readonly options: InputSignal<AngularRadioOption[]> = input.required<AngularRadioOption[]>();
  readonly value: ModelSignal<string> = model("");

  select(val: string, disabled?: boolean): void {
    if (!disabled) this.value.set(val);
  }
}
