import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "a11y/index": "src/a11y/index.ts",
    "icons/index": "src/icons/index.ts",
    "machines/dialog": "src/machines/dialog.ts",
    "machines/popover": "src/machines/popover.ts",
    "machines/tabs": "src/machines/tabs.ts",
    "machines/accordion": "src/machines/accordion.ts",
    "machines/select": "src/machines/select.ts",
    "machines/controls": "src/machines/controls.ts",
    "machines/toast": "src/machines/toast.ts",
    "machines/command": "src/machines/command.ts",
    "machines/pagination": "src/machines/pagination.ts"
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  target: "es2022"
});
