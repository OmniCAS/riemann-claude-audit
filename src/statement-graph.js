// The statement graph (#/statement-graph): the statements of chapters 11–25 (content/statement-graph.yaml,
// English texts in content/en/statement-graph.yaml; the model is src/statement-graph-model.js), drawn
// top-down from the inputs to the final statements with cytoscape and dagre, coloured by status. A
// click on a statement shows it in the side panel: statement, status, page, Lean declarations and the
// place in Liu's text. What is opened from the panel (a statement it uses, its concept page) opens in
// the panel, with a way back and a link to the full page.
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";
import yaml from "js-yaml";

import source from "../content/statement-graph.yaml?raw";
import englishSource from "../content/en/statement-graph.yaml?raw";
import { STATUS_COLORS } from "./concept-graph.js";
import { byId as conceptById, conceptAliases, statuses } from "./data.js";
import { pageOfConcept } from "./book.js";
import { lang, tr } from "./i18n.js";
import { escapeHTML, renderMarkdown, renderMathText } from "./markdown.js";
import { paperById } from "./papers.js";
import { plainMath } from "./plain-math.js";
import { STATUS_DESCRIPTION, STATUS_ORDER } from "./status-info.js";
import { ancestors, buildStatementGraph, neighbours } from "./statement-graph-model.js";

cytoscape.use(dagre);

const data = yaml.load(source) ?? {};
const english = yaml.load(englishSource) ?? {};
const graph = buildStatementGraph(data, english);

const GRH_BLOB = "https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/";
const MATHLIB_FIND = "https://leanprover-community.github.io/mathlib4_docs/find/?pattern=";
const LIU = "paper-liu-rhythm";

const field = (node, key) => (lang === "en" && node.en[key] ? node.en[key] : node[key] ?? "");
const resolveConcept = id => conceptById.get(id) ?? conceptById.get(conceptAliases.get(id));
const statusBadge = id => `<span class="badge status status-${escapeHTML(id)}" title="${escapeHTML(tr(...(STATUS_DESCRIPTION[id] ?? [id, id])))}">${escapeHTML(statuses[id] ?? id)}</span>`;

/** "theorem 5.7" → "Theorem 5.7" / "定理 5.7"; "section b.6" → "§B.6"; letters of appendices upper case. */
const LIU_KINDS = { theorem: "定理", lemma: "引理", proposition: "命题", corollary: "推论", definition: "定义", remark: "注" };
function liuLabel(key) {
  const [kind, number = ""] = key.split(" ");
  const shown = number.replace(/^[a-z]/, letter => letter.toUpperCase());
  if (kind === "section") return `§${shown}`;
  return lang === "en" ? `${kind[0].toUpperCase()}${kind.slice(1)} ${shown}` : `${LIU_KINDS[kind] ?? kind} ${shown}`;
}

/** The chapter of a concept page, for the panel: "第 16 章" / "Chapter 16". */
function chapterOf(id) {
  const page = pageOfConcept(id);
  const number = page?.chapter?.number;
  return number ? tr(`第 ${number} 章`, `Chapter ${number}`) : "";
}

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
 * Draws the page into `app`. `selected`: a node id to open; `onSelect(id)`: called when the
 * selection changes (to keep it in the address). Returns { destroy }.
 */
export function mountStatementGraph(app, { selected = null, onSelect = () => {} } = {}) {
  const counts = STATUS_ORDER.map(status => [status, graph.nodes.filter(node => node.status === status).length]).filter(([, n]) => n);
  const intro = lang === "en" && english.intro ? english.intro : data.intro ?? "";
  app.innerHTML = `
    <div class="graph-page sg-page">
      <div class="graph-toolbar sg-toolbar">
        <h1 class="sg-title">${tr("陈述依赖图", "Statement graph")} <small>${tr(`第 11–25 章 · ${graph.nodes.length} 条陈述 · ${graph.edges.length} 条边`, `Chapters 11–25 · ${graph.nodes.length} statements · ${graph.edges.length} edges`)}</small></h1>
        <div class="zoom-buttons" role="group" aria-label="${tr("缩放", "Zoom")}">
          <button type="button" class="button" data-sg-zoom="out" aria-label="${tr("缩小", "Zoom out")}">−</button>
          <button type="button" class="button" data-sg-zoom="fit">${tr("适应窗口", "Fit")}</button>
          <button type="button" class="button" data-sg-zoom="in" aria-label="${tr("放大", "Zoom in")}">+</button>
        </div>
      </div>
      <div class="graph-legend sg-legend">
        ${counts.map(([status, n]) => `<span class="legend-item" title="${escapeHTML(tr(...STATUS_DESCRIPTION[status]))}"><i class="sg-swatch" style="--c:${STATUS_COLORS[status]}"></i>${escapeHTML(statuses[status] ?? status)} ${n}</span>`).join("")}
        <span class="legend-item"><i class="sg-edge"></i>${tr("用于证明", "used in the proof")}</span>
        <span class="legend-item"><i class="sg-edge sg-edge-model"></i>${tr("原型或特例", "model or special case")}</span>
      </div>
      <div class="graph-body">
        <div class="graph-canvas" id="sg-canvas" role="img" aria-label="${tr("陈述依赖图", "Statement graph")}"><div class="graph-loading">${tr("布局中…", "Laying out…")}</div></div>
        <aside class="graph-info sg-info" id="sg-info" aria-live="polite"></aside>
      </div>
    </div>`;
  const info = app.querySelector("#sg-info");
  const container = app.querySelector("#sg-canvas");

  // ---------------------------------------------------------------- the panel
  let trail = [];
  const nodeChip = (id, kind = "uses") => {
    const node = graph.byId.get(id);
    if (!node) return "";
    return `<button type="button" class="chip sg-chip${kind === "models" ? " sg-chip-model" : ""}" data-sg-node="${escapeHTML(id)}"><i class="dot status-${escapeHTML(node.status)}"></i>${renderMathText(field(node, "title"))}</button>`;
  };
  const helpHTML = () => `
    <div class="graph-help">
      <h3>${tr("陈述依赖图", "Statement graph")}</h3>
      <p>${renderMathText(intro)}</p>
      <ul>
        <li>${tr("点击一条陈述：在这里看它的精确陈述、状态、所在页、Lean 声明与 Liu 原文的位置，并高亮它用到的（铜色）与用到它的陈述。", "Click a statement: its exact statement, status, page, Lean declarations and place in Liu's text appear here, and what it uses (copper) and what uses it are highlighted.")}</li>
        <li>${tr("最终陈述 (S1)–(S4) 是猜想；标签说的是“由上游推出它”这一步：书中给出完整证明。它们的成立依赖于只给出陈述的定理 A、B、C。", "The final statements (S1)–(S4) are conjectures; their label says that the step from the statements above is proved in the book. They rest on Theorems A, B and C, which are only stated.")}</li>
        <li>${tr("虚线：原型或特例，不用于证明。", "Dashed: a model or a special case, not used in the proof.")}</li>
      </ul>
      <p><button type="button" class="chip" data-sg-node="main-inequality">${renderMathText(field(graph.byId.get("main-inequality"), "title"))}</button> <button type="button" class="chip" data-sg-node="s1">${renderMathText(field(graph.byId.get("s1"), "title"))}</button></p>
    </div>`;

  const leanHTML = node => {
    const items = [
      ...Object.entries(node.lean).map(([name, where]) => {
        const [file, line] = String(where).split(":");
        return `<li><a href="${GRH_BLOB}${file}#L${line}" target="_blank" rel="noopener"><code>${escapeHTML(name)}</code></a> <small class="muted-text">${escapeHTML(file)}</small></li>`;
      }),
      ...node.mathlib.map(name => `<li><a href="${MATHLIB_FIND}${encodeURIComponent(name)}" target="_blank" rel="noopener"><code>${escapeHTML(name)}</code></a> <small class="muted-text">Mathlib</small></li>`),
    ];
    return items.length ? `<ul class="sources sg-lean">${items.join("")}</ul>` : `<p class="muted-text">${tr("代码中没有对应的声明（经典结果，代码不用或另行证明）。", "No declaration in the code (a classical result that the code does not use or proves another way).")}</p>`;
  };
  const liuHTML = node => {
    const paper = paperById.get(LIU);
    if (!node.liu.length) return `<p class="muted-text">${tr("Liu 的文本中没有对应的编号陈述。", "No numbered statement of Liu's text corresponds.")}</p>`;
    return `<ul class="sources">${node.liu.map(key => {
      const page = paper?.labels?.[key];
      const label = `${escapeHTML(liuLabel(key))}${page ? `<small class="muted-text"> · ${tr(`第 ${page} 页`, `p. ${page}`)}</small>` : ""}`;
      return `<li>${paper ? `<a href="#/paper/${LIU}${page ? `?p=${page}` : ""}" data-sg-full>${label} ↗</a>` : label}</li>`;
    }).join("")}</ul>`;
  };
  const pageLinkHTML = (id, ref = "") => {
    const concept = resolveConcept(id);
    if (!concept) return "";
    const chapter = chapterOf(concept.id);
    return `<button type="button" class="button-link sg-page-link" data-sg-page="${escapeHTML(concept.id)}">${renderMathText(concept.title)}</button>${ref ? ` · ${renderMathText(ref)}` : ""}${chapter ? ` <small class="muted-text">${escapeHTML(chapter)}</small>` : ""}`;
  };

  /** The title of an entry of the panel's trail: a statement, or "page:<concept id>". */
  const entryTitle = entry => entry.startsWith("page:")
    ? renderMathText(resolveConcept(entry.slice(5))?.title ?? entry.slice(5))
    : renderMathText(field(graph.byId.get(entry), "title"));

  const nodeHTML = id => {
    const node = graph.byId.get(id);
    const { up, down } = neighbours(graph, id);
    const unproved = [...ancestors(graph, id)].map(other => graph.byId.get(other)).filter(other => ["statement", "sketch", "reconstruction", "conjecture"].includes(other.status));
    const back = trail.length > 1 ? `<button type="button" class="button-link" data-sg-back>← ${entryTitle(trail.at(-2))}</button>` : `<button type="button" class="button-link" data-sg-home>${tr("← 说明", "← About")}</button>`;
    return `
      <div class="reader-concept-bar">${back}</div>
      <h3>${renderMathText(field(node, "title"))}</h3>
      <div class="badges">${statusBadge(node.status)}${node.step && node.step !== node.status ? `<span class="sg-step">${tr("由上游推出：", "derived from above:")}</span>${statusBadge(node.step)}` : ""}</div>
      <p class="sg-statement">${renderMathText(field(node, "statement"))}</p>
      ${node.note ? `<p class="sg-note">${renderMathText(field(node, "note"))}</p>` : ""}
      ${unproved.length ? `<p class="sg-rests">${tr("依赖于只给出陈述的：", "Rests on statements only stated here: ")}${unproved.map(other => nodeChip(other.id)).join(" ")}</p>` : ""}
      <h4>${tr("所在页", "Page")}</h4>
      <p class="sg-page-line">${pageLinkHTML(node.page, field(node, "ref"))}</p>
      ${node.see.length ? `<p class="sg-see"><small class="muted-text">${tr("另见", "See also")}</small> ${node.see.map(other => pageLinkHTML(other)).filter(Boolean).join(" · ")}</p>` : ""}
      <h4>${tr("Lean 声明", "Lean declarations")} <small>lsernau/grh-lean@72fead10</small></h4>
      ${leanHTML(node)}
      <h4>${tr("Liu《素数的节律》", "Liu, The Rhythm of Primes")}</h4>
      ${liuHTML(node)}
      <h4>${tr("用到", "Uses")} <small>${up.length}</small></h4>
      <div class="chips">${up.map(edge => nodeChip(edge.source, edge.kind)).join("") || `<span class="muted-text">${tr("无：这是一个输入", "None: this is an input")}</span>`}</div>
      <h4>${tr("被用于", "Used by")} <small>${down.length}</small></h4>
      <div class="chips">${down.map(edge => nodeChip(edge.target, edge.kind)).join("") || `<span class="muted-text">${tr("无：这是最终陈述", "None: this is a final statement")}</span>`}</div>`;
  };

  const pageHTML = id => {
    const concept = resolveConcept(id);
    const previous = trail.at(-2);
    const back = previous ? `← ${entryTitle(previous)}` : tr("← 返回", "← Back");
    const body = concept.written
      ? renderMarkdown(concept.body, resolveConcept).html
      : `<p class="muted-text">${tr("这一页还没有正文（提纲页）。", "This page has no text yet (outline page).")}</p>`;
    return `
      <div class="reader-concept-bar">
        <button type="button" class="button-link" data-sg-back>${back}</button>
        <a class="button-link" href="#/c/${escapeHTML(concept.id)}" data-sg-full>${tr("完整页面 →", "Full page →")}</a>
      </div>
      <h3>${renderMathText(concept.title)}</h3>
      <div class="badges">${statusBadge(concept.status)}${chapterOf(concept.id) ? `<small class="muted-text">${escapeHTML(chapterOf(concept.id))}</small>` : ""}</div>
      <div class="prose sg-prose">${body}</div>`;
  };

  const show = () => {
    const top = trail.at(-1);
    if (!top) info.innerHTML = helpHTML();
    else if (top.startsWith("page:")) info.innerHTML = pageHTML(top.slice(5));
    else info.innerHTML = nodeHTML(top);
    info.scrollTop = 0;
  };

  // ---------------------------------------------------------------- the graph
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  let cy = null;
  const narrow = () => container.clientWidth < 640;
  const draw = () => {
    const text = css("--text") || "#1f2937";
    const surface = css("--surface") || "#ffffff";
    const muted = css("--edge") || "#94a3b8";
    const copper = css("--accent-2") || "#a14f1a";
    const accent = css("--accent") || "#0d6b63";
    const dark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const elements = [];
    for (const node of graph.nodes) {
      const label = plainMath(field(node, "title"));
      const colour = STATUS_COLORS[node.status] ?? muted;
      // Narrow boxes with the label on up to three lines keep the ranks short.
      const width = Math.min(124, Math.max(64, visualLength(label) * 11.5 + 18));
      const lines = Math.ceil((visualLength(label) * 11.5) / 108);
      elements.push({
        data: { id: node.id, label, fill: mix(surface, colour, dark ? 0.32 : 0.22), border: colour, width, height: 15 * Math.max(1, lines) + 16 },
        classes: [node.status, node.step ? "derived" : ""].filter(Boolean).join(" "),
      });
    }
    for (const edge of graph.edges) elements.push({ data: { id: `${edge.source}->${edge.target}`, source: edge.source, target: edge.target }, classes: edge.kind });
    if (cy) cy.destroy();
    container.innerHTML = "";
    cy = cytoscape({
      container,
      elements,
      minZoom: 0.15,
      maxZoom: 2.5,
      wheelSensitivity: 0.25,
      style: [
        { selector: "node", style: {
          shape: "round-rectangle", width: "data(width)", height: "data(height)", label: "data(label)",
          "font-size": 11.5, "min-zoomed-font-size": 3, "text-wrap": "wrap", "text-max-width": 108,
          "text-valign": "center", "text-halign": "center", color: text,
          "background-color": "data(fill)", "border-width": 2, "border-color": "data(border)",
        } },
        { selector: "node.statement", style: { "border-width": 3, "border-style": "dashed" } },
        { selector: "node.conjecture", style: { shape: "cut-rectangle", "border-width": 3 } },
        { selector: "edge", style: {
          width: 1.3, "curve-style": "bezier", "line-color": muted, "target-arrow-color": muted,
          "target-arrow-shape": "triangle", "arrow-scale": 0.8, opacity: 0.8,
        } },
        { selector: "edge.models", style: { "line-style": "dashed", opacity: 0.6 } },
        { selector: ".dim, .hover-dim", style: { opacity: 0.14 } },
        { selector: "edge.near", style: { width: 2, "line-color": text, "target-arrow-color": text, opacity: 0.9 } },
        { selector: "edge.up", style: { width: 2.2, "line-color": copper, "target-arrow-color": copper, opacity: 1 } },
        { selector: "edge.down", style: { width: 2, "line-color": accent, "target-arrow-color": accent, opacity: 0.95 } },
        { selector: "node.up", style: { "border-width": 3 } },
        { selector: "node.picked", style: { "border-width": 4, "underlay-color": copper, "underlay-opacity": 0.22, "underlay-padding": 6 } },
      ],
      layout: { name: "preset" },
    });
    // dagre ranks the statements from the inputs down to the final statements and orders each rank;
    // the long edges make it spread the ranks far apart, so each rank is then packed, in dagre's
    // order, around the middle.
    cy.layout({ name: "dagre", rankDir: "TB", nodeSep: 12, rankSep: 48, edgeSep: 6, fit: false, animate: false }).run();
    const ranks = new Map();
    cy.nodes().forEach(node => {
      const y = Math.round(node.position("y"));
      if (!ranks.has(y)) ranks.set(y, []);
      ranks.get(y).push(node);
    });
    const GAP = 18;
    for (const [y, list] of ranks) {
      list.sort((a, b) => a.position("x") - b.position("x"));
      let x = -(list.reduce((sum, node) => sum + node.width(), 0) + GAP * (list.length - 1)) / 2;
      for (const node of list) { node.position({ x: x + node.width() / 2, y }); x += node.width() + GAP; }
    }
    cy.fit(cy.elements(), 18);
    // Fitted into a small window (a phone, a narrow pane) the labels are too small to read: open
    // at a readable zoom, at the top of the graph.
    if (cy.zoom() < (narrow() ? 0.6 : 0.55)) {
      cy.zoom(0.6);
      const box = cy.elements().boundingBox();
      cy.pan({ x: container.clientWidth / 2 - ((box.x1 + box.x2) / 2) * 0.6, y: 12 - box.y1 * 0.6 });
    }
    cy.on("mouseover", "node", event => {
      const near = event.target.closedNeighborhood();
      cy.elements().not(near).addClass("hover-dim");
      near.edges().addClass("near");
      container.style.cursor = "pointer";
    });
    cy.on("mouseout", "node", () => { cy.elements().removeClass("hover-dim near"); container.style.cursor = ""; });
    cy.on("tap", "node", event => {
      open(event.target.id(), { center: false, reset: true });
      // On narrow screens the panel is below the graph: bring it into view, below the sticky top bar.
      if (info.getBoundingClientRect().top >= container.getBoundingClientRect().bottom - 1) {
        const bar = document.querySelector(".topbar")?.offsetHeight ?? 0;
        window.scrollTo({ top: info.getBoundingClientRect().top + window.scrollY - bar - 8, behavior: "smooth" });
      }
    });
    cy.on("tap", event => { if (event.target === cy) { highlight(null); trail = []; show(); onSelect(null); } });
  };

  const highlight = id => {
    if (!cy) return;
    cy.elements().removeClass("dim up down picked");
    if (!id) return;
    const node = cy.getElementById(id);
    if (node.empty()) return;
    const up = node.predecessors(), down = node.successors();
    cy.elements().not(node).not(up).not(down).addClass("dim");
    up.edges().addClass("up");
    up.nodes().addClass("up");
    down.edges().addClass("down");
    node.addClass("picked");
  };

  /** Opens a statement in the panel (and selects it in the graph). */
  function open(id, { center = true, reset = false } = {}) {
    if (!graph.byId.has(id)) return;
    if (reset) trail = [];
    if (trail.at(-1) !== id) trail.push(id);
    highlight(id);
    if (center && cy) {
      const node = cy.getElementById(id);
      if (!node.empty()) cy.animate({ center: { eles: node }, zoom: Math.max(cy.zoom(), 0.75) }, { duration: 250 });
    }
    show();
    onSelect(id);
  }

  info.addEventListener("click", event => {
    const chip = event.target.closest("[data-sg-node]");
    if (chip) { open(chip.dataset.sgNode); return; }
    const page = event.target.closest("[data-sg-page]");
    if (page) { trail.push(`page:${page.dataset.sgPage}`); show(); return; }
    if (event.target.closest("[data-sg-back]")) {
      trail.pop();
      const top = trail.at(-1);
      if (top && !top.startsWith("page:")) { highlight(top); onSelect(top); }
      show();
      return;
    }
    if (event.target.closest("[data-sg-home]")) { trail = []; highlight(null); show(); onSelect(null); return; }
    // `[[id]]` links inside a page opened in the panel stay in the panel.
    const wiki = event.target.closest("a.wiki[data-id]");
    if (wiki && !wiki.classList.contains("missing") && resolveConcept(wiki.dataset.id) && event.button === 0 && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      trail.push(`page:${resolveConcept(wiki.dataset.id).id}`);
      show();
    }
  });
  for (const button of app.querySelectorAll("[data-sg-zoom]")) button.addEventListener("click", () => {
    if (!cy) return;
    if (button.dataset.sgZoom === "fit") cy.animate({ fit: { eles: cy.elements(), padding: 18 } }, { duration: 200 });
    else cy.animate({ zoom: { level: Math.min(cy.maxZoom(), Math.max(cy.minZoom(), cy.zoom() * (button.dataset.sgZoom === "in" ? 1.25 : 0.8))), renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } } }, { duration: 150 });
  });

  const restyle = () => { draw(); const top = trail.filter(entry => !entry.startsWith("page:")).at(-1); if (top) highlight(top); };
  document.addEventListener("site-theme-change", restyle);
  draw();
  if (selected && graph.byId.has(selected)) open(selected, { center: true }); else show();
  window.__statementGraph = { nodes: graph.nodes.length, edges: graph.edges.length };
  return {
    destroy() {
      document.removeEventListener("site-theme-change", restyle);
      cy?.destroy();
      cy = null;
    },
  };
}
