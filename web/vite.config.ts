import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { mockApi } from "./mock/api.ts";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), mockApi()],
  // build/client is the finished site. build/server is only used to prerender it.
  build: { outDir: "build/client" },
  resolve: {
    // Keep in step with `paths` in tsconfig.app.json.
    alias: {
      "@content": fileURLToPath(new URL("./content", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
