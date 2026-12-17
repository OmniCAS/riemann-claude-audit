# 黎曼猜想 · 算术张量几何十讲

[中文](https://riemann.lookeng.cn/?lang=zh#/) · [English](https://riemann.lookeng.cn/?lang=en#/) · [证明图](https://riemann.lookeng.cn/?lang=zh#/graph) · [算术张量几何站](https://atg.lookeng.cn/?lang=zh#/papers/384-1)

本站为独立编写的双语研究导读。主线取自 OpenAI 的 [The extended Riemann hypothesis for Dedekind zeta functions](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026)，2026 年 12 月 11 日版。第 1–2 章交代目标和反证结构，第 3–4 章追踪素数偏差，第 5–6 章拆解算术上界，第 7–8 章给出几何构造。最后两章讨论推论的边界和形式化声明。

## 阅读与维护

- `#/book`、`#/graph` 和 `#/list` 对应十讲、证明依赖图与概念速查。章节顺序、关联页码与 Lean 行号在 `src/course.js`，正文在 `content/openai` 和 `content/en/openai`。新增章节应同时更新两种语言及测试。
- `#/computations` 提供三个可复算模型。`content/practice.json` 收录前九章的自检题、提示与解答。有限实验检查例子，不能验证渐近定理。
- `#/papers` 提供 145 页定版 PDF、TeX、外部核验和出处。`#/paper/384?p=36` 打开论文定理 5.5 和 5.6。
- `#/openai/lean` 并列五个挑战题面和解答，`#/code-graph` 浏览源码和相邻模块。导入边只表示文件依赖。按 `FormalConjectures` 的项目内依赖追溯，得到 1,081 个模块共 199,784 行。两份题面另计。
- 2026 年 11 月的原站在 [archive/november-rh](https://github.com/OmniCAS/riemann-claude-audit/tree/archive/november-rh) 分支停更。旧版文件不作为当前站点输入。保留原有讨论路径清单，新十讲共用 `/openai` 讨论。历史页码、代码和证据不能移作本版依据。

## 核验和来源

`static/research/erh.pdf` 原样保存上述论文。`static/research/lean-*.json` 将 OpenAI 的 Lean 文件无损包装为可按需读取的文本，并附自动抽取的导入索引。上游为 [openai/math](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676)，[Apache License 2.0](static/research/LICENSE.txt)。ChatComment 的许可见 [其目录](src/vendor/chatcomment/LICENSE)。

- 源码比较以 [Rubinstein 的模块表](https://github.com/mrubinst/openai-erh-lean-check/blob/d6688059aef3c856f3b6b372d318e895600049f2/erh.modules) 为基础，另含四个版本及环境文件。将 [Sutherland 复核](https://math.mit.edu/~drew/erh/)使用的 `0a7d702ba75d` 与 `d8a83e95f278` 比较。清单内的 Git 对象相同。
- 在仓库根目录执行 `python3 scripts/compare-384.py`，可联网重取清单到 `erh-384-recheck.json`。运行 `python3 scripts/lean-index.py /path/to/openai-math` 会从已解包的对应版本重新生成站内源码与索引，并检查指纹。
- 站点测试检查版本、依赖闭包、行号、双语链接、公式和实验。内核检查采用 [Sutherland](https://math.mit.edu/~drew/erh/) 和 [Rubinstein](https://mrubinst.github.io/openai-erh-lean-check/) 的独立报告。此仓库没有自行回放 Lean 内核。

## 开发

使用 Node.js 24。运行 `npm ci`、`npm run dev`。`npm run check` 执行测试，`npm run build` 验收并生成 `dist/`，`npm run preview` 可预览产物。要启用已有留言服务，在构建环境配置 `VITE_CHATCOMMENT_API` 和 `VITE_CHATCOMMENT_SITE`。
