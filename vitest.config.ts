import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: { alias: { "@dominio": fileURLToPath(new URL("./packages/dominio", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["tests/equipo.test.ts", "tests/contraste.test.ts", "tests/**/*.vitest.test.ts", "tests/**/*.vitest.test.tsx"],
  },
});
