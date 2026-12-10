import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    components: "src/components-all.ts",
    services: "src/services.ts",
    helpers: "src/helpers.ts",
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  external: ["@angular/core"],
  target: "es2022",
});
