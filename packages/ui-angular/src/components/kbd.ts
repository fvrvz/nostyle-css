import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "ns-kbd",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<kbd class="kbd"><ng-content /></kbd>`,
})
export class Kbd {}
