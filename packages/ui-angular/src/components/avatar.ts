import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

@Component({
  selector: "ns-avatar",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="avatar">
      @if (src()) { <img [src]="src()" [alt]="alt()" /> } @else { <span [attr.aria-label]="alt()">{{ fallback() }}</span> }
    </span>
  `,
})
export class Avatar {
  readonly src: InputSignal<string | undefined> = input<string | undefined>(undefined);
  readonly alt: InputSignal<string> = input.required<string>();
  readonly fallback: InputSignal<string> = input.required<string>();
}
