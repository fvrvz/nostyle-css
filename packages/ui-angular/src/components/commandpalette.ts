import { ChangeDetectionStrategy, Component, computed, input, output, signal, type InputSignal } from "@angular/core";
import type { CommandItem } from "@nostyle/core/machines/command";

@Component({
  selector: "ns-command-palette",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="command">
      <input type="search" class="command-input" [placeholder]="placeholder()" [value]="query()" (input)="onSearch($event)" />
      <div role="listbox" class="command-list">
        @for (item of filtered(); track item.id) {
          <button type="button" class="command-item" style="width:100%;border:0;background:transparent" (click)="choose(item)">{{ item.label }}</button>
        }
      </div>
    </div>
  `,
})
export class CommandPalette {
  readonly items: InputSignal<CommandItem[]> = input.required<CommandItem[]>();
  readonly placeholder: InputSignal<string> = input("Type a command...");
  readonly selectItem = output<CommandItem>();
  readonly query = signal("");
  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q ? this.items().filter((i) => i.label.toLowerCase().includes(q)) : this.items();
  });

  onSearch(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
  }

  choose(item: CommandItem): void {
    item.onSelect?.();
    this.selectItem.emit(item);
  }
}
