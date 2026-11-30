import { test } from "node:test";
import assert from "node:assert/strict";
import { buildGraphModel, neighbourhood, visibleGraph } from "../src/graph-model.js";

// Two parts; part p1 has chapters a (x, y) and b (z); part p2 has chapter c (u, v).
const concepts = [
  { id: "x", deps: [] }, { id: "y", deps: ["x"] }, { id: "z", deps: ["y"] },
  { id: "u", deps: ["x", "z"], status: "reconstruction" }, { id: "v", deps: ["u", "y"], status: "statement" },
];
const parts = [
  { id: "p1", chapters: [{ id: "a", sections: ["x", "y"] }, { id: "b", sections: ["z"] }] },
  { id: "p2", chapters: [{ id: "c", sections: ["u", "v"] }] },
];
const model = buildGraphModel(concepts, parts);
const edge = (graph, s, t) => graph.edges.find(e => e.source === s && e.target === t)?.weight ?? 0;

test("closed parts are single nodes and the dependencies between them are aggregated", () => {
  const graph = visibleGraph(model);
  assert.deepEqual(graph.nodes.map(n => [n.id, n.type, n.members.length]), [["p1", "part", 3], ["p2", "part", 2]]);
  assert.equal(edge(graph, "p1", "p2"), 3); // x→u, z→u, y→v
  assert.equal(graph.edges.length, 1);
});

test("an open part shows its chapters, an open chapter its concepts, inside boxes", () => {
  const graph = visibleGraph(model, { open: new Set(["p1", "a"]) });
  const byId = new Map(graph.nodes.map(n => [n.id, n]));
  assert.equal(byId.get("p1").type, "part-box");
  assert.equal(byId.get("a").type, "chapter-box");
  assert.equal(byId.get("x").parent, "a");
  assert.equal(byId.get("b").type, "chapter");
  assert.equal(edge(graph, "x", "y"), 1);
  assert.equal(edge(graph, "y", "b"), 1);
  assert.equal(edge(graph, "x", "p2"), 1);
  assert.equal(edge(graph, "y", "p2"), 1);
  assert.equal(edge(graph, "b", "p2"), 1);
});

test("filters remove concepts from nodes, counts and edges", () => {
  const graph = visibleGraph(model, { keep: c => c.status !== "statement" });
  assert.equal(graph.nodes.find(n => n.id === "p2").members.length, 1);
  assert.equal(edge(graph, "p1", "p2"), 2);
});

test("focus mode shows the k-step neighbourhood, in either direction", () => {
  assert.deepEqual([...neighbourhood(model, "u", 1).keys()].sort(), ["u", "v", "x", "z"]);
  assert.deepEqual([...neighbourhood(model, "u", 2, "up").keys()].sort(), ["u", "x", "y", "z"]);
  assert.deepEqual([...neighbourhood(model, "x", 1, "down").keys()].sort(), ["u", "x", "y"]);
  const graph = visibleGraph(model, { focus: "u", k: 1 });
  assert.equal(graph.shownConcepts, 4);
  assert.ok(graph.nodes.every(n => n.type === "concept" || n.type === "part-box"));
  assert.equal(edge(graph, "z", "u"), 1);
});

test("a graph of 700 concepts collapses to its parts quickly", () => {
  const many = [], book = [];
  for (let p = 0; p < 15; p++) {
    const chapters = [];
    for (let c = 0; c < 6; c++) {
      const sections = [];
      for (let i = 0; i < 8; i++) {
        const id = `c-${p}-${c}-${i}`, n = many.length;
        many.push({ id, deps: n ? [many[Math.floor(n * 0.7)].id, many[n - 1].id].filter((d, j, a) => a.indexOf(d) === j && d !== id) : [] });
        sections.push(id);
      }
      chapters.push({ id: `ch-${p}-${c}`, sections });
    }
    book.push({ id: `part-${p}`, chapters });
  }
  const big = buildGraphModel(many, book);
  const start = performance.now();
  const graph = visibleGraph(big);
  assert.equal(graph.nodes.length, 15);
  assert.ok(performance.now() - start < 200);
  assert.equal(visibleGraph(big, { open: new Set(["part-3"]) }).nodes.filter(n => n.type === "chapter").length, 6);
});
