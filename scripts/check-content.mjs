// Content check: the manifest and the chapter files agree, every Chinese chapter has an English
// counterpart that says the same thing in structure (same chapter ids, same sequence of status
// labels, same number of sections, code blocks and chapter links), every status label used is in
// the fixed set, every formula renders, and the body chapters keep the conventions of the site
// (no URLs, hashes or personal names outside the sources appendix; no claim that RH is proved).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { LABEL_KEYS, STATUS_VALUES } from "../src/labels.js";
import { SPECIALS, pageTitle, renderPage } from "../src/render.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const contentDir = join(root, "content");
const LANGS = ["zh", "en"];
const errors = [];
const fail = (message) => errors.push(message);

const manifest = JSON.parse(readFileSync(join(contentDir, "manifest.json"), "utf8"));
const status = JSON.parse(readFileSync(join(contentDir, "status.json"), "utf8"));

// ---- status.json ----
for (const [key, value] of Object.entries(status)) {
  if (!STATUS_VALUES.includes(value)) fail(`status.json: "${key}" has value "${value}", expected one of ${STATUS_VALUES.join(", ")}`);
}
if (!("endgame" in status)) fail('status.json: the key "endgame" is missing');

// ---- manifest ----
const chapters = [];
const partIds = new Set();
for (const part of manifest.parts) {
  if (partIds.has(part.id)) fail(`manifest: part id "${part.id}" occurs twice`);
  partIds.add(part.id);
  for (const lang of LANGS) {
    if (part.label?.[lang] == null || part.title?.[lang] == null) fail(`manifest: part ${part.id} lacks label/title for ${lang}`);
  }
  const numbers = new Set();
  for (const chapter of part.chapters) {
    if (numbers.has(chapter.n)) fail(`manifest: chapter ${part.id}/${chapter.n} occurs twice`);
    numbers.add(chapter.n);
    const id = part.appendix ? chapter.n : `${part.id}.${chapter.n}`;
    if (!chapter.file?.startsWith(`${part.id}/`)) fail(`manifest: ${id}: file "${chapter.file}" is not in the directory of its part`);
    const value = chapter.status;
    if (value != null) {
      if (value.startsWith("@")) {
        if (!(value.slice(1) in status)) fail(`manifest: ${id}: status "${value}" refers to a key missing from status.json`);
      } else if (!LABEL_KEYS.includes(value)) {
        fail(`manifest: ${id}: status "${value}" is not in the fixed set (${LABEL_KEYS.join(", ")})`);
      }
    }
    chapters.push({ ...chapter, id, part, anchors: [...(chapter.anchors ?? []), ...(part.anchors ?? [])] });
  }
}
const ids = new Set(chapters.map((chapter) => chapter.id));

// ---- files on disk match the manifest, in both languages ----
function listMarkdown(dir) {
  const found = [];
  if (!existsSync(dir)) return found;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) found.push(...listMarkdown(path));
    else if (name.endsWith(".md")) found.push(path);
  }
  return found;
}
for (const lang of LANGS) {
  const expected = new Set(chapters.map((chapter) => chapter.file));
  for (const path of listMarkdown(join(contentDir, lang))) {
    const rel = relative(join(contentDir, lang), path);
    if (!expected.has(rel)) fail(`content/${lang}/${rel}: not listed in the manifest`);
  }
}

// ---- the graph data, for the code anchors ----
const treePath = join(root, "public", "graph", "tree.json");
const tree = existsSync(treePath) ? JSON.parse(readFileSync(treePath, "utf8")) : null;
const rootFiles = (() => {
  const chunk = tree?.nodes?.[""]?.chunk;
  const path = chunk && join(root, "public", "graph", "files", `${chunk}.json`);
  return path && existsSync(path) ? new Set((JSON.parse(readFileSync(path, "utf8"))[""] ?? []).map((row) => row[0])) : null;
})();

// ---- conventions of the body chapters ----
const PERSONAL_NAMES = ["Alpöge", "Alpoge", "Levent", "Sutherland", "Andrew", "Claude", "Anthropic", "OpenAI", "Deicyde", "CocoSgt", "homeowmorphism", "Dario"];
const URL_PATTERN = /https?:\/\/|www\./i;
const HASH_PATTERN = /\b(?=[0-9a-f]*[a-f])(?=[0-9a-f]*[0-9])[0-9a-f]{7,}\b/;
const PROVED_PATTERNS = [/黎曼猜想(已|已经)(被)?证/, /(已|已经)证明了?黎曼猜想/, /\b(Riemann Hypothesis|RH|GRH)\b (is|has been|was) (now )?proved\b/i];

const stripCode = (text) => text.replace(/(^|\n)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2[ \t]*(?=\n|$)/g, "\n").replace(/`[^`\n]*`/g, "");

const summary = {};
for (const chapter of chapters) {
  const rendered = {};
  for (const lang of LANGS) {
    const path = join(contentDir, lang, chapter.file);
    const where = `content/${lang}/${chapter.file}`;
    if (!existsSync(path)) { fail(`${where}: missing (chapter ${chapter.id})`); continue; }
    const source = readFileSync(path, "utf8");
    if (!/^# \S/.test(source)) fail(`${where}: must start with a title line "# …"`);
    if (!pageTitle(source)) fail(`${where}: empty title`);

    const page = renderPage(source, { lang, status, resolveChapter: (id) => (ids.has(id) ? `#/${id}` : null) });
    for (const error of page.errors) fail(`${where}: formula error: ${error}`);
    for (const name of page.unknown) fail(`${where}: "{{${name}}}" is not a status label of the fixed set (${LABEL_KEYS.join(", ")}), a status.json key, or one of ${SPECIALS.join(", ")}`);
    for (const id of page.links) if (!ids.has(id)) fail(`${where}: link to unknown chapter "#ch:${id}"`);
    const tokens = [...source.matchAll(/\{\{([^{}\s]+)\}\}/g)].map((match) => match[1]);
    if (tokens.includes("certified")) fail(`${where}: write {{status:<key>}} for a certified result; the label comes from status.json`);
    if (tokens.includes("graph") !== Boolean(chapter.graph)) fail(`${where}: {{graph}} belongs exactly in the chapter marked "graph" in the manifest`);

    const planned = lang === "zh" ? "## 计划中的小节" : "## Planned sections";
    if (chapter.skeleton && !source.includes(planned)) fail(`${where}: a skeleton chapter needs the section "${planned}"`);
    if (!chapter.skeleton && source.includes(planned)) fail(`${where}: has "${planned}" but is not marked skeleton in the manifest`);

    const body = stripCode(source);
    if (!chapter.sources) {
      if (URL_PATTERN.test(body)) fail(`${where}: URLs belong in the sources appendix only`);
      const hash = HASH_PATTERN.exec(body);
      if (hash) fail(`${where}: hash-like string "${hash[0]}" belongs in the sources appendix only`);
      for (const name of PERSONAL_NAMES) if (body.includes(name)) fail(`${where}: the name "${name}" belongs in the sources appendix only`);
    }
    for (const pattern of PROVED_PATTERNS) if (pattern.test(body)) fail(`${where}: never state that the Riemann Hypothesis is proved (${pattern})`);

    rendered[lang] = {
      labels: page.labels.join(" "),
      headings: page.headings.length,
      code: (source.match(/^```/gm) ?? []).length,
      links: page.links.join(" "),
      specials: tokens.filter((token) => SPECIALS.includes(token)).join(" "),
    };
  }
  if (rendered.zh && rendered.en) {
    for (const key of Object.keys(rendered.zh)) {
      if (rendered.zh[key] !== rendered.en[key]) fail(`chapter ${chapter.id} (${chapter.file}): zh and en differ in ${key}: "${rendered.zh[key]}" vs "${rendered.en[key]}"`);
    }
  }
  summary[chapter.id] = rendered.zh?.labels.split(" ").filter(Boolean).length ?? 0;

  for (const anchor of chapter.anchors) {
    if (!tree) continue;
    const path = anchor.replace(/\/$/, "");
    if (path.endsWith(".lean") && !path.includes("/")) {
      if (rootFiles && !rootFiles.has(path)) fail(`manifest: ${chapter.id}: anchor "${anchor}" is not a file of the source root`);
    } else if (!(path in tree.nodes)) {
      fail(`manifest: ${chapter.id}: anchor "${anchor}" is not a directory of public/graph/tree.json`);
    }
  }
}
if (!tree) console.warn("check-content: public/graph/tree.json not found; code anchors not checked");

if (errors.length) {
  console.error(`check-content: ${errors.length} problem(s):`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}
const labelled = Object.values(summary).reduce((a, b) => a + b, 0);
console.log(`check-content: ${chapters.length} chapters × ${LANGS.length} languages, ${labelled} status labels per language, all in the fixed set; zh and en agree`);
