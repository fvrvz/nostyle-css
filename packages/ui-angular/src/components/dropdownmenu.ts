import { ChangeDetectionStrategy, Component, input, output, signal, type InputSignal } from "@angular/core";
import type { MenuItem } from "@nostyle/core/machines/menu";

@Component({
  selector: "ns-dropdown-menu",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-popover-anchor">
      <button type="button" class="btn btn-outline" [attr.aria-expanded]="open()" (click)="toggle()">{{ triggerLabel() }}</button>
      @if (open()) {
        <div role="menu" class="ns-floating-popover ns-menu">
          @for (item of items(); track item.id) {
            <button type="button" role="menuitem" class="ns-menu-item" [disabled]="item.disabled ?? false" (click)="select(item)">
              {{ item.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class DropdownMenu {
  readonly triggerLabel: InputSignal<string> = input("Menu");
  readonly items: InputSignal<MenuItem[]> = input.required<MenuItem[]>();
  readonly selectItem = output<MenuItem>();
  readonly open = signal(false);

  toggle(): void {
    this.open.update((v) => !v);
  }

  select(item: MenuItem): void {
    item.onSelect?.();
    this.selectItem.emit(item);
    this.open.set(false);
  }
}
