审查留下的问题分三类：机器层面的核验尚未结束或没有复现；四个承重点与主线论文的七个内部包还没有经人审阅的常规证明；以及若干要专门检查的点。本页逐条列出，并给出建议的核验顺序。

## 机器层面

1. Lean 官方内核对完整导出的检查与 `lake comparator` 全流程的最终结果（截至 2026-11-22 16:20 UTC 仍在运行，等待 MIT 记录更新）{{status:unverified}}。
2. 社区仓库升级到 v4.36 之后的版本还没有 comparator 运行记录；之后的清理版需要重新核验 {{status:unverified}}。
3. 在本地以足够的内存复现第三方核验：构建、`#print axioms`、运行 `lean/comparator/full-development.json` {{status:unverified}}。
4. 依赖锥：内核层的依赖数据已有（被用到的项目声明约 80 万个），但“用到的”与“需要的”不同；社区版已删除证明用不到的文件（[原始代码与社区精简版](#/community-version)）{{status:third-party}}。

## 四个承重点

| 点 | 内容 | 主线论文 | 章节 |
|---|---|---|---|
| (A) | 辅助素数对 \((q,d)\) 与扭特征的平方根界：由均方论证选出，不预设任何特征的零点区域；依赖算术级数中的素数定理、Landau–Page 与零点密度一类经典陈述 (C1)–(C8)，其中 (C7) 引自归档，文献中没有找到它在第二阶段所需的相对形式 | 文中证明（第 8 节），引用的形式还没有与原文对照 | [第八部 宿主域与辅助素数](#/book/part-host) |
| (B) | 沿链的可除性与损失界：惰性素数处 theta 核的形式与赋值估计、链上的可除性、界定损失的非退化陈述；公告中“Stepanov 型重数”的形式对应 | 从 Lean 文本重构（第 4.5 节） | [第四部 有限位：惰性素数处的增益](#/book/part-inert) |
| (C) | 格数据与素数和之间的接口：接口陈述 R1、R2、R4 与 LinkG 把格的不等式与惰性素数的计数接起来 | 只写出陈述（第 6 节），证明在几何核心 | [第九部 组装](#/book/part-assembly) |
| (D) | \(\text{Ш}\) 窗口界：分圆域 Tate–Shafarevich 群长度的界；一个界需要残余可约表示形变环的点都是自守的，另一个经 Wach 模给出指数 | 从 Lean 文本重构（第 4.6 节），PC-3 未读完 | [第六部 Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois) |

(A) 有文中证明但没有经过审阅 {{status:paper}}；(B)、(C)、(D) 只有从 Lean 文本的重构 {{status:unverified}}。对每一处都应写出常规的数学证明并与形式证明对照；任何一处若是新定理，应当单独成文并经审稿 {{status:unverified}}。一份读者导读列出链上十条找不到文献的陈述，它们最可能就是新数学所在 {{status:unverified}}。

## 其他要检查的点

- **七个内部包。** PC-1 至 PC-7 的证明体还没有读到经典陈述或有名字的已发表定理；两项常数相容性检查（记录常数与计数引擎的缺口供给、`NearUnip` 的水平幂等元）仍未完成（各包的内容见[总览](#/)）{{status:unverified}}。
- **文献边界。** 归档引用的已发表定理要逐条与原文双向对照：归档的形式不比原文强，原文的假设在归档使用的地方成立；路线上 54 个 `Fact` 实例背后的项也要逐个找到 {{status:unverified}}。
- **分析框架里没写出的部分。** 数域整数环上的斜率不等式（路线需要用于分圆域上的 Hermite 格）、窗口指数趋于 1 的判据版本、某个取样版本的收敛论证，主线论文都还没有写出 {{status:unverified}}。
- **自守输入。** Galois 表示的陈述只在两种受限情形下要求局部–整体相容；局部参数映射满足的规则不足以使它成为局部 Langlands 对应；这些中间名称不能当作经典定理来读（[第六部 Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois)）{{status:unverified}}。
- **公告的思路。** 一份配套导读报告：公告第 2 步给出的可除指数在最简单的例子上核不出，第 3 步在代码中找不到痕迹；开发自带的 Behrend 集目录据依赖分析没有被用到 {{status:unverified}}。

## 建议的核验顺序

先做机械检查（用固定版本编译，检查公理，用独立检查器重放），并等官方内核与 `lake comparator` 全流程的结果；再算依赖锥，排除死代码；然后按主线论文的划分逐个读完七个内部包，把文献边界逐条与原文对照；最后为 (A)–(D) 与十条无文献陈述写出常规证明并交付审稿。主线论文自己列出的三项后续任务正是：读完内部包、双向对照文献、写出公告所说的书面证明 {{status:paper}}。

## 出处

- 主线论文：J. Adriazola，*An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*；§1.3（七个内部包）、§4.5–4.6（增益、损失与 `VWin`）、§6（接口陈述）、§8（辅助素数与 (C1)–(C8)）、§10（各结果的状态、未写出的部分、(C7)）、§11（重构边界与 54 个 `Fact` 实例）；仓库 <https://github.com/jimjamzola/RH-Alpoge-Reconstruction> 的 `RECONSTRUCTION_STATUS.md` 第 3–4 节（内部包与两项相容性检查），提交 `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`。
- 十条无文献陈述与局部参数映射：M. Jaswal，*The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*，表 1，<https://doi.org/10.5281/zenodo.24410057>。
- 公告与代码的对应：M. Rubinstein 等，*The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*，§I.9，<https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/zeta-paper.pdf>；Behrend 集的依赖分析：Jinho Noh，<https://thekeunpie-hash.github.io/rh-kernel-backbone/>。
- 内核层依赖：James Shore，<https://github.com/james-shore/rh-proof-dependencies>。
- 社区仓库 README（v4.36 移植后尚无 comparator 运行记录），<https://github.com/leanprover-community/riemann-hypothesis>。
- MIT 的核验记录（<https://math.mit.edu/~drew/grh/>），2026-11-22 16:20 UTC 的状态。
- 公告（<https://alpo.ge/remark.pdf>）中提到的思路。
