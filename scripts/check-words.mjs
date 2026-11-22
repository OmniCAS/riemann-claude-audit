// Repository-wide check: fails if the banned English word (the word for a plant's starting kernel)
// or anything shaped like an e-mail address appears in any file name or file of the repository.
// The pattern is assembled from pieces so that this script does not contain the word itself.
//
// Skipped: .git, node_modules, dist, and the Lake build and tool directories (.lake, .tools),
// which are ignored by git and hold third-party code.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const SKIP = new Set([".git", "node_modules", "dist", ".lake", ".tools"]);
const banned = new RegExp(["s", "e", "e", "d"].join(""), "i");
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;

const problems = [];
let files = 0;

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const path = join(dir, name);
    const rel = relative(root, path);
    if (banned.test(name)) problems.push(`${rel}: the banned word in a file or directory name`);
    const info = statSync(path);
    if (info.isDirectory()) { walk(path); continue; }
    if (!info.isFile()) continue;
    files += 1;
    const buffer = readFileSync(path);
    if (buffer.subarray(0, 8192).includes(0)) continue; // binary
    const text = buffer.toString("utf8");
    for (const [what, pattern] of [["the banned word", banned], ["an e-mail address", email]]) {
      const global = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`);
      const hits = [...text.matchAll(global)];
      if (hits.length) problems.push(`${rel}:${lineOf(text, hits[0].index)}: ${what} (${hits.length} occurrence${hits.length > 1 ? "s" : ""})`);
    }
  }
}

walk(root);
if (problems.length) {
  console.error(`check-words: ${problems.length} problem(s) in ${files} files:`);
  for (const problem of problems.slice(0, 60)) console.error(`  ${problem}`);
  if (problems.length > 60) console.error(`  … and ${problems.length - 60} more`);
  process.exit(1);
}
console.log(`check-words: ${files} files, no banned word, no e-mail address`);
