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
const ROUTES = ["c", "book", "lean", "paper", "papers", "list", "results", "graph", "computations", "path", ...guides];

// Required H2 headings (a heading counts when it contains the text), Chinese and English. The last
// heading of every guide is its section of sources.
const PAGES = {
  "build-config.md": {
    zh: ["构建配置", "规模", "会执行代码的部分", "只影响阐释的选项", "出处"],
    en: ["Build configuration", "Size", "Code that runs at build time", "Options that affect elaboration only", "Sources"],
  },
  "code-graph.md": {
    zh: ["读图时注意", "出处"],
    en: ["When reading the graph", "Sources"],
  },
  "community-version.md": {
    zh: ["两个版本的对照", "出处"],
    en: ["The two versions side by side", "Sources"],
  },
  "ideas-problem.md": {
    zh: ["零点与素数", "为什么难", "有限域上为什么能证明", "出处"],
    en: ["Zeros and primes", "Why it is hard", "Why the finite-field case could be proved", "Sources"],
  },
  "ideas-route.md": {
    zh: ["一条单侧的界就够", "可除性对大小", "用一条 theta 提升链代替重数", "零点对极点：Bost 斜率不等式", "平衡给出二分之一", "出处"],
    en: ["A one-sided bound is enough", "Divisibility against size", "A chain of theta lifts in place of multiplicity", "Zeros against poles: Bost's slope inequality", "The balance gives one half", "Sources"],
  },
  "ideas-extensions.md": {
    zh: ["这一页在整理中", "出处"],
    en: ["This page is being compiled", "Sources"],
  },
  "deep-statement.md": {
    zh: ["陈述", "顶层依赖链", "三个输入", "核验状态", "最终组装多载入的文件", "出处"],
    en: ["The statement", "The top of the dependency chain", "Its three inputs", "Status", "Files the final assembly loads in addition", "Sources"],
  },
  "endgame.md": {
    zh: ["要推出什么", "用到的标准事实", "欧拉因子与伽马因子", "从本原特征到全部特征", "右半平面推出 RH", "临界线", "Lean 中的核验", "出处"],
    en: ["What is to be derived", "Standard facts used", "Euler factors and Gamma factors", "From primitive characters to all characters", "RH from the right half-plane", "The critical line", "The check in Lean", "Sources"],
  },
  "final-statements.md": {
    zh: ["代码", "数学含义", "名字没有被偷换", "约定", "范围", "机器层面的陈述比对", "出处"],
    en: ["The code", "What they say", "No name has been swapped", "Conventions", "Scope", "Machine comparison of the statements", "Sources"],
  },
  "lean-reading.md": {
    zh: ["需要人来读的文件", "Mathlib 的三个定义", "五个最终陈述", "本站核验的四个陈述", "通用的读法", "需要人来读和信任的部分", "出处"],
    en: ["The files a human reads", "Three Mathlib definitions", "The five final statements", "The four statements we checked", "How to read", "What a human has to read and trust", "Sources"],
  },
  "open-questions.md": {
    zh: ["机器层面", "四个承重点", "其他要检查的点", "建议的核验顺序", "出处"],
    en: ["Mechanical", "The four load-bearing points", "Other points to check", "A suggested order of verification", "Sources"],
  },
  "our-check.md": {
    zh: ["结果", "核验的是什么", "文件", "整个开发的配置（未运行）", "出处"],
    en: ["Result", "What was checked", "Files", "The configuration for the whole development (not run)", "Sources"],
  },
  "provenance.md": {
    zh: ["步骤", "没有提交号", "已知镜像", "出处"],
    en: ["Procedure", "No commit identifier", "Known mirrors", "Sources"],
  },
  "risk-scan.md": {
    zh: ["读法", "与公理输出一致", "平凡命题", "出处"],
    en: ["Reading the table", "Consistent with the axiom output", "Trivial propositions", "Sources"],
  },
  "statuses.md": {
    zh: ["八个状态", "强弱顺序", "怎么标", "出处的写法", "原始代码与社区版", "代码位置", "尚未写成的页面", "常用记号", "出处"],
    en: ["The eight statuses", "Order of strength", "How claims are marked", "How sources are cited", "Original code and community version", "Code anchors", "Pages not yet written", "Notation used throughout", "Sources"],
  },
  "third-party.md": {
    zh: ["措辞的差别", "这些检查说明什么", "出处"],
    en: ["A difference in wording", "What these checks show", "Sources"],
  },
  "timeline.md": {
    zh: ["一览", "发现与公告", "第一天", "社区仓库与联合声明", "导读与重构", "MIT 的核验记录", "本站的核验", "仍在等待的", "出处"],
    en: ["At a glance", "Discovery and announcement", "The first day", "The community repository and the joint statement", "Reconstructions and guides", "The MIT verification record", "Our checks", "Still awaited", "Sources"],
  },
  "verification-status.md": {
    zh: ["现状一览", "MIT 的核验记录", "社区仓库与独立检查器", "各方的说法与争议", "本书做了什么", "出处"],
    en: ["At a glance", "The MIT verification record", "The community repository and independent checkers", "How the sources word it, and the disputes", "What this book did", "Sources"],
  }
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
    const unknown = [...new Set(links.filter((id) => !byId.has(id)))];
    if (unknown.length) errors.push(`unknown concept ids: ${unknown.join(", ")}`);
    for (const [, route] of codeless.matchAll(/\]\(#\/([a-z-]+)/g)) if (!ROUTES.includes(route)) errors.push(`link to unknown route #/${route}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/book\/([a-z0-9-]+)\)/g)) if (!chapterIds.has(id) && !PART_IDS.includes(id)) errors.push(`link to unknown chapter or part ${id}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/c\/([a-z0-9-]+)\)/g)) if (!byId.has(id)) errors.push(`link to unknown concept ${id}`);
    for (const [, id] of codeless.matchAll(/\]\(#\/paper\/([a-z0-9-]+)/g)) if (!paperIds.has(id)) errors.push(`link to unknown paper ${id}`);
    for (const [, id] of src.matchAll(/\{\{status:([^}]*)\}\}/g)) if (!registry.statuses[id]) errors.push(`{{status:${id}}} is not a status`);

    // Render with the site renderer.
    const { html } = renderMarkdown(src, (id) => byId.get(id));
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
console.log(totalErrors ? `FAIL (${totalErrors} errors)` : "OK (0 errors)");
process.exit(totalErrors ? 1 : 0);
