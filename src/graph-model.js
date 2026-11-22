// The model of the concept graph (#/graph, src/concept-graph.js draws it). With several hundred
// concepts the whole graph is not readable, so the graph is shown at three levels:
//
//   - a part of the book that is closed is one node; its concepts' dependencies are aggregated
//     into weighted edges between the visible nodes;
//   - an open part is a box holding one node per chapter;
//   - an open chapter is a box holding its concepts.
//
// In focus mode the graph shows the k-step neighbourhood of one concept instead (what it uses,
// what uses it, or both), concept by concept, inside the boxes of their parts. Filters (status,
// kind, written or not) remove concepts from the nodes, the counts and the edges. No DOM code:
// scripts/graph.test.mjs tests it.

/**
 * `concepts`: [{ id, deps, status, kind, written }]; `parts`: [{ id, chapters: [{ id, sections }] }]
 * in the order of the book. Concepts not placed in the book are put in a part "unplaced".
 */
export function buildGraphModel(concepts, parts) {
  const conceptById = new Map(concepts.map(concept => [concept.id, concept]));
  const chapterOf = new Map();
  const partOf = new Map();
  const chapterPart = new Map();
  const partList = parts.map(part => ({ id: part.id, chapters: part.chapters.map(chapter => chapter.id) }));
  for (const part of parts) for (const chapter of part.chapters) {
    chapterPart.set(chapter.id, part.id);
    for (const id of chapter.sections ?? []) if (conceptById.has(id)) { chapterOf.set(id, chapter.id); partOf.set(id, part.id); }
  }
  const unplaced = concepts.filter(concept => !chapterOf.has(concept.id)).map(concept => concept.id);
  if (unplaced.length) {
    partList.push({ id: "unplaced", chapters: ["unplaced-chapter"] });
    chapterPart.set("unplaced-chapter", "unplaced");
    for (const id of unplaced) { chapterOf.set(id, "unplaced-chapter"); partOf.set(id, "unplaced"); }
  }
  const dependents = new Map(concepts.map(concept => [concept.id, []]));
  for (const concept of concepts) for (const dep of concept.deps ?? []) dependents.get(dep)?.push(concept.id);
  const chapterConcepts = new Map();
  for (const concept of concepts) {
    const chapter = chapterOf.get(concept.id);
    if (!chapterConcepts.has(chapter)) chapterConcepts.set(chapter, []);
    chapterConcepts.get(chapter).push(concept.id);
  }
  return { conceptById, chapterOf, partOf, chapterPart, parts: partList, dependents, chapterConcepts };
}

/** The concepts within `k` steps of `id`: along deps ("up"), dependents ("down") or both. */
export function neighbourhood(model, id, k = 2, direction = "both") {
  const seen = new Map([[id, 0]]);
  let frontier = [id];
  for (let step = 1; step <= k && frontier.length; step++) {
    const next = [];
    for (const current of frontier) {
      const around = [
        ...(direction !== "down" ? model.conceptById.get(current)?.deps ?? [] : []),
        ...(direction !== "up" ? model.dependents.get(current) ?? [] : []),
      ];
      for (const other of around) if (model.conceptById.has(other) && !seen.has(other)) { seen.set(other, step); next.push(other); }
    }
    frontier = next;
  }
  return seen;
}

/**
 * The visible graph. `open`: ids of open parts and chapters; `keep(concept)`: the filter;
 * `focus`/`k`/`direction`: focus mode. Returns { nodes, edges, shownConcepts }: nodes are
 * { id, type: part|chapter|concept, parent, members (concept ids behind the node), distance }
 * and edges { source, target, weight } from a prerequisite to what uses it.
 */
export function visibleGraph(model, { open = new Set(), keep = () => true, focus = null, k = 2, direction = "both" } = {}) {
  const kept = id => {
    const concept = model.conceptById.get(id);
    return concept && keep(concept);
  };
  const nodes = new Map();
  const rep = new Map();
  const add = (id, type, parent = null, extra = {}) => {
    if (!nodes.has(id)) nodes.set(id, { id, type, parent, members: [], ...extra });
    return nodes.get(id);
  };
  if (focus && model.conceptById.has(focus)) {
    const near = neighbourhood(model, focus, k, direction);
    for (const [id, distance] of near) {
      if (id !== focus && !kept(id)) continue;
      const part = model.partOf.get(id);
      add(part, "part").members.push(id);
      add(id, "concept", part, { distance }).members.push(id);
      rep.set(id, id);
    }
  } else {
    for (const part of model.parts) {
      const partOpen = open.has(part.id);
      for (const chapter of part.chapters) {
        const chapterOpen = partOpen && open.has(chapter);
        for (const id of model.chapterConcepts.get(chapter) ?? []) {
          if (!kept(id)) continue;
          if (!partOpen) { add(part.id, "part").members.push(id); rep.set(id, part.id); continue; }
          add(part.id, "part-box").members.push(id);
          if (!chapterOpen) { add(chapter, "chapter", part.id).members.push(id); rep.set(id, chapter); continue; }
          add(chapter, "chapter-box", part.id).members.push(id);
          add(id, "concept", chapter).members.push(id);
          rep.set(id, id);
        }
      }
    }
  }
  const weights = new Map();
  for (const [id, target] of rep) {
    for (const dep of model.conceptById.get(id).deps ?? []) {
      const source = rep.get(dep);
      if (!source || source === target) continue;
      const key = `${source}\u0000${target}`;
      weights.set(key, (weights.get(key) ?? 0) + 1);
    }
  }
  const edges = [...weights].map(([key, weight]) => {
    const [source, target] = key.split("\u0000");
    return { source, target, weight };
  });
  // In focus mode the part nodes are boxes around the concepts.
  if (focus) for (const node of nodes.values()) if (node.type === "part") node.type = "part-box";
  return { nodes: [...nodes.values()], edges, shownConcepts: rep.size };
}
