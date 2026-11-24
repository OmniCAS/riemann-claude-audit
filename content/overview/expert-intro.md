这一组十页写给已经熟悉背景的读者，讲 2026 年 11 月公布的一份 Lean 4 开发所走路线的设计：要证明的不等式是什么形状，重数从哪个构造来，指数 \(\tfrac12\) 从哪里来，哪些输入只用来控制损失，这一机制在别处还能给出什么。本页说明这条路线声称了什么、核验到哪里、状态记号怎样读，以及各页的安排。

## 声称了什么，核验到哪里

代码把下面两条陈述写成 Lean 定理：\(\zeta(s)\neq0\) 对 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 成立；对每个 Dirichlet 特征 \(\chi\)，只要 \(\chi\) 不是主特征或 \(s\neq1\)，\(L(s,\chi)\neq0\) 对 \(\operatorname{Re}s>\tfrac12\) 成立。第三方报告，归档在只用三条标准公理的情况下编译通过，并且独立实现的内核接受它的证明。

本书用 comparator 认证的只有末端推导：从对一切 Dirichlet 特征的半平面非零陈述 (ZF*) 推出五个最终定理，只用 Mathlib 中的十条标准事实 {{status:certified}}。(ZF*) 与只对本原特征的 (ZF) 等价，这一步靠非本原特征多出的 Euler 因子不为零，是经典的，不在这次 comparator 核验之内（[[zf-statement]]、[[endgame-reduction]]）。

论证的其余部分以两种形式存在：约 17.5 万个 Lean 文件，以及几份书面重构，即主线论文、\(\zeta\) 情形导读、代码地图导读、长篇讲解、文献归属笔记与架构导读。每一份只读了代码的一部分，没有一份读完全部；它们都借助 AI 写成，都没有经过审阅。至今没有经人审阅的完整证明（[[no-human-proof]]）。这些页面不说黎曼猜想或广义黎曼猜想有了证明：这条路线声称了它们，这一声称所依靠的是机器接受的 Lean 证明，而它的数学还没有被人完整地写出和检查。

## 写给谁

读者应当已经知道显式公式、Landau 定理、Stepanov 方法、Hermite 格的 Arakelov 次数、theta 对应与 Galois 上同调。这些背景这里不讲。这里讲的是设计：论证的每一部分为什么是这个形状，它替换了经典原型中的哪一部分，以及证明的重量落在哪里。

[正文](#/book)按研究生能读的程度给出完整的叙述，这一组沿用正文的记号，每页末尾指向正文中详细处理同一内容的章节与概念页。“核心思路”一栏前面九篇短文是写给一般读者的同一题材的入门。

## 状态记号

这一组页面上的状态记号，总是正文中讲同一条陈述的那一页的状态，所以读者在两处看到的是同一个标签。具体地：

- 经典结果标 {{status:classical}}。
- 在书中有完整证明的陈述，标正文那一页的状态，通常是 {{status:classical}} 或 {{status:paper}}。
- 在代码中陈述并被使用、书面重构还不完整的陈述，同样标正文那一页的状态。例如 [[sha-window-bound-v]] 标 {{status:unverified}}；惰性素数处修正核的整性、沿链的 seesaw 恒等式、协体积界与近正交标 {{status:paper}}；[[window-inequality]] 与 [[zf-statement]] 标 {{status:unverified}}：它们的 Lean 证明已由他人用独立内核检查过，但书面证明不完整。正文中还没有对应页面的陈述标 {{status:unverified}}；代码中的定义，例如链的提升公式，标 {{status:definition}}。
- 解释与启发式说明不加记号，正文用文字说明。对各份文本说了什么的转述不加记号。最终定理的依赖闭包之外的陈述也不加记号，例如[这一机制给出什么](#/expert-gives)中 \(K\) 理论的那条界：对最终定理的核验不覆盖它。

各个标签的含义与全站相同。{{status:third-party}} 指他人报告的机器检查，例如构建、内核重放与独立检查器，本书没有复现；它说的是 Lean 内核接受了证明，不说有人读懂了其中的数学。{{status:paper}} 指有书面重构给出这一步的论证；这些重构，包括本书自己写出的证明，都没有经人审阅。{{status:certified}} 只出现在末端推导上，指本书自己的 comparator 运行。全站状态按证据由强到弱是认证、第三方核验、代码审查、文字重构、未追踪（[状态标签与读法](#/statuses)）。一个记号只修饰它所在的那一条陈述；一条结论的可靠程度不超过它所用到的最弱的一步。

## 各页的安排

1. [要证明的不等式](#/expert-criterion)：解析的目标，以及为什么稀疏窗口上的单侧界就够。
2. [模板：Stepanov 方法](#/expert-stepanov)：有限域上的原型，各部分的命名。
3. [数域上的零点对极点](#/expert-bost)：Bost 斜率不等式与“可除性对大小”，以及比较为什么必须精确到一次项。
4. [新的整数](#/expert-integer)：CM 点处 theta 函数的 Taylor 系数；它在惰性素数处的可除性减去大小，恰好是 \(G-G_\chi\)。
5. [提升链给出的重数](#/expert-chain)：整数上缺少的重数怎样由一条 theta 提升链提供。
6. [记账与指数二分之一](#/expert-accounting)：七个格不等式，以及误差在链长 \(\sqrt x\) 处的平衡。
7. [控制损失的输入](#/expert-inputs)：宿主域、辅助素数、Tate–Shafarevich 群的窗口界与阿基米德侧的输入。
8. [这一机制给出什么](#/expert-gives)：有限域上、其他 \(L\) 函数、\(K\) 理论中的副产品，一般原则与公开问题。

A. [Hexagon 预印本的检查](#/expert-hexagon)（附录）：逐步检查一份按有限域形式写出的 Deligne 界短证明。

## 书中对应的章节

- 整个论证的一章概述：[证明的想法](#/book/g-idea)，从 [[argument-architecture]] 读起。
- 声称了什么与最终陈述：[声称与核验](#/book/g-claim)、[五条最终陈述](#/book/s-statements)。
- 末端推导与它的认证：[末端推导](#/book/s-endgame)，[[zf-statement]]、[[endgame-reduction]]。
- 他人所做的核验进行到哪里：[核验现状](#/book/ap-status)，以及导读页[第三方核验](#/third-party)、[核验现状](#/verification-status)与[本书的 comparator 核验](#/our-check)。
- 各份重构的对照：[各文本对照](#/book/ap-comparison)。

## 出处

- 公告（alpoge-remark）：最终定理的陈述，以及把论证称为 Stepanov 方法的后裔。
- 归档（alpoge-lean-archive）：五个最终定理；文件数见[目录层导入图](#/code-graph)。
- 书面重构：主线论文（paper-adriazola-route）、\(\zeta\) 情形导读（paper-rubinstein-zeta）、代码地图导读（paper-jaswal-zenodo）、长篇讲解（paper-kramer-unpacking）、文献归属笔记（paper-zhang-ihes）、架构导读（paper-naskrecki-guide）；各自的范围见[文献](#/papers)。
- 机器核验的范围与日期：[第三方核验](#/third-party)、[核验现状](#/verification-status)；末端推导的认证：[本书的 comparator 核验](#/our-check)。
- 状态记号：每个记号取自正文中讲同一条陈述的概念页的状态；全站状态的定义与强弱顺序见[状态标签与读法](#/statuses)。
