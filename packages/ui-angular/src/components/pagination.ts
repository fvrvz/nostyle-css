import { ChangeDetectionStrategy, Component, computed, input, model } from "@angular/core";
import { getPaginationRange } from "@nostyle/core/machines/pagination";

@Component({
  selector: "ns-pagination",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Pagination" class="pagination">
      <button type="button" class="page-item" [disabled]="page() <= 1" (click)="page.set(page() - 1)">‹</button>
      @for (token of tokens(); track $index) {
        @if (token === 'ellipsis') {
          <span class="px-2 text-muted" aria-hidden="true">…</span>
        } @else {
          <button
            type="button"
            class="page-item"
            [attr.aria-current]="token === page() ? 'page' : null"
            (click)="page.set(token)"
          >
            {{ token }}
          </button>
        }
      }
      <button type="button" class="page-item" [disabled]="page() >= totalPages()" (click)="page.set(page() + 1)">›</button>
    </nav>
  `,
})
export class Pagination {
  readonly page = model(1);
  readonly totalPages = input(1);
  readonly maxVisiblePages = input(3);
  readonly tokens = computed(() =>
    getPaginationRange({
      page: this.page(),
      totalPages: this.totalPages(),
      maxVisiblePages: this.maxVisiblePages(),
    })
  );
}
