import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
  selector: "ns-toast",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-toast-item" [attr.data-variant]="variant()" role="status">
      <div class="flex-1 min-w-0">
        @if (title()) {
          <div class="text-sm font-semibold">{{ title() }}</div>
        }
        <ng-content />
      </div>
    </div>
  `,
})
export class Toast {
  readonly variant = input<"info" | "success" | "warning" | "danger">("info");
  readonly title = input("");
}
