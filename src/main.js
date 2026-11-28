import "katex/dist/katex.min.css";
import "./styles.css";
import yaml from "js-yaml";
import { setupComments } from "./comments.js";
import { setCommentChapters } from "./comment-routing.js";

const renderComments = setupComments({
  host: document.querySelector("#site-comments"),
  api: import.meta.env.VITE_CHATCOMMENT_API,
  site: import.meta.env.VITE_CHATCOMMENT_SITE,
});

import {
  ancestors,
  byId,
  conceptAliases,
  concepts,
  descendants,
  edgeCount,
  groupByLayer,
  kinds,
  layerById,
  layerLabel,
  layerColor,
  layers,
  search,
  sortIds,
  statuses,
  targets,
  writtenCount,
} from "./data.js";
import { escapeHTML, renderMarkdown, renderMathText, setStatusRenderer } from "./markdown.js";
import { plainMath } from "./plain-math.js";
import {
  bookAlias, bookFrame, chapterSectionsHTML, chapters as bookChapters, crumbsHTML, introPage,
  pageHeading, pageLink, pageOfChapter, pageOfConcept, pageOfGuide, pageOfPart, pagerHTML, parts as bookParts, partCounts,
  setStatusLabels, statusDot,
} from "./book.js";
setCommentChapters(bookChapters);
import readingPathSource from "../content/reading-path.yaml?raw";
import introSource from "../content/book/intro.md?raw";
import introEnglish from "../content/en/book/intro.md?raw";
import homeSource from "../content/home.yaml?raw";
import { parseHash } from "./route.js";
import {
  citations, indexKeyLabel, mainlineId, paperById, paperDownloadUrl, paperFileUrl, paperFormat, papers, PAPER_GROUPS,
  sectionIndex, sourceDisplayRefs, sourceRefs, isPdf,
} from "./papers.js";
import { PAPER_ID, matchesQuery, plainTitle, shortName } from "../formalization/model.js";
import { lang, tr, setLang, applyLang } from "./i18n.js";
import { CLAIM_KINDS, RESULT_STATUSES, STATUS_DESCRIPTION, STATUS_ORDER } from "./status-info.js";
import { computationById, computations, computationsByConcept } from "./computations.js";

const home = yaml.load(homeSource) ?? {};
// The beginner's reading path (#/path, content/reading-path.yaml).
const readingPath = yaml.load(readingPathSource) ?? { steps: [] };
const text = value => (value && typeof value === "object" ? (lang === "en" ? value.en ?? value.zh : value.zh) : String(value ?? ""));

const overviewModules = import.meta.glob("../content/overview/*.md", { eager: true, query: "?raw", import: "default" });
const overviewPages = new Map(Object.entries(overviewModules).map(([path, source]) => [path.split("/").at(-1).replace(/\.md$/, ""), source]));
// English versions of the guides (content/en/overview/<name>.md).
const englishOverviewPages = new Map(
  Object.entries(import.meta.glob("../content/en/overview/*.md", { eager: true, query: "?raw", import: "default" }))
    .map(([path, source]) => [path.split("/").at(-1).replace(/\.md$/, ""), source]),
);
const searchInput = document.querySelector("#search");
const themeButton = document.querySelector("#theme");
// The formalization pages (formalization/views.js, `#/lean/...`), when the build includes them
// (see vite.config.js); they are loaded the first time one of them is opened.
const loadFormalization = __FORMALIZATION__ ? () => import("../formalization/views.js") : null;
const NAV_CARET = '<svg class="nav-caret" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** The status badge of the site (also what `{{status:<id>}}` renders as in texts). */
const statusDescription = id => tr(...(STATUS_DESCRIPTION[id] ?? [id, id]));
function statusBadgeById(id) {
  return `<span class="badge status status-${escapeHTML(id)}" title="${escapeHTML(statusDescription(id))}">${escapeHTML(statuses[id] ?? id)}</span>`;
}
setStatusRenderer(statusBadgeById);
setStatusLabels(id => statuses[id] ?? id);

applyLang();
document.querySelector("#tabs").innerHTML = navHTML(siteNav());
localizeChrome();

/**
 * The site's navigation: top-level entries, some with a menu. An entry's `route` (or its items'
 * routes) is the route name that marks it as the current one (see setActiveTab).
 */
function siteNav() {
  return [
    { id: "home", href: "#/", label: tr("总览", "Home"), route: "home" },
    { id: "book", href: "#/book", label: tr("正文", "Text"), route: "book" },
    { id: "ideas", label: tr("核心思路", "Key ideas"), groups: [
      { heading: tr("九篇短文", "Nine short essays"), items: [
        { route: "ideas-primes-zeros", href: "#/ideas-primes-zeros", label: tr("1. 素数的误差与零点", "1. The error in counting primes, and the zeros"), hint: tr("误差的大小就是零点的实部；平滑的素数和与一侧的界", "The size of the error is the real part of the zeros; the smoothed prime sum and a one-sided bound") },
        { route: "ideas-why-hard", href: "#/ideas-why-hard", label: tr("2. 为什么难，以及函数域里为什么能做", "2. Why it is hard, and why it can be done over function fields"), hint: tr("已知结果离二分之一有多远；函数域上的证明", "How far the known results are from one half; the proof over function fields") },
        { route: "ideas-stepanov", href: "#/ideas-stepanov", label: tr("3. Stepanov：用重数换精度", "3. Stepanov: precision bought with multiplicity"), hint: tr("辅助多项式、重数与平方根处的平衡", "The auxiliary polynomial, multiplicity and the balance at the square root") },
        { route: "ideas-chebyshev", href: "#/ideas-chebyshev", label: tr("4. Chebyshev：可除性对大小", "4. Chebyshev: divisibility against size"), hint: tr("二项式系数的可除性与大小，以及为什么只给常数", "Divisibility and size of binomial coefficients, and why they give only constants") },
        { route: "ideas-cm-integers", href: "#/ideas-cm-integers", label: tr("5. 新的“整数”：CM 曲线与惰性素数", "5. New “integers”: CM curves and inert primes"), hint: tr("惰性素数处的可除性正是平滑素数和的核", "Divisibility at inert primes is exactly the kernel of the smoothed prime sum") },
        { route: "ideas-chain-slopes", href: "#/ideas-chain-slopes", label: tr("6. 用 theta 提升链代替重数", "6. A chain of theta lifts in place of multiplicity"), hint: tr("链长代替重数，斜率不等式代替零点计数，平衡给出二分之一", "Chain length for multiplicity, the slope inequality for counting zeros, the balance that gives one half") },
        { route: "ideas-family", href: "#/ideas-family", label: tr("7. 从 zeta 函数到整个特征族", "7. From the zeta function to the whole family of characters"), hint: tr("窗口判据、正组合、辅助素数与宿主域、分母与 Ш", "The windowed criterion, positive combinations, auxiliary primes and host fields, denominators and Ш") },
        { route: "ideas-novelty", href: "#/ideas-novelty", label: tr("8. 什么是新的，专家怎么看", "8. What is new, and how experts see it"), hint: tr("新的、标准的与有争议的成分，以及专家的态度", "The new, the standard and the disputed ingredients, and how experts see them") },
        { route: "ideas-explorations", href: "#/ideas-explorations", label: tr("9. 由此往下：玩具模型、副产品与推广", "9. Further: toy models, by-products and generalisations"), hint: tr("有限域玩具、K 理论副产品、Robin 型判据与推广（均未经审阅）", "The finite-field toy, a K-theory by-product, a Robin-type criterion and generalisations (none reviewed)") },
      ] },
      { heading: tr("给专家：核心构造与收获", "For experts: the core constructions and what they give"), compact: true, items: [
        { route: "expert-intro", href: "#/expert-intro", label: tr("0. 导言：读法与状态", "0. Introduction: how to read it, and the status tags") },
        { route: "expert-criterion", href: "#/expert-criterion", label: tr("1. 要证明的不等式", "1. The inequality to prove") },
        { route: "expert-stepanov", href: "#/expert-stepanov", label: tr("2. 模板：Stepanov 方法", "2. The template: Stepanov's method") },
        { route: "expert-bost", href: "#/expert-bost", label: tr("3. 数域上的零点对极点", "3. Zeros against poles over a number field") },
        { route: "expert-integer", href: "#/expert-integer", label: tr("4. 新的整数", "4. The new integer") },
        { route: "expert-chain", href: "#/expert-chain", label: tr("5. 提升链给出的重数", "5. Multiplicity from a chain of lifts") },
        { route: "expert-accounting", href: "#/expert-accounting", label: tr("6. 记账与指数二分之一", "6. The accounting and the exponent one half") },
        { route: "expert-inputs", href: "#/expert-inputs", label: tr("7. 控制损失的输入", "7. The inputs that control the losses") },
        { route: "expert-gives", href: "#/expert-gives", label: tr("8. 这一机制给出什么", "8. What the mechanism gives") },
        { route: "expert-hexagon", href: "#/expert-hexagon", label: tr("A. Hexagon 预印本的检查", "A. A check of the Hexagon preprint") },
      ] },
    ] },
    { id: "concepts", label: tr("概念", "Concepts"), items: [
      { route: "list", href: "#/list", label: tr("概念检索", "Browse concepts"), hint: tr("按层级、类型、状态筛选全部概念，含尚未写成的", "All concepts, filtered by layer, kind and status, the unwritten ones included") },
      { route: "results", href: "#/results", label: tr("结论总表", "Results"), hint: tr("定理、陈述与结果，按核验状态分组", "Theorems, statements and results, grouped by how far they are checked") },
      { route: "path", href: "#/path", label: tr("阅读路径", "Reading path"), hint: tr("初读者的阅读路径，每一步写明为什么此时读它", "The beginner's reading path, each step saying why to read it now") },
      { route: "graph", href: "#/graph", label: tr("依赖图", "Dependency graph"), hint: tr("按部、章折叠的概念依赖图；可展开、聚焦一个概念的邻域", "The concept graph folded by part and chapter; expand it, or focus on the neighbourhood of a concept") },
    ] },
    { id: "computations", href: "#/computations", label: tr("计算", "Computations"), route: "computations" },
    ...(loadFormalization ? [{ id: "lean", href: "#/lean", label: tr("形式化", "Lean"), route: "lean" }] : []),
    { id: "papers", href: "#/papers", label: tr("文献", "Papers"), route: "papers" },
    { id: "repository", href: "https://github.com/OmniCAS/riemann-claude-audit", label: tr("仓库", "Repository"), route: "repository" },
  ];
}

/** The text of the page frame outside #app (brand, search box, buttons) in the current language. */
function localizeChrome() {
  document.querySelector(".brand-text strong").textContent = tr("黎曼猜想", "The Riemann Hypothesis");
  document.querySelector(".brand-text small").textContent = tr("问题、历史与 2026 年的一条 Lean 证明路线", "the problem, its history, and a 2026 Lean proof route");
  searchInput.placeholder = tr("搜索概念、条目、正文…", "Search concepts, items, text…");
  themeButton.title = tr("切换明暗主题", "Light / dark theme");
  const langButton = document.querySelector("#lang");
  langButton.textContent = lang === "en" ? "中" : "EN";
  langButton.title = lang === "en" ? "中文" : "English";
  langButton.lang = lang === "en" ? "zh-CN" : "en";
}

function navHTML(entries) {
  const link = item => `<a href="${item.href}" data-route="${item.route}"><strong>${escapeHTML(item.label)}</strong>${item.hint ? `<small>${escapeHTML(item.hint)}</small>` : ""}</a>`;
  const menu = entry => entry.groups
    ? `<div class="nav-menu nav-menu-columns">${entry.groups.map(group => `<div class="nav-col${group.compact ? " compact" : ""}"><div class="nav-menu-heading">${escapeHTML(group.heading)}</div>${group.items.map(link).join("")}</div>`).join("")}</div>`
    : `<div class="nav-menu">${entry.items.map(link).join("")}</div>`;
  return entries.map(entry => entry.items || entry.groups
    ? `<div class="nav-item" data-nav="${entry.id}">
        <button type="button" class="nav-top" aria-haspopup="true" aria-expanded="false">${escapeHTML(entry.label)}${NAV_CARET}</button>
        ${menu(entry)}
      </div>`
    : `<div class="nav-item" data-nav="${entry.id}"><a class="nav-top" href="${entry.href}" data-route="${entry.route}">${escapeHTML(entry.label)}</a></div>`).join("");
}

function closeNavMenus(except = null) {
  for (const item of document.querySelectorAll("#tabs .nav-item.open")) {
    if (item === except) continue;
    item.classList.remove("open");
    item.querySelector(".nav-top")?.setAttribute("aria-expanded", "false");
  }
}

document.addEventListener("click", event => {
  const top = event.target.closest("#tabs button.nav-top");
  if (top) {
    const item = top.parentElement;
    closeNavMenus(item);
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    top.setAttribute("aria-expanded", String(open));
    return;
  }
  if (!event.target.closest("#tabs .nav-menu")) closeNavMenus();
});
document.addEventListener("keydown", event => { if (event.key === "Escape") closeNavMenus(); });

/**
 * The guides (content/overview/<file>.md): chapter opening pages of the book when book.yaml
 * names them (`guide:`), standalone pages otherwise. `concepts`: key concepts shown beside the
 * guide (ids that are not in the registry are skipped).
 */
const guide = (file, title, subtitle, other, concepts = []) => ({ file, get title() { return tr(...title); }, get crumb() { return tr(...title); }, get subtitle() { return tr(...subtitle); }, get other() { return other.map(([route, label]) => [route, tr(...label)]); }, concepts: [...new Set(concepts)] });
const L = {
  "ideas-primes-zeros": ["素数的误差与零点", "The error in counting primes, and the zeros"],
  "ideas-why-hard": ["为什么难，以及函数域里为什么能做", "Why it is hard, and why it can be done over function fields"],
  "ideas-stepanov": ["Stepanov：用重数换精度", "Stepanov: precision bought with multiplicity"],
  "ideas-chebyshev": ["Chebyshev：可除性对大小", "Chebyshev: divisibility against size"],
  "ideas-cm-integers": ["新的“整数”：CM 曲线与惰性素数", "New “integers”: CM curves and inert primes"],
  "ideas-chain-slopes": ["用 theta 提升链代替重数", "A chain of theta lifts in place of multiplicity"],
  "ideas-family": ["从 zeta 函数到整个特征族", "From the zeta function to the whole family of characters"],
  "ideas-novelty": ["什么是新的，专家怎么看", "What is new, and how experts see it"],
  "ideas-explorations": ["由此往下：玩具模型、副产品与推广", "Further: toy models, by-products and generalisations"],
  "expert-intro": ["导言：读法与状态", "Introduction: how to read it, and the status tags"],
  "expert-criterion": ["要证明的不等式", "The inequality to prove"],
  "expert-stepanov": ["模板：Stepanov 方法", "The template: Stepanov's method"],
  "expert-bost": ["数域上的零点对极点", "Zeros against poles over a number field"],
  "expert-integer": ["新的整数：theta 函数在 CM 点的 Taylor 系数", "The new integer: Taylor coefficients of theta at CM points"],
  "expert-chain": ["提升链给出的重数", "Multiplicity from a chain of lifts"],
  "expert-accounting": ["记账与指数二分之一", "The accounting and the exponent one half"],
  "expert-inputs": ["控制损失的输入", "The inputs that control the losses"],
  "expert-gives": ["这一机制给出什么", "What the mechanism gives"],
  "expert-hexagon": ["Hexagon 预印本的检查", "A check of the Hexagon preprint"],
  statuses: ["状态标签与读法", "Status labels and how to read the site"],
  final: ["五个最终定理", "The five final statements"],
  endgame: ["末端推导", "The endgame"],
  deep: ["唯一的深部陈述", "The single deep statement"],
  provenance: ["来源、版本与哈希", "Sources, versions and hashes"],
  build: ["构建配置与元编程", "Build configuration and metaprogramming"],
  risk: ["风险构造扫描", "The scan for risky constructs"],
  code: ["目录层导入图", "The directory-level import graph"],
  community: ["原始代码与社区精简版", "The original code and the community version"],
  third: ["第三方核验", "Third-party checks"],
  ours: ["本书的 comparator 核验", "Our comparator check"],
  timeline: ["时间线与核验现状", "Timeline and state of the checks"],
  wording: ["核验现状", "The state of verification"],
  open: ["未解决的问题", "Open questions"],
  reading: ["怎么读 Lean 陈述", "How to read the Lean statements"],
};
const OVERVIEW_DOCS = {
  "ideas-primes-zeros": guide("ideas-primes-zeros", L["ideas-primes-zeros"], ["误差的大小就是零点的实部；平滑的素数和与一侧的界", "The size of the error is the real part of the zeros; the smoothed prime sum and a one-sided bound"], [["ideas-why-hard", L["ideas-why-hard"]]], ["explicit-formula", "smoothed-chebyshev-functions", "windowed-landau-criterion"]),
  "ideas-why-hard": guide("ideas-why-hard", L["ideas-why-hard"], ["已知结果离二分之一有多远；函数域上的证明", "How far the known results are from one half; the proof over function fields"], [["ideas-primes-zeros", L["ideas-primes-zeros"]], ["ideas-stepanov", L["ideas-stepanov"]]], ["zero-free-region-zeta", "weil-conjectures", "hasse-weil-bound"]),
  "ideas-stepanov": guide("ideas-stepanov", L["ideas-stepanov"], ["辅助多项式、重数与平方根处的平衡", "The auxiliary polynomial, multiplicity and the balance at the square root"], [["ideas-why-hard", L["ideas-why-hard"]], ["ideas-chebyshev", L["ideas-chebyshev"]]], ["stepanov-method", "bombieri-stepanov", "hasse-weil-bound"]),
  "ideas-chebyshev": guide("ideas-chebyshev", L["ideas-chebyshev"], ["二项式系数的可除性与大小，以及为什么只给常数", "Divisibility and size of binomial coefficients, and why they give only constants"], [["ideas-stepanov", L["ideas-stepanov"]], ["ideas-cm-integers", L["ideas-cm-integers"]]], ["chebyshev-erdos-divisibility", "chebyshev-functions"]),
  "ideas-cm-integers": guide("ideas-cm-integers", L["ideas-cm-integers"], ["惰性素数处的可除性正是平滑素数和的核", "Divisibility at inert primes is exactly the kernel of the smoothed prime sum"], [["ideas-chebyshev", L["ideas-chebyshev"]], ["ideas-chain-slopes", L["ideas-chain-slopes"]]], ["inert-prime-identity", "inert-prime-credit", "complex-multiplication"]),
  "ideas-chain-slopes": guide("ideas-chain-slopes", L["ideas-chain-slopes"], ["链长代替重数，斜率不等式代替零点计数，平衡给出二分之一", "Chain length for multiplicity, the slope inequality for counting zeros, the balance that gives one half"], [["ideas-cm-integers", L["ideas-cm-integers"]], ["ideas-family", L["ideas-family"]]], ["iterated-theta-lifts", "bost-slope-inequality", "three-error-shapes"]),
  "ideas-family": guide("ideas-family", L["ideas-family"], ["窗口判据、正组合、辅助素数与宿主域、分母与 Ш", "The windowed criterion, positive combinations, auxiliary primes and host fields, denominators and Ш"], [["ideas-chain-slopes", L["ideas-chain-slopes"]], ["ideas-novelty", L["ideas-novelty"]]], ["windowed-landau-criterion", "argument-architecture", "sha-window-bound-v"]),
  "ideas-novelty": guide("ideas-novelty", L["ideas-novelty"], ["新的、标准的与有争议的成分，以及专家的态度", "The new, the standard and the disputed ingredients, and how experts see them"], [["ideas-family", L["ideas-family"]], ["ideas-explorations", L["ideas-explorations"]]], ["iterated-lifts-multiplicity-idea", "vandiver-weakening-idea"]),
  "ideas-explorations": guide("ideas-explorations", L["ideas-explorations"], ["有限域玩具、K 理论副产品、Robin 型判据与推广（均未经审阅）", "The finite-field toy, a K-theory by-product, a Robin-type criterion and generalisations (none reviewed)"], [["ideas-novelty", L["ideas-novelty"]]], ["stepanov-method", "robin-criterion"]),
  "expert-intro": guide("expert-intro", L["expert-intro"], ["为已有背景的读者讲这条路线的设计：要证明什么、重数从哪里来、二分之一从哪里来；四类状态标签", "The design of the route for readers who know the background: what is to be proved, where the multiplicity and the one half come from; four status tags"], [["expert-criterion", L["expert-criterion"]]], ["windowed-landau-criterion", "window-inequality"]),
  "expert-criterion": guide("expert-criterion", L["expert-criterion"], ["窗口上的单侧界与积分窗口假设；循环层级与指数 1/2+9ε", "One-sided bounds on windows and the integrated window hypothesis; the cyclotomic level and the exponent 1/2+9ε"], [["expert-intro", L["expert-intro"]], ["expert-stepanov", L["expert-stepanov"]]], ["windowed-landau-pole-data", "windowed-landau-criterion", "window-inequality", "level"]),
  "expert-stepanov": guide("expert-stepanov", L["expert-stepanov"], ["高阶消失、零点对极点与 M≈√q 处的平衡", "Vanishing to high order, zeros against poles and the balance at M≈√q"], [["expert-criterion", L["expert-criterion"]], ["expert-bost", L["expert-bost"]]], ["stepanov-method"]),
  "expert-bost": guide("expert-bost", L["expert-bost"], ["可除性对大小在格上的形式：Bost 斜率不等式", "Divisibility against size for lattices: Bost's slope inequality"], [["expert-stepanov", L["expert-stepanov"]], ["expert-integer", L["expert-integer"]]], ["bost-slope-inequality", "normalised-slopes"]),
  "expert-integer": guide("expert-integer", L["expert-integer"], ["惰性素数处的平滑指数从何而来，用到的是什么", "Where the smooth exponents at inert primes come from, and what is used"], [["expert-bost", L["expert-bost"]], ["expert-chain", L["expert-chain"]]], ["inert-prime-identity", "balance-identity"]),
  "expert-chain": guide("expert-chain", L["expert-chain"], ["为什么一个对象不够；提升链、周期配对与 seesaw；什么是新的、什么还没写出", "Why one object is not enough; the chain, the period pairing and the seesaw; what is new and what is not written"], [["expert-integer", L["expert-integer"]], ["expert-accounting", L["expert-accounting"]]], ["iterated-theta-lifts"]),
  "expert-accounting": guide("expert-accounting", L["expert-accounting"], ["七个不等式、误差的四种形状与 m≈√x 的平衡；三分之二的指数", "The seven inequalities, the four error shapes and the balance at m≈√x; the exponent two thirds"], [["expert-chain", L["expert-chain"]], ["expert-inputs", L["expert-inputs"]]], ["seven-inequalities", "three-error-shapes"]),
  "expert-inputs": guide("expert-inputs", L["expert-inputs"], ["宿主域、辅助素数、扭位处的 Ш 窗口界与阿基米德输入：各控制什么、要多大、状态如何", "Host fields, auxiliary primes, the Ш window bound at twisted places and the archimedean inputs: what each controls, how large it may be, its status"], [["expert-accounting", L["expert-accounting"]], ["expert-gives", L["expert-gives"]]], ["sha-window-bound-v"]),
  "expert-gives": guide("expert-gives", L["expert-gives"], ["有限域上的情形、其他 L 函数、K 理论的副产品、一般原理与未解决的问题", "The finite-field case, other L-functions, a by-product in K-theory, a general principle and open questions"], [["expert-inputs", L["expert-inputs"]], ["expert-hexagon", L["expert-hexagon"]]], []),
  "expert-hexagon": guide("expert-hexagon", L["expert-hexagon"], ["逐步检查 2611.00789 按公告脚注 3 写出的 Deligne 界短证明", "A step-by-step check of the short proof of Deligne's bound in 2611.00789, along footnote 3 of the announcement"], [["expert-gives", L["expert-gives"]]], ["stepanov-method"]),
  statuses: guide("statuses", L.statuses, ["九个状态标签、它们的强弱、出处的写法与尚未写成的页面", "The nine status labels, their order of strength, how sources are cited, and pages not yet written"], [["timeline", L.timeline], ["open-questions", L.open]], ["final-statement-rh", "endgame-reduction", "three-state-summary"]),
  "final-statements": guide("final-statements", L.final, ["Main.lean 的五个定理读成数学：只用 Mathlib 的定义，没有偷换名字", "The five theorems of Main.lean as mathematics: Mathlib's definitions only, no name swapped"], [["endgame", L.endgame], ["lean-reading", L.reading], ["third-party", L.third]], ["final-statement-rh", "final-statement-nonvanishing", "mathlib-riemann-hypothesis", "riemann-zeta-function", "dirichlet-character", "dirichlet-l-function"]),
  endgame: guide("endgame", L.endgame, ["从半平面非零推出五个最终陈述：完整的短证明，Lean 版本经本书 comparator 认证", "The five final statements from half-plane non-vanishing: a complete short proof, whose Lean version is certified by our comparator check"], [["deep-statement", L.deep], ["our-check", L.ours]], ["endgame-reduction", "functional-equation-zeta", "dirichlet-l-function", "zf-statement"]),
  "deep-statement": guide("deep-statement", L.deep, ["开发的深部交出的唯一一条陈述、顶层依赖链与三个输入", "The one statement the deep part of the development delivers, the top of the dependency chain and the three inputs"], [["endgame", L.endgame], ["open-questions", L.open]], ["zf-statement", "windowed-landau-criterion", "sha-window-bound-v", "partial-llc"]),
  provenance: guide("provenance", L.provenance, ["取得与固定源码的步骤；全部网址与哈希在本页出处", "How the source was obtained and pinned; all addresses and hashes are in the sources of this page"], [["build-config", L.build], ["community-version", L.community], ["timeline", L.timeline]]),
  "build-config": guide("build-config", L.build, ["声明式的 Lake 配置、各库的规模与全部会执行代码的元编程", "The declarative Lake configuration, the size of the libraries, and all metaprogramming that runs code"], [["risk-scan", L.risk], ["provenance", L.provenance]], ["build-configuration", "metaprogramming-lean", "lean-kernel"]),
  "risk-scan": guide("risk-scan", L.risk, ["全部 175,187 个文件的正则扫描：不完整证明、新公理、关闭内核检查的构造", "A regular-expression scan of all 175,187 files: unfinished proofs, new axioms, constructs that switch off kernel checking"], [["build-config", L.build], ["third-party", L.third]], ["print-axioms", "lean-kernel"]),
  "code-graph": guide("code-graph", L.code, ["归档按目录聚合的导入图：逐层下钻，叶目录列出文件并链接到原始代码", "The archive's imports aggregated by directory: drill down level by level; leaf directories list their files with links to the original code"], [["community-version", L.community], ["build-config", L.build]]),
  "community-version": guide("community-version", L.community, ["社区仓库删除了证明用不到的 10,905 个文件，五个陈述逐字不变", "The community repository deleted 10,905 files the proof does not use; the five statements are unchanged"], [["code-graph", L.code], ["provenance", L.provenance]]),
  "third-party": guide("third-party", L.third, ["MIT 核验记录的各步骤与状态（2026-11-22 04:35 UTC），本书未复现", "The steps of the MIT verification record and their states (2026-11-22 04:35 UTC), not reproduced by us"], [["our-check", L.ours], ["timeline", L.timeline]], ["third-party-build", "independent-checker-results", "lean-kernel", "comparator-tool"]),
  "our-check": guide("our-check", L.ours, ["本书唯一的认证：末端推导；它不检查深部陈述本身", "Our only certification: the endgame; it does not check the deep statement itself"], [["endgame", L.endgame], ["third-party", L.third], ["lean-reading", L.reading]], ["endgame-reduction", "comparator-tool"]),
  timeline: guide("timeline", L.timeline, ["谁在何时做了哪项核验、怎样表述、结论是什么", "Who checked what and when, in which words, with which conclusion"], [["verification-status", L.wording], ["third-party", L.third], ["our-check", L.ours], ["provenance", L.provenance]], ["verification-timeline", "third-party-build", "endgame-reduction"]),
  "verification-status": guide("verification-status", L.wording, ["跟踪他人所做的核验：各项检查的现状与记录链接；本书只认证了末端推导", "Tracking the checks run by others: the state of each check and links to its record; this book certified only the endgame"], [["timeline", L.timeline], ["third-party", L.third], ["our-check", L.ours], ["statuses", L.statuses]], ["three-state-summary", "joint-statement", "comparator-tool"]),
  "open-questions": guide("open-questions", L.open, ["机器层面的核验、四个承重点与其他要检查的点", "Machine-level checks, the four load-bearing points and other points to check"], [["timeline", L.timeline], ["deep-statement", L.deep]], ["load-bearing-a-twisted-bounds", "load-bearing-b-divisibility", "load-bearing-c-identification", "load-bearing-d-sha-plus", "open-questions"]),
  "lean-reading": guide("lean-reading", L.reading, ["写给不读 Lean 的读者：五个最终陈述、三个 Mathlib 定义与要人来读的文件", "For readers who do not read Lean: the five final statements, three Mathlib definitions and the files a human reads"], [["final-statements", L.final], ["our-check", L.ours]], ["mathlib-riemann-hypothesis", "riemann-zeta-function", "dirichlet-character", "dirichlet-l-function", "lean-kernel", "comparator-tool"]),
};

const app = document.querySelector("#app");
const siteName = () => tr("黎曼猜想", "The Riemann Hypothesis");
// The default focus of the dependency graph.
const MAIN_CONCEPT = byId.has("zf-statement") ? "zf-statement" : concepts[0]?.id;

const resolve = (id) => byId.get(id) ?? byId.get(conceptAliases.get(id));

const renderCache = new Map();
function rendered(concept) {
  const key = `${lang}:${concept.id}`;
  if (!renderCache.has(key)) renderCache.set(key, renderMarkdown(concept.body, resolve, { leanBadge }));
  return renderCache.get(key);
}

const statusOf = (concept) => concept.status ?? "unverified";
const summaryHTML = concept => renderMathText(concept.summary);

function parseRoute() {
  return parseHash(location.hash);
}

function navigate(hash, replace = false) {
  if (replace) {
    history.replaceState(null, "", hash);
    render();
  } else {
    location.hash = hash;
  }
}

function layerBadge(layerId) {
  const layer = layerById.get(layerId);
  return `<span class="badge layer" style="--c:${layerColor(layerId)}">${escapeHTML(layer?.title ?? layerId)}</span>`;
}
function kindBadge(kind) {
  return `<span class="badge kind">${escapeHTML(kinds[kind] ?? kind)}</span>`;
}
function statusBadge(concept) {
  return statusBadgeById(statusOf(concept));
}

/** The header label of a concept page. Theorem-level pages (`machine` in the registry) carry two labels:
 * the written-proof axis (the main status, which also colours lists and graphs) and the machine-checking axis. */
function headerStatus(concept) {
  if (!concept.machine) return statusBadge(concept);
  return `<span class="badge-pair">${tr("书面证明：", "Written proof: ")}${statusBadge(concept)}<span class="badge-sep">·</span>${tr("机器检查：", "Machine check: ")}${statusBadgeById(concept.machine)}</span>`;
}
function stubBadge(concept) {
  return concept.written ? "" : `<span class="badge stub-badge" title="${escapeHTML(tr("这一页还没有正文，下面是由概念登记生成的提纲", "This page has no text yet; below is an outline built from the concept registry"))}">${tr("待展开", "To be written")}</span>`;
}
/** The layer and the part of a concept; one linked badge when the layer is the part. */
function layerPartBadges(concept) {
  const part = pageOfConcept(concept.id)?.chapter.part;
  const layer = layerById.get(concept.layer);
  if (part && (layer?.title === part.title || concept.layer === part.id)) return `<a class="badge layer" style="--c:${layerColor(concept.layer)}" href="#/book/${part.id}" title="${escapeHTML(tr("层级与所属的部", "Layer and part"))}">${renderMathText(part.title)}</a>`;
  return layerBadge(concept.layer) + (part ? `<a class="badge part-badge" href="#/book/${part.id}">${renderMathText(part.title)}</a>` : "");
}
function conceptLink(concept) {
  return `<a class="concept-link${concept.written ? "" : " stub"}" href="#/c/${concept.id}" title="${escapeHTML(plainMath(concept.summary))}" style="--c:${layerColor(concept.layer)}">${renderMathText(concept.title)}</a>`;
}
function conceptCard(concept) {
  return `
    <a class="card concept-card${concept.written ? "" : " stub"}" href="#/c/${concept.id}" style="--c:${layerColor(concept.layer)}">
      <div class="card-head"><strong>${renderMathText(concept.title)}</strong></div>
      <div class="card-en">${renderMathText(concept.alt)}</div>
      <p>${summaryHTML(concept)}</p>
      <div class="badges">${kindBadge(concept.kind)}${statusBadge(concept)}${stubBadge(concept)}<span class="badge muted">${tr(`依赖 ${concept.deps.length} · 被引用 ${concept.dependents.length}`, `Uses ${concept.deps.length} · used by ${concept.dependents.length}`)}</span></div>
    </a>`;
}

/** A path of the original source ("src/Main.lean", "Formalism/X/"), linked into the code graph. */
function codeGraphHref(path) {
  const clean = String(path).replace(/^\/?src\//, "").replace(/\/$/, "");
  if (/\.lean$/.test(clean)) {
    const at = clean.lastIndexOf("/");
    const dir = at < 0 ? "" : clean.slice(0, at);
    return `#/code-graph?${new URLSearchParams({ ...(dir ? { dir } : {}), file: clean.slice(at + 1) })}`;
  }
  return `#/code-graph${clean ? `?${new URLSearchParams({ dir: clean })}` : ""}`;
}

/**
 * The sources of a concept: a document with a local file opens beside the page; one without
 * opens its section index (#/paper/<id>?at=<key>), with its external link when it has one; a
 * path of the original source opens the code graph.
 */
function sourceItems(concept) {
  return sourceDisplayRefs(concept).map((ref) => {
    const label = escapeHTML(ref.text);
    if (ref.paper?.file) {
      const page = sourceLocation(ref);
      return `<a class="source-link" href="#/c/${concept.id}?paper=${ref.paper.id}${ref.page ? `&p=${ref.page}` : ""}${ref.sourceId ? `&source=${encodeURIComponent(ref.sourceId)}` : ""}" title="${tr(`在右侧打开原文：${escapeHTML(ref.paper.titleText)}`, `Open the source on the right: ${escapeHTML(ref.paper.titleText)}`)}">${label}${page}</a>`;
    }
    if (ref.paper) {
      const at = ref.key ? `?at=${encodeURIComponent(ref.key)}` : "";
      const external = ref.paper.url ? ` <a class="source-external" href="${escapeHTML(ref.paper.url)}" target="_blank" rel="noopener" title="${escapeHTML(ref.paper.url)}">↗</a>` : "";
      return `<a class="source-link plain" href="#/paper/${ref.paper.id}${at}" title="${escapeHTML(ref.paper.titleText)}">${label}</a>${external}`;
    }
    if (/^\/?src\//.test(ref.text)) return `<a class="source-link plain" href="${codeGraphHref(ref.text)}" title="${tr("在目录层导入图中打开", "Open in the directory-level import graph")}"><code>${label}</code></a>`;
    return label;
  });
}

function paperCite(paper) {
  return escapeHTML(paper.cite.find(cite => !/[一-鿿]/.test(cite) || lang !== "en") ?? paper.cite[0] ?? paper.id);
}

/** A citation label ("附录 B", "式 (1.2)") in the current language. */
const refLabel = label => (lang === "en"
  ? String(label ?? "").replace(/附录\s*/g, "Appendix ").replace(/式\s*\(/g, "Eq. (")
  : String(label ?? "").replace(/^Appendix\s+/, "附录 ").replace(/^[Ee]q\.\s*\(/, "式 ("));

function refChip(paper, ref, label = ref.label ?? ref.text, active = false) {
  const page = sourceLocation(ref);
  return `<button class="ref-chip${active ? " active" : ""}" type="button" data-pdf-jump data-paper="${paper.id}" data-page="${ref.page ?? ""}" data-source="${escapeHTML(ref.sourceId ?? "")}">${escapeHTML(refLabel(label))}${page}</button>`;
}

function sourceLocation(ref) {
  if (ref.page) return `<span class="page-tag">p.${ref.page}</span>`;
  return ref.anchor ? `<span class="page-tag">L${ref.anchor.startLine}–${ref.anchor.endLine}</span>` : "";
}

function showPdf(paperId, page, sourceId) {
  const paper = paperById.get(paperId);
  const frame = app.querySelector(".pdf-frame");
  if (!paper?.file || !frame) return false;
  const holder = document.createElement("div");
  holder.innerHTML = readerContent(paper, page, sourceId);
  frame.replaceWith(holder.firstElementChild);
  loadPaperReaders();
  loadPdfFrames();
  updatePdfLocation(paperId, page, sourceId);
  return true;
}

function updatePdfLocation(paperId, page, sourceId) {
  const paper = paperById.get(paperId);
  for (const chip of app.querySelectorAll("[data-pdf-jump]")) {
    chip.classList.toggle("active", chip.dataset.paper === paperId && (Number(chip.dataset.page) || null) === page && (chip.dataset.source || "") === (sourceId || ""));
  }
  const title = app.querySelector("[data-pane-title]");
  if (title) title.innerHTML = `<strong>${paperCite(paper)}</strong> <span>${escapeHTML(paper.titleText)}</span>`;
  const external = app.querySelector("[data-pane-open]");
  if (external) external.href = paperFileUrl(paper, page);
  const download = app.querySelector("[data-paper-download]");
  if (download) { download.href = paperDownloadUrl(paper); download.textContent = tr(`下载 ${paperFormat(paper)}`, `Download ${paperFormat(paper)}`); }
  const full = app.querySelector("[data-pane-full]");
  if (full) full.href = paperRoute(paper, page, sourceId);
  const route = parseRoute();
  const params = new URLSearchParams(route.params);
  if (route.name === "c") params.set("paper", paperId);
  if (sourceId) params.set("source", sourceId);
  else params.delete("source");
  if (page) params.set("p", page);
  else params.delete("p");
  history.replaceState(null, "", `#/${route.name}/${route.arg}?${params}`);
}

function paperRoute(paper, page, sourceId) {
  const params = new URLSearchParams();
  if (page) params.set("p", page);
  if (sourceId) params.set("source", sourceId);
  return `#/paper/${paper.id}${params.size ? `?${params}` : ""}`;
}

function readerContent(paper, page) {
  return `<section class="pdf-frame" data-paper-reader="${paper.id}" data-page="${page || ""}" aria-label="${escapeHTML(paper.titleText)}"><p class="paper-status" role="status">${tr("正在读取原文…", "Loading the source…")}</p></section>`;
}

// A copy of the site can lack a document's file (see README); a missing one would be answered
// with the site's own page. The frame gets its address only after the file has been found.
const pdfChecks = new Map();
function pdfAvailable(paper) {
  if (!pdfChecks.has(paper.id)) {
    pdfChecks.set(paper.id, fetch(paperFileUrl(paper).split("#")[0], { method: "HEAD", cache: "no-store" })
      .then(response => response.ok && /^application\/pdf\b/.test(response.headers.get("content-type") || ""))
      .catch(() => false));
  }
  return pdfChecks.get(paper.id);
}

function missingPdf(paper) {
  const holder = document.createElement("div");
  const external = paper.url ? tr(` 可以在 <a href="${escapeHTML(paper.url)}" target="_blank" rel="noopener">原处 ↗</a> 阅读。`, ` It can be read at <a href="${escapeHTML(paper.url)}" target="_blank" rel="noopener">its source ↗</a>.`) : "";
  holder.innerHTML = `<section class="pdf-frame pdf-missing" aria-label="${escapeHTML(paper.titleText)}"><p>${tr("这份站点副本没有这份文献的文件（文献的 PDF 不放进 Git，用 <code>npm run papers</code> 复制进来，见 README）。", "This copy of the site does not have the file of this document (the PDFs are not kept in Git; copy them in with <code>npm run papers</code>, see the README).")}${external}</p></section>`;
  return holder.firstElementChild;
}

// The continuous reader of the paper on screen (src/paper-reader.js), if any.
let paperReader = null;

function closePaperReader() {
  paperReader?.instance.destroy();
  paperReader = null;
}

/** Mounts the continuous reader on `[data-paper-reader]`, once the PDF is known to exist. */
function loadPaperReaders() {
  const host = app.querySelector("[data-paper-reader]");
  if (!host || paperReader?.host === host) return;
  closePaperReader();
  const paper = paperById.get(host.dataset.paperReader);
  if (!paper) return;
  const entry = { host, paper, instance: { destroy() {}, goTo() {} } };
  paperReader = entry;
  pdfAvailable(paper).then(async available => {
    if (paperReader !== entry || !host.isConnected) return;
    if (!available) { host.replaceWith(missingPdf(paper)); paperReader = null; return; }
    const { mountPaperReader } = await import("./paper-reader.js");
    if (paperReader !== entry || !host.isConnected) return;
    host.replaceChildren();
    entry.instance = mountPaperReader(host, {
      url: paperFileUrl(paper).split("#")[0],
      initialPage: Number(host.dataset.page) || 1,
      onPage: page => {
        updatePdfLocation(paper.id, page, null);
        showOnPage(paper, page);
      },
      onOriginal: page => window.open(paperFileUrl(paper, page), "_blank", "noopener"),
    });
    showOnPage(paper, Number(host.dataset.page) || 1);
  });
}

/** The box "on this page" beside the reader: concepts citing the page. */
function showOnPage(paper, page) {
  const box = app.querySelector("[data-on-page]");
  if (!box) return;
  const cited = (citations.get(paper.id) ?? []).filter(({ refs }) => refs.some(ref => ref.page === page));
  const starting = sectionIndex(paper).filter(row => row.page === page && /^(chapter|section) /.test(row.key));
  box.innerHTML = `
    <h4>${tr(`第 ${page} 页上`, `On page ${page}`)}</h4>
    ${starting.length ? `<ul class="on-page-sections">${starting.map(row => `<li><strong>${escapeHTML(indexKeyLabel(row.key))}</strong> ${escapeHTML(row.title ?? "")}${row.lean.length ? `<div class="index-lean">${row.lean.map(name => `<code>${escapeHTML(name)}</code>`).join(" ")}</div>` : ""}</li>`).join("")}</ul>` : ""}
    ${cited.length ? `<ul>${cited.map(({ concept }) => `<li><a href="#/c/${concept.id}" class="concept-link" style="--c:${layerColor(concept.layer)}">${renderMathText(concept.title)}</a></li>`).join("")}</ul>`
      : `<p class="muted-text">${tr("这一页没有登记的概念。", "Nothing registered on this page.")}</p>`}`;
}

function loadPdfFrames() {
  for (const frame of app.querySelectorAll("iframe.pdf-frame[data-src]")) {
    const paper = paperById.get(frame.dataset.paper);
    if (!paper) continue;
    pdfAvailable(paper).then(available => {
      if (!frame.isConnected || !frame.dataset.src) return;
      if (available) {
        frame.src = frame.dataset.src;
        frame.removeAttribute("data-src");
      } else frame.replaceWith(missingPdf(paper));
    });
  }
}

let teardown = null;
let renderToken = 0;

function setActiveTab(name) {
  closeNavMenus();
  // A hover menu stays open under the pointer after a click on one of its entries; hide it until
  // the pointer leaves.
  for (const item of document.querySelectorAll("#tabs .nav-item:hover")) {
    item.classList.add("nav-rest");
    item.addEventListener("mouseleave", () => item.classList.remove("nav-rest"), { once: true });
  }
  for (const link of document.querySelectorAll("#tabs [data-route]")) link.classList.toggle("active", link.dataset.route === name);
  for (const item of document.querySelectorAll("#tabs .nav-item")) item.classList.toggle("active", Boolean(item.querySelector(`[data-route="${name}"]`)));
}

function inlineMath(source) {
  return renderMarkdown(source ?? "", resolve, { leanBadge }).html.replace(/^<p>|<\/p>\n?$/g, "");
}

/* ---------------------------------------------------------------- home */

function viewHome() {
  const statusCounts = new Map();
  for (const concept of concepts) statusCounts.set(statusOf(concept), (statusCounts.get(statusOf(concept)) ?? 0) + 1);
  const certifiedTotal = formalization.source?.certifiedTargets ?? 0;
  const thirdPartyTotal = formalization.source?.thirdPartyStatements ?? 0;
  const claim = renderMarkdown(text(home.claim), resolve).html;
  const mainline = mainlineId ? paperById.get(mainlineId) : null;

  const entry = (href, label, title, body) => `
    <a class="doc-entry" href="${href}">
      <span class="doc-entry-label">${label}</span>
      <strong>${escapeHTML(title)}</strong>
      <div class="doc-entry-text">${inlineMath(body)}</div>
    </a>`;
  const entries = `
    <section class="doc-entries six">
      ${entry("#/book/g-intro", tr("导读", "Guide"), tr("黎曼猜想说什么，怎样读这本书", "What the hypothesis says, and how to read this book"), tr("问题的陈述与意义、全书的组织，以及不同背景的读者从哪里读起。", "The statement and its meaning, how the book is organised, and where readers of different backgrounds can start."))}
      ${entry("#/book/part-problem", tr("问题本身", "The problem itself"), tr("zeta 函数、黎曼猜想与素数", "The zeta function, the hypothesis and the primes"), tr("zeta 函数与 L 函数、素数定理与显式公式、等价形式、已知结果、有限域上的类比与历史上的思路，按教材的方式写。", "The zeta function and L-functions, the prime number theorem and the explicit formula, equivalent forms, known results, the analogue over finite fields and the historical approaches, written as a textbook."))}
      ${entry("#/book/part-event", tr("核验与代码", "Verification and code"), tr("2026 年的 Lean 证明：陈述与核验现状", "The 2026 Lean proof: statements and the state of verification"), tr("声称了什么、最终陈述是什么、谁核验了什么、代码有多大。", "What is claimed, what the final statements are, who checked what, and how large the code is."))}
      ${entry("#/ideas-chain-slopes", tr("核心思路", "Key ideas"), tr("这条路线的核心洞见", "The core insights of this route"), tr("单侧界、可除性对大小、theta 提升链、斜率不等式，以及平衡出的二分之一；每一条都链接到正文。", "A one-sided bound, divisibility against size, a chain of theta lifts, the slope inequality, and the balance that gives one half; each linked into the text."))}
      ${entry("#/computations", tr("计算", "Computations"), tr("把书中的数学算出来", "The mathematics of the book, computed"), tr("零点、素数和、显式公式与有限域上的点数等计算，标为计算，不是证明。", "Computations of zeros, prime sums, the explicit formula, point counts over finite fields and more; labelled as computations, not proofs."))}
      ${entry("#/path", tr("阅读路径", "Reading path"), tr("初读者的阅读路径", "The beginner's reading path"), tr(`${readingPath.steps.length} 步，每一步写明为什么此时读它。`, `${readingPath.steps.length} steps, each saying why to read it now.`))}
    </section>`;

  const keyRows = targets.filter(target => byId.has(target.id)).map((target) => {
    const concept = byId.get(target.id);
    return `
        <a class="key-row" href="#/c/${target.id}" style="--c:${layerColor(concept.layer)}">
          <span class="key-title">${renderMathText(target.title)}</span>
          <span class="key-badges">${statusBadge(concept)}${stubBadge(concept)}</span>
          <span class="key-sum">${summaryHTML(concept)}</span>
          <span class="key-meta">${layerLabel(concept.layer)} · ${tr(`前置 ${ancestors(target.id).size}`, `${ancestors(target.id).size} prerequisites`)}</span>
        </a>`;
  }).join("");

  const mainlineSteps = (home.mainline ?? []).map((step, index) => {
    const page = pageOfPart(step.part);
    const part = bookParts.find(entry => entry.id === step.part);
    return `
      <li class="mainline-step" style="--c:${partColor(step.part)}">
        <div class="mainline-head"><span class="mainline-num">${index + 1}</span>${page ? `<a href="${page.href}">${renderMathText(part?.title ?? step.part)}</a>` : escapeHTML(step.part)} ${statusBadgeById(step.status)}</div>
        <div class="mainline-text">${inlineMath(text(step))}</div>
      </li>`;
  }).join("");

  const partCards = bookParts.map(part => {
    const { written, total, background, development } = partCounts(part);
    const page = pageOfPart(part.id);
    const list = bookChapters.filter(chapter => chapter.part === part).flatMap(chapter => chapter.sections.map(id => byId.get(id)).filter(Boolean));
    const dots = STATUS_ORDER.map(status => [status, list.filter(concept => statusOf(concept) === status).length]).filter(([, n]) => n)
      .map(([status, n]) => `<span class="part-status" title="${escapeHTML(statuses[status] ?? status)}"><i class="dot status-${status}"></i>${n}</span>`).join("");
    return `
      <a class="part-card" href="${page?.href ?? "#/book"}" style="--c:${partColor(part.id)}" data-part="${part.id}">
        <strong>${renderMathText(part.title)}</strong>
        <p>${inlineMath(text(home.parts?.[part.id]))}</p>
        <span class="part-meta"><span class="part-count">${tr(`${written} / ${total} 个概念已写`, `${written} of ${total} concepts written`)}</span><span class="part-split">${tr(`背景 ${background} · 主线 ${development}`, `background ${background} · development ${development}`)}</span>${dots}</span>
      </a>`;
  }).join("");

  const modules = bookParts.map(part => {
    const chapterList = bookChapters.filter(chapter => chapter.part === part);
    const { written, total } = partCounts(part);
    if (!total && part.appendix) return "";
    return `
      <section class="module" id="m-${part.id}" style="--c:${partColor(part.id)}">
        <header class="module-head">
          <div>
            <h2>${renderMathText(part.title)} <small>${tr(`${written} / ${total} 已写`, `${written} of ${total} written`)}</small></h2>
          </div>
          <a class="module-link" href="${pageOfPart(part.id)?.href ?? "#/book"}">${tr("读这一部", "Read this part")}</a>
        </header>
        ${chapterList.map(chapter => `
          <div class="module-chapter"><a href="${chapter.href}"><span class="book-num">${chapter.label}</span>${renderMathText(chapter.title)}</a>${chapter.sections.length ? ` <small>${chapter.written}/${chapter.sections.length}</small>` : ""}</div>
          <div class="module-rows">
            ${chapter.sections.map(id => byId.get(id)).filter(Boolean).map(item => `
            <a class="row${item.written ? "" : " stub"}" href="#/c/${item.id}">
              <span class="row-title">${statusDot(item)}${renderMathText(item.title)}</span>
              <span class="row-tags"><span class="tag">${escapeHTML(kinds[item.kind] ?? item.kind)}</span>${item.written ? "" : `<span class="tag stub-tag">${tr("待展开", "to be written")}</span>`}</span>
              <span class="row-sum">${summaryHTML(item)}</span>
            </a>`).join("")}
          </div>`).join("")}
      </section>`;
  }).join("");

  const legend = STATUS_ORDER.filter(key => statuses[key]).map(key =>
    `<a class="legend-entry" href="#/list?status=${key}" title="${escapeHTML(statusDescription(key))}"><span class="dot status-${key}"></span>${escapeHTML(statuses[key])} <small>${statusCounts.get(key) ?? 0}</small></a>`).join("");

  app.innerHTML = `
    <div class="page home-grid">
      <aside class="module-nav">
        <nav>
          <button data-scroll="top">${tr("问题与核验状态", "The problem and its status")}</button>
          <button data-scroll="mainline">${tr("证明路线的主线", "The proof route")}</button>
          <button data-scroll="flow">${tr("模块脉络", "The parts")}</button>
          ${bookParts.map(part => `<button data-scroll="m-${part.id}" style="--c:${partColor(part.id)}"><i></i>${renderMathText(part.title)} <small>${partCounts(part).total}</small></button>`).join("")}
        </nav>
        <div class="legend-box"><a class="legend-title" href="#/statuses">${tr("状态标签", "Status labels")}</a>${legend}</div>
      </aside>
      <div class="home-main">
        <section class="hero" id="top">
          <div class="hero-text">
            <p class="hero-kicker">${tr("数论的中心问题", "The central problem of number theory")}</p>
            <h1>${escapeHTML(siteName())}</h1>
            <div class="hero-math">${claim}</div>
            <div class="actions">
              <a class="button primary" href="#/book/g-intro">${tr("从导读读起", "Start with the guide")}</a>
              <a class="button" href="#/book/part-problem">${tr("问题本身", "The problem itself")}</a>
              <a class="button" href="#/ideas-chain-slopes">${tr("核心思路", "Key ideas")}</a>
              <a class="button" href="#/book/part-statement">${tr("证明路线", "The proof route")}</a>
              <a class="button" href="#/book/ap-status">${tr("核验现状", "State of verification")}</a>
              <a class="button" href="#/computations">${tr("计算", "Computations")}</a>
            </div>
          </div>
          <dl class="stats six">
            <div><dt>${concepts.length}</dt><dd>${tr("登记的概念", "Registered concepts")}</dd></div>
            <div><dt>${writtenCount}</dt><dd>${tr(`已写成正文（共 ${concepts.length}）`, `With a written page (of ${concepts.length})`)}</dd></div>
            <div><dt>${edgeCount}</dt><dd>${tr("依赖关系", "Dependencies")}</dd></div>
            <div><dt>${bookParts.length}</dt><dd>${tr("部（含导读与附录）", "Parts (guide and appendices included)")}</dd></div>
            <div class="stat-lean"><dt>${certifiedTotal}</dt><dd>${tr("本书认证的陈述", "Statements certified by us")}</dd></div>
            <div class="stat-stated"><dt>${thirdPartyTotal}</dt><dd>${tr("第三方核验的陈述", "Statements checked by third parties")}</dd></div>
          </dl>
        </section>

        <h2 class="section-title">${tr("从这里读起", "Start here")}</h2>
        ${entries}

        ${keyRows ? `<section class="key-list">${keyRows}</section>` : ""}

        <section id="mainline">
          <h2 class="section-title">${tr("证明路线的主线", "The main line of the proof route")}</h2>
          ${mainline
            ? `<div class="mainline-intro prose">${renderMarkdown(text(home.mainline_intro), resolve).html}</div>
          <p class="section-note mainline-note">${tr(`下面五步是各份重构共同给出的路线，逐步与代码交叉对比；<a href="#/paper/${mainline.id}">主线论文</a>是其中最完整的单一叙述。每一步链接到本书讲它的部，并标出核验状态。`, `The five steps below are the route common to the reconstructions, cross-compared with the code step by step; the <a href="#/paper/${mainline.id}">main-line paper</a> is the most complete single account. Each step links to the part of the book that treats it and carries its status.`)}</p>`
            : `<p class="section-note mainline-note">${escapeHTML(text(home.pending))}</p>`}
          <ol class="mainline">${mainlineSteps}</ol>
          <p class="section-note">${tr("每一步把上一步需要的结论归结为更具体的输入。线性排列是一种简化，见导言。", "Each step reduces what the step above needs to more concrete inputs. The linear order is a simplification; see the introduction.")}</p>
          ${home.companions ? `<h3 class="subsection-title">${tr("配套导读", "Companion guides")}</h3><div class="prose">${renderMarkdown(text(home.companions), resolve).html}</div>` : ""}
          ${home.others ? `<h3 class="subsection-title">${tr("其他尝试与文本", "Other attempts and texts")}</h3><div class="prose">${renderMarkdown(text(home.others), resolve).html}</div>` : ""}
        </section>

        <section id="flow">
          <h2 class="section-title">${tr("模块脉络", "The parts of the book")}</h2>
          <p class="section-note">${tr(`全书 ${bookParts.length} 部（导读、第一至第十部与附录），共 ${concepts.length} 个概念，其中 ${writtenCount} 个已写成正文；其余是提纲页，标“待展开”。每部先是“需要的背景”各章，再是主线各章；点击一部打开它的开篇。`, `${bookParts.length} parts (the guide, Parts I to X and the appendices), ${concepts.length} concepts, ${writtenCount} of them with a written page; the others are outline pages marked “to be written”. Each part opens with its background chapters, followed by the chapters of the main line; click a part to open its opening page.`)}</p>
          <div class="part-grid">${partCards}</div>
        </section>

        <h2 class="section-title">${tr("全部概念", "All concepts")}</h2>
        ${modules}
      </div>
    </div>`;
}

/** The colour of a part of the book: the colour of the layer of its first concept, or by order. */
function partColor(partId) {
  if (layerById.has(partId)) return layerColor(partId);
  const chapter = bookChapters.find(entry => entry.part.id === partId && entry.sections.length);
  const concept = chapter ? byId.get(chapter.sections[0]) : null;
  if (concept) return layerColor(concept.layer);
  const index = bookParts.findIndex(part => part.id === partId);
  return layers[index] ? layerColor(layers[index].id) : "#64748b";
}

/* ---------------------------------------------------------------- guides and the book */

function viewOverviewDoc(route) {
  const doc = OVERVIEW_DOCS[route];
  const english = lang === "en" ? englishOverviewPages.get(doc.file) : null;
  const source = english ?? overviewPages.get(doc.file) ?? "";
  const untranslated = lang === "en" && !english && source;
  const result = renderMarkdown(source, resolve, { leanBadge });
  const { headings } = result;
  // The code graph sits where the guide puts `{{code-graph}}`.
  const html = route === "code-graph"
    ? result.html.replace(/<p>\{\{code-graph\}\}<\/p>/, '<div id="code-graph-host" class="dep-graph-host"></div>')
    : result.html;
  const page = pageOfGuide(route);
  const main = `
      <article class="article">
        ${page ? crumbsHTML(page) : `<div class="crumbs"><a href="#/">${tr("总览", "Home")}</a> › ${escapeHTML(doc.crumb)}</div>`}
        <h1>${page ? pageHeading(page) : escapeHTML(doc.title)}</h1>
        <p class="lead doc-subtitle">${escapeHTML(doc.subtitle)}</p>
        ${page?.chapter.intro ? `<div class="prose book-chapter-intro guide-chapter-intro">${renderMarkdown(page.chapter.intro, resolve, { leanBadge }).html}</div>` : ""}
        ${untranslated ? '<p class="untranslated">This page has not been translated into English yet; the text below is the Chinese original.</p>' : ""}
        <div class="prose">${html || `<p class="muted-text">${tr("正文撰写中。", "This page is being written.")}</p>`}</div>
        ${page ? chapterSectionsHTML(page.chapter) : ""}
        ${page ? pagerHTML(page) : ""}
      </article>`;
  const keyConcepts = doc.concepts.filter((id) => byId.has(id));
  const aside = `
      <aside class="aside${page ? " book-right" : ""}">
        ${route === "code-graph" ? '<section class="panel cg-panel" id="code-graph-panel"></section>' : ""}
        <section class="panel">
          <h4>${tr("本页提纲", "On this page")}</h4>
          <ol class="toc">${headings.map((h) => `<li><button data-scroll="${h.id}">${escapeHTML(h.text)}</button></li>`).join("")}</ol>
        </section>
        <section class="panel">
          <h4>${tr("相关页面", "Related pages")}</h4>
          <ul class="exp-mini">
            ${doc.other.map(([other, label]) => pageOfGuide(other) ? `<li>${pageLink(pageOfGuide(other))}</li>` : `<li><a href="#/${other}">${escapeHTML(label)}</a></li>`).join("")}
            ${loadFormalization ? `<li><a href="#/lean">${tr("形式化总览：三种状态", "Formalization overview: the three states")}</a></li>` : ""}
          </ul>
        </section>
        ${keyConcepts.length ? `<section class="panel">
          <h4>${tr("核心概念", "Key concepts")}</h4>
          ${page ? sectionLinks(keyConcepts) : `<div class="chips">${keyConcepts.map((id) => conceptLink(byId.get(id))).join("")}</div>`}
        </section>` : ""}
      </aside>`;
  app.innerHTML = page ? bookFrame(page, main, aside) : `<div class="page concept-layout">${main}${aside}</div>`;
  if (route === "code-graph") mountCodeGraphPage();
  revealBookToc();
}

/** Mounts the directory-level import graph on its guide (src/code-graph.js, loaded on demand). */
async function mountCodeGraphPage() {
  const token = renderToken;
  const { mountCodeGraph } = await import("./code-graph.js");
  if (token !== renderToken) return;
  const host = app.querySelector("#code-graph-host");
  if (!host) return;
  await mountCodeGraph({
    host,
    panel: app.querySelector("#code-graph-panel"),
    lang,
    params: parseRoute().params,
    link: (query) => `#/code-graph${query}`,
  });
}

/** The introduction of the book (#/book). */
function viewBookIntro() {
  const { html, headings } = renderMarkdown(lang === "en" ? introEnglish : introSource, resolve, { leanBadge });
  const main = `
      <article class="article">
        ${crumbsHTML(introPage)}
        <h1>${pageHeading(introPage)}</h1>
        <div class="prose">${html}</div>
        ${pagerHTML(introPage)}
      </article>`;
  const aside = `
      <aside class="aside book-right">
        <section class="panel">
          <h4>${tr("本页提纲", "On this page")}</h4>
          <ol class="toc">${headings.map((h) => `<li><button data-scroll="${h.id}">${escapeHTML(h.text)}</button></li>`).join("")}</ol>
        </section>
        <section class="panel">
          <h4>${tr("各部", "The parts")}</h4>
          <ul class="book-links">${bookParts.map(part => {
            const page = pageOfPart(part.id), { written, total } = partCounts(part);
            return page ? `<li><a href="${page.href}">${renderMathText(part.title)}</a> <small class="toc-count">${written}/${total}</small></li>` : "";
          }).join("")}</ul>
        </section>
      </aside>`;
  app.innerHTML = bookFrame(introPage, main, aside);
}


/** The opening page of a part (#/book/<part id>): its introduction and its chapters, background first. */
function viewBookPart(id) {
  const page = pageOfPart(id);
  const part = page.part;
  const list = bookChapters.filter(chapter => chapter.part === part);
  const counts = partCounts(part);
  const chapterItem = chapter => `
          <li class="${chapter.background ? "background" : ""}">
            <div class="part-chapter-head">${pageLink(pageOfChapter(chapter.id))}${chapter.sections.length ? ` <small class="toc-count">${chapter.written}/${chapter.sections.length}</small>` : ""}${chapter.guide ? ` <span class="tag">${tr("导读", "Guide")}</span>` : ""}</div>
            ${chapter.intro ? `<div class="part-chapter-intro">${inlineMath(chapter.intro)}</div>` : ""}
          </li>`;
  const background = list.filter(chapter => chapter.background);
  const development = list.filter(chapter => !chapter.background);
  const onPath = readingPath.steps.filter(step => pageOfConcept(step.id)?.chapter.part === part);
  const main = `
      <article class="article part-page">
        ${crumbsHTML(page)}
        <h1>${pageHeading(page)}</h1>
        <p class="part-stats">${tr(`${counts.total} 个概念：背景 ${counts.background}，主线 ${counts.development}；已写 ${counts.written}`, `${counts.total} concepts: ${counts.background} background, ${counts.development} development; ${counts.written} written`)}</p>
        <div class="prose part-intro">${renderMarkdown(part.intro, resolve, { leanBadge }).html}</div>
        ${background.length ? `<section class="part-chapters"><h2>${tr("需要的背景", "Background")}</h2><ol>${background.map(chapterItem).join("")}</ol></section>` : ""}
        ${development.length ? `<section class="part-chapters"><h2>${part.appendix ? tr("各章", "Chapters") : tr("主线各章", "The chapters of the argument")}</h2><ol>${development.map(chapterItem).join("")}</ol></section>` : ""}
        ${pagerHTML(page)}
      </article>`;
  const aside = `
      <aside class="aside book-right">
        <section class="panel">
          <h4>${tr("各部", "The parts")}</h4>
          <ul class="book-links">${bookParts.map(other => `<li${other === part ? ' class="current"' : ""}>${pageLink(pageOfPart(other.id))} <small class="toc-count">${partCounts(other).written}/${partCounts(other).total}</small></li>`).join("")}</ul>
        </section>
        ${onPath.length ? `<section class="panel">
          <h4>${tr("阅读路径上的概念", "On the reading path")} <small>${onPath.length}</small></h4>
          ${sectionLinks(onPath.map(step => step.id))}
          <p class="muted-text"><a href="#/path">${tr("整条阅读路径", "The whole reading path")}</a></p>
        </section>` : ""}
      </aside>`;
  app.innerHTML = bookFrame(page, main, aside);
  revealBookToc();
}

/** The opening page of a chapter without a guide (#/book/<id>); a part id opens the part's page, an earlier id redirects. */
function viewBookChapter(id) {
  if (bookParts.some(part => part.id === id)) { viewBookPart(id); return; }
  const alias = bookAlias(id);
  if (alias) {
    const target = pageOfPart(alias) ?? pageOfChapter(alias);
    navigate(target ? target.href : "#/book", true);
    return;
  }
  const page = pageOfChapter(id);
  if (!page) {
    app.innerHTML = `<div class="page narrow"><h1>${tr("未找到这一章", "Chapter not found")}</h1><p><a href="#/book">${tr("回到正文", "Back to the text")}</a></p></div>`;
    return;
  }
  if (page.chapter.guide) {
    navigate(page.chapter.href, true);
    return;
  }
  const chapter = page.chapter;
  const main = `
      <article class="article">
        ${crumbsHTML(page)}
        <h1>${pageHeading(page)}</h1>
        <div class="prose book-chapter-intro">${renderMarkdown(chapter.intro, resolve, { leanBadge }).html}</div>
        ${chapterSectionsHTML(chapter)}
        ${pagerHTML(page)}
      </article>`;
  const siblings = bookChapters.filter((other) => other.part === chapter.part);
  const aside = `
      <aside class="aside book-right">
        <section class="panel">
          <h4>${renderMathText(chapter.part.title)}</h4>
          <ul class="book-links">${siblings.map((other) => `<li${other === chapter ? ' class="current"' : ""}>${pageLink(pageOfChapter(other.id))} ${other.sections.length ? `<small class="toc-count">${other.written}/${other.sections.length}</small>` : ""}</li>`).join("")}</ul>
        </section>
        ${home.parts?.[chapter.part.id] ? `<section class="panel"><h4>${tr("这一部讲什么", "What this part covers")}</h4><p>${inlineMath(text(home.parts[chapter.part.id]))}</p><p class="muted-text">${pageLink(pageOfPart(chapter.part.id))}</p></section>` : ""}
      </aside>`;
  app.innerHTML = bookFrame(page, main, aside);
  revealBookToc();
}

/**
 * The beginner's reading path (#/path, content/reading-path.yaml): the smallest set of concepts
 * needed to follow the main line, in reading order, each with a one-line reason, grouped by part.
 */
function viewPath() {
  const steps = readingPath.steps.map((step, index) => ({ ...step, index, concept: byId.get(step.id), page: pageOfConcept(step.id) })).filter(step => step.concept);
  const groups = [];
  for (const step of steps) {
    const part = step.page?.chapter.part ?? null;
    if (!groups.length || groups.at(-1).part !== part) groups.push({ part, steps: [] });
    groups.at(-1).steps.push(step);
  }
  const written = steps.filter(step => step.concept.written).length;
  app.innerHTML = `
    <div class="page narrow path-page">
      <div class="crumbs"><a href="#/">${tr("总览", "Home")}</a> › <a href="#/book">${tr("正文", "Text")}</a> › ${tr("阅读路径", "Reading path")}</div>
      <h1>${tr("从这里读起：初读者的阅读路径", "Start here: the beginner's reading path")}</h1>
      <p class="part-stats">${tr(`${steps.length} 步，其中 ${written} 步已写成正文，其余是提纲页`, `${steps.length} steps; ${written} have a written page, the others are outline pages`)}</p>
      <div class="prose">${renderMarkdown(text(readingPath.intro), resolve).html}</div>
      ${groups.map(group => `
        <section class="path-group" style="--c:${group.part ? partColor(group.part.id) : "#64748b"}">
          <h2>${group.part ? pageLink(pageOfPart(group.part.id)) : ""}</h2>
          <ol class="path-steps" start="${group.steps[0].index + 1}">
            ${group.steps.map(step => `
            <li class="${step.concept.written ? "" : "stub"}">
              <div class="path-head">${statusDot(step.concept)}<a href="#/c/${step.id}">${renderMathText(step.concept.title)}</a>${statusBadge(step.concept)}${stubBadge(step.concept)}</div>
              <div class="path-why">${renderMathText(text(step.why))}</div>
              <div class="path-where">${step.page ? `${escapeHTML(step.page.chapter.label)} ${renderMathText(step.page.chapter.title)} · ${escapeHTML(step.page.number)}` : ""}</div>
            </li>`).join("")}
          </ol>
        </section>`).join("")}
    </div>`;
}

/** Concepts as links to their sections in the book, in the order of the book. */
function sectionLinks(ids) {
  const inBook = ids.map((id) => pageOfConcept(id)).filter(Boolean).sort((a, b) => a.index - b.index);
  return `<ul class="book-links">${inBook.map((page) => `<li class="${byId.get(page.key)?.written ? "" : "stub"}">${statusDot(byId.get(page.key))}${pageLink(page)}</li>`).join("")}</ul>`;
}

/** Keeps the current entry of the table of contents in view inside the left column. */
function revealBookToc() {
  const left = app.querySelector(".book-left");
  const current = left?.querySelector(".current");
  if (left && current) left.scrollTop = Math.max(0, current.offsetTop - left.clientHeight / 3);
}

/* ---------------------------------------------------------------- results and lists */

function viewResults(params) {
  const status = params.get("status") ?? "";
  const items = concepts.filter((concept) => CLAIM_KINDS.has(concept.kind) && RESULT_STATUSES.includes(statusOf(concept)) && (!status || statusOf(concept) === status));
  const groups = RESULT_STATUSES.map((key) => ({
    key,
    items: items.filter((concept) => statusOf(concept) === key).sort((a, b) => (pageOfConcept(a.id)?.index ?? 1e9) - (pageOfConcept(b.id)?.index ?? 1e9)),
  })).filter((group) => group.items.length);
  const chip = (key, label) => `<a class="chip${status === key ? " active" : ""}" href="#/results${key ? `?status=${key}` : ""}">${escapeHTML(label)}</a>`;
  app.innerHTML = `
    <div class="page">
      <div class="page-head">
        <h1>${tr("结论总表", "Results")}</h1>
        <p class="section-note">${tr("全部定理、陈述、命题与结果，按核验状态分组：先是本书认证、第三方核验、代码审查、文字重构与未追踪，最后是经典结果与 Mathlib 中已有的结果。定义不在表中。", "All theorems, statements, propositions and results, grouped by how far they are checked: first certified by us, third-party checked, code review, text reconstruction and not traced, then classical results and results already in Mathlib. Definitions are not listed.")} <a href="#/statuses">${tr("状态的定义", "What the statuses mean")}</a></p>
        <div class="chip-row">${chip("", tr("全部", "All"))}${RESULT_STATUSES.filter(key => statuses[key]).map((key) => chip(key, statuses[key])).join("")}</div>
      </div>
      ${groups.length ? groups.map((group) => `
        <section class="result-group">
          <h2 class="group-title">${statusBadgeById(group.key)} <small>${group.items.length}</small></h2>
          <p class="section-note">${escapeHTML(statusDescription(group.key))}</p>
          <table class="result-table">
            <thead><tr><th>${tr("结论", "Result")}</th><th>${tr("部", "Part")}</th><th>${tr("类型", "Kind")}</th><th>${tr("内容", "Statement")}</th><th>${tr("出处", "Source")}</th></tr></thead>
            <tbody>
              ${group.items.map((concept) => `
                <tr>
                  <td class="col-title"><a href="#/c/${concept.id}">${renderMathText(concept.title)}</a>${stubBadge(concept)}<div class="card-en">${renderMathText(concept.alt)}</div></td>
                  <td><span class="layer-dot" style="--c:${layerColor(concept.layer)}">${layerLabel(concept.layer)}</span></td>
                  <td>${escapeHTML(kinds[concept.kind] ?? concept.kind)}</td>
                  <td>${summaryHTML(concept)}</td>
                  <td class="col-source">${sourceItems(concept).join("<br>")}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </section>`).join("") : `<p class="empty">${tr("没有这个状态的结论。", "No results with this status.")}</p>`}
    </div>`;
}

function viewList(params) {
  const query = params.get("q") ?? "";
  const layer = params.get("layer") ?? "";
  const kind = params.get("kind") ?? "";
  const status = params.get("status") ?? "";
  const written = params.get("written") ?? "";
  const results = search(query, concepts).filter((concept) =>
    (!layer || concept.layer === layer) && (!kind || concept.kind === kind) && (!status || statusOf(concept) === status)
    && (!written || (written === "yes") === concept.written));
  const option = (value, label, current) => `<option value="${value}"${value === current ? " selected" : ""}>${escapeHTML(label)}</option>`;
  // Lean items match in either language.
  const bilingual = item => ({ ...item, title: `${item.title_zh ?? ""} ${item.title_en ?? item.title}`, summary: `${item.summary_zh ?? ""} ${item.summary_en ?? item.summary ?? ""}` });
  const leanResults = query ? formalizationItems.filter(item => matchesQuery(bilingual(item), query)) : [];
  // A long list is drawn as cards per layer, compact rows when it is very long.
  const compact = results.length > 120;
  app.innerHTML = `
    <div class="page">
      <div class="filters">
        <div class="chip-row">
          <button class="chip${layer ? "" : " active"}" data-filter="layer" data-value="">${tr("全部层级", "All layers")}</button>
          ${layers.map((item) => `<button class="chip${layer === item.id ? " active" : ""}" style="--c:${layerColor(item.id)}" data-filter="layer" data-value="${item.id}">${renderMathText(item.title)}</button>`).join("")}
        </div>
        <div class="filter-row">
          <select data-filter="kind">${option("", tr("全部类型", "All kinds"), kind)}${Object.entries(kinds).map(([key, label]) => option(key, label, kind)).join("")}</select>
          <select data-filter="status">${option("", tr("全部状态", "All statuses"), status)}${STATUS_ORDER.filter(key => statuses[key]).map((key) => option(key, statuses[key], status)).join("")}</select>
          <select data-filter="written">${option("", tr("已写与待展开", "Written and outline"), written)}${option("yes", tr("只看已写", "Written only"), written)}${option("no", tr("只看待展开", "Outline pages only"), written)}</select>
          <span class="result-count">${tr(`${results.length} / ${concepts.length} 个概念`, `${results.length} / ${concepts.length} concepts`)}${leanResults.length ? tr(`，${leanResults.length} 个 Lean 条目`, `, ${leanResults.length} Lean items`) : ""}${query ? tr(`，关键词“${escapeHTML(query)}”`, `, search “${escapeHTML(query)}”`) : ""}</span>
        </div>
      </div>
      ${results.length ? groupByLayer(results).map(({ layer: group, items }) => `
            <section class="list-group">
              <h2 class="group-title" style="--c:${layerColor(group.id)}">${escapeHTML(group.title)} <small>${items.length}</small></h2>
              ${compact
                ? `<div class="module-rows">${items.map(item => `<a class="row${item.written ? "" : " stub"}" href="#/c/${item.id}"><span class="row-title">${statusDot(item)}${renderMathText(item.title)}</span><span class="row-tags"><span class="tag">${escapeHTML(kinds[item.kind] ?? item.kind)}</span></span><span class="row-sum">${summaryHTML(item)}</span></a>`).join("")}</div>`
                : `<div class="grid cards">${items.map(conceptCard).join("")}</div>`}
            </section>`).join("")
        : `<p class="empty">${tr("没有匹配的概念。", "No matching concepts.")}</p>`}
      ${leanResults.length ? `
        <section class="list-group">
          <h2 class="group-title" style="--c:#2563eb">${tr("Lean 形式化条目", "Lean formalization items")} <small>${leanResults.length}</small></h2>
          <div class="grid cards">${leanResults.map(leanCard).join("")}</div>
        </section>` : ""}
    </div>`;
  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    navigate(`#/list${next.toString() ? `?${next}` : ""}`, true);
  };
  app.querySelectorAll("[data-filter]").forEach((element) => {
    const key = element.dataset.filter;
    if (element.tagName === "BUTTON") element.addEventListener("click", () => update(key, element.dataset.value));
    else element.addEventListener("change", () => update(key, element.value));
  });
}

/* ---------------------------------------------------------------- concept pages */

function paperPane(concept, paper, page, sourceId) {
  const refs = sourceRefs(concept).filter((ref) => ref.paper?.file);
  return `
      <section class="paper-pane">
        <div class="paper-pane-head">
          <div class="paper-pane-title" data-pane-title><strong>${paperCite(paper)}</strong> <span>${escapeHTML(paper.titleText)}</span></div>
          <div class="paper-pane-actions">
            <a data-pane-full href="${paperRoute(paper, page, sourceId)}">${tr("全屏阅读", "Full screen")}</a>
            <a data-pane-open href="${paperFileUrl(paper, page)}" target="_blank" rel="noopener">${tr("新窗口", "New window")}</a>
            <a data-paper-download href="${paperDownloadUrl(paper)}" download>${tr(`下载 ${paperFormat(paper)}`, `Download ${paperFormat(paper)}`)}</a>
            <a href="#/c/${concept.id}">${tr("关闭原文", "Close the source")}</a>
          </div>
        </div>
        <div class="paper-pane-refs">${refs.map((ref) => refChip(ref.paper, ref, ref.text, ref.paper.id === paper.id && ref.page === page && (ref.sourceId || "") === (sourceId || ""))).join("")}</div>
        ${readerContent(paper, page, sourceId)}
      </section>`;
}

/** The fixed sections of a concept page by kind (content/AUTHORING.md). */
function plannedSections(concept) {
  const first = concept.kind === "definition" ? tr("定义", "Definition")
    : ["background", "method", "example", "idea"].includes(concept.kind) ? tr("内容", "Content") : tr("陈述", "Statement");
  const examples = ["result", "method"].includes(concept.kind) ? tr("证据与范围", "Evidence and scope") : tr("例子", "Examples");
  return [
    { title: first, hint: tr("精确的定义或陈述，量词与假设写全；每条关于这份开发的说法带状态标签。", "The precise definition or statement, with all quantifiers and hypotheses; every claim about the development carries a status label.") },
    { title: tr("直观理解", "Intuition"), hint: tr("为什么这样定义、它在“看”什么。", "Why it is defined this way and what it “sees”.") },
    { title: examples, hint: tr("至少一个能手算的小例子。", "At least one small example that can be worked by hand.") },
    { title: tr("在本问题中的作用", "Role in this problem"), hint: tr("它在论证链条中被谁使用、解决什么障碍。", "Who uses it in the chain of the argument, and which obstacle it removes.") },
    { title: tr("常见误区", "Common pitfalls"), hint: tr("可选：容易混淆之处。", "Optional: what is easily confused.") },
    { title: tr("出处", "Sources"), hint: "", sources: true },
    // Filled from content/lean-concepts.yaml when the concept has an entry there.
    ...(formalizationConceptLean.has(concept.id) ? [] : [{ title: tr("Lean 里怎么表达", "In Lean"), hint: tr("对应的 Mathlib 定义或开发中的声明（content/lean-concepts.yaml）。", "The corresponding Mathlib definitions or declarations of the development (content/lean-concepts.yaml).") }]),
  ];
}

/** The outline page of a concept without a written page: the reserved space, from the registry. */
function outlineHTML(concept) {
  const sections = plannedSections(concept);
  const placeholder = `<p class="stub-placeholder">${tr("待写", "To be written")}</p>`;
  const code = concept.code?.length ? `<h3>${tr("代码位置", "Code anchors")}</h3><ul class="code-anchors">${concept.code.map(path => `<li><a href="${codeGraphHref(path)}"><code>${escapeHTML(path)}</code></a></li>`).join("")}</ul>` : "";
  return `
    <div class="stub-box">
      <p><strong>${tr("这一页还没有正文。", "This page has no text yet.")}</strong> ${tr("下面是为它预留的小节；标题、层级、类型、状态、依赖与出处来自概念登记。", "Below are the sections reserved for it; the title, layer, kind, status, dependencies and sources come from the concept registry.")} <a href="#/statuses">${tr("提纲页的读法", "About outline pages")}</a></p>
      ${concept.plan ? `<p class="stub-plan"><span class="stub-plan-label">${tr("计划", "Plan")}</span>${renderMathText(concept.plan)}</p>` : ""}
    </div>
    ${sections.map((section, index) => `
      <h2 id="sec-${index + 1}">${renderMathText(section.title)}</h2>
      ${section.sources
        ? `<ul class="sources">${sourceItems(concept).map(item => `<li>${item}</li>`).join("")}</ul>${code}`
        : `${index === 0 ? `<p class="lead-inline">${summaryHTML(concept)} ${statusBadge(concept)}</p>` : ""}${placeholder}${section.hint ? `<p class="stub-hint">${escapeHTML(section.hint)}</p>` : ""}`}`).join("")}`;
}

function viewConcept(id, params = new URLSearchParams()) {
  const aliasTarget = conceptAliases.get(id);
  if (!byId.has(id) && typeof aliasTarget === "string" && aliasTarget.startsWith("#/")) {
    navigate(aliasTarget, true);  // a merged id whose content lives in a guide
    return;
  }
  if (!byId.has(id) && byId.has(conceptAliases.get(id))) {
    const rest = params.toString();
    navigate(`#/c/${conceptAliases.get(id)}${rest ? `?${rest}` : ""}`, true);
    return;
  }
  const concept = byId.get(id);
  if (!concept) {
    app.innerHTML = `<div class="page narrow"><h1>${tr("未找到概念", "Concept not found")}</h1><p>${tr(`没有 id 为 <code>${escapeHTML(id)}</code> 的概念。`, `There is no concept with id <code>${escapeHTML(id)}</code>. `)}<a href="#/list">${tr("回到目录", "Back to the concepts")}</a></p></div>`;
    return;
  }
  const written = concept.written;
  const { html, headings: bodyHeadings } = written ? rendered(concept) : { html: outlineHTML(concept), headings: plannedSections(concept).map((section, index) => ({ id: `sec-${index + 1}`, text: section.title })) };
  const headings = bodyHeadings;
  const page = pageOfConcept(id);
  const closure = sortIds(ancestors(id));
  const downstream = descendants(id);
  const closureHTML = closure.length
    ? groupByLayer(closure).map(({ layer, items }) => `
          <div class="closure-group">
            <div class="closure-layer" style="--c:${layerColor(layer.id)}">${escapeHTML(layer.title)}</div>
            <div class="chips">${items.map((item) => conceptLink(item)).join("")}</div>
          </div>`).join("")
    : `<p class="muted-text">${tr("无前置依赖。", "No prerequisites.")}</p>`;
  const requested = paperById.get(params.get("paper") ?? "");
  const openPaper = requested?.file ? requested : null;
  const openPage = Number(params.get("p")) || null;

  const main = `
      <article class="article${written ? "" : " outline-page"}">
        ${page ? crumbsHTML(page) : `<div class="crumbs"><a href="#/">${tr("总览", "Home")}</a></div>`}
        <header class="concept-head" style="--c:${layerColor(concept.layer)}">
          <h1>${page ? pageHeading(page) : renderMathText(concept.title)}</h1>
          <div class="concept-en">${renderMathText(concept.alt)} <code>${concept.id}</code></div>
          <div class="badges">${layerPartBadges(concept)}${kindBadge(concept.kind)}${headerStatus(concept)}${stubBadge(concept)}<a class="badge link-badge" href="#/graph?focus=${id}">${tr("依赖图 →", "Dependency graph →")}</a></div>
          <p class="lead">${summaryHTML(concept)}</p>
          ${concept.translated ? "" : '<p class="untranslated">This page has not been translated into English yet; the text below is the Chinese original.</p>'}
        </header>
        <div class="prose">${html}</div>
        ${conceptLeanSlot(id)}
        ${page ? pagerHTML(page) : ""}
      </article>`;
  const aside = openPaper ? paperPane(concept, openPaper, openPage, params.get("source")) : `<aside class="aside book-right" data-concept-aside="${id}">
        ${headings.length ? `<section class="panel">
          <h4>${written ? tr("本页提纲", "On this page") : tr("预留的小节", "Reserved sections")}</h4>
          <ol class="toc">${headings.map((h) => `<li><button data-scroll="${h.id}">${escapeHTML(h.text)}</button></li>`).join("")}</ol>
        </section>` : ""}
        ${formalizationPanel(id)}
        ${computationsPanel(id)}
        <section class="panel">
          <h4>${tr("用到的节", "Uses")} <small>${concept.deps.length}</small></h4>
          ${concept.deps.length ? sectionLinks(concept.deps) : `<p class="muted-text">${tr("无", "None")}</p>`}
        </section>
        <section class="panel">
          <h4>${tr("被用到的节", "Used by")} <small>${concept.dependents.length}</small></h4>
          ${concept.dependents.length ? sectionLinks(concept.dependents) : `<p class="muted-text">${tr("无", "None")}</p>`}
          ${downstream.size > concept.dependents.length ? `<p class="muted-text">${tr(`间接影响 ${downstream.size} 个概念。`, `Indirectly affects ${downstream.size} concepts.`)}</p>` : ""}
        </section>
        <section class="panel">
          <h4>${tr("出处", "Sources")} <small>${tr("有本地文件的在右侧打开，否则打开章节索引", "local files open on the right, others open the section index")}</small></h4>
          <ul class="sources">${sourceItems(concept).map((item) => `<li>${item}</li>`).join("")}</ul>
          ${concept.code?.length ? `<h4>${tr("代码位置", "Code anchors")}</h4><ul class="sources">${concept.code.map(path => `<li><a href="${codeGraphHref(path)}"><code>${escapeHTML(path)}</code></a></li>`).join("")}</ul>` : ""}
        </section>
        <section class="panel">
          <details>
            <summary><h4>${tr("完整前置依赖", "All prerequisites")} <small>${closure.length}</small></h4></summary>
            <p class="muted-text">${tr("传递闭包，按层级与拓扑序排列。", "The transitive closure, ordered by layer and topologically.")}</p>
            ${closureHTML}
          </details>
        </section>
      </aside>`;
  app.innerHTML = page
    ? bookFrame(page, main, aside, { withPaper: Boolean(openPaper) })
    : `<div class="page concept-layout${openPaper ? " with-paper" : ""}">${main}${aside}</div>`;
  fillConceptLean(id, app, app.querySelector(".aside .toc"));
  revealBookToc();
}

/**
 * `[[id]]` links in the text of a page open the concept in the right column, without leaving the
 * page; "完整页面" opens its page and "←" goes back. Peeks opened from a peek stay in the panel.
 */
let peekTrail = [];
function openPeek(id, aside) {
  const concept = byId.get(id);
  if (!concept || !aside) return false;
  if (!aside.dataset.peekSaved) { aside.dataset.peekSaved = "1"; aside._saved = aside.innerHTML; }
  if (peekTrail.at(-1) !== id) peekTrail.push(id);
  const previous = peekTrail.length > 1 ? byId.get(peekTrail.at(-2)) : null;
  const body = concept.written ? rendered(concept).html : `<p class="muted-text">${tr("这一页还没有正文（提纲页）。", "This page has no text yet (outline page).")}</p>${concept.plan ? `<p class="stub-plan">${renderMathText(concept.plan)}</p>` : ""}`;
  aside.innerHTML = `
    <section class="panel peek">
      <div class="reader-concept-bar">
        <button type="button" class="button-link" data-peek-back>${previous ? `← ${renderMathText(previous.title)}` : tr("← 返回", "← Back")}</button>
        <a class="button-link" href="#/c/${concept.id}">${tr("完整页面 →", "Full page →")}</a>
      </div>
      <header class="concept-head" style="--c:${layerColor(concept.layer)}">
        <h2 class="reader-concept-title">${renderMathText(concept.title)}</h2>
        <div class="concept-en">${renderMathText(concept.alt)} <code>${concept.id}</code></div>
        <div class="badges">${kindBadge(concept.kind)}${statusBadge(concept)}${stubBadge(concept)}</div>
        <p class="lead">${summaryHTML(concept)}</p>
      </header>
      <div class="prose">${body}</div>
      ${conceptLeanSlot(concept.id)}
    </section>`;
  fillConceptLean(concept.id, aside);
  aside.scrollTop = 0;
  return true;
}
function closePeek(aside) {
  peekTrail.pop();
  if (peekTrail.length) { const id = peekTrail.pop(); openPeek(id, aside); return; }
  if (aside?._saved !== undefined) { aside.innerHTML = aside._saved; delete aside.dataset.peekSaved; delete aside._saved; }
}

// What the main page shows about the formalization module, embedded by the build when the module
// is part of the site (see vite.config.js): the index "concept id → formalization items" and the
// items for the search.
const formalization = (() => {
  try { return JSON.parse(document.querySelector("#site-formalization")?.textContent ?? "{}"); }
  catch { return {}; }
})();
/** Turns every `<key>` with a sibling `<key>_en` into a getter that follows the language. */
function localizeEmbedded(value) {
  if (Array.isArray(value)) { value.forEach(localizeEmbedded); return value; }
  if (!value || typeof value !== "object") return value;
  for (const key of Object.keys(value)) {
    if (key.endsWith("_en")) continue;
    const english = value[`${key}_en`];
    if (typeof value[key] === "string" && english) {
      const chinese = value[key];
      Object.defineProperty(value, `${key}_zh`, { value: chinese, enumerable: false });
      Object.defineProperty(value, key, { get: () => (lang === "en" ? english : chinese), enumerable: true, configurable: true });
    } else localizeEmbedded(value[key]);
  }
  return value;
}
localizeEmbedded(formalization);
const formalizationConcepts = formalization.concepts ?? {};
const formalizationItems = formalization.items ?? [];
// Concepts whose page has the section "Lean 里怎么表达" (content/lean-concepts.yaml).
const formalizationConceptLean = new Set(formalization.conceptLean ?? []);

/** The state of every declaration of the registry, by name without the namespace. */
const leanDeclarations = new Map();
for (const item of formalizationItems) for (const entry of item.lean ?? []) {
  const state = item.kind === "definition" ? "definition"
    : (item.certified ?? []).includes(entry.name) ? "certified"
    : item.status === "third-party" ? "third-party"
    : item.status === "stated" ? "stated"
    : item.status === "proved" ? "proved" : "not-formalized";
  if (!leanDeclarations.has(shortName(entry.name))) leanDeclarations.set(shortName(entry.name), { state, item, file: entry.file });
}
const DECLARATION_STATE = {
  get certified() { return tr("本书 comparator 认证", "certified by our comparator check"); },
  get "third-party"() { return tr("第三方核验，本书未复现", "third-party checked, not reproduced"); },
  get stated() { return tr("只有陈述（未证）", "stated only, not proved"); },
  get proved() { return tr("已证明（不是单独的认证目标）", "proved (not a comparator target of its own)"); },
  get definition() { return tr("定义（代码审查）", "definition (code review)"); },
  get "not-formalized"() { return tr("未形式化", "not formalized"); },
};

/** The mark {{lean:<name>}} of the prose: the current state of that declaration, linked to its item. */
function leanBadge(name) {
  const known = leanDeclarations.get(name);
  if (!known) return loadFormalization ? `<span class="mini-state status-p-not-formalized">${escapeHTML(tr("不在清单里", "not in the registry"))}</span>` : "";
  const label = escapeHTML(DECLARATION_STATE[known.state]);
  return loadFormalization
    ? `<a class="mini-state status-p-${known.state}" href="#/lean/item/${known.item.id}" title="${escapeHTML(plainTitle(known.item.title))}">${label}</a>`
    : `<span class="mini-state status-p-${known.state}">${label}</span>`;
}

/** Placeholder for the section "Lean 里怎么表达" of a concept, filled by fillConceptLean. */
function conceptLeanSlot(id) {
  return loadFormalization && formalizationConceptLean.has(id) ? '<div data-concept-lean></div>' : "";
}

/** Fills the placeholder in `root` with the section, from the formalization module (loaded on demand). */
function fillConceptLean(id, root, toc = null) {
  const slot = root?.querySelector("[data-concept-lean]");
  if (!slot) return;
  loadFormalization()
    .then(module => module.conceptLeanHTML(id, { resolve }))
    .then(html => {
      if (!slot.isConnected) return;
      if (!html) { slot.remove(); return; }
      slot.outerHTML = html;
      toc?.insertAdjacentHTML("beforeend", `<li><button data-scroll="lean-section">${tr("Lean 里怎么表达", "In Lean")}</button></li>`);
    })
    .catch(() => slot.remove());
}

/** How the site states the status of a formalization item outside the formalization pages. */
function leanState(item) {
  if (item.kind === "definition") return tr("定义（代码审查）", "definition (code review)");
  if (item.certified === true || item.certified?.length) return tr("本书 comparator 认证", "certified by our comparator check");
  if (item.status === "third-party") return tr("第三方核验，本书未复现", "third-party checked, not reproduced");
  if (item.status === "stated") return tr("只有陈述（未证）", "stated only, not proved");
  if (item.status === "proved") return tr("已证明", "proved");
  return tr("未形式化", "not formalized");
}

/** The class of that state among the `status-p-*` colours (src/styles.css). */
function leanStateClass(item) {
  if (item.kind === "definition") return "definition";
  if (item.certified === true || item.certified?.length) return "certified";
  if (item.status === "third-party") return "third-party";
  if (item.status === "stated") return "stated";
  if (item.status === "proved") return "proved";
  return "not-formalized";
}

function leanStateBadge(item) {
  return `<span class="mini-state status-p-${leanStateClass(item)}">${escapeHTML(leanState(item))}</span>`;
}

function formalizationPanel(conceptId) {
  const items = formalizationConcepts[conceptId] ?? [];
  if (!items.length) return "";
  return `
        <section class="panel">
          <h4>${tr("Lean 形式化", "Lean formalization")} <small>${items.length}</small> <a class="how-to-read" href="#/lean-reading">${tr("怎么读？", "How to read this")}</a></h4>
          <ul class="exp-mini">${items.map((item) => `<li><a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a> ${leanStateBadge(item)}</li>`).join("")}</ul>
        </section>`;
}

/** A formalization item as a search result. */
function leanCard(item) {
  const summary = renderMathText((item.summary ?? "").replace(/\[([^\]]+)\]\(#\/item\/[a-z0-9-]+\)/g, "$1")).replace(/`([^`\n]+)`/g, "<code>$1</code>");
  return `
    <a class="card concept-card" href="#/lean/item/${item.id}" style="--c:#2563eb">
      <div class="card-head"><strong>${renderMathText(item.title)}</strong></div>
      <div class="card-en">${renderMathText(item.paper ?? "")}</div>
      <p>${summary}</p>
      <div class="badges"><span class="badge kind">Lean</span>${leanStateBadge(item)}</div>
    </a>`;
}

/* ---------------------------------------------------------------- papers */

const GROUP_TITLE = {
  get claim() { return tr("声称的证明本身", "The claim itself"); },
  get verification() { return tr("核验记录与工具", "Verification records and tools"); },
  get discussion() { return tr("社区讨论", "Community discussion"); },
  get news() { return tr("新闻与评论", "News and commentary"); },
  get guides() { return tr("重构与导读", "Reconstructions and guides"); },
  get classical() { return tr("经典文献", "Classical literature"); },
  get other() { return tr("其他尝试", "Other attempts"); },
};
const GROUP_NOTE = {
  get guides() { return tr("目前没有经人审阅的完整自然语言证明。下面的文本都由 AI 大量参与写成，都没有经过外部审阅；主线论文之外的每一份只覆盖论证的一部分，“覆盖”一栏写明是哪一部分。", "There is as yet no human-reviewed complete natural-language proof. The texts below were all written with heavy AI involvement and none has been reviewed externally; apart from the main-line paper, each covers only part of the argument, as its “covers” line says."); },
  get other() { return tr("这些不是这份开发的导读：另一份独立的证明尝试、另起炉灶的工作稿，以及公告提到但没有发布的文本。", "These are not guides to this development: a separate, independent attempt at a proof, an unrelated working paper, and the text mentioned in the announcement but never released."); },
};
const TYPE_LABEL = {
  announcement: ["公告", "announcement"], archive: ["源码归档", "source archive"], paper: ["文稿", "manuscript"],
  repository: ["仓库", "repository"], record: ["核验记录", "verification record"], tool: ["数据与工具", "data and tools"],
  "zulip-thread": ["Zulip 帖", "Zulip thread"], "zulip-message": ["Zulip 消息", "Zulip message"], blog: ["博客", "blog"],
  news: ["新闻", "news"], forum: ["论坛", "forum"], social: ["社交媒体", "social media"], page: ["网页", "web page"],
  software: ["软件", "software"], book: ["专著", "book"], article: ["论文", "article"],
};
const typeLabel = paper => (TYPE_LABEL[paper.type] ? tr(...TYPE_LABEL[paper.type]) : "");
const licenseLabel = paper => (!paper.license ? "" : paper.license === "none" ? tr("未声明许可，只链接", "no licence stated, linked only") : paper.license);

function paperRoleBadges(paper) {
  return [
    paper.mainline ? `<span class="badge kind">${tr("主线论文", "Main-line paper")}</span>` : "",
    paper.guide ? `<span class="badge kind guide-badge" title="${escapeHTML(paper.noteText)}">${tr("导读，不是主线论文", "Guide, not the main-line paper")}</span>` : "",
    paper.group === "other" ? `<span class="badge kind guide-badge">${tr("不是这份开发的导读", "Not a guide to this development")}</span>` : "",
    paper.file && paper.license ? `<span class="badge kind">${tr("本站托管", "Hosted here")} · ${escapeHTML(paper.license)}</span>` : "",
  ].join("");
}

/** The licence, source, commit and hash of a document, for the reader of a hosted copy. */
function paperLicenseHTML(paper) {
  if (!paper.license) return "";
  if (!paper.file) return `<p class="muted-text f-source">${tr("许可：", "Licence: ")}${paper.license_url ? `<a href="${escapeHTML(paper.license_url)}" target="_blank" rel="noopener">${escapeHTML(licenseLabel(paper))}</a>` : escapeHTML(licenseLabel(paper))}</p>`;
  return `
      <dl class="paper-license">
        <dt>${tr("署名", "Attribution")}</dt><dd>${escapeHTML(paper.attribution ?? paper.authors)}</dd>
        <dt>${tr("许可", "Licence")}</dt><dd>${paper.license_url ? `<a href="${escapeHTML(paper.license_url)}" target="_blank" rel="noopener">${escapeHTML(paper.license)}</a>` : escapeHTML(paper.license)}</dd>
        <dt>${tr("原处", "Source")}</dt><dd><a href="${escapeHTML(paper.url)}" target="_blank" rel="noopener">${escapeHTML(paper.url)}</a></dd>
        ${paper.pdf_url ? `<dt>PDF</dt><dd><a href="${escapeHTML(paper.pdf_url)}" target="_blank" rel="noopener">${tr("原处的 PDF", "The PDF at its source")} ↗</a></dd>` : ""}
        ${paper.commit ? `<dt>${tr("提交", "Commit")}</dt><dd><code>${escapeHTML(paper.commit)}</code></dd>` : ""}
        <dt>SHA-256</dt><dd><code>${escapeHTML(paper.sha256 ?? "")}</code>${paper.bytes ? ` · ${paper.bytes.toLocaleString(lang === "en" ? "en-US" : "zh-CN")} B` : ""}</dd>
        ${paper.changesText ? `<dt>${tr("改动", "Changes")}</dt><dd>${escapeHTML(paper.changesText)}</dd>` : ""}
      </dl>`;
}

/* ---------------------------------------------------------------- computations */

/** The computations about a concept, on its page (none: nothing). */
function computationsPanel(conceptId) {
  const list = computationsByConcept.get(conceptId) ?? [];
  if (!list.length) return "";
  return `
        <section class="panel">
          <h4>${tr("计算（不是证明）", "Computations (not proofs)")} <small>${list.length}</small></h4>
          <ul class="exp-mini">${list.map((entry) => `<li><a href="#/computations?at=${entry.id}">${renderMathText(entry.title)}</a></li>`).join("")}</ul>
        </section>`;
}

/** #/computations: every computation as a card (`#comp-<id>`), grouped by the part of the book. */
function viewComputations(params) {
  const highlight = params.get("at");
  const field = (label, html) => `<dt>${label}</dt><dd>${html}</dd>`;
  const card = (entry) => `
        <article class="comp-card${entry.id === highlight ? " comp-hit" : ""}" id="comp-${entry.id}">
          <header>
            <h3><span class="badge status status-computed">${tr("计算", "Computation")}</span> ${renderMathText(entry.title)}</h3>
            ${entry.concepts.length ? `<div class="chips">${sortIds(entry.concepts).filter((id) => byId.has(id)).map((id) => conceptLink(byId.get(id))).join("")}</div>` : ""}
          </header>
          ${entry.figure ? `<figure class="comp-figure"><img src="${escapeHTML(entry.figure)}" alt="${escapeHTML(plainMath(entry.title))}" loading="lazy" /><figcaption>${inlineMath(entry.figure_caption ?? "")}</figcaption></figure>` : ""}
          <dl>
            ${field(tr("核对什么", "What it checks"), inlineMath(entry.claim))}
            ${field(tr("验证了多少", "How far"), inlineMath(entry.scale))}
            ${field(tr("怎么验证的", "How"), inlineMath(entry.method))}
            ${field(tr("结果", "Result"), inlineMath(entry.result))}
            ${field(tr("说明什么", "What it shows"), inlineMath(entry.meaning))}
            ${field(tr("脚本", "Script"), `<code>${escapeHTML(entry.script)}</code>${entry.output ? ` <span class="muted-text">${tr("输出：", "output: ")}<code>${escapeHTML(entry.output)}</code></span>` : ""}`)}
            ${entry.sources.length ? field(tr("出处", "Sources"), entry.sources.map((id) => paperById.has(id) ? `<a href="#/paper/${id}">${escapeHTML(paperById.get(id).titleText)}</a>` : escapeHTML(id)).join("；")) : ""}
          </dl>
        </article>`;
  const groups = bookParts.map((part) => ({ part, items: computations.filter((entry) => entry.part === part.id) })).filter((group) => group.items.length);
  app.innerHTML = `
    <div class="page">
      <div class="page-head">
        <h1>${tr("计算", "Computations")}</h1>
        <p class="section-note">${tr(
          `${computations.length} 项计算：在小情形上把书中的数学算出来，看定义、公式和界的大小是否如书中所说。每一项都写明验证了多少、怎么验证的、结果和说明什么。它们是计算，不是证明，也不是对这份 Lean 开发的核验；浮点计算不是区间算术，“验证了多少”之外的情形不能据此下任何结论。脚本都在本仓库的 <code>scripts/computations/</code>，输出在 <code>scripts/computations/out/</code>。`,
          `${computations.length} computations: the mathematics of the book computed on small cases, to see whether the definitions, formulas and sizes of the bounds are as the book says. Each one says how far it goes, how it was done, its result and what it shows. They are computations, not proofs, and not checks of this Lean development; floating-point computations are not interval arithmetic, and nothing follows for the cases beyond “how far”. The scripts are in <code>scripts/computations/</code> of this repository, their output in <code>scripts/computations/out/</code>.`)}</p>
      </div>
      ${groups.map((group) => `
      <section class="result-group comp-list" id="comp-part-${group.part.id}">
        <h2 class="group-title">${escapeHTML(group.part.title)} <small>${group.items.length}</small></h2>
        ${group.items.map(card).join("")}
      </section>`).join("")}
    </div>`;
  // render() scrolls to the top after the view; the highlighted card is scrolled to afterwards.
  if (highlight) setTimeout(() => app.querySelector(`#comp-${CSS.escape(highlight)}`)?.scrollIntoView({ block: "start" }), 0);
}

function viewPapers() {
  const row = (paper) => {
    const cited = citations.get(paper.id).length;
    const external = paper.url ? `<a href="${escapeHTML(paper.url)}" target="_blank" rel="noopener">${tr("原处", "Source")} ↗</a>` : "";
    return `
      <tr>
        <td class="col-title"><a href="#/paper/${paper.id}">${paperCite(paper)}</a> ${paperRoleBadges(paper)}</td>
        <td><div class="paper-title">${escapeHTML(paper.titleText)}</div><div class="card-en">${escapeHTML(paper.authors)} · ${escapeHTML(paper.dateText || paper.venueText)}${typeLabel(paper) ? ` · ${escapeHTML(typeLabel(paper))}` : ""}${licenseLabel(paper) ? ` · ${escapeHTML(licenseLabel(paper))}` : ""}</div>${paper.coversText ? `<div class="paper-note"><strong>${tr("覆盖：", "Covers: ")}</strong>${escapeHTML(paper.coversText)}</div>` : ""}${paper.noteText ? `<div class="paper-note">${escapeHTML(paper.noteText)}</div>` : ""}</td>
        <td class="col-num">${paper.pages ? tr(`${paper.pages} 页`, `${paper.pages} pp.`) : "—"}</td>
        <td class="col-num">${cited ? `<a href="#/paper/${paper.id}">${tr(`${cited} 个概念`, `${cited} concepts`)}</a>` : "—"}</td>
        <td class="col-actions">${paper.file ? `<a href="#/paper/${paper.id}">${tr("阅读", "Read")}</a><a href="${paperFileUrl(paper)}" target="_blank" rel="noopener">${paperFormat(paper)}</a>` : `<a href="#/paper/${paper.id}">${tr("索引", "Index")}</a>`}${external}</td>
      </tr>`;
  };
  const table = (items) => `
    <table class="result-table paper-table">
      <thead><tr><th>${tr("文献", "Reference")}</th><th>${tr("题目", "Title")}</th><th>${tr("页数", "Pages")}</th><th>${tr("被引用", "Cited by")}</th><th></th></tr></thead>
      <tbody>${items.map(row).join("")}</tbody>
    </table>`;
  const mainline = mainlineId ? paperById.get(mainlineId) : null;
  app.innerHTML = `
    <div class="page">
      <div class="page-head">
        <h1>${tr("文献", "Papers")}</h1>
        <p class="section-note">${tr(`本书引用的全部 ${papers.length} 份来源：公告与源码、核验记录、讨论、新闻、重构与导读、其他尝试与经典文献。只有许可允许的文件才托管在本书（署名、许可、原处、提交与哈希写在它的阅读页上）；其余只给书目信息与原处链接。每份文献都有按章节排列的索引：哪些概念引用了哪一节。`, `All ${papers.length} sources cited on this site: the announcement and the source, verification records, discussions, news, reconstructions and guides, other attempts and classical literature. Only files whose licence allows it are hosted here (attribution, licence, source, commit and hash on its reader page); the others get the bibliographic entry and a link to the source. Every document has an index by section: which concepts cite which section.`)}</p>
        <p class="section-note">${mainline ? tr(`主线论文：<a href="#/paper/${mainline.id}">${escapeHTML(mainline.titleText)}</a>（${escapeHTML(mainline.authors.split(";")[0])}）。它由 AI 起草，未经审阅，七个内部包未读完；不是经人审阅的完整证明。`, `Main-line paper: <a href="#/paper/${mainline.id}">${escapeHTML(mainline.titleText)}</a> (${escapeHTML(mainline.authors.split(";")[0])}). It was drafted by AI, has not been reviewed, and seven internal packages are not yet read; it is not a human-reviewed complete proof.`) : tr("主线论文还没有设定。", "No main-line paper is set yet.")}</p>
      </div>
      ${PAPER_GROUPS.map(group => {
        const items = papers.filter(paper => paper.group === group);
        return `
      <section class="result-group" id="papers-${group}">
        <h2 class="group-title">${escapeHTML(GROUP_TITLE[group])} <small>${items.length}</small></h2>
        ${GROUP_NOTE[group] ? `<p class="section-note">${escapeHTML(GROUP_NOTE[group])}</p>` : ""}
        ${items.length ? table(items) : `<p class="muted-text">${tr("目前没有登记的文献。", "Nothing registered yet.")}</p>`}
      </section>`;
      }).join("")}
    </div>`;
}

/** The index of a document by section (concepts citing each section, and code), with or without a file. */
function sectionIndexHTML(paper, highlight) {
  const rows = sectionIndex(paper);
  if (!rows.length) return `<p class="muted-text">${tr("还没有概念引用这份文献的具体章节。", "No concept cites a specific section of this document yet.")}</p>`;
  return `<ol class="section-index">${rows.map(row => `
    <li id="at-${escapeHTML(row.key.replace(/\s+/g, "-"))}" class="${row.key === highlight ? "index-hit" : ""}">
      <div class="index-head"><span class="index-key">${escapeHTML(indexKeyLabel(row.key))}</span>${row.title ? `<span class="index-title">${escapeHTML(row.title)}</span>` : ""}${row.page ? (paper.file ? refChip(paper, { page: row.page }, tr("翻到", "Go to")) : `<span class="page-tag">p.${row.page}</span>`) : ""}</div>
      ${row.concepts.length ? `<div class="chips">${row.concepts.map(conceptLink).join("")}</div>` : ""}
      ${row.lean?.length ? `<div class="index-lean"><span class="muted-text">${tr("文中给出的 Lean 名：", "Lean names given in the text: ")}</span>${row.lean.map(name => `<code>${escapeHTML(name)}</code>`).join(" ")}</div>` : ""}
      ${row.code.length ? `<ul class="code-anchors">${row.code.map(path => `<li><a href="${codeGraphHref(path)}"><code>${escapeHTML(path)}</code></a></li>`).join("")}</ul>` : ""}
    </li>`).join("")}</ol>`;
}

function viewPaper(id, params) {
  const paper = paperById.get(id);
  if (!paper) {
    app.innerHTML = `<div class="page narrow"><h1>${tr("未找到文献", "Paper not found")}</h1><p>${tr(`没有 id 为 <code>${escapeHTML(id)}</code> 的文献。`, `There is no paper with id <code>${escapeHTML(id)}</code>. `)}<a href="#/papers">${tr("回到文献列表", "Back to the papers")}</a></p></div>`;
    return;
  }
  const at = params.get("at");
  const page = Number(params.get("p")) || (at && paper.labels[at]) || null;
  const cited = citations.get(paper.id);
  const external = paper.url ? `<a class="button-link" href="${escapeHTML(paper.url)}" target="_blank" rel="noopener">${tr("原处", "Source")} ↗</a>` : "";
  const aside = `
    <aside class="reader-side" data-paper="${paper.id}">
      <div class="crumbs"><a href="#/papers">${tr("文献", "Papers")}</a> › ${paperCite(paper)}</div>
      <h1 class="reader-title">${escapeHTML(paper.titleText)}</h1>
      <p class="muted-text">${escapeHTML(paper.authors)} · ${escapeHTML(paper.venueText ?? paper.venue)}</p>
      ${paperRoleBadges(paper) ? `<div class="badges">${paperRoleBadges(paper)}</div>` : ""}
      ${paper.coversText ? `<p class="paper-note"><strong>${tr("覆盖：", "Covers: ")}</strong>${escapeHTML(paper.coversText)}</p>` : ""}
      ${paper.noteText ? `<p class="paper-note">${escapeHTML(paper.noteText)}</p>` : ""}
      ${paper.file && paper.license ? paperLicenseHTML(paper) : `${paperLicenseHTML(paper)}${paper.sha256 ? `<p class="muted-text f-source">SHA-256 <code>${escapeHTML(paper.sha256)}</code>${paper.bytes ? ` · ${paper.bytes.toLocaleString(lang === "en" ? "en-US" : "zh-CN")} B` : ""}</p>` : ""}`}
      <div class="reader-actions">
        ${paper.file ? `<a class="button-link" data-pane-open href="${paperFileUrl(paper, page)}" target="_blank" rel="noopener">${tr(`新窗口打开 ${paperFormat(paper)}`, `Open ${paperFormat(paper)} in a new window`)}</a>` : ""}
        ${paper.file ? `<a class="button-link" href="${paperDownloadUrl(paper)}" download>${tr(`下载 ${paperFormat(paper)}`, `Download ${paperFormat(paper)}`)}</a>` : ""}
        ${external}
      </div>
      ${paper.file && isPdf(paper) ? '<section class="on-page" data-on-page aria-live="polite"></section>' : ""}
      ${paper.file && Object.keys(paper.labels).length ? `<details class="reader-index"${at ? " open" : ""}><summary>${tr("章节索引", "Index by section")} <small>${sectionIndex(paper).length}</small></summary>${sectionIndexHTML(paper, at)}</details>` : ""}
      <h4>${tr("引用本文的概念", "Concepts citing this document")} <small>${cited.length}</small></h4>
      ${cited.length ? `<ul class="cite-list">${cited.map(({ concept, refs }) => `
            <li>
              <a href="#/c/${concept.id}${paper.file ? `?paper=${paper.id}${refs[0].page ? `&p=${refs[0].page}` : ""}` : ""}" style="--c:${layerColor(concept.layer)}" class="cite-concept">${renderMathText(concept.title)}</a>
              <div class="cite-refs">${refs.map((ref) => (paper.file ? refChip(paper, ref) : `<a class="ref-chip static" href="#/paper/${paper.id}${ref.key ? `?at=${encodeURIComponent(ref.key)}` : ""}">${escapeHTML(refLabel(ref.label ?? ref.text))}</a>`)).join("")}</div>
            </li>`).join("")}</ul>`
        : `<p class="muted-text">${tr("暂无概念引用。", "No concept cites it yet.")}</p>`}
      <div class="reader-concept" data-reader-concept hidden></div>
    </aside>`;
  const index = `
      <section class="reader-main reader-empty reader-index">
        <p class="muted-text">${paper.file ? "" : tr("本书没有这份文献的文件（只托管许可允许的文件）。下面是它按章节排列的索引：每一节被哪些概念引用、对应哪些代码位置。", "This site has no file of this document (only files whose licence allows it are hosted). Below is its index by section: which concepts cite each section and which code anchors belong to it.")}${external ? ` ${tr("原文见右侧的原处链接。", "The original is behind the source link on the right.")}` : ""}</p>
        <h2>${tr("章节索引", "Index by section")}</h2>
        ${sectionIndexHTML(paper, at)}
      </section>`;
  app.innerHTML = paper.file
    ? `<div class="reader"><section class="reader-main">${readerContent(paper, page, params.get("source"))}</section>${aside}</div>`
    : `<div class="reader no-file">${index}${aside}</div>`;
  for (const chip of app.querySelectorAll("[data-pdf-jump]")) chip.classList.toggle("active", !!page && Number(chip.dataset.page) === page);
  readerTrail = [];
  if (byId.has(params.get("c") ?? "")) openReaderConcept(params.get("c"));
  if (at) requestAnimationFrame(() => app.querySelector(`#at-${CSS.escape(at.replace(/\s+/g, "-"))}`)?.scrollIntoView({ block: "center" }));
}

// Concepts opened from the reader's side panel stay in that panel, next to the document.
let readerTrail = [];

function readerConceptHTML(concept, paper, previous) {
  const body = concept.written ? rendered(concept).html : `<p class="muted-text">${tr("这一页还没有正文（提纲页）。", "This page has no text yet (outline page).")}</p>`;
  const refs = (citations.get(paper.id) ?? []).find(entry => entry.concept.id === concept.id)?.refs ?? [];
  const first = refs[0];
  const full = `#/c/${concept.id}${paper.file ? `?paper=${paper.id}${first?.page ? `&p=${first.page}` : ""}` : ""}`;
  return `
    <div class="reader-concept-bar">
      <button type="button" class="button-link" data-reader-back>${previous ? `← ${renderMathText(previous.title)}` : tr("← 返回列表", "← Back to the list")}</button>
      <a class="button-link" data-reader-full href="${full}">${tr("完整页面 →", "Full page →")}</a>
    </div>
    <header class="concept-head" style="--c:${layerColor(concept.layer)}">
      <h2 class="reader-concept-title">${renderMathText(concept.title)}</h2>
      <div class="concept-en">${renderMathText(concept.alt)} <code>${concept.id}</code></div>
      <div class="badges">${layerBadge(concept.layer)}${kindBadge(concept.kind)}${statusBadge(concept)}${stubBadge(concept)}</div>
      <p class="lead">${summaryHTML(concept)}</p>
    </header>
    ${refs.length ? `<section class="reader-concept-refs"><h4>${tr("在本文中", "In this document")}</h4><div class="cite-refs">${refs.map(ref => paper.file ? refChip(paper, ref) : `<span class="ref-chip static">${escapeHTML(refLabel(ref.label ?? ref.text))}</span>`).join("")}</div></section>` : ""}
    <div class="prose">${body}</div>
    ${conceptLeanSlot(concept.id)}`;
}

function setReaderConceptParam(id) {
  const route = parseRoute();
  if (route.name !== "paper") return;
  const params = new URLSearchParams(route.params);
  if (id) params.set("c", id);
  else params.delete("c");
  history.replaceState(null, "", `#/${route.name}/${route.arg}${params.size ? `?${params}` : ""}`);
}

function openReaderConcept(id, push = true) {
  const side = app.querySelector(".reader-side");
  const box = side?.querySelector("[data-reader-concept]");
  const concept = byId.get(id);
  const paper = paperById.get(side?.dataset.paper ?? "");
  if (!box || !concept || !paper) return false;
  if (push && readerTrail.at(-1) !== id) readerTrail.push(id);
  box.innerHTML = readerConceptHTML(concept, paper, readerTrail.length > 1 ? byId.get(readerTrail.at(-2)) : null);
  fillConceptLean(id, box);
  box.hidden = false;
  side.classList.add("showing-concept");
  side.closest(".reader")?.classList.add("wide-side");
  side.scrollTop = 0;
  setReaderConceptParam(id);
  return true;
}

function closeReaderConcept() {
  const side = app.querySelector(".reader-side");
  const box = side?.querySelector("[data-reader-concept]");
  readerTrail = [];
  if (!box) return;
  box.hidden = true;
  box.replaceChildren();
  side.classList.remove("showing-concept");
  side.closest(".reader")?.classList.remove("wide-side");
  setReaderConceptParam(null);
}

function readerBack() {
  readerTrail.pop();
  if (readerTrail.length) openReaderConcept(readerTrail.at(-1), false);
  else closeReaderConcept();
}

/* ---------------------------------------------------------------- the concept graph */

/** The book's structure for the graph model: parts with their chapters and sections. */
const graphParts = bookParts.map(part => ({
  id: part.id,
  chapters: bookChapters.filter(chapter => chapter.part === part).map(chapter => ({ id: chapter.id, sections: chapter.sections })),
}));
let graphModelCache = null;
async function graphModel() {
  const { buildGraphModel } = await import("./graph-model.js");
  graphModelCache ??= buildGraphModel(concepts, graphParts);
  return graphModelCache;
}

async function viewGraph(params) {
  const focus = byId.has(params.get("focus")) ? params.get("focus") : null;
  const k = Math.min(6, Math.max(1, Number(params.get("k")) || 2));
  const direction = ["up", "down"].includes(params.get("dir")) ? params.get("dir") : "both";
  const layout = params.get("layout") === "LR" ? "LR" : "TB";
  const open = new Set((params.get("open") ?? "").split(",").filter(Boolean));
  const chosenStatuses = new Set((params.get("status") ?? "").split(",").filter(id => statuses[id]));
  const chosenKinds = new Set((params.get("kind") ?? "").split(",").filter(id => kinds[id]));
  const onlyWritten = params.get("written") === "yes";
  const keep = concept => (!chosenStatuses.size || chosenStatuses.has(statusOf(concept))) && (!chosenKinds.size || chosenKinds.has(concept.kind)) && (!onlyWritten || concept.written);

  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    navigate(`#/graph${next.size ? `?${next}` : ""}`, true);
  };
  const toggleSet = (set, id) => { const next = new Set(set); if (next.has(id)) next.delete(id); else next.add(id); return [...next].join(","); };
  const chapterById = new Map(bookChapters.map(chapter => [chapter.id, chapter]));
  const partById = new Map(bookParts.map(part => [part.id, part]));
  const conceptOptions = concepts.map(item => `<option value="${escapeHTML(plainMath(item.title))}">${escapeHTML(plainMath(item.alt ?? ""))} · ${item.id}</option>`).join("");
  const findConcept = value => {
    const term = value.trim().toLowerCase();
    if (!term) return null;
    return byId.get(value.trim()) ?? concepts.find(item => plainMath(item.title).toLowerCase() === term || plainMath(item.alt ?? "").toLowerCase() === term) ?? concepts.find(item => item.searchText.includes(term)) ?? null;
  };
  const statusChip = id => `<button type="button" class="chip status-chip${chosenStatuses.has(id) ? " active" : ""}" data-graph-status="${id}" title="${escapeHTML(statusDescription(id))}"><i class="dot status-${id}"></i>${escapeHTML(statuses[id])}</button>`;
  const kindOptions = Object.entries(kinds).map(([key, label]) => `<option value="${key}"${chosenKinds.has(key) ? " selected" : ""}>${escapeHTML(label)}</option>`).join("");
  const segment = (key, value, label, current) => `<button type="button" class="seg${current === value ? " active" : ""}" data-graph-set="${key}" data-value="${value}">${label}</button>`;

  app.innerHTML = `
    <div class="graph-page">
      <div class="graph-toolbar">
        <input type="search" id="graph-search" list="graph-options" value="${escapeHTML(focus ? plainMath(byId.get(focus).title) : "")}" placeholder="${tr("找概念：输入名称，回车聚焦", "Find a concept: type a name, Enter to focus")}" autocomplete="off" />
        <datalist id="graph-options">${conceptOptions}</datalist>
        ${focus ? `
        <div class="segmented" role="group" aria-label="${tr("邻域的方向", "Direction of the neighbourhood")}">
          ${segment("dir", "up", tr("它用到的", "What it uses"), direction)}${segment("dir", "both", tr("两个方向", "Both"), direction)}${segment("dir", "down", tr("用到它的", "What uses it"), direction)}
        </div>
        <label class="graph-k">${tr("步数", "Steps")} <select id="graph-k">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === k ? " selected" : ""}>${n}</option>`).join("")}</select></label>
        <button type="button" class="button" id="graph-unfocus">${tr("回到全书", "Back to the whole book")}</button>` : `
        <button type="button" class="button" id="graph-open-all">${tr("展开全部部", "Open all parts")}</button>
        <button type="button" class="button" id="graph-close-all"${open.size ? "" : " disabled"}>${tr("全部折叠", "Fold everything")}</button>`}
        <button type="button" class="button" id="graph-layout">${layout === "TB" ? tr("纵向 ↕", "Vertical ↕") : tr("横向 ↔", "Horizontal ↔")}</button>
        <div class="zoom-buttons" role="group" aria-label="${tr("缩放", "Zoom")}">
          <button type="button" class="button" data-zoom="out" aria-label="${tr("缩小", "Zoom out")}">−</button>
          <button type="button" class="button" data-zoom="fit">${tr("适应窗口", "Fit")}</button>
          <button type="button" class="button" data-zoom="in" aria-label="${tr("放大", "Zoom in")}">+</button>
        </div>
        <span class="result-count" id="graph-count"></span>
      </div>
      <div class="graph-toolbar graph-toolbar-2">
        <div class="chips graph-statuses">${STATUS_ORDER.filter(id => statuses[id]).map(statusChip).join("")}</div>
        <select id="graph-kind" aria-label="${tr("类型", "Kind")}"><option value="">${tr("全部类型", "All kinds")}</option>${kindOptions}</select>
        <label class="graph-written"><input type="checkbox" id="graph-written"${onlyWritten ? " checked" : ""}> ${tr("只看已写", "Written only")}</label>
      </div>
      <div class="graph-legend">
        <span class="legend-item">${focus
          ? tr(`聚焦：${renderMathText(byId.get(focus).title)} 的 ${k} 步邻域。点击概念看摘要，点击别的概念改为聚焦它。`, `Focus: the ${k}-step neighbourhood of ${renderMathText(byId.get(focus).title)}. Click a concept for its summary, click another to focus on it.`)
          : tr("默认按部折叠：每一部一个节点，边是部与部之间依赖的条数。点击一部展开为各章，点击一章展开为各节；点击方框的标题处收起。箭头由前置指向引用方。", "Folded by part: one node per part, edges count the dependencies between parts. Click a part to open its chapters, a chapter to open its sections; click a box to fold it. Arrows point from a prerequisite to what uses it.")}</span>
        <span class="legend-item"><i class="legend-stub"></i>${tr("虚线框：待展开", "Dashed: to be written")}</span>
      </div>
      <div class="graph-body">
        <div id="graph" class="graph-canvas"><div class="graph-loading">${tr("布局中…", "Laying out…")}</div></div>
        <aside class="graph-info" id="graph-info"></aside>
      </div>
    </div>`;

  let graph = null;
  const info = app.querySelector("#graph-info");
  const conceptChip = id => {
    const concept = byId.get(id);
    return concept ? `<button type="button" class="chip" style="--c:${layerColor(concept.layer)}" data-graph-select="${id}" title="${escapeHTML(plainMath(concept.alt ?? ""))}">${statusDot(concept)}${renderMathText(concept.title)}</button>` : "";
  };
  const help = () => `<div class="graph-help">
        <h3>${tr("怎么用", "How to use")}</h3>
        <ul>
          <li>${tr("点击一部或一章：展开；点击展开后的方框：收起。", "Click a part or a chapter to open it; click an open box to fold it.")}</li>
          <li>${tr("点击概念：看摘要，高亮它的前置（铜色）与下游。", "Click a concept: its summary, with everything upstream (copper) and downstream highlighted.")}</li>
          <li>${tr("“以此聚焦”或在搜索框里回车：只看这个概念的 k 步邻域。", "“Focus on this”, or Enter in the search box: only the k-step neighbourhood of the concept.")}</li>
          <li>${tr("状态、类型与“只看已写”筛选概念；部与章的计数随之改变。", "Status, kind and “written only” filter the concepts; the counts of parts and chapters follow.")}</li>
        </ul>
        ${MAIN_CONCEPT ? `<p><button type="button" class="chip" data-graph-focus="${MAIN_CONCEPT}">${renderMathText(byId.get(MAIN_CONCEPT)?.title ?? "")}</button></p>` : ""}
      </div>`;
  const showConcept = (id) => {
    const concept = byId.get(id);
    if (!concept) { info.innerHTML = help(); return; }
    const lean = formalizationConcepts[concept.id] ?? [];
    const page = pageOfConcept(concept.id);
    info.innerHTML = `
      <h3>${renderMathText(concept.title)}</h3>
      <div class="card-en">${escapeHTML(concept.alt ?? "")} <code>${concept.id}</code></div>
      <div class="badges">${layerBadge(concept.layer)}${kindBadge(concept.kind)}${statusBadge(concept)}${stubBadge(concept)}</div>
      ${page ? `<p class="muted-text">${escapeHTML(page.chapter.part.title)} › ${escapeHTML(page.chapter.title)}</p>` : ""}
      <p>${summaryHTML(concept)}</p>
      <div class="actions">
        <a class="button primary" href="#/c/${concept.id}">${tr("概念页", "Concept page")}</a>
        ${focus === concept.id ? "" : `<button type="button" class="button" data-graph-focus="${concept.id}">${tr("以此聚焦", "Focus on this")}</button>`}
      </div>
      <h4>${tr("直接前置", "Uses directly")} <small>${concept.deps.length}</small></h4>
      <div class="chips">${concept.deps.map(conceptChip).join("") || `<span class="muted-text">${tr("无", "None")}</span>`}</div>
      <h4>${tr("直接被使用", "Used directly by")} <small>${concept.dependents.length}</small></h4>
      <div class="chips">${concept.dependents.map(conceptChip).join("") || `<span class="muted-text">${tr("无", "None")}</span>`}</div>
      <p class="muted-text">${tr(`全部前置 ${ancestors(concept.id).size} 个 · 全部下游 ${descendants(concept.id).size} 个`, `${ancestors(concept.id).size} prerequisites in all · ${descendants(concept.id).size} dependents in all`)}</p>
      ${lean.length ? `<h4>${tr("Lean 形式化", "Lean formalization")} <small>${lean.length}</small></h4><ul class="exp-mini">${lean.map(item => `<li><a href="#/lean/item/${item.id}">${renderMathText(item.title)}</a> ${leanStateBadge(item)}</li>`).join("")}</ul>` : ""}`;
  };
  const showGroup = (node) => {
    const members = node.members.map(id => byId.get(id)).filter(Boolean);
    const isPart = node.type === "part" || node.type === "part-box";
    const title = isPart ? partById.get(node.id)?.title ?? tr("未编入书中的概念", "Concepts not in the book") : chapterById.get(node.id)?.title ?? node.id;
    const counts = STATUS_ORDER.map(status => [status, members.filter(concept => statusOf(concept) === status).length]).filter(([, n]) => n);
    const href = isPart ? pageOfPart(node.id)?.href : chapterById.get(node.id)?.href;
    info.innerHTML = `
      <h3>${renderMathText(title)}</h3>
      <p class="muted-text">${tr(`${members.length} 个概念，已写 ${members.filter(c => c.written).length} 个`, `${members.length} concepts, ${members.filter(c => c.written).length} written`)}</p>
      <div class="chips">${counts.map(([status, n]) => `<span class="badge status status-${status}">${escapeHTML(statuses[status])} ${n}</span>`).join("")}</div>
      <div class="actions">${href ? `<a class="button" href="${href}">${tr("在正文中打开", "Open in the book")}</a>` : ""}</div>
      <h4>${tr("其中的概念", "Its concepts")}</h4>
      <div class="chips">${members.slice(0, 60).map(concept => conceptChip(concept.id)).join("")}${members.length > 60 ? `<span class="muted-text">… ${members.length - 60}</span>` : ""}</div>`;
  };
  if (focus) showConcept(focus); else info.innerHTML = help();

  // Toolbar.
  const searchBox = app.querySelector("#graph-search");
  searchBox.addEventListener("input", () => {
    const term = searchBox.value.trim().toLowerCase();
    graph?.mark(term ? concepts.filter(concept => concept.searchText.includes(term)).map(concept => concept.id) : []);
  });
  const focusOn = id => updateParams({ focus: id, open: null });
  searchBox.addEventListener("keydown", event => { if (event.key === "Enter") { const match = findConcept(searchBox.value); if (match) focusOn(match.id); } });
  searchBox.addEventListener("change", () => { const match = findConcept(searchBox.value); if (match && match.id !== focus) focusOn(match.id); });
  app.querySelector("#graph-layout").addEventListener("click", () => updateParams({ layout: layout === "TB" ? "LR" : null }));
  app.querySelector("#graph-unfocus")?.addEventListener("click", () => updateParams({ focus: null, k: null, dir: null }));
  app.querySelector("#graph-k")?.addEventListener("change", event => updateParams({ k: event.target.value === "2" ? null : event.target.value }));
  app.querySelector("#graph-open-all")?.addEventListener("click", () => updateParams({ open: bookParts.map(part => part.id).join(",") }));
  app.querySelector("#graph-close-all")?.addEventListener("click", () => updateParams({ open: null }));
  for (const button of app.querySelectorAll("[data-graph-set]")) button.addEventListener("click", () => updateParams({ [button.dataset.graphSet]: button.dataset.value === "both" ? null : button.dataset.value }));
  for (const chip of app.querySelectorAll("[data-graph-status]")) chip.addEventListener("click", () => updateParams({ status: toggleSet(chosenStatuses, chip.dataset.graphStatus) }));
  app.querySelector("#graph-kind").addEventListener("change", event => updateParams({ kind: event.target.value }));
  app.querySelector("#graph-written").addEventListener("change", event => updateParams({ written: event.target.checked ? "yes" : null }));
  for (const button of app.querySelectorAll("[data-zoom]")) button.addEventListener("click", () => {
    if (button.dataset.zoom === "fit") graph?.fit();
    else graph?.zoom(button.dataset.zoom === "in" ? 1.25 : 0.8);
  });
  info.addEventListener("click", event => {
    const select = event.target.closest("[data-graph-select]");
    if (select) { if (!graph?.select(select.dataset.graphSelect)) focusOn(select.dataset.graphSelect); else showConcept(select.dataset.graphSelect); return; }
    const focusButton = event.target.closest("[data-graph-focus]");
    if (focusButton) focusOn(focusButton.dataset.graphFocus);
  });

  const token = renderToken;
  const [model, { visibleGraph }, { mountConceptGraph }] = await Promise.all([graphModel(), import("./graph-model.js"), import("./concept-graph.js")]);
  if (token !== renderToken) return;
  const container = app.querySelector("#graph");
  if (!container) return;
  const started = performance.now();
  const visible = visibleGraph(model, { open, keep, focus, k, direction });
  const describe = node => {
    if (node.type === "concept") {
      const concept = byId.get(node.id);
      return { label: plainMath(concept.title), color: layerColor(concept.layer), status: statusOf(concept), written: concept.written };
    }
    const members = node.members.map(id => byId.get(id)).filter(Boolean);
    const written = members.filter(concept => concept.written).length;
    const isPart = node.type === "part" || node.type === "part-box";
    const title = isPart ? partById.get(node.id)?.title ?? tr("未编入书中", "Not in the book") : chapterById.get(node.id)?.title ?? node.id;
    const color = isPart ? partColor(node.id) : partColor(chapterById.get(node.id)?.part.id);
    const label = node.type.endsWith("-box") ? `${plainMath(title)}  ${written}/${members.length}` : `${plainMath(title)}\n${written}/${members.length}`;
    return { label, color };
  };
  container.innerHTML = "";
  if (!visible.nodes.length) { container.innerHTML = `<div class="graph-loading">${tr("没有符合筛选的概念。", "No concept matches the filters.")}</div>`; return; }
  graph = mountConceptGraph(container, {
    graph: visible,
    describe,
    direction: layout,
    focusId: focus,
    // The part or chapter opened last is shown in full.
    fitTo: focus || open.size > 4 ? null : [...open].reverse().find(id => visible.nodes.some(node => node.id === id && node.type.endsWith("-box"))) ?? null,
    onTap: node => {
      if (!node) { info.innerHTML = focus ? info.innerHTML : help(); return; }
      if (node.type === "concept") {
        if (focus && node.id !== focus && params.get("click") === "focus") { focusOn(node.id); return; }
        graph.select(node.id);
        showConcept(node.id);
        return;
      }
      if (focus) { showGroup(node); return; }
      // Parts and chapters open on a click; an open box folds (its chapters fold with it).
      if (node.type === "part-box") {
        const next = new Set(open);
        next.delete(node.id);
        for (const chapter of bookChapters.filter(entry => entry.part.id === node.id)) next.delete(chapter.id);
        updateParams({ open: [...next].join(",") });
        return;
      }
      if (node.type === "part" || node.type === "chapter" || node.type === "chapter-box") updateParams({ open: toggleSet(open, node.id) });
    },
    onHover: data => {
      const count = app.querySelector("#graph-count");
      if (!count || !data) { updateCount(); return; }
      if (data.edge) { count.textContent = tr(`${data.edge.weight} 条依赖`, `${data.edge.weight} dependencies`); return; }
    },
  });
  const elapsed = Math.round(performance.now() - started);
  const updateCount = () => {
    const count = app.querySelector("#graph-count");
    if (count) count.textContent = tr(`${visible.shownConcepts} 个概念 · ${graph.stats.nodes} 个节点 · ${graph.stats.edges} 条边 · ${elapsed} ms`, `${visible.shownConcepts} concepts · ${graph.stats.nodes} nodes · ${graph.stats.edges} edges · ${elapsed} ms`);
  };
  updateCount();
  window.__graphStats = { ...graph.stats, totalMs: elapsed, concepts: visible.shownConcepts };
  if (focus) graph.select(focus);
  teardown = () => graph.destroy();
}

/* ---------------------------------------------------------------- routing */

function render() {
  closePaperReader();
  peekTrail = [];
  if (teardown) {
    teardown();
    teardown = null;
  }
  const route = parseRoute();
  const routes = {
    home: () => viewHome(),
    ...Object.fromEntries(Object.keys(OVERVIEW_DOCS).map(name => [name, () => viewOverviewDoc(name)])),
    results: () => viewResults(route.params),
    list: () => viewList(route.params),
    c: () => viewConcept(route.arg, route.params),
    book: () => (route.arg ? viewBookChapter(route.arg) : viewBookIntro()),
    path: () => viewPath(),
    graph: () => viewGraph(route.params),
    papers: () => viewPapers(route.params),
    computations: () => viewComputations(route.params),
    paper: () => viewPaper(route.arg, route.params),
    ...(loadFormalization ? {
      lean: async () => {
        const { renderFormalization } = await loadFormalization();
        if (token !== renderToken) return;
        const cleanup = await renderFormalization(app, route, {
          resolve,
          concepts: byId,
          isCurrent: () => token === renderToken,
          redirect: hash => navigate(hash, true),
        });
        if (token === renderToken && cleanup) teardown = cleanup; else cleanup?.();
      },
    } : {}),
  };
  const token = ++renderToken;
  const name = routes[route.name] ? route.name : "home";
  // Concept pages and the guides of the book are pages of the book ("正文"); a guide that is also
  // in a menu of the top bar (核验) keeps that menu.
  const inMenu = siteNav().some((entry) => entry.route === name || [...(entry.items ?? []), ...(entry.groups ?? []).flatMap((group) => group.items)].some((item) => item.route === name));
  setActiveTab({ c: "book", paper: "papers" }[name] ?? (!inMenu && pageOfGuide(name) ? "book" : name));
  if (name === "list") {
    const query = route.params.get("q") ?? "";
    if (searchInput.value !== query) searchInput.value = query;
  }
  document.body.dataset.route = name;
  routes[name]();
  loadPaperReaders();
  loadPdfFrames();
  const title =
    name === "lean" ? tr("Lean 形式化", "Lean formalization")
      : name === "c" && byId.get(route.arg) ? plainMath(byId.get(route.arg).title)
      : name === "paper" && paperById.get(route.arg) ? paperById.get(route.arg).titleText
      : OVERVIEW_DOCS[name] ? pageOfGuide(name)?.title ?? OVERVIEW_DOCS[name].crumb
      : name === "book" ? (route.arg ? (pageOfChapter(route.arg) ?? pageOfPart(route.arg))?.title : introPage.title) ?? tr("正文", "Text")
      : name === "path" ? tr("阅读路径", "Reading path")
      : { list: tr("概念检索", "Concepts"), results: tr("结论总表", "Results"), graph: tr("依赖图", "Dependency graph"), papers: tr("文献", "Papers"), computations: tr("计算", "Computations") }[name] ?? null;
  document.title = title ? `${plainMath(title)} · ${siteName()}` : tr(`${siteName()} · 问题、历史与 2026 年的一条 Lean 证明路线`, `${siteName()} · the problem, its history, and a 2026 Lean proof route`);
  // An outline page has no discussion thread (scripts/comment-pages.mjs).
  const outline = name === "c" && byId.get(route.arg) && !byId.get(route.arg).written;
  void renderComments(outline ? null : location.hash, lang);
  document.querySelector("#comments-jump").textContent = tr("留言", "Comments");
  window.scrollTo(0, 0);
}

app.addEventListener("click", (event) => {
  const tocButton = event.target.closest("[data-book-toc]");
  const layout = event.target.closest(".book-layout");
  if (tocButton && layout) {
    const open = !layout.classList.contains("toc-open");
    layout.classList.toggle("toc-open", open);
    tocButton.setAttribute("aria-expanded", String(open));
    return;
  }
  if (layout?.classList.contains("toc-open") && !event.target.closest(".book-left")) {
    layout.classList.remove("toc-open");
    layout.querySelector("[data-book-toc]")?.setAttribute("aria-expanded", "false");
  }
  const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (event.target.closest(".reader-side")) {
    if (event.target.closest("[data-reader-back]")) { readerBack(); return; }
    const link = event.target.closest('a[href^="#/c/"]');
    if (link && !link.hasAttribute("data-reader-full") && plainClick) {
      const id = decodeURIComponent(link.getAttribute("href").slice(4).split("?")[0]);
      if (openReaderConcept(id)) { event.preventDefault(); return; }
    }
  }
  // `[[id]]` links in the text of a page (and of a peek) open in the right column.
  if (event.target.closest("[data-peek-back]")) { closePeek(app.querySelector(".aside")); return; }
  const wiki = event.target.closest(".prose a.wiki[data-id]");
  const aside = app.querySelector(".book-layout > .aside, .concept-layout > .aside");
  if (wiki && plainClick && aside && !wiki.classList.contains("missing") && (event.target.closest(".article") || event.target.closest(".peek"))) {
    if (openPeek(wiki.dataset.id, aside)) { event.preventDefault(); return; }
  }
  const jump = event.target.closest("[data-pdf-jump]");
  if (jump && paperReader?.paper.id === jump.dataset.paper && !jump.dataset.source && Number(jump.dataset.page)) {
    paperReader.instance.goTo(Number(jump.dataset.page));
    return;
  }
  if (jump && showPdf(jump.dataset.paper, Number(jump.dataset.page) || null, jump.dataset.source)) return;
  if (jump) {
    const route = parseRoute();
    if (route.name === "c") navigate(`#/c/${route.arg}?paper=${jump.dataset.paper}${jump.dataset.page ? `&p=${jump.dataset.page}` : ""}${jump.dataset.source ? `&source=${encodeURIComponent(jump.dataset.source)}` : ""}`);
    return;
  }
  const button = event.target.closest("[data-scroll]");
  if (button) {
    event.preventDefault();
    document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

let searchTimer = null;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    const route = parseRoute();
    const params = route.name === "list" ? new URLSearchParams(route.params) : new URLSearchParams();
    const value = searchInput.value.trim();
    if (value) params.set("q", value);
    else params.delete("q");
    navigate(`#/list${params.toString() ? `?${params}` : ""}`, route.name === "list");
  }, 180);
});
document.addEventListener("keydown", (event) => {
  const active = document.activeElement;
  const editing = active?.matches("input, textarea, select") || active?.isContentEditable;
  if (event.key === "/" && !editing && !event.defaultPrevented && !event.isComposing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    searchInput.focus();
  }
});

themeButton.addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("site-theme", root.dataset.theme); } catch {}
  document.dispatchEvent(new Event("site-theme-change"));
  const current = parseRoute();
  if (current.name === "graph" || current.name === "code-graph" || (current.name === "lean" && current.rest[0] === "graph")) render();
});

document.querySelector("#lang").addEventListener("click", () => setLang(lang === "en" ? "zh" : "en"));
document.addEventListener("site-lang-change", () => {
  document.querySelector("#tabs").innerHTML = navHTML(siteNav());
  localizeChrome();
  render();
});

window.addEventListener("hashchange", render);
render();
