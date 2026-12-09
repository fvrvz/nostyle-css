import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  sourcemap: true,
  external: ["solid-js", "solid-js/web", "solid-js/h"],
  target: "es2022"
});
