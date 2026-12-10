import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import type { TooltipPosition } from "@nostyle/core/machines/tooltip";

@Component({
  selector: "ns-tooltip",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="ns-tooltip-anchor" (mouseenter)="visible = true" (mouseleave)="visible = false">
      <ng-content />
      <span
        role="tooltip"
        class="ns-floating-tooltip"
        [attr.data-position]="position()"
        [attr.data-arrow]="arrow() ? 'true' : 'false'"
        [class.is-visible]="visible"
      >
        {{ content() }}
      </span>
    </span>
  `,
})
export class Tooltip {
  readonly content = input.required<string>();
  readonly position = input<TooltipPosition>("top");
  readonly arrow = input(true);
  visible = false;
}
