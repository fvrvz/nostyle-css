import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";
import type { SelectOption } from "@nostyle/core/machines/select";

@Component({
  selector: "ns-select",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) {
        <label class="text-sm font-medium">{{ label() }}</label>
      }
      <select class="select" [disabled]="disabled()" (change)="onChange($event)">
        @for (opt of options(); track opt.value) {
          <option [value]="opt.value" [selected]="opt.value === value()" [disabled]="opt.disabled">
            {{ opt.label }}
          </option>
        }
      </select>
    </div>
  `,
})
export class Select {
  readonly value = model("");
  readonly label = input<string | undefined>(undefined);
  readonly options = input<SelectOption[]>([]);
  readonly disabled = input(false);

  onChange(e: Event): void {
    this.value.set((e.target as HTMLSelectElement).value);
  }
}
