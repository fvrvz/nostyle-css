# @nostyle/solid

> Fine-grained **SolidJS** signals (`useCoreSignal`, `useTheme`) and UIKit components powered by `@nostyle/core` and `@fayso/nostyle-css`.

[![npm](https://img.shields.io/npm/v/@nostyle/solid)](https://www.npmjs.com/package/@nostyle/solid)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE)

[Documentation](https://nostylecss.byfaraaz.com/docs/uikit-overview) · [Components](https://nostylecss.byfaraaz.com/docs/uikit-components) · [GitHub](https://github.com/fvrvz/nostyle-css)

---

## Installation

```bash
pnpm add @nostyle/solid @fayso/nostyle-css
# or
npm install @nostyle/solid @fayso/nostyle-css
```

## Quick Start

```tsx
import "@fayso/nostyle-css";
import { NsButton, NsSwitch, useTheme } from "@nostyle/solid";

export function App() {
  const { mode, setMode } = useTheme();

  return (
    <div>
      <NsButton variant="primary" onClick={() => setMode(mode() === "dark" ? "light" : "dark")}>
        Toggle Theme
      </NsButton>
      <NsSwitch label="Enable alerts" />
    </div>
  );
}
```

## License

[MIT](https://github.com/fvrvz/nostyle-css/blob/master/LICENSE) © [Faraaz Khan](https://github.com/fvrvz)
