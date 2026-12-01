// The book: the reading part of the site ("正文"). content/book.yaml lists its parts, chapters and
// sections; everything else is generated here: the reading order, the numbers ("12.4"), the
// previous and next page, the breadcrumbs and the table of contents in the left column.
//
// A page of the book is one of
//   - the introduction (#/book),
//   - a part: its opening page (#/book/<part id>), the part's introduction and its chapters,
//   - a chapter: its guide when it has one (#/final-statements, #/provenance, …), otherwise #/book/<id>,
//   - a section: a concept page (#/c/<id>), written or an outline page (src/main.js).
//
// The book has twelve parts (the PRD's 〇–十 and the appendices) with several hundred sections;
// each part opens with chapters "需要的背景" (`background: true`). The table of contents opens only
// the part and the chapter of the current page, and every chapter shows how many of its sections
// are written. Earlier ids of parts and chapters are kept as `aliases` (old links redirect).
import yaml from "js-yaml";

import bookSource from "../content/book.yaml?raw";
import { byId } from "./data.js";
import { lang, tr } from "./i18n.js";
import { escapeHTML, renderMathText } from "./markdown.js";

const book = yaml.load(bookSource);
const text = value => (value && typeof value === "object" ? (lang === "en" ? value.en ?? value.zh : value.zh) : String(value ?? ""));
/** Parts with their chapters; a part with `appendix: true` numbers its chapters A, B, …. The
 * titles of the parts carry their own numerals ("一 陈述与解析框架", "I Statements and …"). */
export const parts = [
  ...book.parts.map(part => ({
    id: part.id,
    appendix: Boolean(part.appendix),
    get label() { return ""; },
    get title() { return text(part.title); },
    get intro() { return text(part.intro); },
    /** The heading of a volume (编) that begins with this part, and its introduction. */
    get volume() { return part.volume ? text(part.volume) : ""; },
    get volumeIntro() { return part.volume_intro ? text(part.volume_intro) : ""; },
    chapters: part.chapters ?? [],
  })),
  ...(book.appendices?.length ? [{
    id: "appendices",
    appendix: true,
    get label() { return ""; },
    get title() { return tr("附录", "Appendices"); },
    chapters: book.appendices,
  }] : []),
];

export const chapters = [];
let chapterCount = (book.chapter_start ?? 1) - 1, appendixCount = 0;
for (const part of parts) {
  for (const raw of part.chapters) {
    const number = part.appendix ? String.fromCharCode(65 + appendixCount++) : String(++chapterCount);
    chapters.push({
      id: raw.id,
      part,
      number,
      appendix: part.appendix,
      guide: raw.guide ?? null,
      background: Boolean(raw.background),
      spine: raw.spine ?? null,
      sections: raw.sections ?? [],
      /** Written sections (concepts with a page) and all sections. */
      get written() { return this.sections.filter(id => byId.get(id)?.written).length; },
      get title() { return text(raw.title); },
      get intro() { return text(raw.intro); },
      href: raw.guide ? `#/${raw.guide}` : `#/book/${raw.id}`,
      /** "第 5 章" / "Chapter 5" / "附录 B" / "Appendix B". */
      get label() { return part.appendix ? tr(`附录 ${number}`, `Appendix ${number}`) : tr(`第 ${number} 章`, `Chapter ${number}`); },
    });
  }
}

/** The pages in reading order: the introduction, then for every part its opening page and its chapters. */
export const pages = [{ kind: "intro", key: "intro", href: "#/book", number: "", get title() { return text(book.intro.title); } }];
let lastPart = null;
for (const chapter of chapters) {
  if (chapter.part !== lastPart) {
    lastPart = chapter.part;
    const part = chapter.part;
    pages.push({ kind: "part", key: part.id, href: `#/book/${part.id}`, number: "", part, get title() { return part.title; } });
  }
  pages.push({ kind: "chapter", key: chapter.id, href: chapter.href, number: chapter.number, chapter, get title() { return chapter.title; } });
  chapter.sections.forEach((id, index) => pages.push({
    kind: "section", key: id, href: `#/c/${id}`, number: `${chapter.number}.${index + 1}`, chapter,
    get title() { return byId.get(id)?.title ?? id; },
  }));
}
pages.forEach((page, index) => { page.index = index; });

const sectionPage = new Map(pages.filter(page => page.kind === "section").map(page => [page.key, page]));
const chapterPage = new Map(pages.filter(page => page.kind === "chapter").map(page => [page.key, page]));
const guidePage = new Map(pages.filter(page => page.kind === "chapter" && page.chapter.guide).map(page => [page.chapter.guide, page]));
const partPage = new Map(pages.filter(page => page.kind === "part").map(page => [page.key, page]));

export const introPage = pages[0];
/** The page of a concept, of a chapter (by id), or of a guide (by route name). */
export const pageOfConcept = id => sectionPage.get(id) ?? null;
export const pageOfChapter = id => chapterPage.get(id) ?? null;
export const pageOfGuide = route => guidePage.get(route) ?? null;
/** The opening page of a part (#/book/<part id>). */
export const pageOfPart = id => partPage.get(id) ?? null;
/** The new id of an earlier part or chapter id (content/book.yaml `aliases`), or null. */
export const bookAlias = id => book.aliases?.[id] ?? null;
/** Written and registered sections of a part; `background` and `development` split the total. */
export function partCounts(part) {
  const list = chapters.filter(chapter => chapter.part === part);
  const sum = (items, key) => items.reduce((n, chapter) => n + (key === "written" ? chapter.written : chapter.sections.length), 0);
  const background = list.filter(chapter => chapter.background);
  const development = list.filter(chapter => !chapter.background);
  return {
    written: sum(list, "written"), total: sum(list, "total"),
    background: sum(background, "total"), development: sum(development, "total"),
  };
}

/**
 * The chapter of the manuscript (paper/main.tex) that a path names ("parts/03-accounting/14-inert.tex"),
 * from content/book.yaml `manuscript.chapters`: { number, title, part, path } or null.
 */
export function manuscriptChapter(path) {
  const entry = path ? book.manuscript?.chapters?.[path] : null;
  return entry ? { ...entry, path } : null;
}
/** "第 14 章 The sum over inert primes" / "Chapter 14 The sum over inert primes" (appendix chapters by letter). */
export function manuscriptLabel(path) {
  const entry = manuscriptChapter(path);
  if (!entry) return "";
  const letter = /^[A-Z]$/.test(entry.number);
  const label = letter ? tr(`附录 ${entry.number}`, `Appendix ${entry.number}`) : tr(`第 ${entry.number} 章`, `Chapter ${entry.number}`);
  return `${label} ${entry.title}`;
}

/** "5.2" for a concept in the book. */
export const sectionNumber = id => sectionPage.get(id)?.number ?? "";

/** A link to a page of the book with its number: "5.2 Theorem 1：奇奇异向量与唯一性". */
export function pageLink(page, cls = "") {
  if (page.kind === "part" || page.kind === "intro") return `<a${cls ? ` class="${cls}"` : ""} href="${page.href}"><span class="book-title">${renderMathText(page.title)}</span></a>`;
  return `<a${cls ? ` class="${cls}"` : ""} href="${page.href}"><span class="book-num">${page.kind === "chapter" ? page.chapter.label : page.number}</span><span class="book-title">${renderMathText(page.title)}</span></a>`;
}

/** The heading of a page: "5.2 Theorem 1：…", "第 5 章 公式与 Theorem 1", "导言". */
export function pageHeading(page) {
  if (page.kind === "intro" || page.kind === "part") return renderMathText(page.title);
  return `<span class="book-num">${page.kind === "chapter" ? page.chapter.label : page.number}</span>${renderMathText(page.title)}`;
}

/** The breadcrumbs above the title: the part, and for a section its chapter. */
export function crumbsHTML(page) {
  const items = [`<a href="#/book">${tr("正文", "Text")}</a>`];
  if (page.chapter) {
    const part = page.chapter.part;
    items.push(`<a href="#/book/${part.id}">${renderMathText([part.label, part.title].filter(Boolean).join(" "))}</a>`);
    if (page.kind === "section") items.push(`<a href="${page.chapter.href}">${renderMathText(`${page.chapter.label} ${page.chapter.title}`)}</a>`);
  }
  return `<div class="crumbs book-crumbs">${items.join(" › ")}</div>`;
}

/** The previous and the next page, in the order of the book. */
export function pagerHTML(page) {
  const previous = pages[page.index - 1];
  const next = pages[page.index + 1];
  const link = (target, cls, label) => target
    ? `<a class="${cls}" href="${target.href}"><small>${label}</small><span>${pageHeading(target)}</span></a>`
    : "<span></span>";
  return `<nav class="pager book-pager" aria-label="${tr("上一节与下一节", "Previous and next")}">${link(previous, "prev", tr("← 上一节", "← Previous"))}${link(next, "next", tr("下一节 →", "Next →"))}</nav>`;
}

/** The sections of a chapter, with their numbers and summaries (the opening page of a chapter). */
export function chapterSectionsHTML(chapter) {
  if (!chapter.sections.length) return "";
  return `
        <section class="book-sections">
          <h2>${tr("本章各节", "Sections of this chapter")} <small>${tr(`已写 ${chapter.written} / ${chapter.sections.length}`, `${chapter.written} of ${chapter.sections.length} written`)}</small></h2>
          <ol>${chapter.sections.map(id => {
            const page = sectionPage.get(id), concept = byId.get(id);
            return `<li class="${concept?.written ? "" : "stub"}">${statusDot(concept)}${pageLink(page)}${concept?.written ? "" : `<span class="stub-mark">${tr("待展开", "to be written")}</span>`}${concept?.summary ? `<span class="book-summary">${renderMathText(concept.summary)}</span>` : ""}</li>`;
          }).join("")}</ol>
        </section>`;
}

/** The status of a section as a small dot: filled when its page is written, hollow otherwise. */
export function statusDot(concept) {
  if (!concept) return "";
  return `<i class="toc-dot status-${concept.status}${concept.written ? "" : " hollow"}" title="${escapeHTML(statusLabel(concept.status))}${concept.written ? "" : escapeHTML(tr(" · 待展开", " · to be written"))}"></i>`;
}
let statusLabel = id => id;
/** The labels of the statuses (set by src/main.js, which has the registry's labels). */
export function setStatusLabels(label) { statusLabel = label; }

/**
 * The table of contents in the left column: parts, chapters and sections. Only the part and the
 * chapter of the current page are open; the others open on a click. Every chapter shows its
 * written and registered sections, every section its status (a dot, hollow when not written).
 */
export function tocHTML(current) {
  const currentChapter = current?.chapter ?? null;
  const item = page => {
    const concept = byId.get(page.key);
    return `<li class="${[page === current ? "current" : "", concept?.written ? "" : "stub"].filter(Boolean).join(" ")}"${page === current ? ' aria-current="page"' : ""}>${statusDot(concept)}${pageLink(page)}</li>`;
  };
  const count = chapter => chapter.sections.length ? `<small class="toc-count" title="${escapeHTML(tr("已写 / 全部", "written / all"))}">${chapter.written}/${chapter.sections.length}</small>` : "";
  const chapterHTML = chapter => {
    const page = chapterPage.get(chapter.id);
    const isCurrent = page === current;
    const head = `<a href="${chapter.href}"${isCurrent ? ' class="current" aria-current="page"' : ""}><span class="book-num">${chapter.number}</span><span class="book-title">${renderMathText(chapter.title)}</span></a>${count(chapter)}`;
    const cls = `book-chapter${chapter.background ? " background" : ""}`;
    if (!chapter.sections.length) return `<li class="${cls} leaf">${head}</li>`;
    const open = chapter === currentChapter ? " open" : "";
    return `<li class="${cls}"><details${open}><summary>${head}</summary><ol>${chapter.sections.map(id => item(sectionPage.get(id))).join("")}</ol></details></li>`;
  };
  return `
      <nav class="book-toc" aria-label="${tr("全书目录", "Table of contents")}">
        <a class="book-toc-intro${current === introPage ? " current" : ""}" href="#/book">${renderMathText(introPage.title)}</a>
        ${parts.map(part => {
          const { written, total } = partCounts(part);
          const currentPart = current?.kind === "part" ? current.part : currentChapter?.part;
          const open = !currentPart || currentPart === part ? " open" : "";
          const isCurrent = current?.kind === "part" && current.part === part;
          return `${part.volume ? `
        <div class="book-volume">${renderMathText(part.volume)}</div>` : ""}
        <details class="book-part"${open}>
          <summary class="book-part-title"><a href="#/book/${part.id}"${isCurrent ? ' class="current" aria-current="page"' : ""}>${renderMathText([part.label, part.title].filter(Boolean).join(" "))}</a>${total ? ` <small class="toc-count">${written}/${total}</small>` : ""}</summary>
          <ol>${chapters.filter(chapter => chapter.part === part).map(chapterHTML).join("")}</ol>
        </details>`;
        }).join("")}
      </nav>`;
}

/**
 * The frame of a page of the book: the table of contents on the left (a drawer on narrow screens),
 * the text in the middle, `aside` on the right. `withPaper` replaces the right column by the PDF
 * reader and keeps the table of contents in the drawer only.
 */
export function bookFrame(page, main, aside, { withPaper = false } = {}) {
  return `
    <div class="page book-layout${withPaper ? " with-paper" : ""}">
      <aside class="book-left">${tocHTML(page)}</aside>
      <div class="book-main">
        <button type="button" class="book-toc-button" data-book-toc aria-expanded="false">☰ ${tr("目录", "Contents")}</button>
        ${main}
      </div>
      ${aside}
    </div>`;
}
