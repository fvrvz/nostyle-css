import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-slider",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) {
        <div class="flex items-center justify-between text-sm">
          <label class="font-medium">{{ label() }}</label>
          <span class="text-muted tabular-nums">{{ value() }}</span>
        </div>
      }
      <input
        type="range"
        class="ns-slider-input w-full"
        [min]="min()"
        [max]="max()"
        [step]="step()"
        [value]="value()"
        [disabled]="disabled()"
        (input)="onInput($event)"
      />
    </div>
  `,
})
export class Slider {
  readonly value = model(50);
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input(false);

  onInput(e: Event): void {
    this.value.set(Number((e.target as HTMLInputElement).value));
  }
}
