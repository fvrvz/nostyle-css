import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-progress",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <progress class="progress" [attr.aria-label]="label()" [max]="max()" [value]="value()"></progress>
  `,
})
export class Progress {
  readonly value: InputSignal<number> = input.required<number>();
  readonly max: InputSignal<number> = input(100);
  readonly label: InputSignal<string> = input.required<string>();
}
