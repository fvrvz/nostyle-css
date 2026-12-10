import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";
import type { TabItem } from "@nostyle/core/machines/tabs";

@Component({
  selector: "ns-tabs",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack">
      <div class="tab-list" role="tablist">
        @for (item of items(); track item.value) {
          <button
            type="button"
            role="tab"
            class="tab"
            [attr.aria-selected]="value() === item.value"
            (click)="value.set(item.value)"
          >
            {{ item.label }}
          </button>
        }
      </div>
      @for (item of items(); track item.value) {
        <div role="tabpanel" [hidden]="value() !== item.value">{{ item.content }}</div>
      }
    </div>
  `,
})
export class Tabs {
  readonly items = input<Array<TabItem & { label: string; content: string }>>([]);
  readonly value = model("");
}
