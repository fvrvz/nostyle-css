import { ChangeDetectionStrategy, Component, computed, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-spinner",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span role="status" [attr.aria-label]="label()" [class]="classes()">
      @if (variant() === 'ring') {
        <span class="ns-spinner-ring" aria-hidden="true"></span>
      } @else if (variant() === 'dots') {
        <span class="ns-spinner-dots" aria-hidden="true"><span></span><span></span><span></span></span>
      } @else {
        <span class="ns-spinner-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      }
    </span>
  `,
})
export class Spinner {
  readonly size: InputSignal<"sm" | "md" | "lg"> = input<"sm" | "md" | "lg">("md");
  readonly variant: InputSignal<"ring" | "dots" | "bars"> = input<"ring" | "dots" | "bars">("ring");
  readonly color: InputSignal<"current" | "primary" | "muted" | "success" | "warning" | "danger"> = input<
    "current" | "primary" | "muted" | "success" | "warning" | "danger"
  >("current");
  readonly label: InputSignal<string> = input("Loading");
  readonly classes = computed(() => `ns-spinner ns-spinner-${this.size()} ns-spinner-${this.color()}`);
}
