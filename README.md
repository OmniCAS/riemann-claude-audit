# 黎曼猜想：问题、历史与 2026 年的一条 Lean 证明路线

中英双语（默认英文，可切换中文）的书式网站，写给数学家：第 1 章是复分析与积分变换的预备知识，第 2–10 章按教材讲黎曼猜想本身；其余各章讲 2026 年 11 月公布的一份 Lean 4 证明的论证，它声称证明了黎曼猜想与 Dirichlet L 函数的广义黎曼猜想。网站讲解这个论证，不把黎曼猜想写成已经证明的定理；它自己不做构建、重放或其他核验，社区的检查只作为引用出现（第 81 章）。同一本书的 PDF 总稿在 `paper/`，与网站同章同号。

## 基线

- **代码**：`lsernau/grh-lean` 提交 `72fead102f663d5c7a407964a13dc0cf9d977207` 的可读展开版 `grh/`（803 个文件，约 30 万行；Lean v4.35.0；Apache-2.0）。书中关于代码的说法以它为准；源码不收进本仓库，页面用钉住这个提交的 GitHub 链接。
- **主线文本**：Vincent Liu, *The Rhythm of Primes*，1.0.0 版（Zenodo `10.5281/zenodo.24593828`，CC BY 4.0），逐节对应 `grh/`；`content/liu-anchors.json` 是它的机读锚点（章节、页码与 Lean 声明），供写作时引用。对照文本：Rubinstein 的提纲（首读）、Nelson 的习题讲义、Li 的详细讲解；与代码不一致处以代码为准，记在附录 C。
- **原始路线**：本书较早的版本讲约 1,737 万行的原始归档；那条路线于 2026-11-30 退役，存在分支 `alpoge-original` 与标签 `original-route-2026-11-30` 上，站内只留附录 D 一页。

## 内容的组织

- `content/book.yaml`：书的结构。十四部（id 固定，见 `scripts/content-rules.mjs`），85 章（0–84）加附录 A–D；每部有中英文的开篇，每章有标题与两三句引言，章的各节就是概念 id。`aliases` 把旧的部与章 id 映到现在的，旧链接 `#/book/<id>` 因此仍然有效；`manuscript` 列出总稿的各章，供 `spine` 显示。
- `content/registry.yaml` 与 `content/en/registry.yaml`：概念登记，与 `book.yaml` 一起是真实来源，用小脚本（`python3 -I`）修改。`layers` 就是十四部；概念字段有 `id`、`title`、`en`、`layer`、`kind`、`status`、`summary`、`deps`、`sources`，可选 `plan`、`code`（相对 `grh/src` 的路径，目录以 `/` 结尾）、`liu`（主线文本的节或陈述）、`mathlib`（经典结果在 Mathlib 中的名字）与 `core`。`aliases` 把并入、改名或退役的概念 id 映到吸收它的页面（或某个导读路由），旧的 `[[id]]` 与 `#/c/<id>` 仍能解析。
- **状态**：每页一个，写在登记里、显示在页头，只表示本书把这页的数学讲到哪一层：`proof`（书中给出完整证明）、`reconstruction`（文字重构）、`sketch`（只写出论证的形状）、`statement`（只读了陈述）、`classical`、`conjecture`、`definition`。说明在导读 `#/statuses`。
- `content/concepts/<id>.md` 与 `content/en/concepts/<id>.md`：概念页，写法见 `content/AUTHORING.md`。证明部分（第 11–80 章）的写法是一页一条定理连同它的完整证明，以精确的陈述开头（`## 陈述`，或 `## 定义`、`## 定理`）、以 `## 出处` 结尾；这是格式，不是现状：许多页目前只有陈述或论证的提纲（页头的状态写明到哪一层），第 26–68 章的 181 页中约 125 页尚未写出。没有正文的概念显示为由登记生成的提纲页。
- `content/overview/<名>.md` 与英文版：导读，路由 `#/<名>`；`book.yaml` 用 `guide:` 把其中一些排成某章的首页。
- `content/home.yaml`（首页：陈述、现状、入口、论证的六步、各部一段）、`content/reading-path.yaml`（`#/path`）、`content/book/intro.md` 与英文版（导言）。
- `content/papers.yaml` 与 `content/en/papers.yaml`：文献，分组为“本书 / 声称本身 / 核验记录与工具 / 社区讨论 / 新闻与评论 / 重构与导读 / 经典文献 / 其他尝试”，`mainline` 是主线文本 `paper-liu-rhythm`。只有许可允许再分发的 PDF 才托管在 `public/papers/`，并记录许可、原处、版本或提交与 SHA-256（`scripts/check-public.mjs` 核对）；其余只给书目与链接。`content/paper-index.json` 是各文献的页码与章节索引，供阅读器 `#/paper/<id>` 使用。
- **“本书”一组**（`group: book`，`own: true`）：本书自己的两份 PDF，总稿 `paper/main.pdf` 与专家短文 `paper/design/design.pdf`，许可为 CC BY 4.0。它们随书更新，不记哈希；`npm run dev` 与 `npm run build` 开头由 `scripts/copy-book-papers.mjs` 把 `source` 复制到 `public/papers/<file>`，`check-public` 只核对源文件、署名与许可字段。
- `content/computations.yaml` 与英文版：“计算”一栏（`#/computations`），脚本在 `scripts/computations/`。它们是帮助理解数学的小规模计算，不是对证明的检查。
- `content/lean-links.jsonl`：按 literature-links 格式逐行记录书中陈述与 Lean 声明的对应；目前网站不读取它。

## 页面

`#/`（首页）、`#/book` 与 `#/book/<部或章 id>`（正文）、`#/c/<id>`（概念页）、`#/path`（阅读路径）、`#/list`（概念检索）、`#/results`（结论总表）、`#/graph`（依赖图）、`#/papers` 与 `#/paper/<id>`（文献与阅读器）、`#/computations`，以及 `content/overview/` 中各导读的路由（如 `#/statuses`、`#/final-statements`、`#/lean-reading`、`#/provenance`、`#/code-graph`、“核心思路”的各页），还有 `#/statement-graph`（第 11–25 章的陈述依赖图）。退役的导读路由（随原始路线退役的、改写“核心思路”时退役的与 `#/endgame`）由 `src/main.js` 的 `RETIRED_ROUTES` 转到新位置。

## 检查

`npm run check` 依次运行：

- `scripts/check-words.mjs`：全仓库没有电子邮件地址；
- `scripts/check-math.mjs`：站内显示的一切文字中，数学都写成 `\( … \)` 或 `\[ … \]`；
- `scripts/check-content.mjs`：登记（字段、状态、依赖无环、代码路径的形式、别名）、书的结构（每个概念恰好出现一次，`layer` 等于所在的部，部的开篇与章的引言）、已写的概念页（小节与顺序、公式、链接、出处只在“出处”、不说黎曼猜想已证；`--textbook-strict` 把写法规则也当错误）、文献、阅读路径、导言与首页文字；
- `scripts/check_english.mjs`：每个已写的中文页都有英文页，小节数相同，英文中没有中文；
- `scripts/check_overview.mjs`：导读的结构、公式、链接与出处规则；
- `scripts/check-public.mjs`：发布内容中没有凭据与符号链接，`public/` 中的 PDF 都登记了允许再分发的许可；
- 测试：出处解析与章节索引、渲染、路由、留言、依赖图模型。

`npm run build` 先复制本书的 PDF（`scripts/copy-book-papers.mjs`），再跑 `npm run check`，最后用 Vite 生成 `dist/`。写作者检查自己的页面：`node scripts/check-content.mjs --only=<id1>,<id2> --textbook-strict`。

## 运行

需要 Node 24：

```sh
export PATH=$HOME/.nvm/versions/node/v24.21.0/bin:$PATH
npm install
npm run dev      # 复制本书的 PDF，然后在 http://localhost:10369 启动
npm run check    # 全部内容检查与测试
npm run build    # 复制 PDF + 检查，再生成 dist/
npm run preview  # 在 10369 端口预览 dist/
```

`SITE_REGISTRY=<文件> SITE_BOOK=<文件> npx vite --port 10370` 可在不改仓库的情况下换用别的登记与书（见 `vite.config.js`），用来测试大的依赖图。留言区是可选的（`VITE_CHATCOMMENT_API`、`VITE_CHATCOMMENT_SITE`，见 `docs/comments.md`）。部署由人工完成；本仓库只负责开发。
