import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";

@Component({
  selector: "ns-button",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type()"
      [class]="'btn btn-' + variant() + (size() !== 'md' ? ' btn-' + size() : '')"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading()"
      (click)="clicked.emit($event)"
    >
      <ng-content />
    </button>
  `,
})
export class Button {
  readonly variant = input<"primary" | "secondary" | "outline" | "ghost" | "danger">("primary");
  readonly size = input<"sm" | "md" | "lg" | "icon">("md");
  readonly type = input<"button" | "submit" | "reset">("button");
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly clicked = output<MouseEvent>();
}
