import { ChangeDetectionStrategy, Component, computed, input, signal, type InputSignal } from "@angular/core";

export interface AngularDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

@Component({
  selector: "ns-datatable",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      <input type="search" class="input" placeholder="Search..." [value]="search()" (input)="onSearch($event)" />
      <div class="ns-table-wrap">
        <table class="ns-table">
          <thead>
            <tr>
              @for (col of columns(); track col.key) { <th>{{ col.label }}</th> }
            </tr>
          </thead>
          <tbody>
            @for (row of filteredRows(); track $index) {
              <tr>
                @for (col of columns(); track col.key) { <td>{{ row[col.key] ?? '' }}</td> }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class DataTable {
  readonly columns: InputSignal<AngularDataTableColumn[]> = input.required<AngularDataTableColumn[]>();
  readonly rows: InputSignal<Array<Record<string, unknown>>> = input.required<Array<Record<string, unknown>>>();
  readonly search = signal("");
  readonly filteredRows = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.rows();
    return this.rows().filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q)));
  });

  private searchTimer: ReturnType<typeof setTimeout> | undefined;

  onSearch(e: Event): void {
    const val = (e.target as HTMLInputElement).value;
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.search.set(val), 250);
  }
}
