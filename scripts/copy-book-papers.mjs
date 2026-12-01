// Copies this book's own PDFs into public/papers/: every paper in content/papers.yaml with
// `own: true`, a `source` (a path in this repository, e.g. paper/main.pdf) and a `file` is copied from the source
// to public/papers/<file>. The book's PDFs change with the book, so no hash is recorded; the copy
// runs at the start of `npm run build` and `npm run dev`, and the published site always carries the
// PDFs of the commit it was built from.
// Usage: node scripts/copy-book-papers.mjs
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import yaml from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const papers = yaml.load(readFileSync(path.join(root, "content/papers.yaml"), "utf8")).papers
  .filter(paper => paper.own && paper.source && paper.file);
mkdirSync(path.join(root, "public/papers"), { recursive: true });
for (const { id, source, file } of papers) {
  const from = path.join(root, source);
  if (!existsSync(from)) {
    console.error(`content/papers.yaml: ${id}: the source ${source} does not exist`);
    process.exit(1);
  }
  copyFileSync(from, path.join(root, "public/papers", file));
}
console.log(`Book PDFs: ${papers.length} copied into public/papers/ (${papers.map(paper => paper.file).join(", ")})`);
