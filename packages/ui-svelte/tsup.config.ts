import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    services: "src/services.ts",
  },
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  splitting: true,
  sourcemap: true,
  external: ["svelte", /\.svelte$/],
  target: "es2022",
});
