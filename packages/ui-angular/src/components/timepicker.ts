import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-timepicker",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) {
        <label class="text-sm font-medium">{{ label() }}</label>
      }
      <input type="time" class="input" [value]="value()" (change)="onChange($event)" />
    </div>
  `,
})
export class TimePicker {
  readonly value = model("09:00");
  readonly label = input<string | undefined>(undefined);
  readonly hourCycle = input<"12" | "24" | undefined>(undefined);

  onChange(e: Event): void {
    this.value.set((e.target as HTMLInputElement).value);
  }
}
