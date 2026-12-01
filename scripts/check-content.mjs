// Content check: the concept registry (content/registry.yaml), the written concept pages
// (content/concepts/<id>.md), the papers, the book (content/book.yaml: parts with their
// introductions, chapters, the manuscript's chapters for `spine`, aliases), the reading path
// (content/reading-path.yaml) and the home page texts (content/home.yaml).
//
// A concept without a page is allowed (it is shown as an outline page); the number of such
// concepts is reported. Every written page passes the full checks: the fixed sections, formulas,
// links, the status marks of its claims, the rule that sources (names, titles, addresses, hashes)
// appear only in its section "出处", and the rule that nothing says the Riemann Hypothesis is
// proved.
//
// Usage: node scripts/check-content.mjs [--only=<id>,…]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import katex from "katex";

import { CLAIM_KINDS, STATUS_ORDER } from "../src/status-info.js";
import { EVENT_PART_IDS, KIND_IDS, PART_IDS, PROVED_PATTERNS, ROUTE_PART_IDS, sourceRuleProblems, stripCode } from "./content-rules.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");
const conceptDir = path.join(contentDir, "concepts");

const args = process.argv.slice(2);
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.slice(7).split(",").filter(Boolean)) : null;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const statusMarks = text => [...String(text ?? "").matchAll(/\{\{status:([^}]*)\}\}/g)].map(m => m[1]);

// ---------------------------------------------------------------- registry
const registry = yaml.load(fs.readFileSync(path.join(contentDir, "registry.yaml"), "utf8"));
const concepts = registry.concepts ?? [];
const byId = new Map();
for (const c of concepts) {
  if (byId.has(c.id)) err(`duplicate id ${c.id}`);
  byId.set(c.id, c);
}
for (const key of ["schemaVersion", "layers", "kinds", "statuses", "concepts"]) if (!(key in registry)) err(`registry.yaml: missing top-level key ${key}`);
const layerIds = new Set(registry.layers.map((l) => l.id));
const layerOrder = new Map(registry.layers.map((l, i) => [l.id, i]));
const statusIds = Object.keys(registry.statuses ?? {});
if (statusIds.join(",") !== STATUS_ORDER.join(",") && [...statusIds].sort().join(",") !== [...STATUS_ORDER].sort().join(","))
  err(`registry.yaml: statuses must be exactly ${STATUS_ORDER.join(", ")} (got ${statusIds.join(", ")})`);
for (const kind of Object.keys(registry.kinds ?? {})) if (!KIND_IDS.includes(kind)) err(`registry.yaml: unknown kind ${kind}`);
for (const layer of registry.layers) if (!layer.title || !layer.summary) err(`registry.yaml: layer ${layer.id} needs a title and a summary`);

// Code paths (`code`) are relative to grh/src of lsernau/grh-lean@72fead10; directories end in "/".
// The module graph public/graph/grh-modules.json (rebuilt in batch B13) knows which exist; until it is
// there, the paths are only checked for their form (they were resolved against the source when written).
const moduleGraphFile = path.join(root, "public", "graph", "grh-modules.json");
const moduleGraph = fs.existsSync(moduleGraphFile) ? JSON.parse(fs.readFileSync(moduleGraphFile, "utf8")) : null;
const knownModules = new Set((moduleGraph?.nodes ?? []).map(node => node.href ?? `${node.id}.lean`));
const knownGroups = (moduleGraph?.groups ?? []).map(group => `${group.id}/`);
function codePathExists(raw) {
  const clean = String(raw);
  if (!/^(?:(?:New|Lib)\/[\w/]+(?:\.lean|\/)|Main\.lean|Statements\.lean)$/.test(clean)) return false;
  if (!moduleGraph) return true;
  return clean.endsWith("/") ? [...knownModules].some(file => file.startsWith(clean)) || knownGroups.some(group => group.startsWith(clean)) : knownModules.has(clean);
}
if (!moduleGraph) warn("public/graph/grh-modules.json not found (batch B13): code paths checked for their form only");
// Earlier ids (registry `aliases`) still resolve: a link to one is not an error, only counted.
const conceptAliases = registry.aliases ?? {};
const viaAlias = new Map();
const linkTarget = (id, where) => {
  if (byId.has(id)) return true;
  if (id in conceptAliases) { viaAlias.set(where, (viaAlias.get(where) ?? 0) + 1); return true; }
  return false;
};

for (const c of concepts) {
  for (const f of ["id", "title", "en", "layer", "kind", "summary"]) {
    if (!c[f] || typeof c[f] !== "string") err(`${c.id}: missing field ${f}`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) err(`${c.id}: id must be kebab-case`);
  if (!layerIds.has(c.layer)) err(`${c.id}: unknown layer ${c.layer}`);
  if (!registry.kinds[c.kind]) err(`${c.id}: unknown kind ${c.kind}`);
  for (const retired of ["machine", "verdict", "lit"]) if (c[retired] !== undefined) err(`${c.id}: the field ${retired} is retired (2026-11-30)`);
  if (!c.status) err(`${c.id}: missing status`);
  else if (!registry.statuses[c.status]) err(`${c.id}: unknown status ${c.status}`);
  if (!Array.isArray(c.deps)) err(`${c.id}: deps must be a list`);
  if (!Array.isArray(c.sources) || c.sources.length === 0) err(`${c.id}: sources must be a non-empty list`);
  for (const d of c.deps || []) {
    if (d === c.id) err(`${c.id}: depends on itself`);
    if (!byId.has(d)) err(`${c.id}: unknown dep ${d}`);
    else if (layerOrder.get(byId.get(d).layer) > layerOrder.get(c.layer)) warn(`${c.id}: depends on a concept of a later layer, ${d}`);
  }
  for (const key of ["plan", "plan_en", "summary_en"]) if (c[key] !== undefined && typeof c[key] !== "string") err(`${c.id}: ${key} must be a string`);
  if (c.code !== undefined && !Array.isArray(c.code)) err(`${c.id}: code must be a list`);
  for (const p of c.code ?? []) if (!codePathExists(p)) err(`${c.id}: code path ${p} is not a path of grh/src${moduleGraph ? " (public/graph/grh-modules.json)" : ""}`);
  if (c.mathlib !== undefined && (!Array.isArray(c.mathlib) || !c.mathlib.length || c.mathlib.some(name => typeof name !== "string"))) err(`${c.id}: mathlib must be a non-empty list of Mathlib names`);
  if (c.mathlib !== undefined && c.status !== "classical") err(`${c.id}: a concept with Mathlib names is classical`);
  if (c.liu !== undefined && typeof c.liu !== "string") err(`${c.id}: liu must be a string (sections or statements of the main-line text)`);
  for (const problem of sourceRuleProblems(`${c.id} (summary)`, `${c.summary ?? ""}\n${c.plan ?? ""}`)) {
    if (!/addresses|hash-like|name/.test(problem)) err(problem);
  }
}
for (const t of registry.targets || []) if (!byId.has(t.id)) err(`target ${t.id} is not a concept`);

const state = new Map();
function visit(id, stack) {
  state.set(id, 1);
  for (const d of byId.get(id)?.deps || []) {
    if (!byId.has(d)) continue;
    if (state.get(d) === 1) err(`dependency cycle: ${[...stack, id, d].join(" -> ")}`);
    else if (!state.get(d)) visit(d, [...stack, id]);
  }
  state.set(id, 2);
}
for (const c of concepts) if (!state.get(c.id)) visit(c.id, []);

// Earlier ids merged into the page they served (registry `aliases`): each points to a current
// concept, and none is a current id. Links in the content use current ids (the merge script
// rewrites them); the site still resolves and redirects the old ones.
for (const [old, current] of Object.entries(registry.aliases ?? {})) {
  if (byId.has(old)) err(`registry.yaml: alias ${old} is a current concept id`);
  // An alias may also point to a guide route, e.g. "#/provenance", when a guide holds the content.
  if (String(current).startsWith("#/")) {
    if (!fs.existsSync(path.join(contentDir, "overview", `${current.slice(2)}.md`))) err(`registry.yaml: alias ${old} points to ${current}, which is not a guide`);
  } else if (!byId.has(current)) err(`registry.yaml: alias ${old} points to ${current}, which is not a concept`);
}

// ---------------------------------------------------------------- written pages
const FIRST_HEADINGS = ["定义", "陈述", "内容"];
const REQUIRED_HEADINGS = ["在本问题中的作用", "出处"];
const ORDER = ["证明", "直观理解", "例子", "证据与范围", "在本问题中的作用", "常见误区", "出处"];
// Every page is written as a textbook (content/AUTHORING.md, “写法”): no meta-commentary, file
// paths, code or bold pseudo-headings in the text before the sources. The guide, the preliminaries
// and the chapters on the problem itself carry no status marks in the text; the proof route may
// mark a claim where one page mixes statuses, sparingly; 核验与代码 is about the Lean code, so it may
// also name files and declarations, and speak of the development. Warnings by default; errors with
// --textbook-strict (writers check their pages so).
const strictTextbook = args.includes("--textbook-strict");
const RULE_SETS = new Map([
  ...["part-guide", "part-prelim", "part-problem"].map((id) => [id, "textbook"]),
  ...ROUTE_PART_IDS.map((id) => [id, "route"]),
  ...EVENT_PART_IDS.map((id) => [id, "event"]),
]);
const MAX_ROUTE_MARKS = 3;
const TEXTBOOK_RULES = [
  [/\{\{status:/, "status marks belong in the page header, not in the text", ["textbook"]],
  [/本站|主线论文|配套导读|this site|main-line paper|companion guide/i, "no meta-commentary (本站/主线论文/配套导读…) in the text", ["textbook", "route", "event"]],
  [/这份开发|这一开发|this development|the development/i, "no meta-commentary (这份开发/the development): state the mathematics, or say “这条路线 / the route”", ["textbook", "route"]],
  [/(?:^|[\s(（`])(?:src|lean|content|paper|scripts)\/[\w./-]+|[\w-]+\.(?:lean|tex|yaml|json)\b/, "no file paths in the text", ["textbook", "route"]],
  [/`[^`\n]+`/, "no code or Lean names in the text (Lean belongs in the final Lean section)", ["textbook", "route"]],
  // A bold label at the start of a paragraph (定理 n, 引理 n, 命题 n, 推论 n, 定义, 第 n 步, a numbered step
  // “1.”, and their English forms) is the usual mark of mathematical text and is allowed (2026-11-30).
  [/^\*\*(?!(?:定理|引理|命题|推论|定义|第\s*[0-9一二三四五六七八九十]+\s*步|Theorem|Lemma|Proposition|Corollary|Definition|Step\s|\d+\.\s))[^*\n]{2,60}?[。．.:：]\*\*/m, "no bold sentences as headings; use a heading or plain prose", ["textbook", "route", "event"]],
  [/\[\[[^\]|]+\|([^\]]+)\]\]\s*[（(]\s*\1\s*[）)]/, "the same text twice (a link followed by its own label)", ["textbook", "route", "event"]],
];
const textbookProblems = (ruleSet, text) => {
  const problems = TEXTBOOK_RULES.filter(([pattern, , sets]) => sets.includes(ruleSet) && pattern.test(text)).map(([, rule]) => rule);
  // Status marks in table rows (a status column, e.g. the literature bundles) are not counted.
  const marks = text.split("\n").filter((line) => !line.trimStart().startsWith("|")).join("\n").match(/\{\{status:/g)?.length ?? 0;
  if (ruleSet !== "textbook" && marks > MAX_ROUTE_MARKS) problems.push(`${marks} status marks in the text; the header carries the status, mark at most ${MAX_ROUTE_MARKS} claims`);
  return problems;
};
const mathPattern = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
const wikiPattern = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

// The part of the book each concept is placed in (for the textbook rules).
const partOfConcept = new Map();
for (const part of yaml.load(fs.readFileSync(path.join(contentDir, "book.yaml"), "utf8")).parts ?? [])
  for (const chapter of part.chapters ?? []) for (const id of chapter.sections ?? []) partOfConcept.set(id, part.id);

let present = 0;
for (const c of concepts) {
  if (only && !only.has(c.id)) continue;
  const file = path.join(conceptDir, `${c.id}.md`);
  if (!fs.existsSync(file)) continue;
  present += 1;
  const body = fs.readFileSync(file, "utf8");
  if (/^---\s*$/m.test(body.split("\n")[0])) err(`${c.id}: body must not have front matter`);
  if (/^# /m.test(body)) err(`${c.id}: body must not contain H1 headings`);
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  // The proof route writes one theorem with its complete proof per page (PRD “证明部分怎样写”,
  // 2026-11-30): the page may open with “定理”, and a section without content (例子, 在本问题中的作用)
  // is left out. The other parts keep the fixed sections.
  const proofRoute = RULE_SETS.get(partOfConcept.get(c.id)) === "route";
  const firstHeadings = proofRoute ? [...FIRST_HEADINGS, "定理"] : FIRST_HEADINGS;
  if (!firstHeadings.includes(headings[0])) err(`${c.id}: first H2 must be one of ${firstHeadings.join("/")} (got ${headings[0] ?? "none"})`);
  for (const h of REQUIRED_HEADINGS) if (!headings.includes(h) && !(proofRoute && h !== "出处")) err(`${c.id}: missing "## ${h}"`);
  if (!proofRoute && !headings.includes("例子") && !headings.includes("证据与范围")) err(`${c.id}: missing "## 例子" (or "## 证据与范围" for a result or method)`);
  const positions = ORDER.map(h => headings.indexOf(h)).filter(i => i >= 0);
  if (positions.some((p, i) => i && p < positions[i - 1])) err(`${c.id}: sections out of order (${ORDER.join(" → ")})`);
  if (headings.at(-1) !== "出处") err(`${c.id}: "## 出处" must be the last section`);
  if (headings.includes("Lean 里怎么表达")) err(`${c.id}: "Lean 里怎么表达" comes from content/lean-concepts.yaml, not from the page`);
  const textOnly = body.replace(mathPattern, "");
  if (/(^|[^\\])\$/.test(stripCode(textOnly))) err(`${c.id}: use \\( \\) and \\[ \\] for math, not $`);
  if (/\\\(|\\\)|\\\[|\\\]/.test(stripCode(textOnly))) err(`${c.id}: unbalanced math delimiters`);
  for (const m of body.matchAll(mathPattern)) {
    const tex = (m[1] ?? m[2]).trim();
    try { katex.renderToString(tex, { displayMode: m[1] !== undefined, throwOnError: true, strict: "ignore" }); }
    catch (e) { err(`${c.id}: KaTeX error in "${tex.slice(0, 80)}": ${e.message.split("\n")[0]}`); }
  }
  for (const m of body.matchAll(wikiPattern)) if (!linkTarget(m[1].trim(), c.id)) err(`${c.id}: link to unknown concept [[${m[1].trim()}]]`);
  // Status marks: every mark names a status; a page that states something about the development marks its claims.
  const marks = statusMarks(body);
  for (const mark of marks) if (!registry.statuses[mark]) err(`${c.id}: {{status:${mark}}} is not a status`);
  const ruleSet = RULE_SETS.get(partOfConcept.get(c.id));
  if (ruleSet) {
    const english = path.join(contentDir, "en", "concepts", `${c.id}.md`);
    for (const [language, source] of [["zh", body], ["en", fs.existsSync(english) ? fs.readFileSync(english, "utf8") : ""]]) {
      const text = source.split(/^## (?:出处|Sources)\s*$/m)[0].replace(mathPattern, " ");
      for (const rule of textbookProblems(ruleSet, text)) (strictTextbook ? err : warn)(`${c.id} (${language}): ${rule}`);
    }
  }
  for (const problem of sourceRuleProblems(c.id, body)) err(problem);
  const chars = body.replace(mathPattern, "M").replace(/\s+/g, "").length;
  if (chars < 200) warn(`${c.id}: body is very short (${chars} chars)`);
}
for (const f of fs.existsSync(conceptDir) ? fs.readdirSync(conceptDir) : []) {
  if (f.endsWith(".md") && !byId.has(f.slice(0, -3))) err(`orphan body file concepts/${f}`);
}

// ---------------------------------------------------------------- papers
const papersData = yaml.load(fs.readFileSync(path.join(contentDir, "papers.yaml"), "utf8"));
const papers = papersData.papers;
const paperIndex = JSON.parse(fs.readFileSync(path.join(contentDir, "paper-index.json"), "utf8"));
const paperIds = new Set();
const GROUPS = ["book", "claim", "verification", "discussion", "news", "guides", "classical", "other"];
const TYPES = ["announcement", "archive", "paper", "repository", "record", "tool", "zulip-thread", "zulip-message", "blog", "news", "forum", "social", "page", "software", "book", "article"];
const englishPapers = yaml.load(fs.readFileSync(path.join(contentDir, "en", "papers.yaml"), "utf8")) ?? {};
for (const p of papers) {
  if (paperIds.has(p.id)) err(`papers.yaml: duplicate id ${p.id}`);
  paperIds.add(p.id);
  for (const f of ["id", "title", "authors", "venue"]) if (!p[f] || typeof p[f] !== "string") err(`papers.yaml: ${p.id} missing field ${f}`);
  if (!Array.isArray(p.cite) || !p.cite.length) err(`papers.yaml: ${p.id} needs at least one cite prefix`);
  if (!GROUPS.includes(p.group)) err(`papers.yaml: ${p.id} needs a group (${GROUPS.join(", ")})`);
  if (p.url && !/^https:\/\//.test(p.url)) err(`papers.yaml: ${p.id} url must be https`);
  if (!TYPES.includes(p.type)) err(`papers.yaml: ${p.id} needs a type (${TYPES.join(", ")})`);
  if (!p.date) err(`papers.yaml: ${p.id} needs a date`);
  if (p.group !== "classical" && !p.note) err(`papers.yaml: ${p.id} needs a one-line note`);
  if (p.group !== "classical" && !englishPapers.notes?.[p.id]) err(`en/papers.yaml: ${p.id} has no English note`);
  if (p.guide && !p.covers) err(`papers.yaml: ${p.id} is a guide and must say what it covers (covers)`);
  if (p.covers && !englishPapers.covers?.[p.id]) err(`en/papers.yaml: ${p.id} has no English text for covers`);
  for (const [key, english] of [["title", englishPapers.titles], ["venue", englishPapers.venues], ["date", englishPapers.dates]]) {
    if (/[一-鿿]/.test(String(p[key] ?? "")) && !english?.[p.id]) err(`en/papers.yaml: ${p.id} has a Chinese ${key} and no English one`);
  }
  for (const quote of String(p.note ?? "").matchAll(/[“"]([^”"]+)[”"]/g)) if (quote[1].split(/\s+/).length > 15) err(`papers.yaml: ${p.id}: quotes stay under 15 words`);
  if (p.file) {
    if (!fs.existsSync(path.join(root, "public", "papers", p.file))) warn(`papers.yaml: ${p.id} file public/papers/${p.file} not present`);
    if (!paperIndex[p.id] && !p.own) warn(`papers.yaml: ${p.id} has no page index`);
  }
}
if ("provisional_guide" in papersData) err("papers.yaml: provisional_guide is no longer used; set mainline");
if (papersData.mainline != null && !paperIds.has(papersData.mainline)) err(`papers.yaml: mainline ${papersData.mainline} is not a paper`);
if (papersData.mainline != null && papers.find(p => p.id === papersData.mainline)?.guide) err("papers.yaml: the main-line paper cannot be a guide");
for (const [id, entry] of Object.entries(paperIndex)) {
  if (!paperIds.has(id)) err(`paper-index.json: ${id} is not a paper`);
  for (const [key, ids] of Object.entries(entry.concepts ?? {})) for (const concept of ids) if (!byId.has(concept)) err(`paper-index.json: ${id} ${key}: unknown concept ${concept}`);
  for (const [key, paths] of Object.entries(entry.code ?? {})) for (const p of paths) if (!codePathExists(p)) err(`paper-index.json: ${id} ${key}: code path ${p} is not a path of grh/src`);
}

// ---------------------------------------------------------------- the book
// Every concept is a section exactly once, every guide opens at most one chapter, titles and the
// short introductions of chapters exist in both languages and their formulas render, and the
// introduction page exists in both languages.
const GUIDES = new Set(fs.readdirSync(path.join(contentDir, "overview")).filter(n => n.endsWith(".md")).map(n => n.slice(0, -3)));
const book = yaml.load(fs.readFileSync(path.join(contentDir, "book.yaml"), "utf8"));
const partIds = (book.parts ?? []).map(part => part.id);
if (partIds.join(",") !== PART_IDS.join(",")) err(`book.yaml: the parts must be, in this order: ${PART_IDS.join(", ")} (got ${partIds.join(", ")})`);
const bookChapters = [...(book.parts ?? []).flatMap((part) => {
  if (!part.title?.zh || !part.title?.en) err(`book.yaml: part ${part.id} needs a title in both languages`);
  if (!part.intro?.zh || !part.intro?.en) err(`book.yaml: part ${part.id} needs an introduction in both languages`);
  if ((part.chapters ?? []).length === 0) err(`book.yaml: part ${part.id} has no chapters`);
  const layer = registry.layers.find(entry => entry.id === part.id);
  if (!layer) err(`registry.yaml: no layer for the part ${part.id} (one layer per part)`);
  return part.chapters ?? [];
}), ...(book.appendices ?? [])];
if (registry.layers.map(layer => layer.id).join(",") !== partIds.join(",")) err(`registry.yaml: the layers must be the parts of book.yaml, in order (got ${registry.layers.map(layer => layer.id).join(", ")})`);
// The chapters of the manuscript (paper/main.tex) that `spine` fields may name.
const manuscript = book.manuscript?.chapters ?? {};
for (const [file, entry] of Object.entries(manuscript)) {
  if (!/^parts\/[^/]+\/[^/]+\.tex$/.test(file)) err(`book.yaml: manuscript chapter ${file} must be a path parts/<part>/<chapter>.tex`);
  // Unnumbered front matter (the list of notation) has number "".
  if (entry?.number === undefined || entry?.number === null || !entry?.title) err(`book.yaml: manuscript chapter ${file} needs a number and a title`);
}
for (const c of concepts) {
  if (c.spine !== undefined && (typeof c.spine !== "string" || !manuscript[c.spine])) err(`${c.id}: spine ${c.spine} is not a chapter of the manuscript (book.yaml manuscript.chapters)`);
}
const placed = new Map(), guides = new Map(), chapterIds = new Set();
const renderable = (where, text) => {
  for (const m of String(text ?? "").matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: "ignore" }); }
    catch { err(`${where}: formula does not render: ${(m[1] ?? m[2]).trim().slice(0, 60)}`); }
  }
  for (const [, id] of String(text ?? "").matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) if (!linkTarget(id.trim(), where)) err(`${where}: [[${id}]] is not a concept`);
  for (const [, id] of String(text ?? "").matchAll(/\(#\/book\/([a-z0-9-]+)\)/g)) {
    if (bookChapters.some((chapter) => chapter.id === id) || PART_IDS.includes(id)) continue;
    if (id in (book.aliases ?? {})) viaAlias.set(where, (viaAlias.get(where) ?? 0) + 1);
    else err(`${where}: link to unknown chapter or part ${id}`);
  }
  for (const mark of statusMarks(text)) if (!registry.statuses[mark]) err(`${where}: {{status:${mark}}} is not a status`);
  for (const pattern of PROVED_PATTERNS) if (pattern.test(String(text ?? ""))) err(`${where}: never state that the Riemann Hypothesis is proved (${pattern})`);
};
for (const chapter of bookChapters) {
  const where = `book.yaml: chapter ${chapter.id}`;
  if (chapterIds.has(chapter.id)) err(`${where}: duplicate chapter id`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(chapter.id)) err(`${where}: id must be kebab-case`);
  if (PART_IDS.includes(chapter.id)) err(`${where}: a chapter id cannot be a part id`);
  chapterIds.add(chapter.id);
  if (!chapter.title?.zh || !chapter.title?.en) err(`${where} needs a title in both languages`);
  for (const field of ["title", "intro"]) if (chapter[field] && Object.keys(chapter[field]).some((key) => key !== "zh" && key !== "en")) err(`${where}: ${field} has keys other than zh and en (a colon in an unquoted YAML value?)`);
  if (chapter.background !== undefined && typeof chapter.background !== "boolean") err(`${where}: background must be true or false`);
  if (chapter.spine !== undefined && !manuscript[chapter.spine]) err(`${where}: spine ${chapter.spine} is not a chapter of the manuscript`);
  if (chapter.intro && (!chapter.intro.zh || !chapter.intro.en)) err(`${where}: the introduction needs both languages`);
  if (chapter.guide) {
    if (!GUIDES.has(chapter.guide)) err(`${where}: unknown guide ${chapter.guide} (no content/overview/${chapter.guide}.md)`);
    if (guides.has(chapter.guide)) err(`${where}: guide ${chapter.guide} also opens chapter ${guides.get(chapter.guide)}`);
    guides.set(chapter.guide, chapter.id);
  } else if (!chapter.intro?.zh || !chapter.intro?.en) err(`${where} has no guide, so it needs an introduction in both languages`);
  for (const language of ["zh", "en"]) renderable(`${where} intro (${language})`, chapter.intro?.[language]);
  for (const id of chapter.sections ?? []) {
    if (!byId.has(id)) err(`${where}: ${id} is not a concept`);
    else if (placed.has(id)) err(`${where}: ${id} is already a section of chapter ${placed.get(id)}`);
    placed.set(id, chapter.id);
  }
}
for (const concept of concepts) if (!placed.has(concept.id)) err(`book.yaml: concept ${concept.id} is not a section of the book`);
// Every concept's layer is the part it is placed in.
const partOfChapter = new Map((book.parts ?? []).flatMap(part => (part.chapters ?? []).map(chapter => [chapter.id, part.id])));
for (const concept of concepts) if (placed.has(concept.id) && partOfChapter.get(placed.get(concept.id)) !== concept.layer) err(`${concept.id}: its layer ${concept.layer} is not its part ${partOfChapter.get(placed.get(concept.id))}`);
for (const part of book.parts ?? []) for (const language of ["zh", "en"]) {
  renderable(`book.yaml: part ${part.id} intro (${language})`, part.intro?.[language]);
  for (const problem of sourceRuleProblems(`book.yaml: part ${part.id} intro (${language})`, part.intro?.[language] ?? "")) err(problem);
}
for (const chapter of bookChapters) for (const language of ["zh", "en"]) {
  for (const problem of sourceRuleProblems(`book.yaml: chapter ${chapter.id} intro (${language})`, chapter.intro?.[language] ?? "")) err(problem);
}
// Titles and introductions of the parts and chapters follow the same rules as the pages (no status
// marks in an introduction); titles are noun phrases, not “需要的背景：…”.
const strictIntros = strictTextbook && !only;
const introProblems = (ruleSet, text) => [
  ...textbookProblems(ruleSet === "event" ? "event" : "textbook", text),
  ...(ruleSet === "event" && /\{\{status:/.test(text) ? ["status marks belong in the page header, not in an introduction"] : []),
];
for (const part of book.parts ?? []) {
  const ruleSet = RULE_SETS.get(part.id);
  if (!ruleSet) continue;
  for (const [where, entry] of [[`part ${part.id}`, part], ...(part.chapters ?? []).map((chapter) => [`chapter ${chapter.id}`, chapter])]) {
    for (const language of ["zh", "en"]) {
      const title = entry.title?.[language] ?? "";
      if (/^(?:需要的背景|Background)\s*[:：]/.test(title)) (strictIntros ? err : warn)(`book.yaml: ${where} title (${language}): a noun phrase, not “需要的背景：… / Background: …”`);
      for (const rule of introProblems(ruleSet, String(entry.intro?.[language] ?? "").replace(mathPattern, " "))) (strictIntros ? err : warn)(`book.yaml: ${where} intro (${language}): ${rule}`);
    }
  }
}
// Earlier ids of parts and chapters redirect to new ones.
for (const [old, target] of Object.entries(book.aliases ?? {})) {
  if (chapterIds.has(old) || PART_IDS.includes(old)) err(`book.yaml: alias ${old} is a current id`);
  if (!chapterIds.has(target) && !PART_IDS.includes(target)) err(`book.yaml: alias ${old} points to ${target}, which is neither a chapter nor a part`);
}

// ---------------------------------------------------------------- the reading path
const readingPathFile = path.join(contentDir, "reading-path.yaml");
if (!fs.existsSync(readingPathFile)) err("content/reading-path.yaml is missing");
else {
  const readingPath = yaml.load(fs.readFileSync(readingPathFile, "utf8")) ?? {};
  const seenSteps = new Set();
  for (const language of ["zh", "en"]) {
    if (!readingPath.intro?.[language]) err(`reading-path.yaml: intro needs a ${language} text`);
    renderable(`reading-path.yaml intro (${language})`, readingPath.intro?.[language]);
    for (const problem of sourceRuleProblems(`reading-path.yaml intro (${language})`, readingPath.intro?.[language] ?? "")) err(problem);
  }
  for (const [index, step] of (readingPath.steps ?? []).entries()) {
    if (!byId.has(step.id)) err(`reading-path.yaml: step ${index + 1}: ${step.id} is not a concept`);
    if (seenSteps.has(step.id)) err(`reading-path.yaml: ${step.id} appears twice`);
    seenSteps.add(step.id);
    for (const language of ["zh", "en"]) {
      if (!step.why?.[language]) err(`reading-path.yaml: ${step.id} needs a ${language} reason`);
      for (const problem of sourceRuleProblems(`reading-path.yaml ${step.id} (${language})`, step.why?.[language] ?? "")) err(problem);
    }
  }
  if ((readingPath.steps ?? []).length < 20) warn(`reading-path.yaml: only ${(readingPath.steps ?? []).length} steps`);
}
for (const file of ["book/intro.md", "en/book/intro.md"]) {
  const target = path.join(contentDir, file);
  if (!fs.existsSync(target)) err(`content/${file} is missing`);
  else {
    const source = fs.readFileSync(target, "utf8");
    renderable(`content/${file}`, source);
    for (const problem of sourceRuleProblems(`content/${file}`, source)) err(problem);
  }
}

// ---------------------------------------------------------------- the home page
const home = yaml.load(fs.readFileSync(path.join(contentDir, "home.yaml"), "utf8")) ?? {};
const bilingual = (where, value) => {
  for (const language of ["zh", "en"]) {
    if (typeof value?.[language] !== "string" || !value[language].trim()) { err(`home.yaml: ${where} needs a ${language} text`); continue; }
    renderable(`home.yaml ${where} (${language})`, value[language]);
    for (const problem of sourceRuleProblems(`home.yaml ${where} (${language})`, value[language])) err(problem);
  }
  if (/[一-鿿]/.test(String(value?.en ?? "").replace(/\\\([\s\S]*?\\\)/g, ""))) err(`home.yaml: ${where}: Chinese in the English text`);
};
for (const key of ["statement", "about", "standing", "sources"]) bilingual(key, home[key]);
for (const [index, door] of (home.doors ?? []).entries()) {
  if (typeof door.href !== "string" || !door.href.startsWith("#/")) err(`home.yaml: doors[${index}]: href must be a site link`);
  for (const key of ["label", "title", "text"]) bilingual(`doors[${index}].${key}`, door[key]);
}
if (!(home.steps ?? []).length) err("home.yaml: steps is empty");
for (const [index, step] of (home.steps ?? []).entries()) {
  if (!book.parts.some(part => (part.chapters ?? []).some(chapter => chapter.id === step.chapter))) err(`home.yaml: steps[${index}]: unknown chapter ${step.chapter}`);
  for (const key of ["title", "text", "account"]) bilingual(`steps[${index}].${key}`, step[key]);
}
for (const id of PART_IDS) if (!home.parts?.[id]) err(`home.yaml: parts.${id} is missing`); else bilingual(`parts.${id}`, home.parts[id]);
for (const id of Object.keys(home.parts ?? {})) if (!PART_IDS.includes(id)) err(`home.yaml: parts.${id} is not a part`);

// ---------------------------------------------------------------- computations (#/computations)
// Every entry: the part, the six texts in both languages (renderable, sources only in `sources`,
// nothing said to be proved), concepts and papers that exist, a script and an output on disk.
{
  const zh = yaml.load(fs.readFileSync(path.join(contentDir, "computations.yaml"), "utf8"))?.computations ?? [];
  const en = yaml.load(fs.readFileSync(path.join(contentDir, "en", "computations.yaml"), "utf8"))?.computations ?? {};
  const fields = ["title", "claim", "scale", "method", "result", "meaning"];
  const seenComputations = new Set();
  for (const entry of zh) {
    const where = `computations.yaml ${entry.id}`;
    if (!entry.id || seenComputations.has(entry.id)) err(`${where}: missing or duplicate id`);
    seenComputations.add(entry.id);
    if (!PART_IDS.includes(entry.part)) err(`${where}: unknown part ${entry.part}`);
    for (const [language, texts] of [["zh", entry], ["en", en[entry.id] ?? {}]]) {
      for (const field of fields) {
        const text = texts[field];
        if (typeof text !== "string" || !text.trim()) { err(`${where}: ${field} needs a ${language} text`); continue; }
        if (/\bTBD\b/.test(text)) err(`${where}: ${field} (${language}) is not filled in`);
        renderable(`${where} ${field} (${language})`, text);
        for (const problem of sourceRuleProblems(`${where} ${field} (${language})`, text)) err(problem);
        for (const [, id] of text.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) if (!linkTarget(id, where)) err(`${where} ${field} (${language}): unknown concept [[${id}]]`);
      }
      if (language === "en" && /[一-鿿]/.test(fields.map((f) => texts[f] ?? "").join(" "))) err(`${where}: Chinese in the English text`);
    }
    for (const id of entry.concepts ?? []) if (!byId.has(id)) err(`${where}: unknown concept ${id}`);
    if (!(entry.concepts ?? []).length) err(`${where}: no concepts`);
    for (const source of entry.sources ?? []) if (!paperIds.has(source.id)) err(`${where}: unknown paper ${source.id}`);
    const script = /scripts\/computations\/[\w.-]+\.py/.exec(entry.script ?? "")?.[0];
    if (!script || !fs.existsSync(path.join(root, script))) err(`${where}: script ${script ?? entry.script} does not exist`);
    if (!entry.output || !fs.existsSync(path.join(root, entry.output))) err(`${where}: output ${entry.output} does not exist`);
    if (entry.figure) {
      if (!fs.existsSync(path.join(root, "public", entry.figure))) err(`${where}: figure public/${entry.figure} does not exist`);
      for (const [language, texts] of [["zh", entry], ["en", en[entry.id] ?? {}]]) {
        if (!texts.figure_caption) err(`${where}: the figure needs a ${language} caption`);
        else { renderable(`${where} figure_caption (${language})`, texts.figure_caption); for (const problem of sourceRuleProblems(`${where} figure_caption (${language})`, texts.figure_caption)) err(problem); }
      }
    }
  }
  for (const id of Object.keys(en)) if (!seenComputations.has(id)) err(`en/computations.yaml: ${id} is not a computation`);
}

if (viaAlias.size) warn(`${[...viaAlias.values()].reduce((a, b) => a + b, 0)} links in ${viaAlias.size} texts go through aliases of retired or renamed ids (fix them when the text is rewritten): ${[...viaAlias.keys()].slice(0, 12).join(", ")}${viaAlias.size > 12 ? ", …" : ""}`);
for (const w of warnings) console.log(`warn: ${w}`);
for (const e of errors) console.log(`error: ${e}`);
const scope = only ? `${only.size} selected` : `${concepts.length}`;
const missing = concepts.length - present;
console.log(`checked ${scope} concepts: ${present} written pages (full checks), ${missing} outline pages (no page yet, allowed); ${papers.length} papers, ${bookChapters.length} chapters; ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
