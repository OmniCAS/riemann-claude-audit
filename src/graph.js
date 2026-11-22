// The dependency graph of chapter VIII.4: the import graph of the published archive, aggregated by
// directory (public/graph/, described in public/graph/FORMAT.md). One directory is shown at a time
// as a small graph of its children: its sub-directories (the largest ~40, the rest grouped as
// "others") and one node "·" for the files directly in it. Node size grows with the lines of code
// of the subtree, edge width with the number of import lines between two subtrees; an edge A → B
// means that files under A import files under B. Main-chain (spine) subtrees are highlighted.
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";

import { escapeHTML } from "./render.js";

cytoscape.use(dagre);

const TOP = 40;
const PAGE_SIZE = 100;
const OWN = "·";
const OTHERS = "…";

let treePromise = null;
const chunks = new Map();
let currentCy = null;

function loadTree() {
  treePromise ??= fetch("graph/tree.json").then((response) => {
    if (!response.ok) throw new Error(`graph/tree.json: HTTP ${response.status}`);
    return response.json();
  });
  return treePromise;
}

function loadChunk(key) {
  if (!chunks.has(key)) {
    chunks.set(key, fetch(`graph/files/${encodeURIComponent(key)}.json`).then((response) => {
      if (!response.ok) throw new Error(`graph/files/${key}.json: HTTP ${response.status}`);
      return response.json();
    }));
  }
  return chunks.get(key);
}

const tr = (lang, zh, en) => (lang === "en" ? en : zh);
const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export async function mountGraph({ host, panel, lang, params, link }) {
  if (!host) return;
  currentCy?.destroy();
  currentCy = null;
  const number = (value) => Number(value).toLocaleString(lang === "en" ? "en-US" : "zh-CN");
  const percent = (part, whole) => (whole ? `${((100 * part) / whole).toFixed(part && part < whole / 1000 ? 2 : 1)}%` : "—");
  host.innerHTML = `<p class="graph-hint">${tr(lang, "正在载入依赖图数据…", "Loading the graph data…")}</p>`;

  let tree;
  try {
    tree = await loadTree();
  } catch (error) {
    host.innerHTML = `<p class="graph-hint">${tr(lang, "依赖图数据不可用：", "The graph data is not available: ")}${escapeHTML(error.message)}</p>`;
    return;
  }
  if (!host.isConnected) return;
  const { meta, nodes } = tree;
  const dir = (params.get("dir") ?? "").replace(/^\/+|\/+$/g, "");
  const wantedFile = params.get("file");
  const node = nodes[dir];
  const totals = meta.totals ?? {};

  const stats = `
    <div class="graph-stats">
      <div><strong>${number(totals.files)}</strong><span>${tr(lang, "个 .lean 文件", ".lean files")}</span></div>
      <div><strong>${number(totals.lines)}</strong><span>${tr(lang, "行", "lines")}</span></div>
      <div><strong>${number(totals.importEdges)}</strong><span>${tr(lang, "条导入（文件之间）", "imports between files")}</span></div>
      <div><strong>${number(totals.directories)}</strong><span>${tr(lang, "个目录", "directories")}</span></div>
      <div><strong>${number(totals.removedInCommunity)}</strong><span>${tr(lang, "个文件在社区版中删除", "files deleted in the community version")}</span></div>
    </div>`;

  if (!node) {
    host.innerHTML = `${stats}<p class="graph-hint">${tr(lang, "没有这个目录：", "No such directory: ")}<code>${escapeHTML(dir)}</code> · <a href="${link("")}">${tr(lang, "回到根目录", "Back to the root")}</a></p>`;
    return;
  }

  const dirLink = (path) => link(path ? `?dir=${encodeURIComponent(path)}` : "");
  const originalTree = meta.originalUrl?.replace("/blob/", "/tree/");
  const fileUrl = (base, name) => `${base}${dir ? `${dir}/` : ""}${name}`;
  // Names containing a word banned in this workspace are masked in the data (flag `masked` on a
  // directory, sixth field on a file row). Masked items link to the nearest unmasked directory.
  const unmaskedDir = (path) => {
    let current = path;
    while (current && nodes[current]?.masked) current = nodes[current].parent ?? "";
    return current ?? "";
  };
  const treeUrl = (base, path) => `${base.replace("/blob/", "/tree/")}${path}`;
  const maskNote = tr(lang, "（名称已遮蔽，链接到上层目录）", " (name masked; links to the enclosing directory)");

  // Breadcrumb from the root.
  const trail = [];
  for (let path = dir; path != null; path = nodes[path]?.parent ?? null) trail.unshift(path);
  const crumbs = trail.map((path, index) => index === trail.length - 1
    ? `<strong>${escapeHTML(nodes[path].name)}</strong>`
    : `<a href="${dirLink(path)}">${escapeHTML(nodes[path].name)}</a>`).join("<span>/</span>");

  // The children shown: the largest TOP, the rest as one node; and the directory's own files.
  const children = node.children.map((path) => ({ path, ...nodes[path] })).filter((child) => child.name != null);
  children.sort((a, b) => b.lines - a.lines);
  const shown = children.slice(0, TOP);
  const rest = children.slice(TOP);
  const ownLines = node.lines - children.reduce((sum, child) => sum + child.lines, 0);
  const ownRemoved = node.removed - children.reduce((sum, child) => sum + child.removed, 0);

  const items = shown.map((child) => ({ id: child.path, label: child.name, files: child.files, lines: child.lines, removed: child.removed, spine: child.spine, kind: "dir" }));
  if (rest.length) {
    items.push({
      id: OTHERS,
      label: tr(lang, `其他 ${rest.length} 个子目录`, `${rest.length} other subdirectories`),
      files: rest.reduce((sum, child) => sum + child.files, 0),
      lines: rest.reduce((sum, child) => sum + child.lines, 0),
      removed: rest.reduce((sum, child) => sum + child.removed, 0),
      spine: rest.some((child) => child.spine),
      kind: "others",
    });
  }
  if (node.direct > 0) {
    items.push({ id: OWN, label: tr(lang, `· 本目录的 ${node.direct} 个文件`, `· ${node.direct} files of this directory`), files: node.direct, lines: ownLines, removed: ownRemoved, spine: false, kind: "own" });
  }
  const shownIds = new Set(shown.map((child) => child.path));
  const target = (id) => (id === OWN ? (node.direct > 0 ? OWN : null) : shownIds.has(id) ? id : (rest.length ? OTHERS : null));
  const edgeMap = new Map();
  for (const [from, to, weight] of node.edges ?? []) {
    const a = target(from), b = target(to);
    if (!a || !b || a === b) continue;
    const key = `${a}\u0000${b}`;
    edgeMap.set(key, (edgeMap.get(key) ?? 0) + weight);
  }
  const edges = [...edgeMap].map(([key, weight]) => {
    const [source, targetId] = key.split("\u0000");
    return { source, target: targetId, weight };
  });

  const removedShare = percent(node.removed, node.files);
  host.innerHTML = `
    ${stats}
    <nav class="graph-crumbs" aria-label="${tr(lang, "目录路径", "Directory path")}">${crumbs}</nav>
    <div class="graph-canvas" id="graph-canvas">${items.length > 1 ? "" : `<div class="graph-msg">${children.length ? "" : tr(lang, "这是叶目录：它的文件列在下面。", "A leaf directory: its files are listed below.")}</div>`}</div>
    <div class="graph-legend">
      <span><i style="background:${css("--accent-2-soft")};border:2px solid ${css("--accent-2")}"></i>${tr(lang, "含主链文件的子树", "subtree containing a main-chain file")}</span>
      <span><i style="background:${css("--accent-soft")};border:1px solid ${css("--edge")}"></i>${tr(lang, "其他子树（大小 ∝ 行数）", "other subtree (size ∝ lines)")}</span>
      <span>${tr(lang, "A → B：A 下的文件导入 B 下的文件（宽度 ∝ 导入行数）", "A → B: files under A import files under B (width ∝ import lines)")}</span>
    </div>
    <p class="graph-hint" id="graph-hint">${tr(lang, "点击子目录进入下一层；点击“·”跳到本目录的文件列表；悬停查看大小。", "Click a subdirectory to go down; click “·” to jump to this directory's files; hover for sizes.")}</p>
    <section class="graph-files" id="graph-files"></section>`;

  // ---- side panel: the current directory ----
  const restList = rest.length
    ? `<details><summary>${tr(lang, `其他 ${rest.length} 个子目录（按行数）`, `${rest.length} other subdirectories (by lines)`)}</summary><ul>${rest.map((child) => `<li><a href="${dirLink(child.path)}">${escapeHTML(child.name)}</a> <small>${number(child.lines)}</small>${child.spine ? ` <span class="flag spine">${tr(lang, "主链", "main chain")}</span>` : ""}</li>`).join("")}</ul></details>`
    : "";
  if (panel) {
    panel.innerHTML = `
      <h4>${tr(lang, "当前目录", "This directory")}</h4>
      <div class="panel-title">src/${escapeHTML(dir)}</div>
      <dl>
        <dt>${tr(lang, "文件", "Files")}</dt><dd>${number(node.files)}${node.direct ? ` (${tr(lang, "直接", "direct")} ${number(node.direct)})` : ""}</dd>
        <dt>${tr(lang, "行数", "Lines")}</dt><dd>${number(node.lines)}</dd>
        <dt>${tr(lang, "子目录", "Subdirectories")}</dt><dd>${number(node.children.length)}</dd>
        <dt>${tr(lang, "社区版删除", "Deleted in community")}</dt><dd>${number(node.removed)} (${removedShare})</dd>
        <dt>${tr(lang, "主链", "Main chain")}</dt><dd>${node.spine ? `<span class="flag spine">${tr(lang, "在主链上", "on the main chain")}</span>` : tr(lang, "不在", "no")}</dd>
      </dl>
      <p class="panel-line">${originalTree ? `<a href="${originalTree}${escapeHTML(unmaskedDir(dir))}" target="_blank" rel="noopener noreferrer">${tr(lang, "原始代码中的这个目录", "This directory in the original code")}</a>${node.masked ? maskNote : ""}` : ""}</p>
      ${restList}
      <div id="graph-hover"></div>`;
  }

  // ---- the graph ----
  const canvas = host.querySelector("#graph-canvas");
  if (items.length > 1) {
    const maxLines = Math.max(...items.map((item) => item.lines), 1);
    const maxWeight = Math.max(...edges.map((edge) => edge.weight), 2);
    const style = () => [
      { selector: "node", style: {
        label: "data(label)", "font-size": 11, color: css("--text"), "text-valign": "bottom", "text-margin-y": 4,
        "text-wrap": "wrap", "text-max-width": 140, "background-color": css("--accent-soft"),
        "border-width": 1, "border-color": css("--edge"), width: "data(size)", height: "data(size)",
        "text-background-color": css("--surface"), "text-background-opacity": 0.75, "text-background-padding": 1,
      } },
      { selector: "node[?spine]", style: { "background-color": css("--accent-2-soft"), "border-color": css("--accent-2"), "border-width": 3 } },
      { selector: "node[kind = 'others']", style: { "border-style": "dashed", shape: "round-rectangle" } },
      { selector: "node[kind = 'own']", style: { shape: "round-rectangle", "background-color": css("--surface-2") } },
      { selector: "edge", style: {
        width: "data(width)", "line-color": css("--edge"), "target-arrow-color": css("--edge"),
        "target-arrow-shape": "triangle", "arrow-scale": 0.8, "curve-style": "bezier", opacity: 0.7,
      } },
      { selector: ".hover", style: { "line-color": css("--accent"), "target-arrow-color": css("--accent"), "border-color": css("--accent"), opacity: 1 } },
    ];
    const cy = cytoscape({
      container: canvas,
      elements: [
        ...items.map((item) => ({ data: { ...item, size: 22 + 58 * Math.sqrt(item.lines / maxLines) } })),
        ...edges.map((edge, index) => ({ data: { id: `e${index}`, ...edge, width: 1 + 5 * (Math.log(edge.weight + 1) / Math.log(maxWeight + 1)) } })),
      ],
      style: style(),
      layout: { name: "dagre", rankDir: "LR", nodeSep: 14, rankSep: 70, padding: 16 },
      wheelSensitivity: 0.25,
      minZoom: 0.2,
      maxZoom: 2.5,
    });
    currentCy = cy;
    const hint = host.querySelector("#graph-hint");
    const defaultHint = hint.innerHTML;
    cy.on("mouseover", "node", (event) => {
      const data = event.target.data();
      event.target.addClass("hover");
      hint.textContent = `${data.label} · ${number(data.files)} ${tr(lang, "个文件", "files")} · ${number(data.lines)} ${tr(lang, "行", "lines")} · ${tr(lang, "社区版删除", "deleted in community")} ${percent(data.removed, data.files)}${data.spine ? ` · ${tr(lang, "主链", "main chain")}` : ""}`;
    });
    cy.on("mouseover", "edge", (event) => {
      const data = event.target.data();
      event.target.addClass("hover");
      const name = (id) => cy.getElementById(id).data("label");
      hint.textContent = `${name(data.source)} → ${name(data.target)}: ${number(data.weight)} ${tr(lang, "行导入", "import lines")}`;
    });
    cy.on("mouseout", "node, edge", (event) => {
      event.target.removeClass("hover");
      hint.innerHTML = defaultHint;
    });
    cy.on("tap", "node", (event) => {
      const data = event.target.data();
      if (data.kind === "dir") location.hash = dirLink(data.id);
      else if (data.kind === "own") host.querySelector("#graph-files")?.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (data.kind === "others") panel?.querySelector("details")?.setAttribute("open", "");
    });
    const restyle = () => { if (currentCy === cy) cy.style(style()); };
    document.addEventListener("site-theme-change", restyle);
    cy.on("destroy", () => document.removeEventListener("site-theme-change", restyle));
  } else {
    canvas.style.height = "auto";
    canvas.style.minHeight = "60px";
  }

  // ---- the files of this directory (lazy, searchable, paginated) ----
  const filesBox = host.querySelector("#graph-files");
  if (!(node.direct > 0) || !node.chunk) return;
  filesBox.innerHTML = `<h3>${tr(lang, `本目录的文件（${number(node.direct)}）`, `Files of this directory (${number(node.direct)})`)}</h3><p class="graph-hint">${tr(lang, "载入中…", "Loading…")}</p>`;
  let rows;
  try {
    rows = (await loadChunk(node.chunk))[dir] ?? [];
  } catch (error) {
    filesBox.innerHTML = `<p class="graph-hint">${escapeHTML(error.message)}</p>`;
    return;
  }
  if (!filesBox.isConnected) return;
  const onChain = rows.filter((row) => row[4]).length;
  if (onChain && currentCy) currentCy.getElementById(OWN).data("spine", true);

  let query = "";
  let pageIndex = 0;
  if (wantedFile) {
    const position = rows.findIndex((row) => row[0] === wantedFile);
    if (position >= 0) pageIndex = Math.floor(position / PAGE_SIZE);
  }
  filesBox.innerHTML = `
    <h3>${tr(lang, `本目录的文件（${number(rows.length)}）`, `Files of this directory (${number(rows.length)})`)}</h3>
    <p class="graph-hint">${tr(lang, `其中 ${number(onChain)} 个在主链上，${number(rows.filter((row) => row[3]).length)} 个在社区版中删除。文件名链接到原始代码；“社区版”链接到精简后的同名文件。`, `${number(onChain)} of them on the main chain, ${number(rows.filter((row) => row[3]).length)} deleted in the community version. File names link to the original code; “community” links to the same file after the clean-up.`)}</p>
    <input type="search" id="graph-search" placeholder="${tr(lang, "按文件名筛选…", "Filter by file name…")}" autocomplete="off" />
    <div class="table-wrap"><table>
      <thead><tr><th>${tr(lang, "文件", "File")}</th><th class="num">${tr(lang, "行数", "Lines")}</th><th class="num">${tr(lang, "内部导入", "Internal imports")}</th><th>${tr(lang, "标记", "Flags")}</th></tr></thead>
      <tbody id="graph-rows"></tbody>
    </table></div>
    <div class="graph-pages" id="graph-pages"></div>`;
  const body = filesBox.querySelector("#graph-rows");
  const pager = filesBox.querySelector("#graph-pages");
  const draw = () => {
    const matching = query ? rows.filter((row) => row[0].toLowerCase().includes(query)) : rows;
    const pages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
    pageIndex = Math.min(pageIndex, pages - 1);
    const slice = matching.slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE);
    body.innerHTML = slice.map(([name, lines, imports, removed, chain, masked]) => {
      const hidden = Boolean(masked) || Boolean(node.masked);
      const href = (base) => hidden ? treeUrl(base, unmaskedDir(dir)) : fileUrl(base, name);
      return `
      <tr${name === wantedFile ? ' class="hit" id="graph-hit"' : ""}>
        <td class="file-name"><a href="${escapeHTML(href(meta.originalUrl))}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>${hidden ? maskNote : ""}${!removed && meta.communityUrl ? ` · <a href="${escapeHTML(href(meta.communityUrl))}" target="_blank" rel="noopener noreferrer">${tr(lang, "社区版", "community")}</a>` : ""}</td>
        <td class="num">${number(lines)}</td>
        <td class="num">${number(imports)}</td>
        <td>${chain ? `<span class="flag spine">${tr(lang, "主链", "main chain")}</span> ` : ""}${removed ? `<span class="flag removed">${tr(lang, "社区版删除", "deleted in community")}</span>` : ""}</td>
      </tr>`;
    }).join("") || `<tr><td colspan="4">${tr(lang, "没有匹配的文件。", "No matching file.")}</td></tr>`;
    pager.innerHTML = pages > 1
      ? `<button type="button" data-page="-1"${pageIndex === 0 ? " disabled" : ""}>←</button><span>${tr(lang, `第 ${pageIndex + 1} / ${pages} 页`, `Page ${pageIndex + 1} of ${pages}`)} · ${number(matching.length)}</span><button type="button" data-page="1"${pageIndex >= pages - 1 ? " disabled" : ""}>→</button>`
      : "";
  };
  filesBox.querySelector("#graph-search").addEventListener("input", (event) => {
    query = event.target.value.trim().toLowerCase();
    pageIndex = 0;
    draw();
  });
  pager.addEventListener("click", (event) => {
    const step = Number(event.target.closest("[data-page]")?.dataset.page ?? 0);
    if (!step) return;
    pageIndex += step;
    draw();
  });
  draw();
  if (wantedFile) filesBox.querySelector("#graph-hit")?.scrollIntoView({ block: "center" });
}
