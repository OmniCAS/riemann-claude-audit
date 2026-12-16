# 黎曼猜想 · OpenAI 第 384 组与十一月证明路线

自 2026-12-16 起，首页引入 OpenAI 的数域扩展黎曼猜想。新版专题位于 `#/openai/start`，五节双语内容保存在 `content/{,en/}openai`。从 `#/openai/lean` 可查阅固定版本之间的文件比较。运行 `python3 scripts/compare-384.py` 可另存 `erh-384-recheck.json` 核对，需访问 GitHub。内核回放结论引用外部核验。

## 十一月原书

以下记录原版内容。原总览现位于 `#/november`，书稿、图谱、原代码浏览器和 PDF 仍使用旧版编号。

中英双语（默认英文，可切换中文）的书式网站，讲解 2026 年 11 月公布的一份声称形式化证明黎曼猜想与 Dirichlet L 函数广义黎曼猜想的 Lean 4 开发：最终陈述是什么、论证怎样分层、用到哪些数学，以及每一部分核验到什么程度。每条实质性的说法都带一个状态标签（认证、第三方核验、代码审查、文字重构、未追踪、经典结果、Mathlib、开发中的定义）；本站不把黎曼猜想写成已经证明的定理。

网站框架与 `lusztig-a-function`、`odd-singular-vector` 两站相同（书式正文、概念页与侧栏、依赖图、文献阅读器、形式化页面、留言、检查脚本）。

## 页面

- `#/november`：原版总览。问题与核验状态、从这里读起（阅读路径、导言等）、论证主线（按主线论文的五步与四个承重点，附主线论文是什么、不是什么、七个未读完的内部包、配套导读与其他尝试）、十二部的模块脉络（每部一段，已写 / 全部概念数，背景与主线分开计数）、全部概念。
- `#/book`、`#/book/<部 id>`、`#/book/<章 id>`：正文。十二部（〇 导读、一至十、附录，与 PRD 的“书的结构”和总稿 `paper/` 的部与章一致）→ 章 → 节，每一节是一个概念页。`#/book/<部 id>` 是这一部的开篇（浅显的数学语言讲这一部做什么、想法、需要的背景、核验现状，再列出各章及其引言）；每部先是“需要的背景”各章（背景概念放在第一次需要它的那一部），再是主线各章；每章有两三句引言；左侧目录可折叠，每章标出已写与总数。旧的部与章 id（`#/book/pre-analytic`、`#/book/en-averaging` 等）按 `book.yaml` 的 `aliases` 跳转到新位置。
- `#/path`：初读者的阅读路径（`content/reading-path.yaml`）：读懂主线所需的最少概念，从陈述到组装按阅读顺序排列，每步一句“为什么此时读”。
- `#/c/<id>`：概念页。元数据头（标题、英文名、id、层级、部、类型、状态、摘要、依赖图链接、“总稿中的位置”：总稿里讲它的一章的编号、标题与文件，来自 `spine`）、固定小节、“Lean 里怎么表达”，右栏是提纲、Lean 条目、用到的节、被用到的节、出处（有本地文件的在右侧打开原文，否则打开该文献的章节索引）、代码位置、完整前置依赖。正文里的 `[[id]]` 在右栏打开。没有正文的概念显示为提纲页（预留的小节标“待写”）。
- `#/list`（按层级、类型、状态、是否已写筛选）、`#/results`（按状态分组的结论总表，定义除外）、`#/graph`（概念依赖图）。
- 核验：`#/timeline`、`#/verification-status`（各来源的措辞对照、争议与三种状态）、`#/our-check`、`#/third-party`、`#/risk-scan`、`#/code-graph`（归档的目录层导入图）、`#/provenance`、`#/build-config`、`#/community-version`；`#/statuses`（状态标签与读法）、`#/open-questions`。这些是 `content/overview/` 里的导读，`book.yaml` 用 `guide:` 把它们排进书里。
- `#/lean`、`#/lean/graph`、`#/lean/items`、`#/lean/item/<id>`、`#/lean/files`、`#/lean/src/<文件>`、`#/lean-reading`：形式化。
- `#/papers`、`#/paper/<id>?at=<键>`：文献（按“声称本身 / 核验记录与工具 / 社区讨论 / 新闻与评论 / 重构与导读 / 经典文献 / 其他尝试”分组）与阅读器；托管在本站的 PDF（目前只有主线论文）在页内连续阅读，右栏写明署名、许可、原处、提交与哈希，并给出章节索引与每页开始的小节；没有本地文件的文献显示书目信息、原处链接与按章节排列的索引。

## 内容文件

- **真实来源**：从 2026-11-22 起，`content/registry.yaml`、`content/en/registry.yaml` 与 `content/book.yaml` 就是真实来源，用小脚本（`python3 -I`）修改，不要手改；项目的概念清单（`playground/inventory/`）与 `scripts/merge_inventory.py` 已停用。重组为十二部的是项目目录的 `scripts/reorg_book.py`（设计与文字在 `scripts/reorg_book_texts.yaml`，输入是重组前的快照 `playground/reorg/input/`），它是一次性的迁移。
- `content/registry.yaml`：概念登记（`layers`、`kinds`、`statuses`、`targets`、`concepts`），990 个概念；`layers` 是十二部，每个概念的 `layer` 就是它所在的部。概念字段：`id`、`title`、`en`、`layer`、`kind`、`status`、`summary`、`deps`、`sources`，可选 `plan`/`plan_en`（提纲页上“计划”）、`spine`（总稿里用到它的一章，相对 `paper/` 的路径，如 `parts/03-accounting/14-inert.tex`，须是 `book.yaml` 的 `manuscript.chapters` 之一）、`code`（原始代码路径，相对 `src/`，目录以 `/` 结尾，必须在 `public/graph/` 里存在）、`lit`、`verdict`。英文在 `content/en/registry.yaml`（`source_prefixes` 把出处的前缀译成英文）。
- `content/book.yaml`：十二部（id 固定，见 `scripts/content-rules.mjs`；每部有中英文的开篇 `intro`，附录 `appendix: true` 用字母编号）→ 章（标题、两三句的 `intro`，可选 `background: true`、`spine`、`guide`）→ 节；每个概念恰好出现一次。`manuscript` 列出总稿 `paper/main.tex` 的各章（编号与标题，供 `spine` 显示；总稿 PDF 不复制进站点，只显示章名与文件）；`aliases` 把旧的部与章 id 映射到新的。
- `content/reading-path.yaml`：阅读路径（`intro` 与有序的 `steps`：`id` 与中英文的 `why`），检查脚本核对每个 id 都存在。
- `content/concepts/<id>.md` 与 `content/en/concepts/<id>.md`：概念正文，写法见 `content/AUTHORING.md`。
- `content/overview/<名>.md` 与英文版：导读（章的首页）；`content/book/intro.md`：导言；`content/home.yaml`：总览页的文字（问题与状态、论证主线、各部一段）。
- `content/papers.yaml`：文献，每个来源一条，id 沿用调研清单（`research/references.yaml`）的 id。字段 `group`、`type`、`cite`、`authors`、`title`、`date`、`venue`、`url`、`note`（一句话），导读另有 `guide: true` 与 `covers`（覆盖论证的哪一部分），已知许可写 `license`。`mainline` 是主线论文的 id（目前是端到端重构 `paper-adriazola-route`，CC BY 4.0，托管为 `public/papers/adriazola-reconstruction.pdf`）。只有许可在 `scripts/check-public.mjs` 允许列表中的文件才托管，且必须写明 `license`、`license_url`、`url`、`commit`（或 `version`）、`sha256`、`attribution`；其余只给书目与链接。英文的标题、发表信息、说明、覆盖与日期在 `content/en/papers.yaml`。`content/paper-index.json`：每份文献的 `pages`、`labels`（索引键 → 页码），可选 `titles`、`concepts`、`lean`（文中给出的 Lean 名）、`code`（索引键 → 标题、概念 id、Lean 名、代码路径）；主线论文的页码、标题与 Lean 名由 PDF 文本提取（项目目录 `playground/mainline-index/`），`concepts` 来自概念清单；公告（只给链接）有第 3–4 页时间线 20 条（`item 1`…`item 20`）的索引，出处写 `公告 item 8`。以后有了获准的本地文件，在 `papers.yaml` 写 `file` 与许可字段，用 `npm run papers -- <目录>` 复制进 `public/papers/` 并核对哈希，代码不用改。“本书”一组（`group: book`，`own: true`）是本书自己导出的 PDF：`source` 写仓库中的路径（`paper/main.pdf`、`paper/design/design.pdf`），`npm run build` 与 `npm run dev` 开头由 `scripts/copy-book-papers.mjs` 复制到 `public/papers/`；它们随书更新，不记哈希，`check-public` 只核对源文件存在、署名与许可字段齐全（许可为 CC BY 4.0）。
- `content/lean-concepts.yaml`（及英文版）：概念页的“Lean 里怎么表达”。
- `lean/`：末端推导的 comparator 核验（独立的 Lake 项目，见 `lean/README.md`）。`lean/docs/formalization.yaml` 是形式化条目清单，`python3 lean/scripts/export_formalization.py`（或 `npm run formalization`）从 `lean/` 的源码取出陈述与行号，写成 `lean/docs/formalization.json`。它只读本仓库的 `lean/`，不读、不运行归档里的任何东西。
- `public/graph/`：目录层导入图的数据（格式见 `public/graph/FORMAT.md`，由项目脚本生成，不要手改）。

## 检查

`npm run check` 依次运行：

- `scripts/check-words.mjs`：全仓库（正文、代码、脚本、`public/`、`lean/`、`index.html`、README 等）检查电子邮件地址；
- `scripts/check-content.mjs`：登记的字段、状态与类型、依赖无环、代码路径存在、每个概念在书中恰好一次且 `layer` 等于所在的部、十二部的 id 与顺序、部的开篇与章的引言、`spine` 与 `manuscript`、`aliases`、阅读路径、文献分组与主线、导言与总览页文字；已写的概念页做全部检查（小节与顺序、公式、链接、状态标签、出处只在“出处”、不说黎曼猜想已证），没有正文的概念只计数；
- `scripts/check_english.mjs`：英文覆盖（有中文概念页就必须有英文页，导读与导言必须有英文版）；
- `scripts/check_overview.mjs`：导读的结构、公式、链接、状态标签、出处规则；
- `scripts/check-public.mjs`：发布内容中没有凭据与符号链接，`public/` 里没有未登记许可的 PDF；
- 测试：出处解析与章节索引、渲染、路由、留言、依赖图模型。

`npm run check:formalization` 检查形式化清单（行号对得上 `lean/`、认证目标都在运行过的 comparator 配置里、第三方条目不带认证、Mathlib 代码与 `lean/.lake` 中的 Mathlib 逐行一致）。`npm run build` 先跑全部检查再构建。

## 依赖图的规模

`#/graph` 默认按部折叠（每部一个节点，边是部之间依赖的条数）；点击一部展开为各章，点击一章展开为各节，点击方框收起；“以此聚焦”只显示一个概念的 k 步邻域（它用到的、用到它的或两者）；可按状态、类型与是否已写筛选。节点或边很多时改用按部、章排成网格的布局。用 700 个概念的合成登记测过（`SITE_REGISTRY=<文件> SITE_BOOK=<文件> npx vite --port 10370` 在不改仓库的情况下换用别的登记与书）。

## 运行

需要 Node 24：

```sh
export PATH=$HOME/.nvm/versions/node/v24.21.0/bin:$PATH
npm install
npm run dev      # http://localhost:10369
npm run check    # 全部内容检查与测试
npm run build    # 检查 + 形式化检查，再生成 dist/
npm run preview  # 在 10369 端口预览 dist/
```

留言区是可选的（`VITE_CHATCOMMENT_API`、`VITE_CHATCOMMENT_SITE`，见 `docs/comments.md`）；只有已写成正文的概念页有留言串。部署由人工完成；本仓库只负责开发。
