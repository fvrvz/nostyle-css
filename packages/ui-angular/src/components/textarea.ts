import { ChangeDetectionStrategy, Component, input, model, type InputSignal, type ModelSignal } from "@angular/core";

@Component({
  selector: "ns-textarea",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stack stack-sm">
      @if (label()) { <label class="text-sm font-medium">{{ label() }}</label> }
      <textarea class="textarea" [value]="value()" [placeholder]="placeholder()" (input)="onInput($event)"></textarea>
    </div>
  `,
})
export class Textarea {
  readonly label: InputSignal<string | undefined> = input<string | undefined>(undefined);
  readonly value: ModelSignal<string> = model("");
  readonly placeholder: InputSignal<string> = input("");

  onInput(e: Event): void {
    this.value.set((e.target as HTMLTextAreaElement).value);
  }
}
