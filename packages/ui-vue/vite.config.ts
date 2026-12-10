import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: {
        index: "src/index.ts",
        services: "src/services.ts",
      },
      formats: ["es"],
    },
    rolldownOptions: {
      external: [/^vue/, /^@nostyle\/core/, "lucide"],
    },
    outDir: "dist",
    emptyOutDir: true,
  },
});
