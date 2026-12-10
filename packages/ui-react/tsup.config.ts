import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "components/Icon": "src/components/Icon.tsx",
    "components/Button": "src/components/Button.tsx",
    "components/Input": "src/components/Input.tsx",
    "components/Controls": "src/components/Controls.tsx",
    "components/Select": "src/components/Select.tsx",
    "components/Dialog": "src/components/Dialog.tsx",
    "components/Popover": "src/components/Popover.tsx",
    "components/Tabs": "src/components/Tabs.tsx",
    "components/Accordion": "src/components/Accordion.tsx",
    "components/Toast": "src/components/Toast.tsx",
    "components/Command": "src/components/Command.tsx",
    "components/Table": "src/components/Table.tsx",
    "components/Pagination": "src/components/Pagination.tsx",
    "components/Feedback": "src/components/Feedback.tsx",
    "components/Drawer": "src/components/Drawer.tsx",
    "components/DropdownMenu": "src/components/DropdownMenu.tsx",
    "components/DatePicker": "src/components/DatePicker.tsx",
    "components/TimePicker": "src/components/TimePicker.tsx",
    "components/Slider": "src/components/Slider.tsx",
    "components/Tooltip": "src/components/Tooltip.tsx",
    "components/Services": "src/components/Services.tsx",
    "components/DataTable": "src/components/DataTable.tsx",
    "components/Theme": "src/components/Theme.tsx"
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  target: "es2022"
});
