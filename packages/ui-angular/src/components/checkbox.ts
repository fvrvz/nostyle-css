import { ChangeDetectionStrategy, Component, input, model, type InputSignal, type ModelSignal } from "@angular/core";

@Component({
  selector: "ns-checkbox",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-control-row">
      <button
        type="button"
        role="checkbox"
        class="checkbox"
        [attr.aria-checked]="checked()"
        [attr.data-state]="checked() ? 'checked' : 'unchecked'"
        [disabled]="disabled()"
        (click)="toggle()"
      >
        @if (checked()) { <span>✓</span> }
      </button>
      @if (label()) { <span class="text-sm">{{ label() }}</span> }
    </div>
  `,
})
export class Checkbox {
  readonly checked: ModelSignal<boolean> = model(false);
  readonly label: InputSignal<string | undefined> = input<string | undefined>(undefined);
  readonly disabled: InputSignal<boolean> = input(false);

  toggle(): void {
    if (!this.disabled()) this.checked.update((v) => !v);
  }
}
