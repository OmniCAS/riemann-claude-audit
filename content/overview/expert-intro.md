这一栏写给已经熟悉某个方向的数学家。证明分成几块，每块用到一个领域的工具；五个方向页各为一类读者写出这一块证明了什么、与别的块怎样衔接、用到哪些标准结果、哪里看起来是新的、从哪里读起，以及哪些步骤还没有人写出可读的证明。最后一页把各文本都没有给出可读证明的陈述列成清单，并列出想请专家回答的问题。

## 这一栏写什么

每个方向页都按同样的六节写：

1. 这一块证明了什么：用数学语言写出的精确陈述，假设齐全；
2. 与其他块的接口：它从别的块拿什么、交给别的块什么；
3. 用到的标准结果：出处，以及代码用的是原结果、较弱的形式还是变体；
4. 看起来新的地方：代码与主线文本都找不到出处的步骤；
5. 从哪里读起：书中的章与页；
6. 还没有可读证明的步骤：并入[待读清单](#/expert-questions)。

各页沿用正文的记号。初读建议先读[证明的全貌](#/book/g-idea)（[[argument-architecture]]）与[三条定理与主不等式](#/book/l-main)（[[main-inequality]]），再读“核心思路”前七页中的[三条定理：相消与二分之一](#/ideas-cancellation)，然后选一个方向。

## 五个方向

1. [解析数论](#/expert-analytic)：单侧判据、\(d\) 的选取、两个截断与素数定理、数据的存在，以及主不等式推出的指数 \(\tfrac12\)。
2. [复乘与形式群](#/expert-cm)：CM 椭圆曲线的 theta 函数的导数在不分裂的素数处的可除性，它的计数与可达。
3. [酉群与 theta 对应](#/expert-unitary-theta)：酉群之间的提升链与沿定酉群的复合提升、seesaw 恒等式、复合提升的可除性与大小（定理 A），以及一次提升的范数与链的分解（定理 C 的上半）。
4. [自守形式与 Poincaré 级数](#/expert-automorphic)：Poincaré 映射的二阶矩与张成定理（定理 B），以及重数相等所用的迹公式。
5. [Galois 表示与 p 进 Hodge 理论](#/expert-galois)：提升之间的同余、分母的界、Selmer 群与扭（定理 C 的下半）。

另有[待读清单与给专家的问题](#/expert-questions)。

## 状态

一条陈述后面的标签，是正文中讲同一条陈述的那一页给这条陈述的状态，所以读者在两处看到的是同一个标签（[状态标签与读法](#/statuses)）。多数情形这就是那一页的状态；一页中另有经典的定理或只陈述的定理时，按它自己的状态标，[陈述依赖图](#/statement-graph)也这样标。在这一栏中：

- {{status:proof}}：书中给出完整证明，并与代码的陈述对过。约化与“由三条定理推出主不等式”两组（第 11–25 章）多数是这个标签。
- {{status:sketch}}：书给出证明的框架，有些步骤只陈述，在出现处注明。
- {{status:statement}}：书只读了陈述，即代码中的声明、代码自带的结果索引与文件头中关于文献的说明，不给论证。第 26–68 章目前多是提纲页，这一栏对它们的描述都是这个层次。陈述中的常数与量词照代码写；内部的定义（标签、迹、扭的正则性等）只说到能读懂陈述为止。
- {{status:classical}}：文献中的结果；代码重新证明时若只用了较弱的形式，在“用到的标准结果”一节写明。

一个标签只修饰它所在的那一条陈述；一条结论的可靠程度不超过它所用到的最弱的一步。第 11–25 章的各条陈述之间谁用到谁，见[陈述依赖图](#/statement-graph)。机器检查不是逐条的标签：这份形式化通过了他人的哪些检查，只在[这份形式化与社区的核验](#/book/g-claim)一章交代。这一栏不说、也不暗示黎曼猜想有了证明：这份形式化通过了他人的机器检查，数学论证还没有经同行审阅的书面证明。

## 共同的记号

参数是 \(18480\) 的倍数 \(q_0\) 与素数 \(d\equiv q_0/2-1\pmod{q_0}\)；\(K=\mathbb Q(\sqrt{-d})\)，\(\chi_d=(\cdot/d)\)。对大整数 \(x\)，数据给出尺度 \(x<x_1<b\)、\(a=xb\)、提升的个数 \(m\in[\sqrt x,2\sqrt x]\)、秩 \(r\in[x^5,3x^5]\)、\(k=r+1-m\)、\(t=5r\)、CM 域 \(E=K(\zeta_{q_1})\) 及其 \(f\) 个无穷位构成的群 \(\Phi\)、\(a\)-位 \(\Phi_a\) 与 \(b\)-位 \(\Phi_b\)、权 \(\kappa\)、素数 \(M=p_0p_1\) 与层 \(N\)、周期 \(\Omega\)。目标空间 \(\mathcal T\) 的维数记为 \(D\)，主量记为 \(h\)，余项记为 \(\mathrm{rem}\)，误差单位是 \(fa\log^3b\)。各量的大小见[[sizes-of-data]]，记号与 Lean 名的对照见[[symbol-table]]。

## 讨论

讨论请写在所在章的评论串里：每个概念页的留言都归到它所在的章。更广泛的社区协同消化与拆解讨论，主要在公开的 GRH Polymath Zulip 平台上进行（见出处）。

## 出处

- 各方向页的陈述取自 repo-grh-lean 提交 `72fead10` 的 `INDEX.md`、`GUIDE.md` 与各文件头，以及 Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)）§2 与第二到第六部分；“只读了陈述”的部分没有与证明对过。
- 首读的提纲：Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)）；习题讲义：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)）及其站内托管的 9 页总览（[paper-nelson-overview](#/paper/paper-nelson-overview)）。
- 公开社区讨论：GRH Polymath 发起公告（[blog-tao-polymath](#/paper/blog-tao-polymath)）与公开平台（[zulip-rh-polymath](#/paper/zulip-rh-polymath)）。
- 状态的定义与次序：[状态标签与读法](#/statuses)。
