import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";
import type { DrawerSide } from "@nostyle/core/machines/drawer";

@Component({
  selector: "ns-drawer",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="ns-drawer-backdrop" animate.enter="ns-fade-in" animate.leave="ns-fade-out" (click)="onBackdrop($event)">
        <aside [class]="'ns-drawer-panel ns-drawer-' + side()" role="dialog" aria-modal="true" animate.enter="ns-pop-in" animate.leave="ns-fade-out">
          <header class="flex items-center justify-between px-6 py-4 border-b">
            <ng-content select="[slot=header]" />
            @if (title()) {
              <h3 class="m-0 text-base font-semibold">{{ title() }}</h3>
            }
            <button type="button" class="ns-icon-btn" aria-label="Close drawer" (click)="open.set(false)">×</button>
          </header>
          <div class="p-6 flex-1 overflow-y-auto"><ng-content /></div>
          <footer class="flex justify-end gap-2 px-6 py-4 border-t">
            <ng-content select="[slot=footer]" />
          </footer>
        </aside>
      </div>
    }
  `,
})
export class Drawer {
  readonly open = model(false);
  readonly side = input<DrawerSide>("right");
  readonly title = input("");

  onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.open.set(false);
  }
}
