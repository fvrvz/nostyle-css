import { ChangeDetectionStrategy, Component, computed, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-progress",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="progressbar" class="progress" [attr.aria-label]="label()" [attr.aria-valuenow]="value()" aria-valuemin="0" [attr.aria-valuemax]="max()">
      <div class="progress-bar" [style.inlineSize]="pct()"></div>
    </div>
  `,
})
export class Progress {
  readonly value: InputSignal<number> = input.required<number>();
  readonly max: InputSignal<number> = input(100);
  readonly label: InputSignal<string> = input.required<string>();
  readonly pct = computed(() => `${Math.max(0, Math.min(100, (this.value() / this.max()) * 100))}%`);
}
