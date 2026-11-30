import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vite";

import { getCommentPages } from "./scripts/comment-pages.mjs";

const siteRoot = fileURLToPath(new URL(".", import.meta.url));

/**
 * Test hook, off by default: `SITE_REGISTRY=<file> SITE_BOOK=<file>` serve another registry and
 * book (for example a synthetic one with several hundred concepts, to try the dependency graph)
 * instead of content/registry.yaml and content/book.yaml. Nothing is written to the repository.
 */
function contentOverride() {
  const files = { "/content/registry.yaml": process.env.SITE_REGISTRY, "/content/book.yaml": process.env.SITE_BOOK };
  if (!Object.values(files).some(Boolean)) return null;
  return {
    name: "content-override",
    enforce: "pre",
    load(id) {
      const [file, query] = id.split("?");
      for (const [suffix, replacement] of Object.entries(files)) {
        if (replacement && query === "raw" && file.endsWith(suffix)) return `export default ${JSON.stringify(readFileSync(path.resolve(replacement), "utf8"))};`;
      }
      return null;
    },
  };
}

export default defineConfig({
  root: siteRoot,
  base: "./",
  clearScreen: false,
  plugins: [contentOverride(), {
    name: "comment-page-manifest",
    generateBundle() { this.emitFile({ type: "asset", fileName: "comment-pages.json", source: JSON.stringify(getCommentPages(siteRoot), null, 2) }); },
  }].filter(Boolean),
  optimizeDeps: {
    entries: ["index.html"],
  },
  server: {
    host: "0.0.0.0",
    port: 10369,
    strictPort: true,
    allowedHosts: true,
    fs: {
      strict: true,
      allow: [siteRoot, ...[process.env.SITE_REGISTRY, process.env.SITE_BOOK].filter(Boolean).map(file => path.dirname(path.resolve(file)))],
    },
    watch: {
      ignored: ["**/public/graph/**"],
    },
  },
  preview: {
    host: "0.0.0.0",
    port: 10369,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    chunkSizeWarningLimit: 1200,
  },
});
