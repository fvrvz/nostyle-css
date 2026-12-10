import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [solid()],
  build: {
    lib: {
      entry: {
        index: "src/index.ts",
        components: "src/components.ts",
        services: "src/services.ts",
      },
      formats: ["es"],
    },
    rolldownOptions: {
      external: [/^solid-js/, /^@nostyle\/core/, "lucide"],
    },
    outDir: "dist",
    emptyOutDir: true,
  },
});
