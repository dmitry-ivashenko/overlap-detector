import { defineConfig } from "vite";

export default defineConfig({
  base: "/overlap-detector/",
  esbuild: {
    jsxImportSource: "react",
  },
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: "./src/test/setup.ts",
  },
});
