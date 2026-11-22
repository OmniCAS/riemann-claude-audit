// Mathematics outside TeX: every formula shown on the site must be written as \( … \) or \[ … \]
// (rendered by KaTeX), never as bare Unicode or ASCII mathematics. Checks every text the site
// displays — the registry (titles, summaries, plans), the book (part and chapter titles and
// introductions), the home page, the reading path, the computations, the Lean notes, the guides
// and the concept pages, in both languages — after removing code, TeX, links and status marks.
//
// Flags: mathematical Unicode symbols (Σ ≤ ≠ ≈ → ↦ ∈ ⊗ √ ∞ ℂ ℓ − …), Greek letters and Ш used as
// symbols, sub- and superscript characters, `_` / `^` scripts, “Re s” / “Im s”, and equations or
// inequalities between short tokens (p=3, x>1).
//
// Usage: node scripts/check-math.mjs [--list] [--only=<file substring>]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import katex from "katex";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const content = path.join(root, "content");
const args = process.argv.slice(2);
const list = args.includes("--list");
const only = args.find((a) => a.startsWith("--only="))?.slice(7);

const SYMBOLS = "Σ∑∏∫∮∂∇√∛∞≤≥≦≧≠≈≅≡≢≍∼≃≪≫∈∉∋⊂⊆⊃⊇⊊∪∩∖×÷±∓→←↔↦⇒⇐⇔⟶⟹⟺↪↠⊗⊕⊞⊠⊙∘′″‴∗⋆∨∧¬∀∃∄⌊⌋⌈⌉⟨⟩∥∣∤ℂℝℤℚℕℙℍℓℏ℘ℑℜ𝔽𝔸𝔾−∅";
const SCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁱⁿ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜ";
const PATTERNS = [
  ["symbol", new RegExp(`[${SYMBOLS}${SCRIPTS}]|[\\u{1D400}-\\u{1D7FF}]`, "u")],
  ["Greek letter or Ш", /[Α-Ωα-ωϑϕϵШ]/u],
  ["script _ or ^", /[A-Za-z0-9)\]}][_^][A-Za-z0-9{(\-+*]/],
  ["Re s / Im s", /\b(?:Re|Im)\s*\(?\s*[sz]\b/],
  ["middle dot between symbols", /[A-Za-z0-9)]\s?·\s?[A-Za-z0-9(]/],
  ["equation or inequality", /(?<![\w=<>!:/.-])[A-Za-z0-9)]{1,3}\s?[=<>]\s?[-]?[A-Za-z0-9(](?![\w-]*[:/])/],
];

/** The text with code, TeX, link targets, status marks, URLs and HTML tags removed. */
function strip(text) {
  return String(text ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`\n]*`/g, " ")
    .replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\[\[[^\]|]+\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[[^\]]+\]\]/g, " ")
    .replace(/\{\{status:[^}]*\}\}/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/<[^>\n]+>/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    // Labels of statements such as (S1′), (ZF*) are names, not formulas.
    .replace(/\((?:S|ZF|GRH|RH)\d*′?\*?\)/g, " ");
}

const problems = [];
let formulas = 0;
function scan(where, text) {
  if (only && !where.includes(only)) return;
  for (const m of String(text ?? "").replace(/```[\s\S]*?```|`[^`\n]*`/g, " ").matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g)) {
    formulas++;
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: "ignore" }); }
    catch (error) { problems.push({ where, name: "formula does not render", snippet: `${(m[1] ?? m[2]).slice(0, 50)} — ${String(error.message).slice(0, 60)}` }); }
  }
  const stripped = strip(text);
  for (const [name, pattern] of PATTERNS) {
    const global = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g");
    for (const m of stripped.matchAll(global)) {
      const at = m.index;
      const snippet = stripped.slice(Math.max(0, at - 18), at + 22).replace(/\s+/g, " ").trim();
      problems.push({ where, name, snippet });
      break;
    }
  }
}

// Keys whose values are not displayed text (ids, paths, code, citations as labels, Lean code).
const SKIP = new Set(["id", "deps", "code", "spine", "layer", "kind", "status", "file", "url", "items", "decls", "mathlib", "module",
  "name", "href", "sources", "script", "output", "part", "concepts", "schemaVersion", "color", "aliases", "manuscript", "papers",
  "chapters", "sections", "guide", "background", "appendix", "targets", "lean", "source", "figure"]);
function walk(where, value, key = "") {
  if (SKIP.has(key) && !(key === "concepts" && value && !Array.isArray(value)) && !(key === "concepts" && Array.isArray(value) && value.some((v) => typeof v === "object"))) return;
  if (typeof value === "string") scan(where, value);
  else if (Array.isArray(value)) value.forEach((item, i) => walk(`${where}[${i}]`, item));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(`${where}.${k}`, v, k);
}
const loadYaml = (file) => yaml.load(fs.readFileSync(path.join(content, file), "utf8")) ?? {};

for (const file of ["registry.yaml", "en/registry.yaml", "home.yaml", "reading-path.yaml", "computations.yaml", "en/computations.yaml"]) {
  if (fs.existsSync(path.join(content, file))) walk(file, loadYaml(file));
}
// The book: titles and introductions of parts and chapters (the section lists are ids).
const book = loadYaml("book.yaml");
for (const part of [...(book.parts ?? []), { chapters: book.appendices ?? [] }]) {
  if (part.id) { walk(`book.yaml ${part.id}.title`, part.title); walk(`book.yaml ${part.id}.intro`, part.intro); }
  for (const chapter of part.chapters ?? []) { walk(`book.yaml ${chapter.id}.title`, chapter.title); walk(`book.yaml ${chapter.id}.intro`, chapter.intro); }
}
if (book.intro) walk("book.yaml intro", book.intro);
// Lean notes only (the rest is Lean code).
for (const file of ["lean-concepts.yaml", "en/lean-concepts.yaml"]) {
  for (const [id, entry] of Object.entries(loadYaml(file).concepts ?? {})) walk(`${file} ${id}.note`, entry?.note);
}
// Markdown: concept pages, guides, the book's introduction.
for (const dir of ["concepts", "en/concepts", "overview", "en/overview", "book", "en/book"]) {
  const full = path.join(content, dir);
  if (!fs.existsSync(full)) continue;
  for (const name of fs.readdirSync(full).filter((n) => n.endsWith(".md")).sort()) scan(`${dir}/${name}`, fs.readFileSync(path.join(full, name), "utf8"));
}

const files = new Map();
for (const p of problems) {
  const file = p.where.split(/[ .\[]/)[0] === "book" ? "book.yaml" : p.where.replace(/ .*/, "").replace(/\.(concepts|layers)\..*/, "");
  files.set(file, (files.get(file) ?? 0) + 1);
}
if (list) for (const p of problems) console.log(`${p.where}: ${p.name}: …${p.snippet}…`);
console.log(`check-math: ${formulas} formulas; ${problems.length} problems (mathematics outside TeX or formulas that do not render)${problems.length ? ` (${[...files].map(([f, n]) => `${f} ${n}`).join(", ")})` : ""}`);
process.exit(problems.length ? 1 : 0);
