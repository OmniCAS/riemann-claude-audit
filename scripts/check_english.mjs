// Checks the English versions in content/en/ against the Chinese sources: every layer, kind,
// status, key result and concept named in content/en/registry.yaml exists in
// content/registry.yaml; every content/en/concepts/<id>.md is a concept; every English guide is a
// guide; formulas render and [[links]]
// resolve (links to earlier ids go through the registry aliases).
//
// Required: an English page for every written Chinese concept page (a concept without a Chinese
// page needs no English one), an English version of every guide and of the introduction, and
// English names of all layers, kinds and statuses. Other missing English texts (summaries,
// sources) fall back to the Chinese text; they are only counted.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import katex from "katex";
import yaml from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const load = file => yaml.load(readFileSync(path.join(root, file), "utf8")) ?? {};
const registry = load("content/registry.yaml");
const english = existsSync(path.join(root, "content/en/registry.yaml")) ? load("content/en/registry.yaml") : {};
const errors = [];
const fail = message => errors.push(message);

const conceptIds = new Set(registry.concepts.map(concept => concept.id));
const linkable = new Set([...conceptIds, ...Object.keys(registry.aliases ?? {})]);
const mathPattern = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
const checkText = (where, text) => {
  const source = String(text ?? "");
  for (const match of source.matchAll(mathPattern)) {
    const tex = (match[1] ?? match[2]).trim();
    try { katex.renderToString(tex, { displayMode: match[1] !== undefined, throwOnError: true, strict: "ignore" }); }
    catch { fail(`${where}: formula does not render: ${tex.slice(0, 60)}`); }
  }
  const prose = source.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, id] of prose.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g))
    if (!linkable.has(id.trim())) fail(`${where}: [[${id}]] is not a concept`);
  // Chinese left in an English text (formulas and code removed).
  if (/[一-鿿]/.test(prose.replace(mathPattern, ""))) fail(`${where}: contains Chinese characters`);
};

// The registry: layers, kinds, statuses, key results, concept summaries.
const layerIds = new Set(registry.layers.map(layer => layer.id));
for (const [id, entry] of Object.entries(english.layers ?? {})) {
  if (!layerIds.has(id)) fail(`layers.${id}: no such layer`);
  checkText(`layers.${id}`, `${entry?.title ?? ""} ${entry?.summary ?? ""}`);
}
for (const id of Object.keys(english.kinds ?? {})) if (!(id in registry.kinds)) fail(`kinds.${id}: no such kind`);
for (const id of Object.keys(english.statuses ?? {})) if (!(id in registry.statuses)) fail(`statuses.${id}: no such status`);
for (const layer of registry.layers) if (!english.layers?.[layer.id]?.title) fail(`layers.${layer.id}: no English title`);
for (const id of Object.keys(registry.kinds)) if (!english.kinds?.[id]) fail(`kinds.${id}: no English name`);
for (const id of Object.keys(registry.statuses)) if (!english.statuses?.[id]) fail(`statuses.${id}: no English name`);
const targetIds = new Set((registry.targets ?? []).map(target => target.id));
for (const id of Object.keys(english.targets ?? {})) if (!targetIds.has(id)) fail(`targets.${id}: no such key result`);
for (const [id, entry] of Object.entries(english.concepts ?? {})) {
  if (!conceptIds.has(id)) fail(`concepts.${id}: no such concept`);
  checkText(`concepts.${id}.summary`, entry?.summary);
}
// English versions of source entries (`sources: { <Chinese entry>: <English> }`, or a translated
// citation prefix, `source_prefixes`).
const allSources = new Set(registry.concepts.flatMap(concept => (concept.sources ?? []).map(String)));
for (const key of Object.keys(english.sources ?? {})) if (!allSources.has(key)) fail(`sources["${key}"]: no concept has this source`);
const prefixes = Object.entries(english.source_prefixes ?? {}).sort((a, b) => b[0].length - a[0].length);
for (const [zh, en] of prefixes) if (/[一-鿿]/.test(en)) fail(`source_prefixes["${zh}"]: Chinese in the English prefix`);
const inEnglish = source => english.sources?.[source] ?? (prefixes.find(([zh]) => source.startsWith(zh)) ? (([zh, en]) => en + source.slice(zh.length))(prefixes.find(([zh]) => source.startsWith(zh))) : source);
const chineseSources = [...allSources].filter(source => /[一-鿿]/.test(source));
const englishSources = chineseSources.filter(source => !/[一-鿿]/.test(inEnglish(source))).length;

// Concept bodies: an English page exactly for every written Chinese page.
const bodyDir = path.join(root, "content/en/concepts");
const bodies = existsSync(bodyDir) ? readdirSync(bodyDir).filter(name => name.endsWith(".md")) : [];
const chineseDir = path.join(root, "content/concepts");
const chineseBodies = existsSync(chineseDir) ? readdirSync(chineseDir).filter(name => name.endsWith(".md")) : [];
for (const name of bodies) {
  const id = name.replace(/\.md$/, "");
  if (!conceptIds.has(id)) fail(`content/en/concepts/${name}: no such concept`);
  if (!chineseBodies.includes(name)) fail(`content/en/concepts/${name}: there is no Chinese page content/concepts/${name}`);
  const text = readFileSync(path.join(bodyDir, name), "utf8");
  checkText(`content/en/concepts/${name}`, text);
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  const zhHeadings = existsSync(path.join(chineseDir, name)) ? [...readFileSync(path.join(chineseDir, name), "utf8").matchAll(/^## (.+)$/gm)].length : headings.length;
  if (headings.length !== zhHeadings) fail(`content/en/concepts/${name}: ${headings.length} sections, the Chinese page has ${zhHeadings}`);
  if (headings.at(-1) !== "Sources") fail(`content/en/concepts/${name}: the last section must be "## Sources"`);
}
for (const name of chineseBodies) if (!bodies.includes(name)) fail(`content/concepts/${name} has no English page content/en/concepts/${name}`);
for (const file of ["content/en/book/intro.md"]) if (!existsSync(path.join(root, file))) fail(`${file} is missing`); else checkText(file, readFileSync(path.join(root, file), "utf8"));

// Guides (content/en/overview/<name>.md for content/overview/<name>.md).
const guideDir = path.join(root, "content/overview");
const guides = new Set(readdirSync(guideDir).filter(name => name.endsWith(".md")));
const englishGuideDir = path.join(root, "content/en/overview");
const englishGuides = existsSync(englishGuideDir) ? readdirSync(englishGuideDir).filter(name => name.endsWith(".md")) : [];
for (const name of englishGuides) {
  if (!guides.has(name)) fail(`content/en/overview/${name}: no such guide`);
  checkText(`content/en/overview/${name}`, readFileSync(path.join(englishGuideDir, name), "utf8"));
}
for (const name of guides) if (!englishGuides.includes(name)) fail(`content/overview/${name} has no English version content/en/overview/${name}`);

// Publication notes (content/en/papers.yaml).
const paperIds = new Set((load("content/papers.yaml").papers ?? []).map(paper => paper.id));
const englishPapers = existsSync(path.join(root, "content/en/papers.yaml")) ? load("content/en/papers.yaml") : {};
for (const key of ["venues", "titles", "notes"]) for (const [id, text] of Object.entries(englishPapers[key] ?? {})) {
  if (!paperIds.has(id)) fail(`papers ${key}.${id}: no such paper`);
  checkText(`papers ${key}.${id}`, text);
}
for (const paper of load("content/papers.yaml").papers ?? []) {
  if (/[一-鿿]/.test(paper.venue ?? "") && !englishPapers.venues?.[paper.id]) fail(`papers: ${paper.id} has a Chinese venue note and no English one`);
  if (/[一-鿿]/.test(paper.title ?? "") && !englishPapers.titles?.[paper.id]) fail(`papers: ${paper.id} has a Chinese title and no English one`);
  if (paper.note && !englishPapers.notes?.[paper.id]) fail(`papers: ${paper.id} has a note and no English one`);
}

for (const error of errors) console.error(`error: ${error}`);
const summaries = Object.values(english.concepts ?? {}).filter(entry => entry?.summary).length;
console.log(`English: ${summaries}/${conceptIds.size} concept summaries, ${bodies.length}/${conceptIds.size} concept bodies, ` +
  `${englishGuides.length}/${guides.size} guides, ` +
  `${englishSources}/${chineseSources.length} sources, ${errors.length} errors.`);
process.exit(errors.length ? 1 : 0);
