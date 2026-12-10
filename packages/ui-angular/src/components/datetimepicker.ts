import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-datetimepicker",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) {
        <label class="text-sm font-medium">{{ label() }}</label>
      }
      <input type="datetime-local" class="input" [value]="value()" (change)="onChange($event)" />
    </div>
  `,
})
export class DateTimePicker {
  readonly value = model("");
  readonly label = input<string | undefined>(undefined);
  readonly locale = input<string | undefined>(undefined);

  onChange(e: Event): void {
    this.value.set((e.target as HTMLInputElement).value);
  }
}
