import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "ns-card",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="card ns-card"><ng-content /></div>`,
})
export class Card {}
