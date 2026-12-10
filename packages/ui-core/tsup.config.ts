import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "a11y/index": "src/a11y/index.ts",
    "icons/index": "src/icons/index.ts",
    "theme/index": "src/theme/index.ts",
    "timing/index": "src/timing/index.ts",
    "machines/dialog": "src/machines/dialog.ts",
    "machines/popover": "src/machines/popover.ts",
    "machines/tabs": "src/machines/tabs.ts",
    "machines/accordion": "src/machines/accordion.ts",
    "machines/select": "src/machines/select.ts",
    "machines/controls": "src/machines/controls.ts",
    "machines/toast": "src/machines/toast.ts",
    "machines/command": "src/machines/command.ts",
    "machines/pagination": "src/machines/pagination.ts",
    "machines/drawer": "src/machines/drawer.ts",
    "machines/menu": "src/machines/menu.ts",
    "machines/datepicker": "src/machines/datepicker.ts",
    "machines/timepicker": "src/machines/timepicker.ts",
    "machines/datetimepicker": "src/machines/datetimepicker.ts",
    "machines/datatable": "src/machines/datatable.ts",
    "machines/slider": "src/machines/slider.ts",
    "machines/tooltip": "src/machines/tooltip.ts",
    "services/index": "src/services/index.ts"
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  target: "es2022"
});
