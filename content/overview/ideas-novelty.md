这条路线把许多已知的工具组合在一起。哪些部分是新的，各份重构与评论者的说法相近，又不尽一致。下面先列出各方一致认为新的部分，再列出标准的部分与有争议的判断，最后转述专家的态度与批评。这些判断都来自未经同行评审的导读、重构与公开评论，不是对论证正确性的结论；论证本身还没有经人审阅的完整证明（[[no-human-proof]]）。

## 各方一致认为新的

读代码的几份重构一致认为，新意在于用 theta 提升链代替 Stepanov 的重数，并让它在素数估计中真正产生收益（[用 theta 提升链代替重数](#/ideas-chain-slopes)）{{status:reconstruction}}。最接近的先例是 Rallis 的提升塔（[[theta-towers-stable-range]]），但链上的空间都是定号的，经典的稳定范围定理不能直接搬用；一份端到端的重构说，它找不到这条链、链长的选取以及 Vandiver 的弱化的先例。一份只讲 \(\zeta\) 的导读把新意概括为一个组合：迭代提升作为重数的来源，经格的斜率比较可除性与大小并精确到一次项，从而得到 \(G\) 的单侧界。

一份逐行对照代码的导读列出链上十条找不到文献的陈述（[[ten-no-reference-statements]]）：2 幂分圆塔上可除性不超过大小的单侧不等式、非拟分裂酉群上 theta 积分成比例、沿整条链的 seesaw 恒等式、惰性素数处修正 theta 核的整性、不同提升链的近正交、所有提升的代价界、扭位处整性损失由 \(\text{Ш}\) 长度控制、签名 \((p,q)\) 的平均高度下界、加部的多项式界与 \(H^2\) 的有效有限性界。它们都在开发中被证明，但没有已发表的对应 {{status:statement}}；这份导读还指出两条陈述比文献中的版本弱，其中一条并不是局部 Langlands 对应。另一份文献归属笔记刻意不作新旧判断，只追溯各部分的出处，从 Landau、Turán、Weil 一直到 Bost、Kudla、Rallis、Chowla–Selberg、Kato 与 Ferrero–Washington；一份长篇讲解也不作判断。

## 标准的部分

末端推导只用函数方程与 Euler 因子（[末端推导](#/book/s-endgame)）。Bost 斜率不等式、Harder–Narasimhan 滤过、Siegel 质量公式、Chowla–Selberg 公式、Stickelberger 定理与 Ferrero–Washington 定理都是经典的 {{status:classical}}。宿主域与辅助素数一步用的是均方估计与零密度估计这类标准工具，几份重构都说它不循环。Galois 一侧的深输入之一是 Kato 的 Euler 系：一位研究 Euler 系与 \(p\) 进 \(L\) 函数的数论学者在论坛上指出，开发中用到的形式是 Kato 定理的已知强度，相关的 \(L\) 值在 \(s=1\)，离中心足够远，不会为零（[[euler-systems]]、[[one-character-congruence-oc]]）。

## 有争议的判断

带窗口的 Landau 判据属于 Landau、Guinand–Weil 与 Turán 幂和方法的经典传统，它的每一步都有来源（[[windowed-landau-criterion]]、[[turan-power-sum]]）。找不到整体文献的是另一步：把 \(2\) 幂分圆塔上一族 CM 域的“可除性不超过大小”，经一个恒等式与一次平均，变成 \(G_\psi\) 的单侧上界。

> 说法不一。Vandiver 的弱化是否新。公告与两份重构认为这是没有先例的陈述；一份导读只说它在 Lean 中被证明，并提到已有部分发表的定量界（[[vandiver-weakening-idea]]、[[algebraic-k-theory]]）。

> 说法不一。Behrend 集的作用。一位数论学者在论坛上说，证明中某一部分——据上下文是 Behrend 集那部分——可能是最原创的；公告本身却说 Behrend 的技巧显然不必要。几份重构说它被用来选取 Iwasawa 塔中的位置，一份依赖索引却显示开发自带的 Behrend 集不在实际用到的路径上。一种调和的读法是：用到的是 Mathlib 中的 Behrend 球面构造，开发自带的定义是早期的表述（[[behrend-construction]]、[[window-lemma]]）。

此外还有公告与代码对不上的几处：公告第 1 步的 Stepanov 行列式与“\(\tfrac23\)”在代码中没有找到对应，第 3 步的路径二次型只找到部分计数恒等式；各方一致认为这些是早期的想法（[[announcement-comparison]]、[[accounts-discrepancies]]）。

## 一览

| 成分 | 判断 |
|---|---|
| 末端推导 | 标准 |
| 带窗口的 Landau 判据 | 经典传统中的工具，各步有来源 |
| 从塔上的可除性到 \(G_\psi\) 的单侧界 | 整体推导找不到文献 |
| 惰性素数恒等式与平衡恒等式 | 初等的特征正交性，用法是新的 |
| Bost 斜率不等式与 Harder–Narasimhan 滤过 | 标准 |
| 以 theta 提升链代替重数，并产生收益 | 新，各方一致 |
| 链长 \(m\approx\sqrt x\) | 新，各方一致；平衡的算术是初等的 |
| 惰性素数处 theta 核的整性、不同提升链的近正交、所有提升的代价界 | 找不到文献 |
| 宿主域与辅助素数的选取 | 标准工具，不循环 |
| \(\text{Ш}\) 的窗口界，即 Vandiver 的弱化 | 多数认为新，有一份持保留 |
| Kato 的输入 | 已知强度 |
| Behrend 集 | 有争议 |

各条的依据见[十条找不到文献的陈述](#/book/ap-noref)与[各文本对照](#/book/ap-comparison)。

## 专家的态度与批评

一位分析学家在博客评论中说，传统看法认为纯解析的方法不够，主要路线在自守形式、代数数论与算术几何；这份证明看来把这些都用上了，消化它需要时间。这不是批评，但它说明初等的 Stepanov 类比与实际所需的机器之间差距很大。据新闻报道，主持核验流程的一位数论学者说，人们还说不清论证背后的数学原因（[核验现状](#/book/ap-status)）。另一位数论学者经新闻转引，说公告的文字混乱难解；还有一位被转述批评公告中有无意义的陈述，这条转述的上下文没有核实。公告本身预期论证会大幅简化。

批评也指向具体之处 {{status:statement}}。公告第 2 步的指数在最简单的例子上核不出来（[新的“整数”](#/ideas-cm-integers)）；公告脚注中的有限域玩具照字面并不成立（[由此往下](#/ideas-explorations)）；一篇科普文章指出，证明没有给出零点的谱解释，也就是没有 Hilbert–Pólya 算子（[[hilbert-polya-idea]]）；AI 写成的读法会引用不在依赖中的声明。论坛上也有人粗略猜测新内容占一到两成，或按代码行的重复率作估计，这些都不是数学判断。

## 出处

- 主线论文（paper-adriazola-route）§1 与 §10（Rallis 的提升塔是最接近的先例；“We could not find a precedent for the chain of theta lifts”；链长的选取与 Vandiver 的弱化无先例）。
- 代码地图导读（paper-jaswal-zenodo）表 1（十条无文献陈述）、Remark 3.7（“We know of no reference for the deduction as a whole”，指把 \(2\) 幂分圆塔上的“可除性不超过大小”变成 \(G_\psi\) 单侧界的整体推导，不是窗口判据）；Row0b 与 RecTExists 弱于文献，后者不是局部 Langlands 对应。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.9（Behrend 的调和读法）、§I.11（新的是组合；Vandiver 的弱化在 Lean 中证明，Soulé 有部分已发表的定量界）。
- 文献归属笔记（paper-zhang-ihes）§0 与图 1–4（只追溯出处，窗口判据归入 Landau、Guinand、Turán、Weil 的传统）；长篇讲解（paper-kramer-unpacking）不作新旧判断。
- Behrend：Bartosz Naskręcki 在 Lean Zulip #general 主帖 2026-11-20 22:18 的帖子（zulip-main；所指部分以截图给出，本书未见）；公告（alpoge-remark）时间线第 19 条与脚注 7（Behrend 技巧“显然不必要”）；Jinho Noh 的依赖索引（data-noh-backbone）显示开发自带的 Behrend 集未被使用。
- David Loeffler，Lean Zulip #general 2026-11-21 08:08（zm-loeffler-kato）：KatoTwoW 是 Kato 定理的已知强度。
- Terence Tao，博客 2026-11-20 的帖子与他的回复 699598（blog-tao、forum-tao-comments）。
- Kevin Buzzard：据 Al Jazeera 2026-11-21 的报道（news-aljazeera）。Andrew Granville：Nature 的报道（news-nature），称发布的东西“garbled”。Maksym Radziwiłł：Quanta 的转述（news-quanta），上下文未核实。
- 公告（alpoge-remark）：时间线第 1、3、14 条；预期大幅简化。公告与代码的对照见 [[announcement-comparison]]。
- Bret Kerr，“The Proof With No Hamiltonian”，Substack，2026-11-23，https://bretkerr.substack.com/p/the-proof-with-no-hamiltonian。
- 论坛上的粗略估计：Joseph Myers（zulip-main，2026-11-20 23:44，自称瞎猜，一到两成）；Ethan Bodzioney（按行重复率 79.1%，方法粗糙）。AI 读法引用不在依赖中的声明：Jonas Whidden 的帖子与 Ishaan Dixit 的核查（zulip-main，2026-11-21 00:14 与 03:01）。
