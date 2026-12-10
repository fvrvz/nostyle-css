import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    components: "src/components.ts",
    services: "src/services.ts",
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  external: ["solid-js", "solid-js/web", "solid-js/h"],
  target: "es2022",
});
