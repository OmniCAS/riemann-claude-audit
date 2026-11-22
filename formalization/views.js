// The formalization pages of the site (`#/lean`, `#/lean/graph`, `#/lean/items`, `#/lean/item/<id>`,
// `#/lean/files`, `#/lean/src/<file>`): the five final statements of the claimed development and the
// endgame we checked with comparator, each with its state, the dependency graph of the items, the
// items with their Lean statements, and the Lean sources in lean/ of this repository. The data is
// the registry exported from lean/docs/formalization.yaml (lean/docs/formalization.json). Loaded on
// demand by src/main.js.
//
// The site keeps three states apart everywhere: certified by our comparator check; third-party
// checked (the statement is here, the proof is in the archive, not reproduced); not verified.
import "./formalization.css";
import yaml from "js-yaml";

import registry from "../lean/docs/formalization.json";
import englishSource from "../content/en/formalization.yaml?raw";
import leanConceptsSource from "../content/lean-concepts.yaml?raw";
import leanConceptsEnglishSource from "../content/en/lean-concepts.yaml?raw";
import { localizeRegistry } from "./english.js";
import { escapeHTML, renderMarkdown, renderMathText } from "../src/markdown.js";
import { tr, joinList } from "../src/i18n.js";
import {
  STATUS_LABEL, KIND_LABEL, PAPER_ID, certifiedTargets, challengeConfig, challengeStatements, closure,
  statusClass, statusLabel, matchesQuery, plainTitle, shortName, sourceURL, withUsedBy,
} from "./model.js";

/** The page element and what the site provides (set by renderFormalization). */
let app = null;
let ctx = { resolve: () => null, concepts: new Map(), isCurrent: () => true, redirect: () => {} };

const READER = `#/paper/${PAPER_ID}`;

// The registry with its texts following the site's language (English: content/en/formalization.yaml).
const englishTexts = yaml.load(englishSource) ?? {};
const data = localizeRegistry(registry, englishTexts);
const paperText = () => tr(registry.paper, englishTexts.paper);

const items = withUsedBy(data.items);
const itemById = new Map(items.map(item => [item.id, item]));
const groups = data.groups;
const groupById = new Map(groups.map(group => [group.id, group]));
const statements = challengeStatements(data);

// Lean sources of the project in lean/, loaded on demand.
const sourceLoaders = {
  ...import.meta.glob("../lean/Challenge/*.lean", { query: "?raw", import: "default" }),
  ...import.meta.glob("../lean/Solution/*.lean", { query: "?raw", import: "default" }),
};
const sourceLoader = file => sourceLoaders[`../lean/${file}`];

// One colour per group of the registry: the definitions, the final statements, the endgame.
const GROUP_COLORS = {
  "final-defs": "#6366f1",
  final: "#b45309",
  endgame: "#2563eb",
};
const groupColor = id => GROUP_COLORS[id] ?? "#64748b";

const conceptHref = id => `#/c/${id}`;
const resolveConcept = id => ctx.resolve(id);
// The registry links its items as `#/item/<id>`; on this site they are `#/lean/item/<id>`.
const leanLinks = html => html.replace(/href="#\/item\//g, 'href="#/lean/item/');

/** The state of an item: certified, third-party checked, definition, proved, not formalized. */
function statusBadge(item) {
  const targets = certifiedTargets(item);
  const title = targets.length ? ` title="${tr("comparator 检查的目标：", "Targets checked by comparator: ")}${escapeHTML(joinList(targets.map(shortName)))}"` : "";
  return `<span class="badge status status-f-${statusClass(item)}"${title}>${statusLabel(item)}</span>`;
}

function conceptChip(id) {
  const concept = ctx.concepts.get(id);
  return concept
    ? `<a class="chip" href="${conceptHref(id)}" title="${escapeHTML(concept.summary ?? "")}">${escapeHTML(concept.title)}</a>`
    : `<span class="chip">${escapeHTML(id)}</span>`;
}

function itemChip(id) {
  const item = itemById.get(id);
  return item ? `<a class="chip" href="#/lean/item/${id}">${renderMathText(item.title)}</a>` : "";
}

function sourceRoute(entry) {
  return `#/lean/src/${encodeURIComponent(entry.file)}?L=${entry.line}`;
}

function sourceLink(entry) {
  const text = `${escapeHTML(entry.file)}:${entry.line}`;
  const local = sourceLoader(entry.file) ? `<a class="f-source" href="${sourceRoute(entry)}" title="${tr("在本站查看源码", "View the source on this site")}">${text}</a>` : `<span class="f-source">${text}</span>`;
  return `${local} <a class="f-source f-external" href="${sourceURL(data, entry)}" target="_blank" rel="noopener" title="${tr("在 GitHub 上打开（私有仓库，需要权限）", "Open on GitHub (private repository, access required)")}">GitHub ↗</a>`;
}

/** Summaries: formulas, `code` spans and site-internal links [text](#/…). */
function summaryHTML(text) {
  return leanLinks(renderMathText(text ?? "")
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]\n]+)\]\((#\/[A-Za-z0-9/_?=&;.-]+)\)/g, '<a href="$2">$1</a>'));
}

/** Lean docstrings: plain text with `code` spans and **bold** labels. */
function docHTML(doc) {
  return escapeHTML(doc)
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
}

function itemRow(item) {
  const main = item.lean?.[0];
  return `<tr data-id="${item.id}">
    <td><a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a></td>
    <td class="f-paper">${renderMathText(item.paper ?? "")}</td>
    <td class="nowrap">${statusBadge(item)}</td>
    <td>${main ? `<code>${escapeHTML(shortName(main.name))}</code>` : '<span class="muted-text">—</span>'}</td>
  </tr>`;
}

function itemTable(list) {
  return `<table class="f-table">
    <thead><tr><th>${tr("条目", "Item")}</th><th>${tr("位置", "Where")}</th><th>${tr("状态", "Status")}</th><th>${tr("Lean 主声明", "Main Lean declaration")}</th></tr></thead>
    <tbody>${list.map(itemRow).join("")}</tbody>
  </table>`;
}

/* ---------- home ---------- */

/** What the final statements say, in Markdown (formulas in \\( \\), `[[id]]` links to concepts). */
// A backtick inside String.raw (code spans of the Markdown below).
const BT = "`";
const THEOREM_TEXT = () => tr(String.raw`
开发的出口是 ${BT}Main.lean${BT} 的五个定理。它们只用 Mathlib 的定义：[[mathlib-riemann-hypothesis|Mathlib 的 RiemannHypothesis]]、[[riemann-zeta-function|ζ 函数]]、[[dirichlet-character|Dirichlet 特征]]与 [[dirichlet-l-function|Dirichlet L 函数]]。前两个是同一个命题；第三个是**半平面非零**：对每个 \(N\ge1\)、每个模 \(N\) 的特征 \(\chi\) 与 \(\operatorname{Re}s>\tfrac12\)，\(\chi\neq1\) 或 \(s\neq1\) 时 \(L(s,\chi)\neq0\)；后两个是全体特征与本原特征的临界线陈述。

其余四个定理都由半平面非零经一段短的**末端推导**得到，只用函数方程与欧拉因子。本站在 ${BT}lean/${BT} 里把这段推导写成四个以半平面非零为显式假设的定理，用 comparator 核验通过。半平面非零本身是开发唯一的深部陈述，它在 Lean 内核下成立只有第三方报告，本站没有复现。
`, String.raw`
The development ends in the five theorems of ${BT}Main.lean${BT}. They use only Mathlib's definitions: [[mathlib-riemann-hypothesis|Mathlib's RiemannHypothesis]], [[riemann-zeta-function|the zeta function]], [[dirichlet-character|Dirichlet characters]] and [[dirichlet-l-function|Dirichlet L-functions]]. The first two are the same proposition; the third is **half-plane non-vanishing**: for every \(N\ge1\), every character \(\chi\) mod \(N\) and \(\operatorname{Re}s>\tfrac12\), \(L(s,\chi)\neq0\) when \(\chi\neq1\) or \(s\neq1\); the last two are the critical-line statements for all characters and for primitive characters.

The other four theorems follow from half-plane non-vanishing by a short **endgame** that uses only functional equations and Euler factors. We wrote this derivation in ${BT}lean/${BT} as four theorems with half-plane non-vanishing as an explicit hypothesis and checked them with comparator. Half-plane non-vanishing itself is the single deep statement of the development; that it holds in the Lean kernel rests on third-party reports only, which we have not reproduced.
`);

/** The final statements as a tree of items; ids that are not in the registry are skipped. */
const ROUTE = () => [
  { id: "final-rh", text: tr("黎曼猜想。归档中由半平面非零经末端推导得到。", "The Riemann Hypothesis. In the archive it follows from half-plane non-vanishing by the endgame."), children: [
    { id: "endgame-rh", text: tr("末端推导的 Lean 版本：以半平面非零为假设推出 RH，本站 comparator 认证。", "The Lean version of the endgame: RH from half-plane non-vanishing as a hypothesis, certified by our comparator check."), children: [
      { id: "endgame-lemmas", text: tr("ζ 的函数方程与欧拉因子、Γ 因子的非零性。", "The functional equation of ζ and the non-vanishing of Euler and Γ factors.") },
    ] },
    { id: "final-nonvanishing", text: tr("唯一的深部陈述：半平面非零。只有第三方报告。", "The single deep statement: half-plane non-vanishing. Third-party reports only."), children: [
      { id: "final-definitions", text: tr("四个命题的定义，逐字抄自归档的 Statements.lean。", "The definitions of the four propositions, copied verbatim from the archive's Statements.lean.") },
    ] },
  ] },
  { id: "final-zeros-all", text: tr("全体 Dirichlet 特征的临界线。", "The critical line for all Dirichlet characters."), children: [
    { id: "endgame-all", text: tr("末端推导的 Lean 版本，本站 comparator 认证。", "The Lean version of the endgame, certified by our comparator check.") },
    { id: "final-nonvanishing", text: tr("半平面非零（见上）。", "Half-plane non-vanishing (above).") },
  ] },
];

function routeTree(nodes) {
  const rows = nodes.filter(node => itemById.has(node.id)).map(node => {
    const item = itemById.get(node.id);
    return `<li>
      <div class="route-node" style="--c:${groupColor(item.group)}">
        <a class="route-title" href="#/lean/item/${item.id}">${renderMathText(item.title)}</a>
        ${statusBadge(item)}
        <p>${summaryHTML(node.text)}</p>
      </div>
      ${node.children ? routeTree(node.children) : ""}
    </li>`;
  });
  return rows.length ? `<ul class="route">${rows.join("")}</ul>` : "";
}

/** The three states side by side: certified, third-party checked, not verified. */
function threeStates() {
  const statementRow = ({ item, entry }) => `<li><code>${escapeHTML(shortName(entry.name))}</code> · <a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a></li>`;
  const configs = [...new Set(statements.certified.map(({ item, entry }) => challengeConfig(item, entry.name)))];
  return `<div class="f-states">
    <section class="f-state certified">
      <h3><strong>${statements.certified.length}</strong>${tr("本站 comparator 认证", "Certified by our comparator check")}</h3>
      <p>${tr(`本仓库的 Lean 证明，由 comparator 检查（<code>${escapeHTML(joinList(configs))}</code>）：陈述与 Challenge 文件里的相同，只用三条标准公理，Lean 内核接受证明。`, `Lean proofs in this repository, checked by comparator (<code>${escapeHTML(joinList(configs))}</code>): the statements are those of the Challenge file, only the three standard axioms are used, and the Lean kernel accepts the proofs.`)}</p>
      ${statements.certified.length ? `<ul>${statements.certified.map(statementRow).join("")}</ul>` : `<p class="f-empty">${tr("目前没有。", "None at present.")}</p>`}
    </section>
    <section class="f-state stated">
      <h3><strong>${statements.thirdParty.length}</strong>${tr("第三方核验，本站未复现", "Third-party checked, not reproduced")}</h3>
      <p>${tr("陈述逐字写在 <code>Challenge/Final.lean</code> 里（证明处是 <code>sorry</code>）；证明在归档中，由第三方报告核验，官方内核对完整导出当时仍在运行。整个开发的 comparator 配置写好了，没有运行。", "The statements are written verbatim in <code>Challenge/Final.lean</code> (with <code>sorry</code> as proof); the proofs are in the archive, checked according to third-party reports, with the official kernel on the full export still running. The comparator configuration for the whole development is written but was not run.")}</p>
      ${statements.thirdParty.length ? `<ul>${statements.thirdParty.map(statementRow).join("")}</ul>` : ""}
    </section>
    <section class="f-state computed">
      <h3><strong>—</strong>${tr("文字重构或未追踪", "Text reconstruction or not traced")}</h3>
      <p>${tr("深部陈述背后的数学：几份由 AI 协助写成、未经审阅的重构给出了一部分步骤的文字论证，其余步骤还没有哪一份追踪到代码；没有经人审阅的完整证明。整个开发的机器检查另见第三方核验。", "The mathematics behind the deep statement: several AI-assisted reconstructions, none reviewed, give a written argument for some of the steps; the others have not been traced to the code by any of them; there is no reviewed complete proof. The machine check of the whole development is reported separately, under third-party checks.")}</p>
      <ul><li><a href="#/open-questions">${tr("未解决的问题", "Open questions")}</a></li><li><a href="#/third-party">${tr("第三方核验", "Third-party checks")}</a></li><li><a href="#/our-check">${tr("本站的 comparator 核验", "Our comparator check")}</a></li></ul>
    </section>
  </div>`;
}

function viewHome() {
  const targets = statements.certified;
  const main = itemById.get("final-nonvanishing")?.lean?.[0];
  app.innerHTML = `
    <div class="page">
      ${leanNav("home")}
      <section class="hero">
        <div>
          <h1>${tr("形式化：五个最终陈述与末端推导", "Formalization: the five final statements and the endgame")}</h1>
          <div class="hero-math">
            <p>${escapeHTML(paperText())}</p>
            <p>${tr(`这一部分把开发的最终陈述与本站的 comparator 核验放在一起看：每个陈述说什么、核验到什么程度、在 Lean 里怎么写。本仓库（<code>${escapeHTML(data.repository)}</code>）的 <code>lean/</code> 目录里只有陈述文件与末端推导的证明，没有归档的代码。`, `This part puts the final statements of the development and our comparator check side by side: what each statement says, how far it is checked, and how it is written in Lean. The <code>lean/</code> directory of this repository (<code>${escapeHTML(data.repository)}</code>) holds only the statement files and the proofs of the endgame, none of the archive's code.`)}</p>
            <p class="f-source">${tr(`${escapeHTML(data.toolchain)}；数据取自提交 <code>${escapeHTML(data.source.commit.slice(0, 7))}</code>（${escapeHTML(data.source.date)}）。`, `${escapeHTML(data.toolchain)}; data from commit <code>${escapeHTML(data.source.commit.slice(0, 7))}</code> (${escapeHTML(data.source.date)}).`)}</p>
          </div>
          <div class="actions">
            <a class="button primary" href="#/lean-reading">${tr("怎么读 Lean 陈述", "How to read the Lean statements")}</a>
            <a class="button" href="#/our-check">${tr("本站的 comparator 核验", "Our comparator check")}</a>
            <a class="button" href="#/code-graph">${tr("归档的目录层导入图", "The archive's directory-level import graph")}</a>
          </div>
        </div>
        <dl class="stats f-stats">
          <div><dt>${targets.length}</dt><dd>${tr("本站认证的陈述", "statements certified by us")}</dd></div>
          <div><dt>${statements.thirdParty.length}</dt><dd>${tr("第三方核验的陈述", "statements checked by third parties")}</dd></div>
          <div><dt>${items.length}</dt><dd>${tr("个条目", "items")}</dd></div>
          <div><dt>${data.source.leanLines}</dt><dd>${tr("行 Lean（本仓库）", "lines of Lean (this repository)")}</dd></div>
        </dl>
      </section>

      <h2 class="section-title">${tr("最终陈述说什么", "What the final statements say")}</h2>
      <div class="prose f-prose">
        ${leanLinks(renderMarkdown(THEOREM_TEXT(), resolveConcept).html)}
        ${main ? `<p>${tr(`半平面非零在 Lean 里的写法（<a href="#/lean/item/final-nonvanishing">条目</a>，<a href="#/lean-reading">逐项读法</a>）：`, `Half-plane non-vanishing as Lean writes it (<a href="#/lean/item/final-nonvanishing">item</a>, <a href="#/lean-reading">read term by term</a>):`)}</p><pre class="lean"><code>${escapeHTML(main.code)}</code></pre>` : ""}
      </div>

      <h2 class="section-title">${tr("三种状态", "Three states")}</h2>
      <p class="muted-text">${tr("本站把关于这份开发的结论分成三种，处处分开标出：本站 comparator 认证的，第三方核验而本站没有复现的，以及只有文字重构或尚未追踪的数学。", "The site sorts what it says about this development into three states and marks them apart everywhere: certified by our comparator check, checked by third parties and not reproduced by us, and mathematics that has only a text reconstruction or is not yet traced.")}</p>
      ${threeStates()}

      <h2 class="section-title">${tr("最终陈述的组成", "How the final statements are put together")}</h2>
      <p class="muted-text">${tr(`每个方框是清单里的一个条目，点开可以看 Lean 陈述和说明。完整的依赖关系见<a href="#/lean/graph">条目依赖图</a>；数学上的末端推导见<a href="#/endgame">末端推导</a>。`, `Each box is an item of the registry; open it for its Lean statement and notes. All the dependencies are in the <a href="#/lean/graph">dependency graph</a>; the mathematics of the endgame is in <a href="#/endgame">the endgame</a>.`)}</p>
      <div class="f-route">${routeTree(ROUTE())}</div>

      <h2 class="section-title">${tr("comparator 认证的陈述", "Statements certified by comparator")} <a class="how-to-read" href="#/lean-reading">${tr("怎么读？", "How to read this")}</a></h2>
      <p class="muted-text">${tr("这些陈述写在 Challenge 文件里，由 comparator 检查：Solution 中的陈述与之相同，只用标准公理，Lean 内核接受证明。它们都以半平面非零为假设，不检查假设本身。", "These statements are written in the Challenge file and checked by comparator: the statements in Solution are the same, only the standard axioms are used, and the Lean kernel accepts the proofs. They all take half-plane non-vanishing as a hypothesis and do not check the hypothesis itself.")}</p>
      <table class="f-table">
        <thead><tr><th>${tr("陈述", "Statement")}</th><th>${tr("目标名", "Target")}</th><th>${tr("配置", "Configuration")}</th></tr></thead>
        <tbody>${targets.map(({ item, entry }) => `<tr>
          <td><a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a></td>
          <td><code>${escapeHTML(shortName(entry.name))}</code></td>
          <td class="nowrap"><code>${escapeHTML(challengeConfig(item, entry.name))}</code></td>
        </tr>`).join("")}</tbody>
      </table>

      ${groups.map(group => {
        const list = items.filter(item => item.group === group.id);
        return `<section class="f-group" id="group-${group.id}">
          <h2 class="section-title" style="--c:${groupColor(group.id)}"><i class="group-dot"></i>${renderMathText(group.title)}</h2>
          <p>${summaryHTML(group.summary)}</p>
          ${itemTable(list)}
        </section>`;
      }).join("")}
    </div>`;
}

/* ---------- dependency graph ---------- */

/** The node class of an item in the graph (src/graph-view.js draws the shapes). */
function graphStatus(item) {
  if (item.kind === "definition") return "definition";
  if (certifiedTargets(item).length) return "lean-certified";
  return item.status === "third-party" ? "stated" : item.status;
}

async function viewGraph(params) {
  const focus = itemById.has(params.get("focus")) ? params.get("focus") : null;
  const mode = params.get("mode") ?? (focus ? "closure" : "full");
  const direction = params.get("dir") ?? "TB";
  let shown = items;
  if (focus && mode === "closure") shown = items.filter(item => item.id === focus || closure(itemById, focus, "uses").has(item.id));
  else if (focus && mode === "neighborhood") {
    const near = new Set([focus, ...closure(itemById, focus, "uses"), ...closure(itemById, focus, "usedBy")]);
    shown = items.filter(item => near.has(item.id));
  }
  const usedGroups = groups.filter(group => shown.some(item => item.group === group.id));
  const update = changes => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value); else next.delete(key);
    }
    location.hash = `#/lean/graph${next.size ? `?${next}` : ""}`;
  };
  app.innerHTML = `
    <div class="graph-page">
      ${leanNav("graph")}
      <div class="graph-toolbar">
        <label>${tr("聚焦", "Focus")}
          <input list="graph-options" id="graph-focus" value="${escapeHTML(focus ?? "")}" placeholder="${tr("条目名或 id", "Item name or id")}" />
        </label>
        <datalist id="graph-options">${items.map(item => `<option value="${item.id}">${escapeHTML(plainTitle(item.title))}</option>`).join("")}</datalist>
        <select id="graph-mode"${focus ? "" : " disabled"}>
          <option value="closure"${mode === "closure" ? " selected" : ""}>${tr("它依赖的条目", "What it depends on")}</option>
          <option value="neighborhood"${mode === "neighborhood" ? " selected" : ""}>${tr("依赖与下游", "Dependencies and dependents")}</option>
          <option value="full"${mode === "full" ? " selected" : ""}>${tr("全图", "Whole graph")}</option>
        </select>
        <select id="graph-dir">
          <option value="TB"${direction === "TB" ? " selected" : ""}>${tr("纵向", "Vertical")}</option>
          <option value="LR"${direction === "LR" ? " selected" : ""}>${tr("横向", "Horizontal")}</option>
        </select>
        <button class="button" id="graph-fit">${tr("适应窗口", "Fit to window")}</button>
        <a class="button" href="#/lean/graph">${tr("全图", "Whole graph")}</a>
        <a class="button" href="#/lean/graph?focus=final-rh">${tr("黎曼猜想的全部", "All of the Riemann Hypothesis")}</a>
        <span class="result-count">${tr(`${shown.length} 个条目`, `${shown.length} items`)}</span>
      </div>
      <div class="graph-legend">
        ${usedGroups.map(group => `<span class="legend-item"><i style="--c:${groupColor(group.id)}"></i>${renderMathText(group.title)}</span>`).join("")}
        <span class="legend-item">${tr("标签形：已证并认证；点线框：第三方核验，本站未复现；普通框：定义。箭头由被依赖的条目指向使用它的条目；点击节点高亮上下游", "Tag shape: proved and certified; dotted frame: third-party checked, not reproduced; plain frame: definition. Arrows point from an item to the items that use it; click a node to highlight its dependencies and dependents")}</span>
      </div>
      <div class="graph-body">
        <div id="graph" class="graph-canvas"><div class="graph-loading">${tr("布局中…", "Laying out…")}</div></div>
        <aside class="graph-info" id="graph-info"></aside>
      </div>
    </div>`;
  const info = app.querySelector("#graph-info");
  const showInfo = id => {
    const item = id ? itemById.get(id) : null;
    if (!item) {
      info.innerHTML = `<p class="muted-text">${tr("点击节点查看摘要。", "Click a node to see its summary.")}</p>`;
      return;
    }
    info.innerHTML = `
      <h3>${renderMathText(item.title)}</h3>
      <div class="card-en">${renderMathText(item.paper ?? "")}</div>
      <div class="badges">${statusBadge(item)}<span class="badge kind">${KIND_LABEL[item.kind] ?? item.kind}</span></div>
      <p>${summaryHTML(item.summary)}</p>
      <p class="muted-text">${renderMathText(groupById.get(item.group)?.title ?? "")} · ${tr(`依赖 ${closure(itemById, item.id, "uses").size} 条 · 下游 ${closure(itemById, item.id, "usedBy").size} 条`, `depends on ${closure(itemById, item.id, "uses").size} · used by ${closure(itemById, item.id, "usedBy").size}`)}</p>
      <div class="actions">
        <a class="button primary" href="#/lean/item/${item.id}">${tr("打开条目", "Open item")}</a>
        <a class="button" href="#/lean/graph?focus=${item.id}&dir=${direction}">${tr("以此聚焦", "Focus on this")}</a>
      </div>`;
  };
  showInfo(focus);
  const chooseFocus = event => {
    const value = event.target.value.trim();
    const match = itemById.get(value) ?? items.find(item => item.title === value || plainTitle(item.title) === value);
    if (match) update({ focus: match.id, mode: params.get("mode") ?? "closure" });
  };
  app.querySelector("#graph-focus").addEventListener("change", chooseFocus);
  app.querySelector("#graph-mode").addEventListener("change", event => update({ mode: event.target.value }));
  app.querySelector("#graph-dir").addEventListener("change", event => update({ dir: event.target.value }));

  const { mountGraph } = await import("../src/graph-view.js");
  const container = app.querySelector("#graph");
  if (!container) return;
  container.innerHTML = "";
  // The site's graph component draws "concepts"; an item plays that role, with its group as the
  // layer, and a node class for its state.
  const graph = mountGraph(container, {
    concepts: shown.map(item => ({
      id: item.id,
      title: plainTitle(item.title),
      layer: item.group,
      status: graphStatus(item),
      deps: item.uses ?? [],
    })),
    focusId: focus,
    highlight: focus && mode !== "closure" ? focus : null,
    direction,
    colorOf: groupColor,
    onSelect: showInfo,
  });
  app.querySelector("#graph-fit").addEventListener("click", () => graph.fit());
  return () => graph.destroy();
}

/* ---------- items ---------- */

function viewItems(params) {
  const query = params.get("q") ?? "";
  const status = params.get("status") ?? "";
  const list = items.filter(item => !status || item.status === status);
  const filter = (value, label) => {
    const next = new URLSearchParams(params);
    if (value) next.set("status", value); else next.delete("status");
    const suffix = next.toString() ? `?${next}` : "";
    return `<a class="chip${status === value ? " active" : ""}" href="#/lean/items${suffix}">${label}</a>`;
  };
  const used = Object.entries(STATUS_LABEL).filter(([value]) => items.some(item => item.status === value));
  app.innerHTML = `
    <div class="page">
      ${leanNav("items")}
      <div class="page-head"><h1>${tr("全部条目", "All items")}</h1>
        <p class="muted-text" id="lean-count"></p></div>
      <div class="f-filter lean-items-filter">
        <input type="search" id="lean-q" value="${escapeHTML(query)}" placeholder="${tr("搜索条目、论文编号、Lean 声明…", "Search items, paper numbers, Lean declarations…")}" autocomplete="off" />
        <div class="chips">${filter("", tr("全部", "All"))}${used.map(([value, label]) => filter(value, label)).join("")}</div>
      </div>
      ${list.length ? itemTable(list) : `<p class="muted-text">${tr("没有这个状态的条目。", "No items with this status.")}</p>`}
    </div>`;
  const input = app.querySelector("#lean-q");
  const count = app.querySelector("#lean-count");
  const apply = () => {
    const value = input.value.trim();
    let shown = 0;
    for (const row of app.querySelectorAll("tr[data-id]")) {
      row.hidden = !matchesQuery(itemById.get(row.dataset.id), value);
      if (!row.hidden) shown += 1;
    }
    count.textContent = tr(
      `共 ${items.length} 条${status ? `，${STATUS_LABEL[status]} ${list.length} 条` : ""}${value ? `，关键词“${value}”匹配 ${shown} 条` : ""}。“已证明”的定义条目指可信定义，不是定理。`,
      `${items.length} items${status ? `; ${STATUS_LABEL[status].toLowerCase()}: ${list.length}` : ""}${value ? `; ${shown} match “${value}”` : ""}. A definition item with status “proved” is a trusted definition, not a theorem.`,
    );
    const next = new URLSearchParams(params);
    if (value) next.set("q", value); else next.delete("q");
    history.replaceState(null, "", `#/lean/items${next.size ? `?${next}` : ""}`);
  };
  input.addEventListener("input", apply);
  apply();
}

function viewItem(id) {
  const item = itemById.get(id);
  if (!item) {
    app.innerHTML = `<div class="page narrow"><h1>${tr("未找到条目", "Item not found")}</h1><p>${tr(`没有 id 为 <code>${escapeHTML(id)}</code> 的条目。`, `There is no item with id <code>${escapeHTML(id)}</code>.`)}<a href="#/lean/items">${tr("回到条目列表", " Back to the items")}</a></p></div>`;
    return;
  }
  const group = groupById.get(item.group);
  const notes = item.notes ? leanLinks(renderMarkdown(item.notes, resolveConcept).html) : "";
  const targets = certifiedTargets(item);
  const declarations = (item.lean ?? []).map(entry => `
    <div class="decl">
      <div class="decl-head"><code>${escapeHTML(entry.name)}</code>${targets.includes(entry.name) && /^Challenge\//.test(entry.file) ? `<span class="badge status status-f-certified">${tr("comparator 目标", "comparator target")}</span>` : /^Solution\//.test(entry.file) && targets.includes(entry.name) ? `<span class="badge status status-f-proved">${tr("证明", "proof")}</span>` : /^Challenge\//.test(entry.file) && item.status === "third-party" ? `<span class="badge status status-f-third-party">${tr("陈述；证明在归档中", "statement; proof in the archive")}</span>` : ""}${sourceLink(entry)}</div>
      ${entry.doc ? `<p class="decl-doc">${docHTML(entry.doc)}</p>` : ""}
      <pre class="lean"><code>${escapeHTML(entry.code)}</code></pre>
    </div>`).join("");
  const chips = (ids, render) => ids?.length ? `<div class="chips">${ids.map(render).join("")}</div>` : `<p class="muted-text">${tr("无", "None")}</p>`;
  const concepts = conceptsOfItem.get(id) ?? [];
  app.innerHTML = `
    <div class="page concept-layout">
      <article class="article">
        <div class="crumbs"><a href="#/lean">${tr("形式化", "Formalization")}</a> › <a href="#/lean/items">${renderMathText(group?.title ?? "")}</a></div>
        <header class="concept-head" style="--c:${groupColor(item.group)}">
          <h1>${renderMathText(item.title)}</h1>
          <div class="concept-en">${renderMathText(item.paper ?? "")} <code>${escapeHTML(item.id)}</code></div>
          <div class="badges">${statusBadge(item)}<span class="badge kind">${KIND_LABEL[item.kind] ?? item.kind}</span><a class="badge link-badge" href="#/lean/graph?focus=${item.id}">${tr("依赖图 →", "Dependency graph →")}</a></div>
          <p class="lead">${summaryHTML(item.summary)}</p>
        </header>
        <div class="prose">
          ${notes ? `<h2>${item.status === "proved" && item.kind !== "definition" ? tr("证明怎么展开", "How the proof unfolds") : tr("说明", "Notes")}</h2>${notes}` : ""}
          <h2>${tr("Lean 声明", "Lean declarations")} <a class="how-to-read" href="#/lean-reading">${tr("怎么读？", "How to read this")}</a></h2>
          ${declarations || `<p class="muted-text">${tr("还没有对应的 Lean 声明。", "No Lean declarations yet.")}</p>`}
        </div>
      </article>
      <aside class="aside">
        <section class="panel"><h4>${tr("位置", "Where")}</h4><p>${renderMathText(item.paper ?? "—")}</p></section>
        ${item.prepared?.length ? `<section class="panel"><h4>${tr("写好但没有运行的配置", "Prepared, not run")}</h4><ul class="exp-mini">${item.prepared.map(config => `<li><code>${escapeHTML(config)}</code></li>`).join("")}</ul><p class="muted-text">${tr("整个开发的 comparator 检查需要约 100 GB 内存与完整构建，本站没有运行。", "The comparator check of the whole development needs about 100 GB of memory and a complete build; we have not run it.")} <a href="#/our-check">${tr("详见", "Details")}</a></p></section>` : ""}
        <section class="panel"><h4>${tr("相关概念", "Related concepts")} <small>${concepts.length}</small></h4>${chips(concepts, conceptChip)}</section>
        <section class="panel"><h4>${tr("直接依赖", "Direct dependencies")} <small>${item.uses?.length ?? 0}</small></h4>${chips(item.uses, itemChip)}</section>
        <section class="panel"><h4>${tr("被这些条目使用", "Used by")} <small>${item.usedBy?.length ?? 0}</small></h4>${chips(item.usedBy, itemChip)}</section>
        ${targets.length ? `<section class="panel"><h4>${tr("认证", "Certification")} <small>${targets.length}</small></h4><ul class="exp-mini">${targets.map(target =>
          `<li><code>${escapeHTML(shortName(target))}</code> <span class="f-source">${escapeHTML(challengeConfig(item, target))}</span></li>`).join("")}</ul></section>` : ""}
      </aside>
    </div>`;
}

/* ---------- Lean files ---------- */

function declarationsByFile() {
  const byFile = new Map();
  for (const item of items) for (const entry of item.lean ?? []) {
    if (!byFile.has(entry.file)) byFile.set(entry.file, []);
    byFile.get(entry.file).push({ entry, item });
  }
  for (const rows of byFile.values()) rows.sort((a, b) => a.entry.line - b.entry.line);
  return byFile;
}

function viewFiles() {
  const files = [...declarationsByFile().entries()].sort(([a], [b]) => a.localeCompare(b));
  app.innerHTML = `
    <div class="page">
      ${leanNav("files")}
      <div class="page-head"><h1>${tr("按 Lean 文件", "By Lean file")}</h1>
        <p class="muted-text">${tr("清单里登记的声明，按源文件和行号排列。点位置在本站查看源码（本仓库的 <code>lean/</code> 目录）；“GitHub ↗”在私有仓库里打开，需要权限。要人来读的只有 <code>Challenge/</code>，见<a href=\"#/lean-reading\">怎么读 Lean 陈述</a>。归档的代码不在这里，它的目录结构见<a href=\"#/code-graph\">目录层导入图</a>。", "The declarations of the registry, by source file and line. Click a location to view the source on this site (the <code>lean/</code> directory of this repository); “GitHub ↗” opens it in the private repository, which requires access. Only <code>Challenge/</code> needs a human reader; see <a href=\"#/lean-reading\">how to read the Lean statements</a>. The archive's code is not here; its directory structure is in <a href=\"#/code-graph\">the directory-level import graph</a>.")}</p></div>
      ${files.map(([file, rows]) => `<section class="f-group">
        <h2 class="section-title"><code>${escapeHTML(file)}</code>${sourceLoader(file) ? ` <a class="f-source" href="#/lean/src/${encodeURIComponent(file)}">${tr("查看源码", "View source")}</a>` : ""}</h2>
        <table class="f-table">
          <thead><tr><th>${tr("位置", "Location")}</th><th>${tr("声明", "Declaration")}</th><th>${tr("条目", "Item")}</th></tr></thead>
          <tbody>${rows.map(({ entry, item }) => `<tr>
            <td class="nowrap">${sourceLink(entry)}</td>
            <td><code>${escapeHTML(shortName(entry.name))}</code></td>
            <td><a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a></td>
          </tr>`).join("")}</tbody>
        </table>
      </section>`).join("")}
    </div>`;
}

const LEAN_KEYWORD = /\b(theorem|lemma|def|structure|inductive|instance|abbrev|namespace|section|end|open|variable|universe|import|noncomputable|private|protected|include|omit|where|by|sorry)\b/g;

function leanLineHTML(line, state) {
  // Block comments and docstrings span lines; `state.comment` carries that across lines.
  let html = "";
  let rest = line;
  while (rest.length) {
    if (state.comment) {
      const close = rest.indexOf("-/");
      const end = close < 0 ? rest.length : close + 2;
      html += `<span class="tok-comment">${escapeHTML(rest.slice(0, end))}</span>`;
      rest = rest.slice(end);
      if (close >= 0) state.comment = false;
      continue;
    }
    const block = rest.indexOf("/-");
    const lineComment = rest.indexOf("--");
    if (lineComment >= 0 && (block < 0 || lineComment < block)) {
      html += escapeHTML(rest.slice(0, lineComment)).replace(LEAN_KEYWORD, '<span class="tok-key">$1</span>');
      html += `<span class="tok-comment">${escapeHTML(rest.slice(lineComment))}</span>`;
      rest = "";
    } else if (block >= 0) {
      html += escapeHTML(rest.slice(0, block)).replace(LEAN_KEYWORD, '<span class="tok-key">$1</span>');
      rest = rest.slice(block);
      state.comment = true;
    } else {
      html += escapeHTML(rest).replace(LEAN_KEYWORD, '<span class="tok-key">$1</span>');
      rest = "";
    }
  }
  return html;
}

async function viewSource(file, params) {
  const loader = sourceLoader(file ?? "");
  if (!loader) {
    app.innerHTML = `<div class="page narrow"><h1>${tr("没有这个文件的源码", "No source for this file")}</h1><p>${tr(`<code>${escapeHTML(file ?? "")}</code> 不在本仓库的 <code>lean/</code> 里。`, `<code>${escapeHTML(file ?? "")}</code> is not in the <code>lean/</code> directory of this repository.`)}<a href="#/lean/files">${tr("回到文件列表", " Back to the files")}</a></p></div>`;
    return false;
  }
  app.innerHTML = `<div class="page"><p class="muted-text">${tr("正在读取源码…", "Loading the source…")}</p></div>`;
  const text = await loader();
  if (!ctx.isCurrent()) return true;
  const target = Number(params.get("L")) || null;
  const marks = new Map();
  for (const { entry, item } of declarationsByFile().get(file) ?? []) {
    if (!marks.has(entry.line)) marks.set(entry.line, []);
    marks.get(entry.line).push(item);
  }
  const state = { comment: false };
  const lines = text.replace(/\n$/, "").split("\n");
  const rows = lines.map((line, index) => {
    const number = index + 1;
    const linked = marks.get(number);
    return `<tr id="L${number}" class="${[linked ? "f-decl-line" : "", number === target ? "f-hit" : ""].filter(Boolean).join(" ")}">
      <td class="ln"><a href="#/lean/src/${encodeURIComponent(file)}?L=${number}">${number}</a></td>
      <td class="mark">${linked ? linked.map(item => `<a href="#/lean/item/${item.id}" title="${escapeHTML(plainTitle(item.title))}">◆</a>`).join("") : ""}</td>
      <td class="code">${leanLineHTML(line, state) || " "}</td>
    </tr>`;
  });
  const declared = declarationsByFile().get(file) ?? [];
  app.innerHTML = `
    <div class="page">
      <div class="page-head"><div class="crumbs"><a href="#/lean">${tr("形式化", "Formalization")}</a> › <a href="#/lean/files">${tr("Lean 文件", "Lean files")}</a> › ${escapeHTML(file)}</div>
        <h1><code>${escapeHTML(file)}</code></h1>
        <p class="muted-text">${tr(`${lines.length} 行，取自本仓库的 <code>lean/${escapeHTML(file)}</code>（清单导出于提交 <code>${escapeHTML(data.source.commit.slice(0, 7))}</code>）。◆ 标出清单里登记的声明，点它打开对应的条目。`, `${lines.length} lines, from <code>lean/${escapeHTML(file)}</code> in this repository (registry exported at commit <code>${escapeHTML(data.source.commit.slice(0, 7))}</code>). ◆ marks a declaration of the registry; click it to open its item.`)}
          <a href="${escapeHTML(sourceURL(data, null, file))}" target="_blank" rel="noopener">GitHub ↗</a></p>
        ${declared.length ? `<div class="chips">${declared.map(({ entry, item }) => `<a class="chip" href="#/lean/src/${encodeURIComponent(file)}?L=${entry.line}" title="${escapeHTML(plainTitle(item.title))}">${escapeHTML(shortName(entry.name))}</a>`).join("")}</div>` : ""}
      </div>
      <div class="f-code"><table><tbody>${rows.join("")}</tbody></table></div>
    </div>`;
  const hit = target ? app.querySelector(`#L${target}`) : null;
  if (hit) hit.scrollIntoView({ block: "center" });
  return Boolean(hit);
}

/* ---------- concept pages: "Lean 里怎么表达" ---------- */

// Which declarations express a concept of the site, and which items it is linked to
// (content/lean-concepts.yaml, English notes in content/en/lean-concepts.yaml). The section is
// rendered on the concept page by src/main.js.
const leanConcepts = yaml.load(leanConceptsSource)?.concepts ?? {};
const leanConceptsEnglish = yaml.load(leanConceptsEnglishSource)?.concepts ?? {};

/** Concept ids linked to each item (the inverse of `items` in content/lean-concepts.yaml). */
const conceptsOfItem = new Map();
for (const [concept, spec] of Object.entries(leanConcepts)) for (const id of spec?.items ?? []) {
  if (!conceptsOfItem.has(id)) conceptsOfItem.set(id, []);
  conceptsOfItem.get(id).push(concept);
}

// Registry declarations by full and by short name (without `RHAudit.`).
const declByName = new Map();
for (const item of items) for (const entry of item.lean ?? []) {
  for (const name of [entry.name, shortName(entry.name)]) if (!declByName.has(name)) declByName.set(name, { entry, item });
}

const DECL_HEAD = /^(?:@\[[^\]]*\]\s*)?(?:private\s+|protected\s+)?(?:noncomputable\s+)?(theorem|lemma|def|structure|inductive|abbrev|instance)\s+([^\s({[:]+)/;
const PROOF_KEYWORDS = new Set(["theorem", "lemma"]);
const MAX_BLOCK_LINES = 40;

/** The line index and keyword of the declaration `name` (trying its suffixes, as the exporter). */
function findDeclaration(lines, name) {
  const parts = name.split(".");
  for (let start = 0; start < parts.length; start++) {
    const candidate = parts.slice(start).join(".");
    for (let index = 0; index < lines.length; index++) {
      const match = DECL_HEAD.exec(lines[index]);
      if (match?.[2] === candidate) return { index, keyword: match[1] };
    }
  }
  return null;
}

/** A definition in full (its block, up to the next blank line); a theorem with its statement only. */
function declarationBlock(lines, index, keyword) {
  const block = [];
  for (let at = index; at < lines.length && lines[at].trim(); at++) {
    const line = lines[at];
    if (PROOF_KEYWORDS.has(keyword)) {
      if (at > index && line.trim().startsWith("|")) break;
      if (line.includes(":=")) {
        const head = line.split(":=")[0].trimEnd();
        if (head.trim()) block.push(head);
        break;
      }
    }
    if (block.length === MAX_BLOCK_LINES) { block.push("  …"); break; }
    block.push(line.trimEnd());
  }
  return block.join("\n");
}

function highlightLean(code) {
  const state = { comment: false };
  return code.split("\n").map(line => leanLineHTML(line, state)).join("\n");
}

async function conceptDeclaration(raw) {
  const spec = typeof raw === "string" ? { name: raw } : raw;
  const known = declByName.get(spec.name) ?? null;
  const file = known?.entry.file ?? spec.file;
  let found = null;
  let code = null;
  if (known && PROOF_KEYWORDS.has(known.entry.keyword)) {
    // The exported statement; a proof by pattern matching (`| …`) is left out.
    code = declarationBlock(known.entry.code.split("\n"), 0, known.entry.keyword);
    found = { index: known.entry.line - 1, keyword: known.entry.keyword };
  } else {
    const loader = sourceLoader(file ?? "");
    const lines = loader ? (await loader()).split("\n") : [];
    const atLine = known ? DECL_HEAD.exec(lines[known.entry.line - 1] ?? "") : null;
    found = atLine && spec.name.endsWith(atLine[2]) ? { index: known.entry.line - 1, keyword: atLine[1] } : findDeclaration(lines, spec.name);
    code = found ? declarationBlock(lines, found.index, found.keyword) : known?.entry.code ?? "";
  }
  return { name: spec.name, known, file, line: found ? found.index + 1 : known?.entry.line, code };
}

function conceptDeclarationHTML({ name, known, file, line, code }) {
  const item = known?.item;
  const target = item && certifiedTargets(item).includes(known.entry.name);
  const stated = item && !target && item.status === "stated" && /^Challenge\//.test(known.entry.file);
  const thirdParty = item && !target && item.status === "third-party" && /^Challenge\//.test(known.entry.file);
  const location = file ? sourceLink({ file, line }) : "";
  const itemLink = item ? `<a class="chip" href="#/lean/item/${item.id}" title="${tr("形式化条目", "Formalization item")}">${renderMathText(item.title)}</a>` : "";
  return `<div class="decl">
    <div class="decl-head"><code>${escapeHTML(name)}</code>${target ? `<span class="badge status status-f-certified">${tr("已证并认证", "proved, certified")}</span>` : ""}${stated ? `<span class="badge status status-f-stated">${tr("只有陈述", "stated only")}</span>` : ""}${thirdParty ? `<span class="badge status status-f-third-party">${tr("第三方核验，本站未复现", "third-party checked, not reproduced")}</span>` : ""}${itemLink}${location}</div>
    <pre class="lean"><code>${highlightLean(code)}</code></pre>
  </div>`;
}

function mathlibDocsURL({ name, module }) {
  return `https://leanprover-community.github.io/mathlib4_docs/${module.replaceAll(".", "/")}.html#${encodeURIComponent(name)}`;
}

function mathlibDeclarationHTML(entry) {
  return `<div class="decl">
    <div class="decl-head"><code>${escapeHTML(entry.name)}</code><span class="badge kind">Mathlib</span><span class="f-source">${escapeHTML(entry.module)}</span> <a class="f-source f-external" href="${escapeHTML(mathlibDocsURL(entry))}" target="_blank" rel="noopener">${tr("Mathlib 文档 ↗", "Mathlib docs ↗")}</a></div>
    <pre class="lean"><code>${highlightLean(entry.code ?? "")}</code></pre>
  </div>`;
}

/** Whether the concept page `id` gets the section "Lean 里怎么表达" (an entry with a note). */
export function hasConceptLean(id) {
  return Boolean(leanConcepts[id]?.note);
}

/**
 * The section "Lean 里怎么表达" of the concept page `id`: the note, the Mathlib declarations used
 * as they are, and the declarations of lean/ (definitions in full, theorems with their
 * statement). "" when the concept has no such entry. `resolve`: concept id → concept, for `[[id]]`.
 */
export async function conceptLeanHTML(id, { resolve = () => null } = {}) {
  const spec = leanConcepts[id];
  if (!spec?.note) return "";
  const note = tr(spec.note ?? "", leanConceptsEnglish[id]?.note);
  const declarations = await Promise.all((spec.decls ?? []).map(conceptDeclaration));
  return `<section class="prose concept-lean" id="lean-section">
    <h2>${tr("Lean 里怎么表达", "In Lean")} <a class="how-to-read" href="#/lean-reading">${tr("怎么读？", "How to read this")}</a></h2>
    ${note ? leanLinks(renderMarkdown(note, resolve).html) : ""}
    ${(spec.mathlib ?? []).map(mathlibDeclarationHTML).join("")}
    ${declarations.map(conceptDeclarationHTML).join("")}
  </section>`;
}

/* ---------- navigation and routing ---------- */

const LEAN_NAV = () => [
  ["home", "#/lean", tr("形式化总览", "Overview")],
  ["graph", "#/lean/graph", tr("条目依赖图", "Dependency graph")],
  ["items", "#/lean/items", tr("全部条目", "All items")],
  ["files", "#/lean/files", tr("Lean 文件", "Lean files")],
  ["reading", "#/lean-reading", tr("怎么读 Lean 陈述", "Reading Lean")],
  ["code", "#/code-graph", tr("归档的导入图", "The archive's import graph")],
];

function leanNav(active) {
  return `<nav class="lean-nav" aria-label="${tr("形式化", "Formalization")}">${LEAN_NAV().map(([id, href, label]) =>
    `<a href="${href}"${id === active ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;
}

/**
 * Renders the formalization page of `route` (`#/lean/<page>/<arg>`) into `target`. `context`:
 * `resolve` (concept id → concept, for `[[id]]` links), `concepts` (id → concept), `isCurrent`
 * (false once the site has moved on to another route), `redirect` (replace the route).
 * Returns a cleanup function or null.
 */
export async function renderFormalization(target, route, context) {
  app = target;
  ctx = context;
  const [page, arg] = route.rest ?? [];
  const params = route.params;
  if (page === "paper") {
    ctx.redirect(READER);
    return null;
  }
  app.classList.toggle("app-fill", page === "graph");
  let cleanup = null;
  if (page === "graph") cleanup = await viewGraph(params);
  else if (page === "items") viewItems(params);
  else if (page === "item") viewItem(arg);
  else if (page === "files") viewFiles();
  else if (page === "src") await viewSource(arg, params);
  else viewHome();
  return () => {
    cleanup?.();
    target.classList.remove("app-fill");
  };
}
