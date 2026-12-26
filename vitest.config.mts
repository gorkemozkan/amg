import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // Cutting the body's surfaces takes seconds on a busy computer.
  test: { testTimeout: 20_000 },
});
