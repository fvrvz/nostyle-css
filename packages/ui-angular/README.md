# @nostyle/angular

> Tree-shakeable **Angular 22+** components, services (`ThemeService`, `IconService`, `ToastService`), and headless bindings (`attachNsDialog`, `createNsTabs`) powered by `@nostyle/core` and `@fayso/nostyle-css`.

[![npm](https://img.shields.io/npm/v/@nostyle/angular)](https://www.npmjs.com/package/@nostyle/angular)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/angular @fayso/nostyle-css lucide
# or
npm install @nostyle/angular @fayso/nostyle-css lucide
```

## Quick Start

```ts
import { Component, ElementRef, inject, ViewChild } from "@angular/core";
import { ThemeService, attachNsDialog } from "@nostyle/angular";

@Component({
  selector: "app-root",
  template: `
    <button class="btn btn-primary" (click)="dialog.open()">Open Dialog</button>
    <dialog #dlg class="dialog"><p>Hello from Angular</p></dialog>
  `,
})
export class AppComponent {
  theme = inject(ThemeService);
  dialog!: ReturnType<typeof attachNsDialog>;

  @ViewChild("dlg", { static: true })
  set dlgRef(el: ElementRef<HTMLDialogElement>) {
    this.dialog = attachNsDialog(el.nativeElement);
  }
}
```

Configure services with functional providers in your application config:

```ts
import { ApplicationConfig } from "@angular/core";
import { Check } from "lucide";
import {
  provideIconService,
  provideThemeService,
  provideToastService,
} from "@nostyle/angular";

export const appConfig: ApplicationConfig = {
  providers: [
    ...provideThemeService({ defaultMode: "dark" }),
    ...provideIconService({ check: Check }),
    ...provideToastService(4500),
  ],
};
```

## Components

The root export and `@nostyle/angular/components` provide `Icon`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `RadioGroup`, `Select`, `Slider`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Tabs`, `Accordion`, `Alert`, `Toast`, `DatePicker`, `TimePicker`, `DateTimePicker`, `Pagination`, `Card`, `Badge`, `Skeleton`, `Spinner`, `Progress`, `Avatar`, `Breadcrumb`, `Kbd`, `CommandPalette`, `Table`, `DataTable`, and `DropdownMenu`.

## Timing Helpers

`@nostyle/angular` exports `debouncedSignal`, `throttledSignal`, `debouncedCallback`, and `throttledCallback`. Callback helpers register cancellation with `DestroyRef` when called inside an injection context.

```ts
import { Component, signal } from "@angular/core";
import { debouncedSignal } from "@nostyle/angular";

@Component({ selector: "app-search", template: "" })
export class SearchComponent {
  readonly query = signal("");
  readonly debouncedQuery = debouncedSignal(this.query, 300);
}
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
