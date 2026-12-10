import { ChangeDetectionStrategy, Component, input, type InputSignal } from "@angular/core";

export interface AngularBreadcrumbItem {
  label: string;
  href?: string;
}

@Component({
  selector: "ns-breadcrumb",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb" class="breadcrumb">
      <ol style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;list-style:none;margin:0;padding:0">
        @for (item of items(); track item.label; let last = $last) {
          <li class="ns-control-row">
            @if (item.href && !last) { <a [href]="item.href">{{ item.label }}</a> } @else { <span [attr.aria-current]="last ? 'page' : null">{{ item.label }}</span> }
            @if (!last) { <span aria-hidden="true">/</span> }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumb {
  readonly items: InputSignal<AngularBreadcrumbItem[]> = input.required<AngularBreadcrumbItem[]>();
}
