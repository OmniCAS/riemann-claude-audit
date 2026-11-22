import "katex/dist/katex.min.css";
import "./styles.css";

import manifest from "../content/manifest.json";
import status from "../content/status.json";
import { LABEL_KEYS, LABELS, STRENGTH, badgeHTML, labelText, resolveStatus, weakest } from "./labels.js";
import { escapeHTML, pageTitle, renderPage } from "./render.js";

const sources = import.meta.glob("../content/*/*/*.md", { eager: true, query: "?raw", import: "default" });
const LANGS = ["zh", "en"];
const app = document.querySelector("#app");

// ---------- the book: parts and chapters, from content/manifest.json ----------

const parts = manifest.parts.map((part) => ({ ...part, anchors: part.anchors ?? [] }));
const chapters = [];
for (const part of parts) {
  part.chapterList = part.chapters.map((raw) => {
    const chapter = {
      ...raw,
      part,
      id: part.appendix ? raw.n : `${part.id}.${raw.n}`,
      anchors: [...(raw.anchors ?? []), ...part.anchors],
      skeleton: Boolean(raw.skeleton),
    };
    chapter.index = chapters.length;
    chapters.push(chapter);
    return chapter;
  });
}
const chapterById = new Map(chapters.map((chapter) => [chapter.id, chapter]));
const chapterByRoute = new Map(chapters.map((chapter) => [`${chapter.part.id}/${chapter.n}`, chapter]));

const href = (chapter, lang, query = "") => `#/${lang}/${chapter.part.id}/${chapter.n}${query}`;
const source = (chapter, lang) => sources[`../content/${lang}/${chapter.file}`] ?? "";
const title = (chapter, lang) => pageTitle(source(chapter, lang));
const chapterStatus = (chapter) => resolveStatus(chapter.status, status);
const partStatus = (part) => weakest(part.chapterList.map(chapterStatus));
const tr = (lang, zh, en) => (lang === "en" ? en : zh);
const partHeading = (part, lang) => [part.label[lang], part.title[lang]].filter(Boolean).join(" ");

// ---------- language and theme ----------

function savedLang() {
  try {
    const value = localStorage.getItem("site-lang");
    if (LANGS.includes(value)) return value;
  } catch {}
  return "zh";
}

function rememberLang(lang) {
  try { localStorage.setItem("site-lang", lang); } catch {}
}

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  const segments = path.split("/").filter(Boolean).map((segment) => {
    try { return decodeURIComponent(segment); } catch { return segment; }
  });
  return { lang: segments[0], route: segments.slice(1).join("/"), params: new URLSearchParams(query), query: query ? `?${query}` : "" };
}

// ---------- generated blocks ----------

function legendHTML(lang) {
  const rows = [...LABEL_KEYS, "pending", "skeleton"].map((key) => `<tr><td>${badgeHTML(key, lang)}</td><td>${escapeHTML(LABELS[key].desc[lang])}</td></tr>`);
  return `<div class="table-wrap"><table class="legend"><thead><tr><th>${tr(lang, "标签", "Label")}</th><th>${tr(lang, "含义", "Meaning")}</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

/** The map of the proof (chapter 0.3): one box per part of the argument, coloured by its weakest status. */
function mapHTML(lang) {
  const chain = ["I", "II", "III", "IV", "V", "VI", "VII"].map((id) => parts.find((part) => part.id === id));
  const box = (part) => {
    const state = partStatus(part);
    const chips = part.chapterList.map((chapter) => {
      const st = chapterStatus(chapter);
      return `<a class="map-chip st-${st}" href="${href(chapter, lang)}" title="${escapeHTML(`${chapter.id} ${title(chapter, lang)} · ${labelText(st, lang)}`)}">${chapter.id}</a>`;
    }).join("");
    return `<div class="map-box st-${state}">
      <div class="map-head"><a href="${href(part.chapterList[0], lang)}"><span class="map-part">${escapeHTML(part.label[lang])}</span> ${escapeHTML(part.title[lang])}</a>${badgeHTML(state, lang)}</div>
      <div class="map-chips">${chips}</div>
    </div>`;
  };
  const arrow = `<div class="map-arrow" aria-hidden="true">⇧</div>`;
  return `<div class="proof-map" role="figure" aria-label="${tr(lang, "证明的总体地图", "Map of the proof")}">${chain.map(box).join(arrow)}</div>`;
}

// ---------- the page frame ----------

function tocHTML(current, lang) {
  const items = parts.map((part) => {
    const open = part === current.part ? " open" : "";
    const list = part.chapterList.map((chapter) => {
      const st = chapterStatus(chapter);
      const cls = chapter === current ? ' class="current" aria-current="page"' : "";
      const dot = st ? `<i class="dot st-${st}" title="${escapeHTML(labelText(st, lang))}"></i>` : "";
      const todo = chapter.skeleton ? `<small class="todo">${escapeHTML(labelText("skeleton", lang))}</small>` : "";
      return `<li><a href="${href(chapter, lang)}"${cls}><span class="book-num">${chapter.id}</span><span class="toc-title">${escapeHTML(title(chapter, lang))}${todo}</span>${dot}</a></li>`;
    }).join("");
    return `<details class="book-part"${open}><summary>${escapeHTML(partHeading(part, lang))}</summary><ol>${list}</ol></details>`;
  }).join("");
  return `<nav class="book-toc" aria-label="${tr(lang, "目录", "Contents")}">${items}</nav>`;
}

function pagerHTML(chapter, lang) {
  const link = (target, cls, label) => target
    ? `<a class="${cls}" href="${href(target, lang)}"><small>${label}</small><span><span class="book-num">${target.id}</span>${escapeHTML(title(target, lang))}</span></a>`
    : "<span></span>";
  return `<nav class="pager" aria-label="${tr(lang, "上一章与下一章", "Previous and next")}">${link(chapters[chapter.index - 1], "prev", tr(lang, "← 上一章", "← Previous"))}${link(chapters[chapter.index + 1], "next", tr(lang, "下一章 →", "Next →"))}</nav>`;
}

function anchorLink(anchor, lang) {
  const graph = chapterById.get("VIII.4");
  const path = anchor.replace(/\/$/, "");
  const isFile = path.endsWith(".lean");
  const dir = isFile ? path.split("/").slice(0, -1).join("/") : path;
  const query = `?dir=${encodeURIComponent(dir)}${isFile ? `&file=${encodeURIComponent(path.split("/").at(-1))}` : ""}`;
  return `<a href="${href(graph, lang, query)}"><code>${escapeHTML(anchor)}</code></a>`;
}

function anchorsHTML(chapter, lang) {
  if (!chapter.anchors.length) return "";
  return `<ul class="anchors">${chapter.anchors.map((anchor) => `<li>${anchorLink(anchor, lang)}</li>`).join("")}</ul>`;
}

function render() {
  const { lang, route, params, query } = parseHash();
  if (!LANGS.includes(lang)) {
    history.replaceState(null, "", href(chapters[0], savedLang()));
    return render();
  }
  rememberLang(lang);
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  localizeChrome(lang, route, query);

  const chapter = route ? chapterByRoute.get(route) : chapters[0];
  if (!chapter) {
    app.innerHTML = `<div class="page narrow"><h1>${tr(lang, "未找到这一章", "Chapter not found")}</h1><p><a href="${href(chapters[0], lang)}">${tr(lang, "回到概览", "Back to the overview")}</a></p></div>`;
    return;
  }

  const page = renderPage(source(chapter, lang), {
    lang,
    status,
    resolveChapter: (id) => (chapterById.has(id) ? href(chapterById.get(id), lang) : null),
    specials: {
      legend: () => legendHTML(lang),
      map: () => mapHTML(lang),
      graph: () => '<div id="dep-graph" class="dep-graph-host"></div>',
    },
  });
  const st = chapterStatus(chapter);
  const counts = new Map();
  for (const key of page.labels) counts.set(key, (counts.get(key) ?? 0) + 1);
  const used = [...counts].sort((a, b) => STRENGTH[b[0]] - STRENGTH[a[0]]);
  const howToRead = href(chapterById.get("0.2"), lang);

  const crumbs = `<div class="crumbs">${escapeHTML(partHeading(chapter.part, lang))}</div>`;
  const marks = [st ? badgeHTML(st, lang) : "", chapter.skeleton ? badgeHTML("skeleton", lang) : ""].filter(Boolean).join(" ");
  const skeletonAnchors = chapter.skeleton && chapter.anchors.length
    ? `<section class="skeleton-anchors"><h2>${tr(lang, "代码位置", "Code anchors")}</h2>${anchorsHTML(chapter, lang)}</section>`
    : "";

  const main = `
      <article class="article${chapter.skeleton ? " skeleton" : ""}">
        ${crumbs}
        <h1><span class="book-num">${chapter.id}</span>${escapeHTML(title(chapter, lang))}</h1>
        ${marks ? `<div class="marks">${marks}${st ? `<a class="marks-help" href="${howToRead}">${tr(lang, "标签说明", "About the labels")}</a>` : ""}</div>` : ""}
        <div class="prose">${page.html}</div>
        ${skeletonAnchors}
        ${pagerHTML(chapter, lang)}
      </article>`;

  const outline = page.headings.length
    ? `<section class="panel"><h4>${tr(lang, "本页提纲", "On this page")}</h4><ol class="toc">${page.headings.map((h) => `<li><button type="button" data-scroll="${h.id}">${escapeHTML(h.text)}</button></li>`).join("")}</ol></section>`
    : "";
  const statusPanel = used.length || st
    ? `<section class="panel"><h4>${tr(lang, "本页的标签", "Labels on this page")}</h4>
        ${st ? `<p class="panel-line">${tr(lang, "本章：", "This chapter: ")}${badgeHTML(st, lang)}</p>` : ""}
        ${used.length ? `<ul class="label-counts">${used.map(([key, n]) => `<li>${badgeHTML(key, lang)} <span>× ${n}</span></li>`).join("")}</ul>` : ""}
        <p class="panel-line"><a href="${howToRead}">${tr(lang, "各标签的定义", "What each label means")}</a></p>
      </section>`
    : "";
  const anchorPanel = chapter.anchors.length && !chapter.skeleton && !chapter.graph
    ? `<section class="panel"><h4>${tr(lang, "代码位置", "Code anchors")}</h4>${anchorsHTML(chapter, lang)}</section>`
    : "";
  const graphPanel = chapter.graph ? '<section class="panel graph-panel" id="graph-panel"></section>' : "";
  const aside = `<aside class="aside book-right">${graphPanel}${outline}${statusPanel}${anchorPanel}</aside>`;

  const sameChapter = app.dataset.chapter === chapter.id && app.dataset.lang === lang;
  app.dataset.chapter = chapter.id;
  app.dataset.lang = lang;
  app.innerHTML = `
    <div class="page book-layout${chapter.graph ? " wide" : ""}">
      <aside class="book-left">${tocHTML(chapter, lang)}</aside>
      <div class="book-main">
        <button type="button" class="book-toc-button" data-book-toc aria-expanded="false">☰ ${tr(lang, "目录", "Contents")}</button>
        ${main}
      </div>
      ${aside}
    </div>`;
  document.title = `${chapter.id} ${title(chapter, lang)} · ${tr(lang, "黎曼猜想 Lean 开发审查", "Auditing a Lean development of RH")}`;
  if (!sameChapter) window.scrollTo(0, 0);
  const left = app.querySelector(".book-left");
  const current = left?.querySelector(".current");
  if (left && current) left.scrollTop = Math.max(0, current.offsetTop - left.clientHeight / 3);

  if (chapter.graph) {
    import("./graph.js").then(({ mountGraph }) => mountGraph({
      host: app.querySelector("#dep-graph"),
      panel: app.querySelector("#graph-panel"),
      lang,
      params,
      link: (query) => href(chapter, lang, query),
    }));
  }
}

function localizeChrome(lang, route, query) {
  document.querySelector(".brand-text strong").textContent = tr(lang, "黎曼猜想的一份 Lean 开发", "A Lean development of RH");
  document.querySelector(".brand-text small").textContent = tr(lang, "陈述 · 结构 · 核验", "statements · structure · verification");
  document.querySelector(".brand").setAttribute("href", href(chapters[0], lang));
  const other = lang === "en" ? "zh" : "en";
  const button = document.querySelector("#lang");
  button.textContent = lang === "en" ? "中文" : "EN";
  button.title = lang === "en" ? "切换到中文" : "Switch to English";
  button.dataset.target = `#/${other}/${route || `${chapters[0].part.id}/${chapters[0].n}`}${query}`;
  document.querySelector("#theme").title = tr(lang, "切换明暗主题", "Light / dark theme");
}

// ---------- events ----------

document.querySelector("#lang").addEventListener("click", (event) => {
  location.hash = event.currentTarget.dataset.target;
});

document.querySelector("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("site-theme", root.dataset.theme); } catch {}
  document.dispatchEvent(new Event("site-theme-change"));
});

document.addEventListener("click", (event) => {
  const scroll = event.target.closest("[data-scroll]");
  if (scroll) {
    document.getElementById(scroll.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const layout = app.querySelector(".book-layout");
  const tocButton = event.target.closest("[data-book-toc]");
  if (tocButton && layout) {
    const open = !layout.classList.contains("toc-open");
    layout.classList.toggle("toc-open", open);
    tocButton.setAttribute("aria-expanded", String(open));
    return;
  }
  if (layout?.classList.contains("toc-open") && !event.target.closest(".book-left summary")) {
    if (!event.target.closest(".book-left") || event.target.closest(".book-left a")) layout.classList.remove("toc-open");
  }
});

window.addEventListener("hashchange", render);
render();
