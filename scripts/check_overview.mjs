#!/usr/bin/env node
// Validator for the guides content/overview/*.md and their English versions content/en/overview/*.md.
// Usage: node scripts/check_overview.mjs
// Renders each page with the site's own renderer and checks structure (the required sections, a
// last section "出处" / "Sources"), formulas, links (concepts, chapters and parts of the book,
// papers, site routes), status marks, wording, the rule that sources appear only in "出处", and
// the rule that nothing says the Riemann Hypothesis is proved. Exit code 1 on any error.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { renderMarkdown } from "../src/markdown.js";
import { PART_IDS, sourceRuleProblems } from "./content-rules.mjs";

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(siteDir, "package.json"));
const yaml = require("js-yaml");
const katex = require("katex");

const registry = yaml.load(fs.readFileSync(path.join(siteDir, "content", "registry.yaml"), "utf8"));
const byId = new Map(registry.concepts.map((c) => [c.id, c]));
const book = yaml.load(fs.readFileSync(path.join(siteDir, "content", "book.yaml"), "utf8"));
const chapterIds = new Set([...(book.parts ?? []).flatMap(part => part.chapters ?? []), ...(book.appendices ?? [])].map(chapter => chapter.id));
const paperIds = new Set(yaml.load(fs.readFileSync(path.join(siteDir, "content", "papers.yaml"), "utf8")).papers.map(paper => paper.id));
const guides = fs.readdirSync(path.join(siteDir, "content", "overview")).filter(name => name.endsWith(".md")).map(name => name.slice(0, -3));
// Routes of the guides retired on 2026-11-30 redirect (src/main.js RETIRED_ROUTES); links to them still work.
const RETIRED_ROUTES = ["our-check", "risk-scan", "build-config", "third-party", "verification-status", "timeline", "open-questions",
  "deep-statement", "community-version", "expert-hexagon", "ideas-family", "lean", "item",
  // retired with the rewrite of the Key ideas column (batch B5)
  "ideas-chain-slopes", "ideas-explorations", "expert-criterion", "expert-stepanov", "expert-bost", "expert-integer",
  "expert-chain", "expert-accounting", "expert-inputs", "expert-gives",
  // retired with batch B4: the short guide to the endgame (redirects to #/c/endgame-reduction)
  "endgame"];
const ROUTES = ["c", "book", "paper", "papers", "list", "results", "graph", "statement-graph", "computations", "path", ...guides, ...RETIRED_ROUTES];
// Earlier ids of concepts, chapters and parts (registry and book `aliases`) still resolve.
const conceptAliases = registry.aliases ?? {};
const chapterAliases = book.aliases ?? {};
const resolveConcept = (id) => byId.get(id) ?? byId.get(conceptAliases[id]) ?? (String(conceptAliases[id] ?? "").startsWith("#/") ? { title: id, written: true } : undefined);
let throughAliases = 0;

// Required H2 headings (a heading counts when it contains the text), Chinese and English. The last
// heading of every guide is its section of sources.
const PAGES = {
  "code-graph.md": {
    zh: ["读图时注意", "出处"],
    en: ["When reading the graph", "Sources"],
  },
  "ideas-primes-zeros.md": {
    zh: ["形式化声称的结论", "误差的大小就是零点的实部", "一个加权的素数和", "一侧的界就够", "出处"],
    en: ["What the formalisation claims", "The size of the error is the real part of the zeros", "A weighted prime sum", "One side is enough", "Sources"],
  },
  "ideas-why-hard.md": {
    zh: ["已知结果离二分之一有多远", "为什么人们认为解析方法不够", "函数域里为什么能做", "椭圆曲线上的数", "出处"],
    en: ["How far the known results are from one half", "Why analytic methods are thought not to be enough", "Why it can be done over function fields", "Numbers on elliptic curves", "Sources"],
  },
  "ideas-stepanov.md": {
    zh: ["辅助多项式与重数", "重数必须便宜", "一个可以算的例子", "整数上的对应", "出处"],
    en: ["The auxiliary polynomial and multiplicity", "Multiplicity has to be cheap", "A computable example", "The counterpart over the integers", "Sources"],
  },
  "ideas-chebyshev.md": {
    zh: ["一个整数的两种信息", "数值", "卡在哪里", "一族向量的可除性对大小", "出处"],
    en: ["Two pieces of information about one integer", "The numbers", "Where it stalls", "Divisibility against size for a family of vectors", "Sources"],
  },
  "ideas-cm-integers.md": {
    zh: ["不分裂的素数处的形式群", "可除的指数就是素数和", "一个数为什么不够", "换成格之间的映射", "出处"],
    en: ["The formal group at a non-split prime", "The exponent is the prime sum", "Why a single number is not enough", "Maps between lattices instead", "Sources"],
  },
  "ideas-cancellation.md": {
    zh: ["要比较的量", "三条定理", "什么与什么相消", "二分之一从哪里来", "出处"],
    en: ["The quantities compared", "Three theorems", "What cancels", "Where one half comes from", "Sources"],
  },
  "ideas-novelty.md": {
    zh: ["经典的部分", "已知技术用在新场合", "看起来新的", "一览", "社区的反应", "出处"],
    en: ["What is classical", "Known techniques in a new setting", "What looks new", "At a glance", "How it has been received", "Sources"],
  },
  "expert-intro.md": {
    zh: ["这一栏写什么", "五个方向", "状态", "共同的记号", "讨论", "出处"],
    en: ["What the column contains", "The five directions", "The statuses", "Common notation", "Discussion", "Sources"],
  },
  // The five direction pages share one structure (PRD, “对数学家有用”, item 2).
  "expert-analytic.md": { zh: ["这一块证明了什么", "与其他块的接口", "用到的标准结果", "看起来新的地方", "从哪里读起", "还没有可读证明的步骤", "出处"], en: ["What this block proves", "Interface with the other blocks", "Standard results used", "Where it looks new", "Where to start reading", "Steps with no readable proof yet", "Sources"] },
  "expert-cm.md": { zh: ["这一块证明了什么", "与其他块的接口", "用到的标准结果", "看起来新的地方", "从哪里读起", "还没有可读证明的步骤", "出处"], en: ["What this block proves", "Interface with the other blocks", "Standard results used", "Where it looks new", "Where to start reading", "Steps with no readable proof yet", "Sources"] },
  "expert-unitary-theta.md": { zh: ["这一块证明了什么", "与其他块的接口", "用到的标准结果", "看起来新的地方", "从哪里读起", "还没有可读证明的步骤", "出处"], en: ["What this block proves", "Interface with the other blocks", "Standard results used", "Where it looks new", "Where to start reading", "Steps with no readable proof yet", "Sources"] },
  "expert-automorphic.md": { zh: ["这一块证明了什么", "与其他块的接口", "用到的标准结果", "看起来新的地方", "从哪里读起", "还没有可读证明的步骤", "出处"], en: ["What this block proves", "Interface with the other blocks", "Standard results used", "Where it looks new", "Where to start reading", "Steps with no readable proof yet", "Sources"] },
  "expert-galois.md": { zh: ["这一块证明了什么", "与其他块的接口", "用到的标准结果", "看起来新的地方", "从哪里读起", "还没有可读证明的步骤", "出处"], en: ["What this block proves", "Interface with the other blocks", "Standard results used", "Where it looks new", "Where to start reading", "Steps with no readable proof yet", "Sources"] },
  "expert-questions.md": {
    zh: ["怎样定这份清单", "导数", "定理 A", "定理 B", "定理 C", "扭化定理的输入", "背景结果中的缺口", "代码中没有算出的常数", "给专家的问题", "出处"],
    en: ["How the list was drawn up", "Derivatives", "Theorem A", "Theorem B", "Theorem C", "Inputs of the twisting theorem", "Gaps in the background results", "Constants the code does not compute", "Questions for experts", "Sources"],
  },
  "final-statements.md": {
    zh: ["代码", "数学含义", "名字没有被偷换", "约定", "范围", "机器层面的陈述比对", "出处"],
    en: ["The code", "What they say", "No name has been swapped", "Conventions", "Scope", "Machine comparison of the statements", "Sources"],
  },
  "lean-reading.md": {
    zh: ["需要人来读的文件", "Mathlib 的三个定义", "五个最终陈述", "从 (S2) 到其余各条", "通用的读法", "需要人来读和信任的部分", "出处"],
    en: ["The files a human reads", "Three Mathlib definitions", "The five final statements", "From (S2) to the others", "How to read", "What a human has to read and trust", "Sources"],
  },
  "provenance.md": {
    zh: ["本书所讲的代码", "文本", "原始归档", "社区仓库", "出处"],
    en: ["The code this book explains", "The texts", "The original archive", "The community repository", "Sources"],
  },
  "statuses.md": {
    zh: ["七个状态", "次序", "怎么标", "出处的写法", "代码位置", "尚未写成的页面", "常用记号", "出处"],
    en: ["The seven statuses", "Order", "How claims are marked", "How sources are cited", "Code anchors", "Pages not yet written", "Notation used throughout", "Sources"],
  },
};

const FORBIDDEN = [/学习路径/, /学习路线/, /已掌握/, /掌握程度/, /闯关/, /关卡/, /解锁/, /打卡/, /新手/];
const PLACEHOLDERS = [/TODO/i, /TBD/, /FIXME/, /XXX/, /待补/, /待定/, /占位符/, /\(\?\?\)/, /SITE(MATH|CODE|LEAN)\d+TOKEN/];
const mathPattern = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
const wikiPattern = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

let totalErrors = 0;
for (const name of guides) if (!PAGES[`${name}.md`]) { console.log(`${name}.md: not described in scripts/check_overview.mjs (PAGES)`); totalErrors += 1; }
for (const [file, headings] of Object.entries(PAGES)) {
  for (const [language, dir] of [["zh", path.join(siteDir, "content", "overview")], ["en", path.join(siteDir, "content", "en", "overview")]]) {
    const full = path.join(dir, file);
    const name = `${language === "en" ? "en/" : ""}${file}`;
    if (!fs.existsSync(full)) { console.log(`${name}: missing`); totalErrors += 1; continue; }
    const errors = [];
    const src = fs.readFileSync(full, "utf8");

    // Structure.
    if (/^---\s*$/.test(src.split("\n")[0])) errors.push("front matter");
    if (/^# /m.test(src)) errors.push("H1 heading present");
    if (/^#/.test(src)) errors.push("must start with an intro paragraph, not a heading");
    const h2 = [...src.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
    for (const h of headings[language]) if (!h2.some((x) => x.includes(h))) errors.push(`missing H2 containing “${h}”`);
    if (h2.at(-1) !== (language === "zh" ? "出处" : "Sources")) errors.push(`the last section must be “${language === "zh" ? "出处" : "Sources"}”`);
    for (const h of h2) if (/\\\(|\\\[|\$/.test(h)) errors.push(`math in H2 “${h}” renders badly in the page TOC`);
    if (src.includes("{{code-graph}}") !== (file === "code-graph.md")) errors.push("{{code-graph}} belongs exactly in code-graph.md");

    // Math delimiters and KaTeX.
    const count = (re) => (src.match(re) || []).length;
    if (count(/\\\(/g) !== count(/\\\)/g)) errors.push("unbalanced \\( \\)");
    if (count(/\\\[/g) !== count(/\\\]/g)) errors.push("unbalanced \\[ \\]");
    const codeless = src.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
    const prose = codeless.replace(mathPattern, "M");
    if (prose.includes("$")) errors.push("contains $ outside formulas");
    for (const m of src.matchAll(mathPattern)) {
      const tex = (m[1] ?? m[2]).trim();
      try { katex.renderToString(tex, { displayMode: m[1] !== undefined, throwOnError: true, strict: "ignore" }); }
      catch (e) { errors.push(`KaTeX error in “${tex.slice(0, 70)}”: ${e.message.split("\n")[0]}`); }
    }

    // Links: concepts, chapters and parts, papers, site routes; status marks.
    const links = [...codeless.matchAll(wikiPattern)].map((m) => m[1].trim());
    throughAliases += links.filter((id) => !byId.has(id) && id in conceptAliases).length;
    const unknown = [...new Set(links.filter((id) => !resolveConcept(id)))];
    if (unknown.length) errors.push(`unknown concept ids: ${unknown.join(", ")}`);
    for (const [, route] of codeless.matchAll(/\]\(#\/([a-z-]+)/g)) if (!ROUTES.includes(route)) errors.push(`link to unknown route #/${route}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/book\/([a-z0-9-]+)\)/g)) if (!chapterIds.has(id) && !PART_IDS.includes(id) && !(id in chapterAliases)) errors.push(`link to unknown chapter or part ${id}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/c\/([a-z0-9-]+)\)/g)) if (!resolveConcept(id)) errors.push(`link to unknown concept ${id}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/paper\/([a-z0-9-]+)/g)) if (!paperIds.has(id)) errors.push(`link to unknown paper ${id}`);
    for (const [, id] of src.matchAll(/\{\{status:([^}]*)\}\}/g)) if (!registry.statuses[id]) errors.push(`{{status:${id}}} is not a status`);

    // Render with the site renderer.
    const { html } = renderMarkdown(src, resolveConcept);
    if (html.includes("katex-error")) errors.push("rendered HTML contains katex-error");
    if (/SITE(MATH|CODE|LEAN)\d+TOKEN/.test(html)) errors.push("unreplaced placeholder token in HTML");
    if (/class="wiki missing"/.test(html)) errors.push("rendered HTML contains a missing wiki link");
    if (/\[\[|\]\]/.test(html.replace(/<[^>]+>/g, ""))) errors.push("leftover [[ ]] in rendered text");

    // Wording, placeholders, sources only in "出处", never "RH is proved".
    for (const re of FORBIDDEN) if (re.test(prose)) errors.push(`forbidden wording ${re}`);
    for (const re of PLACEHOLDERS) if (re.test(prose)) errors.push(`placeholder token ${re}`);
    if (language === "en" && /[一-鿿]/.test(prose)) errors.push("Chinese characters in the English version");
    errors.push(...sourceRuleProblems(name, src).map(problem => problem.replace(`${name}: `, "")));

    const han = (prose.match(/\p{Script=Han}/gu) || []).length;
    console.log(`${name}: ${h2.length} sections, ${links.length} concept links, ${language === "zh" ? `${han} Han chars, ` : ""}${errors.length} errors`);
    for (const e of errors) console.log(`  error: ${e}`);
    totalErrors += errors.length;
  }
}
if (throughAliases) console.log(`note: ${throughAliases} concept links go through aliases of retired or renamed ids (fix them when the guides are rewritten)`);
console.log(totalErrors ? `FAIL (${totalErrors} errors)` : "OK (0 errors)");
process.exit(totalErrors ? 1 : 0);
