## 内容

未解决的问题按类别列在[未解决的问题](#/open-questions)的导读中。这一页补上两件导读没有展开的事：路线中迫使出来的那些量有多大，它们要同时满足哪些条件；以及每一个问题要怎样才算回答了。

### 需要核对的定量问题

路线是渐近的：每一条结论都只对足够大的尺度 \(x\) 成立，而“足够大”大到任何计算都触及不到。所以要核对的不是数值，而是各个条件能否对同一组参数同时满足，以及常数是否在 \(x\) 之前选定。几个关键的量如下 {{status:unverified}}。

| 量 | 大小 | 出自 |
|---|---|---|
| 链长与秩 | \(m\approx x^{1/2}\)；近正交中的常数 \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) 迫使 \(k\gtrsim m^5fx^\varepsilon\)，从而 \(n\gtrsim x^2\)、\(k\gtrsim x^{9/2}\) | [[near-orthogonality-theorem-s]]、[[rank-scale-relation]] |
| 宿主的次数 | \([E:\mathbb Q]=4c\cdot2^e\le8c\,x^{2+8\varepsilon}\) | [[sha-window-bound-v]] |
| 扭的截断 | \(t=\lfloor x^{401}\rfloor\) | [[sha-window-bound-v]] |
| \(\text{Ш}\) 的预算 | 左边至少是 \(\mathbb Q\) 上的减部之和，约 \(t^2\log t\approx x^{802}\)；界是 \(\sqrt{\exp(x^\varepsilon)}\)。取 \(\varepsilon=\tfrac1{53}\) 时，减部的多项式界从 \(\log x\approx741.6\) 起才落到界之下 | [[sha-window-bound-v]]、[[sha-budget]] |
| 加部 | \((N_Et)^C=\exp(O(x^{\varepsilon/4}))\)，不是 \(x\) 的多项式 | [[plus-part-bound-p]] |
| 成本窗口 | 迫使节点的参数 \(\theta<\tfrac14x^{-4-8\varepsilon}\) | [[weight-cost-conditions]] |
| 窗口定理的指数 | 例如 \(J\approx1.65\times10^{16}\) 时，要保证窗口的下端 \(Y\ge10^{100}\)，需要 \(X>10^{1.65\times10^{18}}\) | [[window-theorem-w]] |
| \(\varepsilon\) 的范围 | 构造中 \(0<\varepsilon<\tfrac1{52}\)，套件中 \(\varepsilon\le\min(\varepsilon_0,\tfrac1{53})\)；最终指数 \(\tfrac12+9\varepsilon\) | [[window-inequality]]、[[kits-and-family-assembly]] |
| 记录的常数 | 要同时满足 \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\) 与 \(\log\operatorname{rd}_E\le L/C_\ell\)；这一相容性检查尚未完成 | [[internal-packages-overview]] |

这些量之间的关系，在各页上都按代码核对过方向：\(\text{Ш}\) 的预算 \(\sqrt b\) 进入缺陷界时只需要 \(\le b\)，余量很大；闭条件的定义要求常数在尺度之前选定，并对子类与合取稳定（[[closed-conditions]]）。还没有人做的是一次总的核对：把全部条件按量词的顺序排出来，确认它们对同一组常数与足够大的 \(x\) 同时成立。

### 每个问题要怎样才算回答

| 问题 | 需要什么 | 现状 |
|---|---|---|
| 官方内核对完整导出、`lake comparator` 全流程 | 运行结束并记录结果 | 运行中（[[official-kernel-pending]]） |
| 社区移植版的核验 | 对 v4.36 版本重新构建、导出并运行 comparator | 无记录（[[lean-module-system]]） |
| 本书自己复现第三方核验 | 在隔离的 Linux 环境中运行为整个归档写好的配置，约需 170 GB 以上内存 | 已写好，未运行（[[full-development-config]]） |
| 依赖锥与死代码 | 已有数据；还需要区分“用到”与“需要”，并按支配树确定审读范围 | 第三方数据（[[dependency-cone-data]]） |
| 七个内部包 | 把各包的证明体读到经典陈述或有名字的已发表定理，并完成两项常数检查 | 未读（[[internal-packages-overview]]） |
| 文献边界 | 归档引用的每条已发表定理与原文双向对照，并找到路线上 54 个 `Fact` 实例背后的项 | 未做（[[weakened-elements]]） |
| 四个承重点 | 为 (A)–(D) 各写出常规的数学证明，并与形式证明对照 | (A) 有书面证明，引用的形式尚待与原文对照；(B)(C)(D) 只有部分重构（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-c-identification]]、[[load-bearing-d-sha-plus]]） |
| 十条找不到文献的陈述 | 逐条写出证明并交付审稿；确认它们是新的还是已有结果的变形 | 第 1 条有书面证明，其余没有（[[ten-no-reference-statements]]） |
| 所需的公理强度 | 在论证被读懂之后，判断宇宙能否去掉 | 无定论（[[universes-zfc-strength]]） |
| 完整的书面证明 | 以上各项完成之后，写成可以审稿的论文 | 不存在（[[no-human-proof]]） |

建议的顺序见导读：先做机械检查，再算依赖锥，然后读内部包、对照文献，最后为承重点与十条陈述写出常规证明。

## 证据与范围

表中的量都来自路线各页，那些页按代码写出它们的推导；“无记录”“未读”“未做”都是截至 2026-11-22 至 24 本书所知的情况。这一页不判断任何一个问题的答案。

## 在本问题中的作用

这一页把整本书的状态标签汇成一张待办表：机器检查一轴上剩下的是两项运行与一项复现，书面证明一轴上剩下的是七个包、文献边界、四个承重点与十条陈述（[状态标签的约定](#/book/g-reading)）。在这些完成之前，这条路线是一个声称的证明：它的最终定理已被多方用独立的内核检查，它的数学还没有被人完整地读懂。

## 出处

- 导读[未解决的问题](#/open-questions)及其出处。
- 各量的推导：表中链接的页面及其出处；\(\log x\approx741.6\) 的计算见计算一栏的 sha-bernoulli。
- 内部包与常数检查：paper-adriazola-route §1.3、§11；重构仓库的 `RECONSTRUCTION_STATUS.md` §§3–4、§6（三项后续任务与 54 个 `Fact` 实例）。
- 机器检查的现状：verify-mit-sutherland（2026-11-22 16:20 UTC 的状态）；repo-community-pr66 与仓库 README。
