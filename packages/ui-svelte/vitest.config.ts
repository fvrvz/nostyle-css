import { compile } from "svelte/compiler";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    conditions: ["browser", "development"],
  },
  plugins: [
    {
      name: "svelte-compile-test",
      transform(code, id) {
        if (!id.endsWith(".svelte")) return null;
        const result = compile(code, { filename: id, generate: "client" });
        return { code: result.js.code, map: result.js.map };
      },
    },
  ],
  test: {
    environment: "happy-dom",
  },
});
