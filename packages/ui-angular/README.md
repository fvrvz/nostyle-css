# @nostyle/angular

> Tree-shakeable **Angular 17+** services (`NsThemeService`, `NsIconService`, `NsToastService`) and headless bindings (`attachNsDialog`, `createNsTabs`) powered by `@nostyle/core` and `@fayso/nostyle-css`.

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
import { Component, ElementRef, ViewChild } from "@angular/core";
import { NsThemeService, attachNsDialog } from "@nostyle/angular";

@Component({
  selector: "app-root",
  template: `
    <button class="btn btn-primary" (click)="dialog.open()">Open Dialog</button>
    <dialog #dlg class="dialog"><p>Hello from Angular</p></dialog>
  `,
})
export class AppComponent {
  theme = new NsThemeService();
  dialog!: ReturnType<typeof attachNsDialog>;

  @ViewChild("dlg", { static: true })
  set dlgRef(el: ElementRef<HTMLDialogElement>) {
    this.dialog = attachNsDialog(el.nativeElement);
  }
}
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
