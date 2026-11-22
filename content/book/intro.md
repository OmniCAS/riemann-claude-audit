2026 年 11 月公布的一份 Lean 4 开发（175,187 个文件，约 1737 万行，建立在 Mathlib 之上）声称形式化证明了黎曼猜想（RH）与 Dirichlet L 函数的广义黎曼猜想（GRH）。本站的结论如下。五个最终定理的陈述只用 Mathlib 的标准定义，忠实地表达了 RH 与 Dirichlet GRH {{status:code-review}}。第三方报告的多项机器核验已经通过，但 Lean 官方内核对完整导出的检查与 `lake comparator` 全流程截至 2026-11-22 16:20 UTC 仍在运行，这些整体核验本站没有复现 {{status:third-party}}。从唯一的深部陈述推出最终陈述的末端推导，本站用 comparator 核验通过 {{status:certified}}。深部陈述背后的数学还没有经人审阅的完整自然语言证明：几份由 AI 协助写成、未经审阅的重构给出了共同的五步路线和一部分步骤的文字论证，主线论文是其中最完整的一份，分析框架在文中证明，几何核心从 Lean 文本重构 {{status:paper}}；它自己列出的七个内部包与另一些深部步骤还没有哪一份重构追踪到代码 {{status:unverified}}。因此本站不把黎曼猜想写成已经证明的定理；准确的说法是：一份忠实陈述 RH 与 Dirichlet GRH 的 Lean 开发，多个检查器报告通过，部分检查仍在运行，数学上尚无人审阅。

## 三态汇总

| 内容 | 状态 | 说明 |
|---|---|---|
| 末端推导：半平面非零 \(\Rightarrow\) RH 与两条临界线陈述 | {{status:certified}} | 本站的 comparator 运行，见[本站的 comparator 核验](#/our-check) |
| 五个最终定理（含深部陈述）在 Lean 内核下成立 | {{status:third-party}} | 构建、`#print axioms`、逐模块重放与多个独立检查器通过；官方内核对完整导出与 `lake comparator` 全流程仍在运行；本站未复现 |
| 最终陈述忠实于标准的 RH 与 Dirichlet GRH | {{status:code-review}} | 只用 Mathlib 的定义，没有偷换定义、额外假设或绕过内核的构造，见[五个最终定理](#/final-statements) |
| 机器层面的陈述比对 | {{status:third-party}} | 两个独立检查器的 `--compare` 接受；GRH 一侧另有与独立写成的 GRH 陈述的机器等价证明 |
| 分析框架（窗口判据、链的记账、惰性素数恒等式、单点界、辅助素数与宿主域） | {{status:paper}} | 主线论文在文中证明，没有经过审阅 |
| 几何核心的机制（增益与损失、高度与协体积、框架定理、seesaw 与记录、\(\text{Ш}\) 窗口界的自守性） | {{status:paper}} | 主线论文从 Lean 文本重构，代码地图导读给出声明名；读 Lean 文本不是内核检查 |
| 七个内部包 PC-1…PC-7、文献边界与各份说法不一致之处 | {{status:unverified}} | 还没有哪一份重构追踪到代码，或代码还没有判定，见[未解决的问题](#/open-questions) |
| 公告中部分思路与代码的对应 | {{status:unverified}} | 一份配套导读报告：公告第 2 步的可除指数在最简单的例子上核不出，第 3 步在代码中找不到痕迹 |
| Dedekind \(\zeta\)、Hecke L 函数与一般自守 \(L\) 函数的 GRH | — | 不在陈述范围内 |

状态标签说的是数学有没有被人追踪和检验，不是机器检查：第三方的整体构建覆盖开发的每一个声明，深部的中间陈述也在其中 {{status:third-party}}；但还没有哪一份重构追踪到代码的深部陈述，本站仍标 {{status:unverified}}。见[状态标签与读法](#/statuses)。

## 五步归约（各份重构共同的路线）

| 步骤 | 内容 | 主线论文 | 状态 |
|---|---|---|---|
| 1 末端（[第一部](#/book/part-statement)） | 由函数方程，RH 与 GRH 归结为：所有 Dirichlet 特征在 \(\operatorname{Re}s>\tfrac12\) 上 \(L(s,\chi)\neq0\) | 第 2 节给出半平面非零的判据；末端本身是经典论证 | {{status:certified}} |
| 2 带窗口的 Landau 判据（[第一部](#/book/part-statement)） | 只需在无穷多个窗口 \([Y,Y^{\lambda}]\) 上有单侧界 \(G_+(x)\le Cx^{1/2+C\varepsilon}\) | 第 2 节证明 | {{status:paper}} |
| 3 算术引擎（[第二](#/book/part-origins)、[三部](#/book/part-chain)，辅助素数在[第八部](#/book/part-host)，单点界在[第九部](#/book/part-assembly)） | 整数上的 Stepanov 型论证：七条格不等式推出素数和的上界，误差在链长 \(m=\sqrt x\) 处平衡；惰性素数和、单点界、辅助素数对 \((q,d)\) | 第 3、4.1、5、7、8 节证明 | {{status:paper}} |
| 4 数据族（[第四](#/book/part-inert)至[七部](#/book/part-seesaw)） | 全定酉群之间约 \(\sqrt x\) 次 theta 提升的链：惰性素数处的增益、损失、高度、协体积、框架定理、seesaw 与记录 | 第 4.5–4.7 节从 Lean 文本重构；内部包未追踪 | {{status:paper}} |
| 5 算术输入（[第六](#/book/part-galois)、[十部](#/book/part-literature)） | \(\text{Ш}\) 窗口界、Galois 表示与局部–整体相容性、Wach 模、形式化的文献 | 第 4.6、6、9 节；文献边界未核 | {{status:unverified}} |

第一步的状态指它在 Lean 中的形式推导（本站的 comparator 核验）；其余各步的数学都没有经过本站核验，它们在内核意义下的正确性只有整体的第三方核验 {{status:third-party}}。

## 四个承重点

| 点 | 内容 | 所在步骤 | 状态 |
|---|---|---|---|
| (A) | 辅助素数对 \((q,d)\) 与扭特征的平方根界：由均方论证选出，不预设任何特征的零点区域 | 第 3 步 | {{status:paper}} |
| (B) | 沿链的可除性与损失界：惰性素数处的赋值估计、链上的可除性、界定损失的非退化陈述 | 第 4 步 | {{status:unverified}} |
| (C) | 格数据与素数和之间的接口：接口陈述 R1、R2、R4 与 LinkG | 第 3、4 步之间 | {{status:unverified}} |
| (D) | \(\text{Ш}\) 窗口界：分圆域 Tate–Shafarevich 群长度的界；其中一个界需要残余可约表示形变环的点都是自守的（\(R = T\) 型的自守性） | 第 5 步 | {{status:unverified}} |

## 线性排列的简化

线性排列是一种简化。\(\text{Ш}\) 窗口界（[第六部](#/book/part-galois)）进入论证两次：一次作为接口陈述 R4 控制提升的局部项，一次作为存在性陈述 R5 的输入，产生各尺度上的域与辅助数据；辅助素数对（[第八部](#/book/part-host)）同样进入 R5 的条件；形式化的文献（[第十部](#/book/part-literature)）同时供给第四至七部 {{status:paper}}。

## 配套导读与其他尝试

主线论文之外，几份配套导读各覆盖论证的一部分：只做 \(\zeta\) 的长篇导读覆盖分析部分与承重点 (A)，一份读者导读给出全链的代码文件与行号和十条找不到文献的陈述，一份长篇讲解面向一般数学读者，一份笔记讲文献来源，另有架构导读、阅读蓝图与科普书 {{status:paper}}。一份 940 页的 GRH 证明尝试走完全不同的路线，不是这份开发的导读；公告提到的约 25 万页文本没有发布 {{status:unverified}}。各份文本见[文献](#/papers)。

## 本书的结构

全书分十二部（导读、第一至第十部与附录）、87 章、990 个概念，部与章和总稿 PDF 一致。**第〇部 导读**讲结论与核验现状，并用一章讲清整体想法。**第一部**是陈述与解析框架：RH 与 GRH、五条最终陈述、末端推导、平滑 Chebyshev 函数与带窗口的 Landau 判据。**第二部**是思想来源：Stepanov 方法、Chebyshev 的整除论证、格的斜率与 Bost 斜率不等式。**第三部**是链的记账：theta 提升链、惰性素数恒等式、七个不等式与 \(m\approx\sqrt x\) 的平衡。**第四至七部**是几何核心的机制：惰性素数处的增益，阿基米德侧（高度、余体积、框架定理），Galois 上同调与 \(p\) 进 Hodge 理论（\(\text{Ш}\) 窗口界），记录与 seesaw。**第八部**是宿主域与辅助素数，**第九部**是组装，**第十部**是开发自行证明的文献定理目录；**附录**是 Lean 锚点、核验现状与各方措辞、各文本对照、十条无文献陈述、未读完的内部包、代码与核验，以及 Lean 与 Mathlib 的背景。

每一部开头是“需要的背景”各章：那一部用到的预备知识，放在第一次需要它的那一部，后面的部链接回来。每一部有一页开篇，用浅显的数学语言讲这一部在论证中做什么、想法是什么、需要什么背景、核验到哪里；每一章也有一段简短的引言。初读者可以从[阅读路径](#/path)开始：读懂主线所需的最少概念，按阅读顺序排列。

每一节是一个概念页，由概念登记生成：元数据头（标题、层级、所属的部、类型、状态、摘要）、固定的小节、总稿中的位置，以及右栏的提纲、依赖、被谁依赖、出处与 Lean 条目。还没有写成正文的概念显示为提纲页，标“待展开”；目录里每一章标出已写的节数与总数。

论证的五步与四个承重点按主线论文的结构排列。主线论文由 AI 起草、未经审阅，七个内部包没有读完；它不是经人审阅的完整证明。

## 出处

- 主线论文：J. Adriazola，*An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*，2026-11-21，CC BY 4.0；§1.1–1.3（结果、论证提纲、现状与七个内部包）、§2（窗口判据，Theorem 2.4、Corollary 2.5）、§3、§4.1、§5、§7、§8（文中证明的部分）、§4.5–4.7（从 Lean 重构的部分）、§6（接口陈述 R1–R6）、§10–11（各结果的状态与重构边界）；仓库 <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>，提交 `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`；本站托管原样副本（[阅读](#/paper/paper-adriazola-route)）。
- 配套导读：M. Rubinstein 等，*The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*（2026-11-21 工作稿）§I.9（与公告 20 步的对照）；M. Jaswal，*The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*（Zenodo，2026-11-21）表 1；其余见[文献](#/papers)“重构与导读”一组。
- 其他尝试：A. M. Masullo，*The Music of the Primes*（940 页，2026-11-20）；公告第 2 页脚注 2（约 25 万页的文本）。
- MIT 的核验记录（Andrew Sutherland，<https://math.mit.edu/~drew/grh/>），2026-11-22 16:20 UTC 的状态。
- GRH 陈述的机器等价：社区仓库 issue #34（<https://github.com/leanprover-community/riemann-hypothesis/issues/34>）。
- 本站审查报告（2026-11-22，未公开）与本仓库 `lean/` 中的 comparator 核验。
