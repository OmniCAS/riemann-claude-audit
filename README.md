# 黎曼猜想的一份 Lean 开发：陈述、结构与核验

中英双语（默认中文）的书式网站，审查 2026 年 11 月公布的一份声称形式化证明黎曼猜想与 Dirichlet GRH 的 Lean 4 开发：最终陈述是什么、论证怎样分层、各部分核验到什么程度。每条实质性的说法都带一个状态标签（认证、第三方核验、代码审查、纸面、未核验）；本站不把黎曼猜想写成已证明的定理。

## 结构

- `content/manifest.json`：部与章的目录（导读、第一部至第八部、附录），每章的文件、章节标签、是否待展开、代码位置。路由形如 `#/zh/III/4`、`#/en/app/B`。
- `content/zh/<部>/<章>-<名>.md` 与 `content/en/…`：正文，中英文件一一对应。
- `content/status.json`：由本站核验结果决定的标签。`endgame` 取 `pending`（显示“核验中”）或固定标签之一（如 `certified`，显示“认证”）；改这一处，全站引用它的地方一起更新。
- `src/`：Vite + 原生 JavaScript；`render.js` 用 markdown-it 与 KaTeX 渲染正文（`$…$`、`$$…$$`），`labels.js` 定义标签，`graph.js` 是 VIII.4 的依赖图（cytoscape + dagre，按目录逐层展开）。
- `public/graph/`：依赖图数据（格式见 `public/graph/FORMAT.md`，由项目脚本生成，不要手改）。
- `lean/`：末端推导的 comparator 核验（独立的 Lake 项目，见 `lean/README.md`）。
- `scripts/check-words.mjs`：全仓库检查禁用词与电子邮件地址；`scripts/check-content.mjs`：目录与文件一致、中英结构一致、标签都在固定集合中、公式能渲染、正文不含网址、哈希与人名（只允许出现在附录 B）。

## 正文的写法

- 标签：`{{paper}}`、`{{code-review}}`、`{{third-party}}`、`{{not-verified}}`；认证结果写成 `{{status:endgame}}`，值取自 `content/status.json`。
- 章节链接：`[III.4](#ch:III.4)`，按当前语言解析。
- 生成块：`{{legend}}`（标签说明）、`{{map}}`（证明地图）、`{{graph}}`（依赖图，只在 VIII.4）。
- 待展开的章节在清单中标 `"skeleton": true`，正文是一段摘要加“## 计划中的小节”。

## 运行

需要 Node 24：

```sh
export PATH=$HOME/.nvm/versions/node/v24.21.0/bin:$PATH
npm install
npm run dev      # http://localhost:10369
npm run check    # 词与邮箱检查 + 内容检查
npm run build    # 先 check，再生成 dist/
npm run preview  # 在 10369 端口预览 dist/
```

部署由人工完成；本仓库只负责开发。
