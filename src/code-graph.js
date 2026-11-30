// The code graph (#/code-graph): a placeholder since the rebase of 2026-11-30. The directory graph of the
// original archive (public/graph/tree.json and its chunks) is retired with the original route; the module
// graph of grh/src of lsernau/grh-lean@72fead10 (803 files, 29 groups, public/graph/grh-modules.json) is
// built in batch B13. Until then the page shows where to find the code.
import { escapeHTML } from "./markdown.js";

const SOURCE = "https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src";

export async function mountCodeGraph({ host, panel, lang }) {
  const tr = (zh, en) => (lang === "en" ? en : zh);
  host.classList.add("code-graph-placeholder");
  host.innerHTML = `<div class="graph-loading"><p>${escapeHTML(tr(
    "模块图正在按新的基线重建：grh/src 的 803 个文件，按 29 组排列，每个文件链接到书中的章节与源码。",
    "The module graph is being rebuilt for the new baseline: the 803 files of grh/src in 29 groups, each linked to its chapter of the book and to its source.",
  ))}</p><p><a href="${SOURCE}" target="_blank" rel="noopener">${escapeHTML(tr("在 GitHub 上浏览 grh/src（固定提交 72fead10）", "Browse grh/src on GitHub (pinned commit 72fead10)"))} ↗</a></p></div>`;
  if (panel) panel.innerHTML = `<h4>${escapeHTML(tr("代码图", "Code graph"))}</h4><p class="muted-text">${escapeHTML(tr("重建中。", "Being rebuilt."))}</p>`;
  return { destroy() {} };
}
