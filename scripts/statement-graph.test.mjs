// The statement graph (content/statement-graph.yaml, content/en/statement-graph.yaml; the view is
// #/statement-graph). Checks that every node's page exists and is written, that every edge joins
// two nodes, that the graph is acyclic, that every status is one of the seven, that every Lean
// name is in content/liu-anchors.json (at the same place) or in the Sources of a page, that every
// Liu key is an anchor, and that the texts render and follow the rules of the site.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import katex from "katex";

import { STATUS_ORDER } from "../src/status-info.js";
import { ancestors, buildStatementGraph, checkStatementGraph, findCycle } from "../src/statement-graph-model.js";
import { sourceRuleProblems } from "./content-rules.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const content = path.join(root, "content");
const load = file => yaml.load(fs.readFileSync(path.join(content, file), "utf8")) ?? {};

const graph = buildStatementGraph(load("statement-graph.yaml"), load("en/statement-graph.yaml"));

// Concept pages: the registry with its aliases; a page is written when content/concepts/<id>.md exists.
const registry = load("registry.yaml");
const pages = new Map();
for (const concept of registry.concepts ?? []) pages.set(concept.id, { written: fs.existsSync(path.join(content, "concepts", `${concept.id}.md`)) });
for (const [alias, target] of Object.entries(registry.aliases ?? {})) if (!pages.has(alias) && pages.has(target)) pages.set(alias, pages.get(target));

// Liu anchors: key -> declarations (name -> path:line).
const anchorData = JSON.parse(fs.readFileSync(path.join(content, "liu-anchors.json"), "utf8"));
const anchors = new Map();
for (const row of anchorData.rows ?? []) {
  if (!anchors.has(row.key)) anchors.set(row.key, { declarations: new Map() });
  for (const declaration of row.declarations ?? []) anchors.get(row.key).declarations.set(declaration.name, `${declaration.path}:${declaration.line}`);
}

// The sections "出处" / "Sources" of every written page, in both languages.
const sourceSections = [];
for (const dir of ["concepts", "en/concepts"]) {
  for (const name of fs.readdirSync(path.join(content, dir)).filter(file => file.endsWith(".md"))) {
    const text = fs.readFileSync(path.join(content, dir, name), "utf8");
    const at = text.search(/^## (出处|Sources)\s*$/m);
    if (at >= 0) sourceSections.push(text.slice(at));
  }
}
const sources = sourceSections.join("\n");

/** Formulas render with KaTeX; no sources, addresses or claims that RH is proved in the texts. */
function checkText(where, text) {
  const problems = [];
  for (const match of String(text).matchAll(/\\\(([\s\S]*?)\\\)/g)) {
    try { katex.renderToString(match[1], { throwOnError: true, strict: "ignore" }); }
    catch (error) { problems.push(`${where}: formula does not render: ${match[1].slice(0, 40)} (${String(error.message).slice(0, 60)})`); }
  }
  if (/\\\[|\$\$/.test(text)) problems.push(`${where}: no display formulas in a statement`);
  problems.push(...sourceRuleProblems(where, text));
  return problems;
}

test("the statement graph passes the checks of its data", () => {
  const problems = checkStatementGraph(graph, { statuses: STATUS_ORDER, pages, anchors, sources, checkText });
  assert.deepEqual(problems, []);
});

test("it has about forty statements, and every one leads to a final statement", () => {
  assert.ok(graph.nodes.length >= 30 && graph.nodes.length <= 50, `${graph.nodes.length} nodes`);
  const finals = ["s1", "s2", "s3", "s4"];
  for (const id of finals) assert.ok(graph.byId.has(id), `final statement ${id}`);
  const down = new Map(graph.nodes.map(node => [node.id, []]));
  for (const edge of graph.edges) down.get(edge.source).push(edge.target);
  for (const node of graph.nodes) {
    const seen = new Set([node.id]);
    const stack = [node.id];
    while (stack.length) for (const next of down.get(stack.pop())) if (!seen.has(next)) { seen.add(next); stack.push(next); }
    assert.ok(finals.some(id => seen.has(id)), `${node.id} leads to no final statement`);
  }
});

test("the final statements are labelled as conjectures, and Theorems A, B and C as statements", () => {
  for (const id of ["s1", "s2", "s3", "s4"]) {
    assert.equal(graph.byId.get(id).status, "conjecture", `${id}: the final statements are never labelled proved`);
    assert.equal(graph.byId.get(id).step, "proof");
  }
  for (const id of ["theorem-a", "theorem-b", "theorem-c"]) assert.equal(graph.byId.get(id).status, "statement");
  // The route rests on the three theorems.
  const above = ancestors(graph, "s1");
  for (const id of ["theorem-a", "theorem-b", "theorem-c", "criterion", "one-sided-bound", "main-inequality"]) assert.ok(above.has(id), `s1 rests on ${id}`);
});

test("the check finds missing nodes, unknown statuses, cycles and unknown Lean names", () => {
  const bad = buildStatementGraph({
    nodes: [
      { id: "x", title: "x", statement: "x", ref: "1", status: "proof", page: "one-sided-criterion", uses: ["y"] },
      { id: "y", title: "y", statement: "y", ref: "1", status: "proved", page: "no-such-page", uses: ["x", "z"], lean: { "New.no_such_name": "New/X.lean:1" } },
    ],
  }, { nodes: { x: { title: "x", statement: "x", ref: "1" }, y: { title: "y", statement: "y", ref: "1" } } });
  assert.deepEqual(findCycle(bad), ["x", "y", "x"]);
  const problems = checkStatementGraph(bad, { statuses: STATUS_ORDER, pages, anchors, sources });
  for (const fragment of ["status “proved”", "page “no-such-page”", "uses “z” is not a node", "New.no_such_name is neither", "cycle"]) {
    assert.ok(problems.some(problem => problem.includes(fragment)), `expected a problem with “${fragment}”`);
  }
});
