import { fileURLToPath } from "node:url";

import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root,
  base: "./",
  clearScreen: false,
  // Only the site's own entry is scanned for dependencies (lean/ holds a separate Lake project).
  optimizeDeps: { entries: ["index.html"] },
  server: {
    host: "0.0.0.0",
    port: 10369,
    strictPort: true,
    allowedHosts: true,
    fs: { strict: true, allow: [root] },
    watch: { ignored: ["**/lean/**", "**/public/graph/**"] },
  },
  preview: { host: "0.0.0.0", port: 10369, strictPort: true, allowedHosts: true },
  build: { outDir: "dist", emptyOutDir: true, target: "es2022", chunkSizeWarningLimit: 1200 },
});
