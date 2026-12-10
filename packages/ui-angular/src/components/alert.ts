import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
  selector: "ns-alert",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="alert" [attr.data-variant]="variant()" [attr.role]="variant() === 'danger' ? 'alert' : 'status'">
      <div class="ns-alert-body">
        <ng-content select="[slot=header]" />
        @if (title()) {
          <div class="font-semibold text-sm">{{ title() }}</div>
        }
        <ng-content />
        <div class="mt-2 flex gap-2"><ng-content select="[slot=actions]" /></div>
      </div>
    </div>
  `,
})
export class Alert {
  readonly variant = input<"info" | "success" | "warning" | "danger">("info");
  readonly title = input("");
}
