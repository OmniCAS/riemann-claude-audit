import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import yaml from "js-yaml";
import { defineConfig } from "vite";

import { getCommentPages } from "./scripts/comment-pages.mjs";
import { PAPER_ID, siteIndex } from "./formalization/model.js";

const siteRoot = fileURLToPath(new URL(".", import.meta.url));

/**
 * The formalization pages (`#/lean/...`, formalization/views.js, loaded on demand) show the
 * registry exported from lean/docs/formalization.yaml (lean/docs/formalization.json, written by
 * lean/scripts/export_formalization.py). The main page embeds, as JSON, what it shows about the
 * formalization outside those pages: the index "concept id → formalization items" (the panel
 * "Lean 形式化" of concept pages, from content/lean-concepts.yaml) and the items for the search.
 * `SITE_FORMALIZATION=` (empty) leaves all of it out (`__FORMALIZATION__` is false, so the pages
 * are not even bundled).
 */
const formalizationData = fileURLToPath(new URL("./lean/docs/formalization.json", import.meta.url));
const paperIndexData = fileURLToPath(new URL("./content/paper-index.json", import.meta.url));
const formalizationEnglish = fileURLToPath(new URL("./content/en/formalization.yaml", import.meta.url));
const leanConceptsData = fileURLToPath(new URL("./content/lean-concepts.yaml", import.meta.url));
const formalizationEnabled = (process.env.SITE_FORMALIZATION ?? "1") !== "" && existsSync(formalizationData);
function formalizationIndex() {
  return {
    name: "formalization-index",
    transformIndexHtml(html) {
      const labels = JSON.parse(readFileSync(paperIndexData, "utf8"))[PAPER_ID]?.labels ?? {};
      const english = existsSync(formalizationEnglish) ? yaml.load(readFileSync(formalizationEnglish, "utf8")) ?? {} : {};
      const leanConcepts = yaml.load(readFileSync(leanConceptsData, "utf8"))?.concepts ?? {};
      const conceptLean = Object.entries(leanConcepts).filter(([, spec]) => spec?.note).map(([id]) => id);
      const index = JSON.stringify({
        ...siteIndex(JSON.parse(readFileSync(formalizationData, "utf8")), labels, english, leanConcepts),
        conceptLean,
      }).replace(/</g, "\\u003c");
      return html.replace("</head>", `<script id="site-formalization" type="application/json">${index}</script></head>`);
    },
  };
}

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
  plugins: [contentOverride(), formalizationEnabled && formalizationIndex(), {
    name: "comment-page-manifest",
    generateBundle() { this.emitFile({ type: "asset", fileName: "comment-pages.json", source: JSON.stringify(getCommentPages(siteRoot), null, 2) }); },
  }].filter(Boolean),
  define: {
    __FORMALIZATION__: JSON.stringify(formalizationEnabled),
  },
  // The Lean project's build directories (lean/.lake, lean/.tools) are not part of the site.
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
      ignored: ["**/lean/.lake/**", "**/lean/.tools/**", "**/public/graph/**"],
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
