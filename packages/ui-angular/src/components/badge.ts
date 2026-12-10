import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-badge",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [class]="'badge badge-' + variant()"><ng-content /></span>`,
})
export class Badge {
  readonly variant: InputSignal<"primary" | "success" | "warning" | "danger" | "neutral"> = input<"primary" | "success" | "warning" | "danger" | "neutral">("primary");
}
