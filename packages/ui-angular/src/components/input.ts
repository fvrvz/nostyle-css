import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-input",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) {
        <label class="text-sm font-medium">{{ label() }}</label>
      }
      <input
        class="input"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        (input)="onInput($event)"
      />
      @if (hint()) {
        <span class="text-xs text-muted">{{ hint() }}</span>
      }
    </div>
  `,
})
export class Input {
  readonly value = model("");
  readonly label = input<string | undefined>(undefined);
  readonly placeholder = input("");
  readonly hint = input<string | undefined>(undefined);
  readonly disabled = input(false);

  onInput(e: Event): void {
    this.value.set((e.target as HTMLInputElement).value);
  }
}
