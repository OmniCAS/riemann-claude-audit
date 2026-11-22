// The book: the reading part of the site ("正文"). content/book.yaml lists its parts, chapters and
// sections; everything else is generated here: the reading order, the numbers ("12.4"), the
// previous and next page, the breadcrumbs and the table of contents in the left column.
//
// A page of the book is one of
//   - the introduction (#/book),
//   - a chapter: its guide when it has one (#/endgame, #/third-party, …), otherwise #/book/<id>,
//   - a section: a concept page (#/c/<id>), written or an outline page (src/main.js).
//
// The book has fifteen parts with several hundred sections; the table of contents opens only the
// part and the chapter of the current page, and every chapter shows how many of its sections are
// written. `#/book/<part id>` opens the first chapter of a part.
import yaml from "js-yaml";

import bookSource from "../content/book.yaml?raw";
import { byId } from "./data.js";
import { lang, tr } from "./i18n.js";
import { escapeHTML, renderMathText } from "./markdown.js";

const book = yaml.load(bookSource);
const text = value => (value && typeof value === "object" ? (lang === "en" ? value.en ?? value.zh : value.zh) : String(value ?? ""));
/** Parts with their chapters; the appendices form a last part. The titles of the parts carry
 * their own labels ("预备一 解析数论", "第一部 陈述与末端"). */
export const parts = [
  ...book.parts.map(part => ({
    id: part.id,
    appendix: false,
    get label() { return ""; },
    get title() { return text(part.title); },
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
let chapterCount = 0, appendixCount = 0;
for (const part of parts) {
  for (const raw of part.chapters) {
    const number = part.appendix ? String.fromCharCode(65 + appendixCount++) : String(++chapterCount);
    chapters.push({
      id: raw.id,
      part,
      number,
      appendix: part.appendix,
      guide: raw.guide ?? null,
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

/** The pages in reading order. */
export const pages = [{ kind: "intro", key: "intro", href: "#/book", number: "", get title() { return text(book.intro.title); } }];
for (const chapter of chapters) {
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

export const introPage = pages[0];
/** The page of a concept, of a chapter (by id), or of a guide (by route name). */
export const pageOfConcept = id => sectionPage.get(id) ?? null;
export const pageOfChapter = id => chapterPage.get(id) ?? null;
export const pageOfGuide = route => guidePage.get(route) ?? null;
/** The opening page of a part: its first chapter. */
export const pageOfPart = id => {
  const chapter = chapters.find(entry => entry.part.id === id);
  return chapter ? chapterPage.get(chapter.id) : null;
};
/** Written and registered sections of a part. */
export function partCounts(part) {
  const list = chapters.filter(chapter => chapter.part === part);
  return { written: list.reduce((n, chapter) => n + chapter.written, 0), total: list.reduce((n, chapter) => n + chapter.sections.length, 0) };
}

/** "5.2" for a concept in the book. */
export const sectionNumber = id => sectionPage.get(id)?.number ?? "";

/** A link to a page of the book with its number: "5.2 Theorem 1：奇奇异向量与唯一性". */
export function pageLink(page, cls = "") {
  return `<a${cls ? ` class="${cls}"` : ""} href="${page.href}"><span class="book-num">${page.kind === "chapter" ? page.chapter.label : page.number}</span>${escapeHTML(page.title)}</a>`;
}

/** The heading of a page: "5.2 Theorem 1：…", "第 5 章 公式与 Theorem 1", "导言". */
export function pageHeading(page) {
  if (page.kind === "intro") return escapeHTML(page.title);
  return `<span class="book-num">${page.kind === "chapter" ? page.chapter.label : page.number}</span>${escapeHTML(page.title)}`;
}

/** The breadcrumbs above the title: the part, and for a section its chapter. */
export function crumbsHTML(page) {
  const items = [`<a href="#/book">${tr("正文", "Text")}</a>`];
  if (page.chapter) {
    const part = page.chapter.part;
    items.push(`<span>${escapeHTML([part.label, part.title].filter(Boolean).join(" "))}</span>`);
    if (page.kind === "section") items.push(`<a href="${page.chapter.href}">${escapeHTML(`${page.chapter.label} ${page.chapter.title}`)}</a>`);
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
    const head = `<a href="${chapter.href}"${isCurrent ? ' class="current" aria-current="page"' : ""}><span class="book-num">${chapter.number}</span>${escapeHTML(chapter.title)}</a>${count(chapter)}`;
    if (!chapter.sections.length) return `<li class="book-chapter leaf">${head}</li>`;
    const open = chapter === currentChapter ? " open" : "";
    return `<li class="book-chapter"><details${open}><summary>${head}</summary><ol>${chapter.sections.map(id => item(sectionPage.get(id))).join("")}</ol></details></li>`;
  };
  return `
      <nav class="book-toc" aria-label="${tr("全书目录", "Table of contents")}">
        <a class="book-toc-intro${current === introPage ? " current" : ""}" href="#/book">${escapeHTML(introPage.title)}</a>
        ${parts.map(part => {
          const { written, total } = partCounts(part);
          const open = !currentChapter || currentChapter.part === part ? " open" : "";
          return `
        <details class="book-part"${open}>
          <summary class="book-part-title">${escapeHTML([part.label, part.title].filter(Boolean).join(" "))}${total ? ` <small class="toc-count">${written}/${total}</small>` : ""}</summary>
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
