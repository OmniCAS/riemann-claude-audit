// Draws the concept graph of #/graph from the visible graph of src/graph-model.js: closed parts
// and chapters as single nodes (size by the number of concepts behind them), open parts and
// chapters as boxes, concepts as small nodes tinted by their status and framed in the colour of
// their part. Edges go from a prerequisite to what uses it; aggregated edges are wider when more
// dependencies stand behind them. Cytoscape with the dagre layout (compound boxes included).
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";

cytoscape.use(dagre);

/** Text colours of the status badges (src/styles.css), for node fills and outlines. */
export const STATUS_COLORS = {
  certified: "#1d4ed8", "third-party": "#b45309", "code-review": "#0f766e", paper: "#15803d",
  unverified: "#b91c1c", classical: "#475569", conjecture: "#a21caf", mathlib: "#6d28d9", definition: "#be185d",
};

function mix(a, b, share) {
  const parse = hex => (/^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)) : null);
  const x = parse(a), y = parse(b);
  if (!x || !y) return a;
  return `#${x.map((v, i) => Math.round(v * (1 - share) + y[i] * share).toString(16).padStart(2, "0")).join("")}`;
}

function visualLength(text) {
  let total = 0;
  for (const char of text) total += /[⺀-鿿＀-￯]/.test(char) ? 1 : 0.56;
  return total;
}

/**
 * A layout in time linear in the graph, for views too large for dagre (several hundred nodes or
 * edges): the boxes of the parts in the order of the book, flowing in rows; inside a box its
 * chapters or concepts in rows, in their own order. Returns the positions of the leaves (the boxes
 * follow their children). Edges keep their direction; the ranks of dagre are given up.
 */
function gridPositions(nodes, size) {
  const kids = new Map();
  for (const node of nodes) {
    const parent = node.parent ?? "";
    if (!kids.has(parent)) kids.set(parent, []);
    kids.get(parent).push(node);
  }
  const GAP = 14, PAD = 18, LABEL = 26;
  const measure = new Map();
  const boxOf = node => {
    if (measure.has(node.id)) return measure.get(node.id);
    const list = kids.get(node.id);
    let result;
    if (!list) {
      const { width, height } = size(node);
      result = { w: width, h: height, place: (x, y, positions) => { positions[node.id] = { x: x + width / 2, y: y + height / 2 }; } };
    } else {
      const flow = arrange(list, Math.max(260, Math.sqrt(list.reduce((sum, kid) => sum + boxOf(kid).w * boxOf(kid).h, 0)) * 1.6));
      result = { w: flow.w + 2 * PAD, h: flow.h + PAD + LABEL, place: (x, y, positions) => flow.place(x + PAD, y + LABEL, positions) };
    }
    measure.set(node.id, result);
    return result;
  };
  // Rows of boxes no wider than `limit`.
  const arrange = (list, limit) => {
    const rows = [];
    let row = { items: [], w: 0, h: 0 };
    for (const node of list) {
      const box = boxOf(node);
      if (row.items.length && row.w + GAP + box.w > limit) { rows.push(row); row = { items: [], w: 0, h: 0 }; }
      row.items.push(box);
      row.w += (row.items.length > 1 ? GAP : 0) + box.w;
      row.h = Math.max(row.h, box.h);
    }
    if (row.items.length) rows.push(row);
    return {
      w: Math.max(0, ...rows.map(r => r.w)),
      h: rows.reduce((sum, r) => sum + r.h, 0) + GAP * Math.max(0, rows.length - 1),
      place: (x, y, positions) => {
        let top = y;
        for (const r of rows) {
          let left = x;
          for (const box of r.items) { box.place(left, top, positions); left += box.w + GAP; }
          top += r.h + GAP;
        }
      },
    };
  };
  const top = kids.get("") ?? [];
  const area = top.reduce((sum, node) => sum + boxOf(node).w * boxOf(node).h, 0);
  const positions = {};
  arrange(top, Math.max(900, Math.sqrt(area) * 1.5)).place(0, 0, positions);
  return positions;
}

/**
 * `graph`: { nodes, edges } of visibleGraph; `describe(node)`: { label, color, status, written };
 * `onTap(node)`, `onHover(text)`. Returns fit, zoom, select(id), mark(ids), destroy, stats.
 */
export function mountConceptGraph(container, { graph, describe, direction = "TB", focusId = null, fitTo = null, onTap, onHover }) {
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const text = css("--text") || "#1f2937";
  const surface = css("--surface") || "#ffffff";
  const muted = css("--edge") || "#94a3b8";
  const copper = css("--accent-2") || "#a14f1a";
  const accent = css("--accent") || "#0d6b63";
  const maxMembers = Math.max(1, ...graph.nodes.filter(n => n.type === "part" || n.type === "chapter").map(n => n.members.length));
  const elements = [];
  for (const node of graph.nodes) {
    const info = describe(node);
    const data = { id: node.id, label: info.label, type: node.type, color: info.color };
    if (node.parent) data.parent = node.parent;
    if (node.type === "concept") {
      const fill = info.status ? mix(surface, STATUS_COLORS[info.status] ?? muted, info.written ? 0.32 : 0.1) : surface;
      Object.assign(data, { fill, width: Math.min(150, Math.max(46, visualLength(info.label) * 10.5 + 16)), height: 26 });
    } else if (node.type === "part" || node.type === "chapter") {
      // Wide enough for the title on at most two lines; taller and more saturated with more concepts.
      const scale = Math.sqrt(node.members.length / maxMembers);
      const title = info.label.split("\n")[0];
      const width = Math.min(230, Math.max(120, visualLength(title) * 12.5 / 1.6 + 26));
      Object.assign(data, { width, textWidth: width - 14, height: 50 + 26 * scale, fill: mix(surface, info.color, 0.12 + 0.18 * scale) });
    } else {
      data.fill = mix(surface, info.color, node.type === "part-box" ? 0.05 : 0.09);
    }
    elements.push({ data, classes: [node.type, node.id === focusId ? "focus" : "", info.written === false ? "stub" : ""].filter(Boolean).join(" ") });
  }
  const maxWeight = Math.max(2, ...graph.edges.map(e => e.weight));
  // Once something is open down to its concepts, the edges between closed parts and chapters are
  // context: drawn lighter, so that the open part stays readable.
  const typeOf = new Map(graph.nodes.map(n => [n.id, n.type]));
  const anyConcept = graph.nodes.some(n => n.type === "concept");
  for (const [index, edge] of graph.edges.entries()) {
    const context = anyConcept && typeOf.get(edge.source) !== "concept" && typeOf.get(edge.target) !== "concept";
    elements.push({ data: { id: `e${index}`, source: edge.source, target: edge.target, weight: edge.weight, width: 1 + 5 * Math.log(edge.weight + 1) / Math.log(maxWeight + 1) }, classes: context ? "context" : "" });
  }
  const conceptCount = graph.nodes.filter(n => n.type === "concept").length;
  // dagre ranks the nodes along the dependencies; past a few hundred nodes or edges it takes
  // seconds, and the structured grid layout above is used instead.
  const leafCount = graph.nodes.filter(n => !n.type.endsWith("-box")).length;
  const large = leafCount > 150 || graph.edges.length > 350;
  const dataById = new Map(elements.filter(e => !e.data.source).map(e => [e.data.id, e.data]));
  const layout = large
    ? { name: "preset", positions: gridPositions(graph.nodes, node => dataById.get(node.id)), fit: true, padding: 24 }
    : { name: "dagre", rankDir: direction, nodeSep: conceptCount > 200 ? 8 : 18, rankSep: conceptCount > 200 ? 30 : 50, edgeSep: 4, fit: true, padding: 24 };
  const started = performance.now();
  const cy = cytoscape({
    container,
    elements,
    minZoom: 0.05,
    maxZoom: 2.5,
    wheelSensitivity: 0.25,
    // Large graphs: skip textures and label work while panning.
    textureOnViewport: elements.length > 600,
    hideEdgesOnViewport: elements.length > 1500,
    style: [
      { selector: "node", style: {
        label: "data(label)", "font-size": 11, "min-zoomed-font-size": 6, color: text, "text-wrap": "wrap",
        "text-valign": "center", "text-halign": "center", "background-color": "data(fill)",
        "border-width": 2, "border-color": "data(color)", shape: "round-rectangle",
      } },
      { selector: "node.concept", style: { width: "data(width)", height: "data(height)", "text-max-width": 140, "font-size": 10.5 } },
      { selector: "node.concept.stub", style: { "border-style": "dashed" } },
      { selector: "node.part, node.chapter", style: { width: "data(width)", height: "data(height)", "text-max-width": "data(textWidth)", "font-size": 12, "font-weight": 600, "border-width": 2.5 } },
      { selector: "node.chapter", style: { "font-size": 11.5, "font-weight": 500 } },
      { selector: ":parent", style: {
        "text-valign": "top", "text-halign": "center", "text-margin-y": -4, "font-size": 12, "font-weight": 600,
        "border-width": 1.5, "border-style": "solid", padding: 14, "background-opacity": 1, shape: "round-rectangle",
      } },
      { selector: "node.chapter-box", style: { "border-style": "dashed", "font-size": 11, "font-weight": 500 } },
      { selector: "node.focus", style: { "border-width": 4, "border-color": copper, "underlay-color": copper, "underlay-opacity": 0.18, "underlay-padding": 5 } },
      { selector: "edge", style: {
        width: "data(width)", "curve-style": large ? "straight" : "bezier", "line-color": muted, "target-arrow-color": muted,
        "target-arrow-shape": "triangle", "arrow-scale": 0.8, opacity: 0.7,
      } },
      { selector: "edge.context", style: { opacity: 0.18 } },
      { selector: ".dim", style: { opacity: 0.15 } },
      { selector: "edge.near", style: { "line-color": accent, "target-arrow-color": accent, opacity: 1 } },
      { selector: "edge.up", style: { "line-color": copper, "target-arrow-color": copper, opacity: 1 } },
      { selector: "node.match", style: { "border-width": 4, "border-color": copper, "underlay-color": copper, "underlay-opacity": 0.25, "underlay-padding": 6 } },
    ],
    layout,
  });
  const layoutMs = performance.now() - started;

  // The box just opened is shown in full; the rest of the graph stays around it.
  const opened = fitTo ? cy.getElementById(fitTo) : cy.collection();
  if (!opened.empty()) cy.fit(opened, 40);
  // Too small to read when everything is fitted: open at a readable zoom around the focus.
  else if (cy.zoom() < 0.35 && conceptCount > 60) {
    const center = focusId ? cy.getElementById(focusId) : cy.collection();
    cy.zoom(0.45);
    if (!center.empty()) cy.center(center); else cy.center();
  }

  const clear = () => cy.elements().removeClass("dim near up");
  cy.on("mouseover", "node", event => {
    const node = event.target;
    if (node.isParent()) return;
    const near = node.closedNeighborhood();
    cy.elements().not(near).not(near.ancestors()).addClass("dim");
    near.edges().addClass("near");
    container.style.cursor = "pointer";
    const weightIn = node.incomers("edge").reduce((n, e) => n + e.data("weight"), 0);
    const weightOut = node.outgoers("edge").reduce((n, e) => n + e.data("weight"), 0);
    onHover?.({ id: node.id(), weightIn, weightOut });
  });
  cy.on("mouseout", "node", () => { clear(); container.style.cursor = ""; onHover?.(null); });
  cy.on("mouseover", "edge", event => onHover?.({ edge: event.target.data() }));
  cy.on("mouseout", "edge", () => onHover?.(null));
  cy.on("tap", "node", event => onTap?.(graph.nodes.find(n => n.id === event.target.id())));
  cy.on("tap", event => { if (event.target === cy) onTap?.(null); });

  const select = id => {
    const node = cy.getElementById(id);
    if (node.empty()) return false;
    clear();
    const up = node.predecessors(), down = node.successors();
    cy.elements().not(node).not(up).not(down).not(node.ancestors()).not(up.ancestors()).not(down.ancestors()).addClass("dim");
    up.edges().addClass("up");
    down.edges().addClass("near");
    cy.animate({ center: { eles: node }, zoom: Math.max(cy.zoom(), 0.8) }, { duration: 250 });
    return true;
  };
  const restyle = () => cy.style().update();
  document.addEventListener("site-theme-change", restyle);
  return {
    fit: () => cy.animate({ fit: { eles: cy.elements(), padding: 24 } }, { duration: 200 }),
    zoom: factor => cy.animate({ zoom: { level: Math.min(cy.maxZoom(), Math.max(cy.minZoom(), cy.zoom() * factor)), renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } } }, { duration: 150 }),
    select,
    mark: ids => {
      cy.nodes().removeClass("match");
      const nodes = cy.collection(ids.map(id => cy.getElementById(id)).filter(node => !node.empty()));
      nodes.addClass("match");
      if (nodes.length && nodes.length <= 12) cy.animate({ fit: { eles: nodes, padding: 80 } }, { duration: 200 });
      return nodes.length;
    },
    stats: { nodes: cy.nodes().length, edges: cy.edges().length, layoutMs, layout: large ? "grid" : "dagre" },
    destroy: () => { document.removeEventListener("site-theme-change", restyle); cy.destroy(); },
  };
}
