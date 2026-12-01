## 内容

### 三条阅读路径

全书假定读者熟悉复分析与基础代数，但不一定熟悉解析数论。按读者想知道什么，可以走三条路径。

第一条路径是为想了解问题本身的读者准备的，它只用到[问题本身](#/book/part-problem)与[预备知识](#/book/part-prelim)。“核心思路”一栏中的[素数的余项与零点](#/ideas-primes-zeros)一页用很短的篇幅讲零点怎样决定素数计数的误差，以及为什么一个加权素数和在一侧的上界就够，可以作为这条路径的开头。核心是问题本身的开头三章：[黎曼 zeta 函数](#/book/p-zeta)、[黎曼猜想与临界线](#/book/p-statement)、[素数定理与显式公式](#/book/p-primes)，读完它们就知道猜想说什么、为什么它控制素数的分布。接着读[等价形式与推论](#/book/p-equivalents)与[已知的部分结果](#/book/p-known)，它们回答猜想推出什么、离它还有多远。[Dirichlet 特征与 \(L\) 函数](#/book/p-dirichlet)与[广义黎曼猜想](#/book/p-grh)两章把问题推广到算术级数，[有限域上的类比](#/book/p-function-field)与[历史上的主要思路](#/book/p-approaches)两章讲已经成功的类比与各条进攻路线。预备知识中[复分析与积分变换](#/book/p-tools)一章的工具在需要时查阅即可。熟悉 \(\zeta\) 函数的读者可以从[[riemann-hypothesis]]读起，遇到不熟悉的概念再沿页面右栏的依赖往回找。

第二条路径是为想弄清这条证明的读者准备的。先读[证明的全貌](#/book/g-idea)一章，即[[argument-architecture]]：它用六步讲完整个论证，并列出各量的大小。然后读证明直接用到的几页：问题本身中的[[riemann-zeta-function]]、[[functional-equation-zeta]]、[[dirichlet-l-function]]、[[functional-equation-dirichlet]]、[[log-derivative-l]]与[[smoothed-prime-sums]]，以及预备知识中的[[landau-nonnegative-coefficients]]。接着读[约化](#/book/part-reduction)一部中最终陈述的推导（[[endgame-reduction]]）、单侧判据（[[one-sided-criterion]]）与 \(d\) 的选取（[[choice-of-d]]），再读[格与主不等式](#/book/part-lattices)一部中的主不等式（[[main-inequality]]）与单侧界（[[one-sided-bound]]）。这两部有完整的证明，除经典结果（第 1–10 章与背景库）外，只把定理 A、B、C 当作输入；三条定理的证明在其后五部，每部开头先讲需要的背景。[阅读路径](#/path)按顺序列出读懂这条证明所需的最少概念，每一步写明为什么此时读它。

第三条路径是为想知道这份形式化声称了什么、陈述是否忠实的读者准备的。数学上只需要黎曼猜想与 Dirichlet L 函数的广义黎曼猜想的陈述，即[[riemann-hypothesis]]与[[grh-dirichlet]]两页。然后读[这份形式化](#/book/part-formalization)一部：[这份形式化与社区的核验](#/book/g-claim)一章引用他人所做的机器检查，[五条最终陈述](#/book/s-statements)一章把最终陈述逐条读成数学，[读 Lean 陈述所需的最少知识](#/book/s-bg-lean)一章给出判断陈述是否忠实所需的背景，最少要读[[final-statement-rh]]与[[statement-faithfulness]]。

已经熟悉显式公式、Landau 定理、theta 对应与 Galois 表示的读者，可以直接读“核心思路”一栏中给专家的一组，从[这一组的开篇](#/expert-intro)读起；每页末尾指出正文中完整讲述同一内容的章。

### 页头的状态标签

每个概念页的页头有一个状态标签，说明这一页把数学讲到了什么程度。标签只取七个值。前四个讲论证的深度：“书中给出完整证明”表示本页给出完整的论证，并与代码的陈述和证明步骤对过；“文字重构”表示照一份讲解文本写出论证，页面写明依据哪份文本；“文字重构（概要）”只写出论证的形状，即主要步骤与它们怎样衔接；“只读了陈述”只给出代码证明了什么，不给论证。后三个不在这条线上：“经典”是标准文献中的结果，出处写在页末；“猜想”是未解决的猜想，黎曼猜想与广义黎曼猜想的页面标这个标签；“定义”是标准的定义或代码中的定义，本身无所谓真假，只问它是否忠实于所指的对象。各标签的完整说明见[状态标签与读法](#/statuses)。

这些标签描述的是书中对数学的讲解，不是机器检查：这份形式化通过了他人的哪些检查，只在[这份形式化与社区的核验](#/book/g-claim)一章集中交代。标签也不表示真假：一步标“只读了陈述”，只说明书中还没有写出它的论证。没有任何一个标签表示黎曼猜想有了经过审阅的证明。

还没有写成正文的概念显示为提纲页：页头、摘要、计划要写的小节与依赖，并标“待展开”。

## 例子

以第一条最终陈述为例，看各页的标签怎样组合。陈述本身是黎曼猜想，[[riemann-hypothesis]]一页标“猜想”。从“每个 Dirichlet \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上不为零”推出它的那一步，[[endgame-reduction]]给出完整的证明，标“书中给出完整证明”；从素数余项的上界推出这种非零性的单侧判据（[[one-sided-criterion]]），以及由定理 A、B、C 推出主不等式（[[main-inequality]]）与单侧界（[[one-sided-bound]]）的两页，也标这个标签。定理 A、B、C 的各页则标各自讲到的深度。一条结论用到的前置各页可以停在不同的深度；依赖图与每页的“完整前置依赖”给出这些前置。这些都与机器检查无关。

再给一个具体的阅读顺序。一位熟悉复分析、想在一周内弄清猜想与这条证明的读者，可以依次读[[riemann-zeta-function]]、[[functional-equation-zeta]]、[[critical-strip-line]]、[[riemann-hypothesis]]、[[explicit-formula]]、[[rh-and-prime-error]]、[[critical-line-zeros-proportion]]，然后读[[argument-architecture]]、[[one-sided-criterion]]与[[main-inequality]]。前七页属于第一条路径，后三页属于第二条路径。

## 在本问题中的作用

黎曼猜想的现状正是这些标签要表达的东西。经典文献里它是公开问题；2026 年的形式化通过了他人的机器检查，但它的数学论证尚无经同行审阅的书面证明。只用“已证”或“未证”两个词无法准确描述这种局面；状态标签把“经典结果”“猜想”与书中讲到的论证深度分开记录，读者在每一页都能看到这一页的内容属于哪一种。全书的组织见[[guide-book-plan]]。

## 出处

- 状态标签的定义与次序：[状态标签与读法](#/statuses)。
- 他人的机器检查：[这份形式化与社区的核验](#/book/g-claim)。
- 讲解文本：[文献](#/papers)中讲解这份形式化的各份文本；本书照着讲的是 Liu，*The Rhythm of Primes*（paper-liu-rhythm），首读的提纲是 Rubinstein，*An outline of the shortened proof*（paper-rubinstein-outline）。
- 阅读路径：本书的目录与[阅读路径](#/path)。
