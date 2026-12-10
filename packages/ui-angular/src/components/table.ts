import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

export interface AngularTableColumn {
  key: string;
  header: string;
}

@Component({
  selector: "ns-table",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-table-wrap">
      <table class="ns-table">
        <thead>
          <tr>
            @for (col of columns(); track col.key) { <th>{{ col.header }}</th> }
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track $index) {
            <tr>
              @for (col of columns(); track col.key) { <td>{{ row[col.key] ?? '' }}</td> }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class Table {
  readonly columns: InputSignal<AngularTableColumn[]> = input.required<AngularTableColumn[]>();
  readonly rows: InputSignal<Array<Record<string, unknown>>> = input.required<Array<Record<string, unknown>>>();
}
