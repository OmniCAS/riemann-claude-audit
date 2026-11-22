# 概念正文写作规范

本站解释一份声称形式化证明黎曼猜想与 Dirichlet L 函数广义黎曼猜想的 Lean 4 开发：它的最终陈述、论证的结构、用到的数学，以及每一部分核验到什么程度。读者是研究生水平：会基础的分析与代数（复分析、群与环、线性代数），但不熟悉基础以外的解析数论，不熟悉自守形式、表示论、Galois 表示与 Iwasawa 理论，也不读 Lean。

## 三条硬规则

1. **不说黎曼猜想已证。** 这份开发是“声称的”证明。任何页面都不得陈述或暗示黎曼猜想（或 GRH）已被证明；写“声称”，并写明哪一步核验到什么程度。`scripts/check-content.mjs` 与 `scripts/check_overview.mjs` 会拦下“黎曼猜想已证”“RH is proved”一类说法。
2. **出处只在“出处”里。** 正文直接陈述数学与审查结果。作者姓名、文献标题、网址、哈希值以及“谁说了什么”，只出现在页面末尾的 `## 出处` 一节、`registry.yaml` 的 `sources` 字段和文献列表（`content/papers.yaml`）里。正文只用泛称：“公告”“归档”“主线论文”（67 页的端到端重构，由 AI 起草、未经审阅，不是经人审阅的完整证明）“配套导读”（覆盖论证一部分的其他导读）“MIT 的核验记录”“社区博客”“社区仓库”。检查脚本会在“出处”之前的正文里查网址、形如哈希的字符串与人名。
3. **禁用词与邮箱。** 有一个四个字母的英文词（植物的“种子”）在本仓库的任何地方都不得出现：正文、id、代码、注释、文件名。用到它的陈述本站称“初始形式 / initial forms”，记作 (Init)。也不得出现电子邮件地址。`scripts/check-words.mjs` 扫描整个仓库。

## 状态标签

每一条关于这份开发的实质性说法，句末写一个状态标签 `{{status:<id>}}`，渲染成带颜色的徽章。只用这八个值（定义见 `content/overview/statuses.md`）：

| id | 含义 |
|---|---|
| `certified` | 本站自己运行 comparator 核验通过；只用于本站的运行 |
| `third-party` | 他人报告的机器检查，本站没有复现 |
| `code-review` | 本站对源码的静态阅读 |
| `paper` | 只有自然语言论证（主要是主线论文在文中给出的证明与配套导读），没有经过机器或本站核验 |
| `unverified` | 没有任何核验，或仍是公开问题 |
| `classical` | 标准文献中的经典结果 |
| `mathlib` | 已在 Mathlib 中形式化 |
| `definition` | 开发中的定义：无所谓真假，只问是否忠实于名字所指的对象 |

- 页面的元数据头另有一个标签（`registry.yaml` 的 `status`），表示这一页主要内容的状态；经典结果与 Mathlib 的定义只在元数据头标一次。
- 类型为定理、引理、命题、猜想、结果、形式陈述、形式化的文献定理、方法、想法、例子，且状态不是 `classical`/`mathlib` 的页面，正文里必须至少有一个 `{{status:…}}`（检查脚本强制）。
- 一条结论的标签取它所依赖的各步中最弱的一个：认证 ＞ 第三方核验 ＞ 代码审查 ＞ 纸面 ＞ 未核验。
- “认证”只用于本站自己的 comparator 运行；他人报告的检查，即使是内核重放，也只标 `third-party`。

## 文件

- 每个概念一个文件：`content/concepts/<id>.md`，`<id>` 与 `content/registry.yaml` 一致；英文版 `content/en/concepts/<id>.md`，有中文页就必须有英文页，小节一一对应，最后一节是 `## Sources`。
- 不写 front matter，不写 H1。标题、层级、类型、状态、依赖、出处摘要、计划（`plan`）、代码位置（`code`）都在 `registry.yaml` 里，由网站自动展示。
- 不要修改 `registry.yaml`；发现摘要、依赖或出处有错，写进最终回复，由协调者统一修改。
- 没有正文的概念显示为提纲页：元数据头、`plan`、按类型预留的小节（每节标“待写”）、依赖、出处与代码位置。写正文就是把这些预留的小节填上。
- “Lean 里怎么表达”一节不写在正文里：它列在 `content/lean-concepts.yaml`（要展示的 Lean 声明与 Mathlib 定义，加一段说明），英文说明在 `content/en/lean-concepts.yaml`，由 `node scripts/check_formalization.mjs` 检查。

## 结构

按顺序使用这些 H2（`## `）小节：

1. 第一节必须是 `## 定义`（definition）、`## 陈述`（theorem / lemma / proposition / conjecture / result / statement / literature-input）或 `## 内容`（background / method / example / idea）之一。给出精确定义或精确陈述，量词和假设写全；关于开发的陈述照开发的形式写，与经典形式不同时要说明。
2. `## 直观理解`：一两段话讲清楚为什么这样定义、它在“看”什么。
3. `## 例子`：至少一个具体的小例子（模 1、模 3、模 4 的特征，\(\zeta(0)=-\tfrac12\)，一个二次域……），能手算的就算出来。结果类、方法类概念可以改为 `## 证据与范围`。
4. `## 在本问题中的作用`（必需）：说明它在通往最终陈述的链条中被谁使用、解决了什么障碍；按主线论文的五步与四个承重点定位。
5. 可选 `## 常见误区`：容易混淆之处（开发中的定义与经典定义同名不同义、本原与非本原特征、“第三方核验”与“认证”）。
6. `## 出处`（必需，最后一节）：列表，写出具体位置（教材章节号、主线论文的节号与定理号如“主线论文 §4.5”“主线论文 Theorem 2.4”、配套导读或其他文献的 id 或前缀（见 `content/papers.yaml` 的 `cite`，例如“ζ 情形导读 §I.9”“zm-buzzard-await”）、公告、原始代码路径如 `src/Formalism/GammaFactorNonvanishing/CritLine.lean`）。人名、标题、网址、哈希只在这里。

## 公式

- 行内公式用 `\( ... \)`，独立公式用 `\[ ... \]`。不要用 `$`。
- 只用 KaTeX 支持的命令（`\operatorname`、`\mathfrak`、`\mathcal`、`\langle\rangle`、`\le` 等）；不要用自定义宏。公式里的中文用 `\text{...}`。

## 概念互链

- 用 `[[id]]` 链接另一个概念，网站显示其标题；用 `[[id|显示文字]]` 自定义文字。点击时在右栏打开，不离开当前页。
- 只能链接 `registry.yaml` 中存在的 id（没有正文的也可以，显示为提纲页）。第一次提到时链接一次即可。
- 章节与部的链接写 `[文字](#/book/<章 id 或部 id>)`；导读页写 `[文字](#/<导读名>)`，如 `#/endgame`、`#/timeline`。

## 篇幅与语气

- 一般概念 300–800 字（不含公式）；核心概念（末端推导、带窗口的 Landau 判据、辅助素数对、迭代 theta 提升、Ш 窗口界、部分局部 Langlands 陈述等）可到 1500 字。
- 中文为主，术语首次出现时附英文。写给要真正读懂论证的人：精确、具体、少形容词。

## 准确性

- 经典定义与定理按标准教材（Davenport、Iwaniec–Kowalski、Montgomery–Vaughan、Washington、Harris–Taylor 等）写；记号与主线论文保持一致，约定不同时说明。
- 关于开发的说法只能来自源码（本站的静态阅读）、主线论文、配套导读、MIT 的核验记录、社区仓库的笔记与本站的核验；不要编造数字、编号或位置。主线论文在文中证明的标 `{{status:paper}}`，它从 Lean 文本重构的与尚未读完的标 `{{status:unverified}}`。拿不准就不写，或标 `{{status:unverified}}` 并写明“未核实”。
- 严格区分：经典结果、Mathlib 中的结果、本站认证、第三方核验、代码审查、纸面论证、未核验。

## 自检

在仓库根目录运行（Node 24）：

```bash
node scripts/check-content.mjs --only=<id1>,<id2>,...
node scripts/check_english.mjs
node scripts/check-words.mjs
```

它们检查小节结构与顺序、公式能否被 KaTeX 渲染、`[[id]]` 链接、状态标签、出处规则、禁用词与邮箱、英文页是否齐全。必须 0 error。
