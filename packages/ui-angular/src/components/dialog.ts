import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

@Component({
  selector: "ns-dialog",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="ns-drawer-backdrop" animate.enter="ns-fade-in" animate.leave="ns-fade-out" (click)="onBackdrop($event)">
        <section class="card ns-card" style="inline-size:min(100% - 2rem, 32rem)" role="dialog" aria-modal="true" animate.enter="ns-pop-in" animate.leave="ns-fade-out">
          <header class="ns-dialog-header">
            <ng-content select="[slot=header]" />
            @if (title()) {
              <h3 class="m-0 text-base font-semibold">{{ title() }}</h3>
            }
            <button type="button" class="ns-icon-btn" aria-label="Close" (click)="open.set(false)">×</button>
          </header>
          <div class="py-4"><ng-content /></div>
          <footer class="flex justify-end gap-2 pt-3 border-t">
            <ng-content select="[slot=footer]" />
          </footer>
        </section>
      </div>
    }
  `,
})
export class Dialog {
  readonly open = model(false);
  readonly title = input("");

  onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.open.set(false);
  }
}
