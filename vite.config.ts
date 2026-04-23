import { defineConfig } from "vite";

export default defineConfig({
  base: "/overlap-detector/",
  esbuild: {
    jsxImportSource: "react",
  },
});
