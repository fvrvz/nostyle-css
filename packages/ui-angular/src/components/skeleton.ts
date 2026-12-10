import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-skeleton",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div aria-hidden="true" class="skeleton" [style.width]="width()" [style.height]="height()"></div>`,
})
export class Skeleton {
  readonly width: InputSignal<string> = input("100%");
  readonly height: InputSignal<string> = input("1rem");
}
