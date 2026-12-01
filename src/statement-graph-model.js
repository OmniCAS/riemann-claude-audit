// The model of the statement graph (#/statement-graph): the statements of chapters 11–25 as nodes
// (content/statement-graph.yaml, English texts in content/en/statement-graph.yaml), with edges
// "X is used in the proof of Y" (`uses`) and "X is a model or a special case of Y" (`models`).
// No DOM code and no imports of content: src/statement-graph.js draws it, and
// scripts/statement-graph.test.mjs checks the data with the same functions.

/** The two kinds of edges, from the statement used to the statement using it. */
export const EDGE_KINDS = ["uses", "models"];

/**
 * The nodes in the order of the file, with English texts attached as `en` and the edges listed
 * once: { nodes, edges: [{ source, target, kind }], byId }.
 */
export function buildStatementGraph(data, english = {}) {
  const nodes = (data?.nodes ?? []).map(node => ({
    ...node,
    uses: node.uses ?? [],
    models: node.models ?? [],
    see: node.see ?? [],
    lean: node.lean ?? {},
    mathlib: node.mathlib ?? [],
    liu: node.liu ?? [],
    en: english?.nodes?.[node.id] ?? {},
  }));
  const byId = new Map(nodes.map(node => [node.id, node]));
  const edges = [];
  for (const node of nodes) for (const kind of EDGE_KINDS) for (const source of node[kind]) edges.push({ source, target: node.id, kind });
  return { nodes, edges, byId };
}

/** The statements used by `id` and those using it, directly: { up, down } (edges of both kinds). */
export function neighbours(graph, id) {
  return {
    up: graph.edges.filter(edge => edge.target === id),
    down: graph.edges.filter(edge => edge.source === id),
  };
}

/** All statements above `id` along `uses` edges (what its proof rests on), without `id`. */
export function ancestors(graph, id) {
  const seen = new Set();
  const stack = [...(graph.byId.get(id)?.uses ?? [])];
  while (stack.length) {
    const current = stack.pop();
    if (seen.has(current) || !graph.byId.has(current)) continue;
    seen.add(current);
    stack.push(...graph.byId.get(current).uses);
  }
  return seen;
}

/** A cycle of the graph (edges of both kinds) as a list of ids, or null. */
export function findCycle(graph) {
  const state = new Map();
  const path = [];
  const out = new Map(graph.nodes.map(node => [node.id, []]));
  for (const edge of graph.edges) out.get(edge.source)?.push(edge.target);
  const visit = id => {
    state.set(id, 1);
    path.push(id);
    for (const next of out.get(id) ?? []) {
      if (state.get(next) === 1) return [...path.slice(path.indexOf(next)), next];
      if (!state.has(next)) { const cycle = visit(next); if (cycle) return cycle; }
    }
    path.pop();
    state.set(id, 2);
    return null;
  };
  for (const node of graph.nodes) if (!state.has(node.id)) { const cycle = visit(node.id); if (cycle) return cycle; }
  return null;
}

/**
 * The problems of the data, as messages. `context`:
 *   statuses: the seven status ids; pages: Map id -> { written } of content/registry.yaml (and its
 *   aliases); anchors: Map key -> { declarations: Map name -> "path:line" } of content/liu-anchors.json;
 *   sources: the text of the sections "出处"/"Sources" of all written pages, zh and en;
 *   checkText(where, text): further problems of a displayed text (formulas, rules of the site).
 */
export function checkStatementGraph(graph, { statuses, pages, anchors, sources, checkText = () => [] }) {
  const problems = [];
  const seen = new Set();
  const anchorNames = new Map();
  for (const anchor of anchors.values()) for (const [name, where] of anchor.declarations) anchorNames.set(name, where);
  for (const node of graph.nodes) {
    const where = `node ${node.id}`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(node.id ?? "")) problems.push(`${where}: the id must be lower-case words joined by hyphens`);
    if (seen.has(node.id)) problems.push(`${where}: duplicate id`);
    seen.add(node.id);
    for (const field of ["title", "statement", "ref"]) {
      if (!node[field] || typeof node[field] !== "string") problems.push(`${where}: missing ${field} (zh)`);
      if (!node.en[field] || typeof node.en[field] !== "string") problems.push(`${where}: missing ${field} (en)`);
    }
    if (!statuses.includes(node.status)) problems.push(`${where}: status “${node.status}” is not one of ${statuses.join(", ")}`);
    if (node.step !== undefined && !statuses.includes(node.step)) problems.push(`${where}: step “${node.step}” is not one of ${statuses.join(", ")}`);
    const page = pages.get(node.page);
    if (!page) problems.push(`${where}: page “${node.page}” is not a concept`);
    else if (!page.written) problems.push(`${where}: page “${node.page}” is not written`);
    for (const id of node.see) if (!pages.has(id)) problems.push(`${where}: see “${id}” is not a concept`);
    for (const kind of EDGE_KINDS) {
      if (!Array.isArray(node[kind])) { problems.push(`${where}: ${kind} must be a list`); continue; }
      for (const id of node[kind]) {
        if (!graph.byId.has(id)) problems.push(`${where}: ${kind} “${id}” is not a node`);
        if (id === node.id) problems.push(`${where}: ${kind} itself`);
      }
      if (new Set(node[kind]).size !== node[kind].length) problems.push(`${where}: ${kind} lists a node twice`);
    }
    for (const id of node.models) if (node.uses.includes(id)) problems.push(`${where}: “${id}” is both used and a model`);
    // Lean declarations of grh/src: named in the Liu anchors or in the Sources of a page; the
    // location agrees with the anchors when they give one.
    for (const [name, location] of Object.entries(node.lean)) {
      if (!/^[^\s:]+\.lean:\d+$/.test(String(location))) problems.push(`${where}: Lean ${name}: location “${location}” is not path.lean:line`);
      const anchored = anchorNames.get(name);
      if (anchored && anchored !== String(location)) problems.push(`${where}: Lean ${name} is at ${anchored} by the Liu anchors, not ${location}`);
      if (!anchored && !sources.includes(`\`${name}\``)) problems.push(`${where}: Lean ${name} is neither in content/liu-anchors.json nor in the Sources of a page`);
    }
    for (const name of node.mathlib) if (!sources.includes(`\`${name}\``)) problems.push(`${where}: Mathlib ${name} is not in the Sources of a page`);
    for (const key of node.liu) if (!anchors.has(key)) problems.push(`${where}: Liu “${key}” is not a key of content/liu-anchors.json`);
    if (node.note !== undefined && (!node.note || !node.en.note)) problems.push(`${where}: a note needs both languages`);
    for (const field of ["title", "statement", "note"]) {
      problems.push(...checkText(`${where} (zh) ${field}`, node[field] ?? ""));
      problems.push(...checkText(`${where} (en) ${field}`, node.en[field] ?? ""));
    }
  }
  const cycle = findCycle(graph);
  if (cycle) problems.push(`the graph has a cycle: ${cycle.join(" → ")}`);
  return problems;
}
