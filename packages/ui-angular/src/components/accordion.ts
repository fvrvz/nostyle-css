import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
  selector: "ns-accordion",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-accordion">
      @for (item of items(); track item.value) {
        <details class="ns-accordion-item" [attr.open]="item.open ? '' : null">
          <summary class="ns-accordion-trigger">{{ item.title }}</summary>
          <div class="ns-accordion-panel">{{ item.content }}</div>
        </details>
      }
    </div>
  `,
})
export class Accordion {
  readonly items = input<Array<{ value: string; title: string; content: string; open?: boolean }>>([]);
}
