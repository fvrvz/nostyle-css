import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-switch",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="inline-flex items-center gap-2.5 cursor-pointer">
      <button
        type="button"
        role="switch"
        class="switch"
        [attr.aria-checked]="checked()"
        [disabled]="disabled()"
        (click)="!disabled() && checked.set(!checked())"
      >
        <span class="switch-thumb"></span>
      </button>
      @if (label()) {
        <span class="text-sm">{{ label() }}</span>
      }
    </label>
  `,
})
export class Switch {
  readonly checked = model(false);
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input(false);
}
