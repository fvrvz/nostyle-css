import { ChangeDetectionStrategy, Component, input, signal } from "@angular/core";

@Component({
  selector: "ns-popover",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ns-popover-anchor">
      <button type="button" class="btn btn-outline" (click)="open.set(!open())">
        {{ triggerLabel() }}
      </button>
      @if (open()) {
        <div class="ns-floating-popover card p-4 shadow-lg" role="dialog" animate.enter="ns-pop-in" animate.leave="ns-fade-out">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class Popover {
  readonly triggerLabel = input("Toggle Popover");
  readonly open = signal(false);
}
