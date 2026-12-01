## 内容

全书的章连续编号：导读是第 0 章，其后是第 1 至 84 章，附录按字母编号。各章归成十四部，顺序就是读的顺序：先是预备知识与问题本身，然后是证明的想法与按证明的结构排列的七部，接着是背景库中的已知结果与这份形式化，最后是附录。各部之间的依赖是单向的：预备知识与问题本身自成一体，不依赖后面的章；讲证明的各部用到它们的定义与定理。

正文之外，“核心思路”一栏有七篇短文，以及给专家的一组页面（一篇导言、五个按方向的入口页与一份待读清单）。它们概括问题与这条证明的主要想法，每一篇都链接到正文中详细讲它的章。

### 预备知识

[预备知识](#/book/part-prelim)只有一章，[复分析与积分变换](#/book/p-tools)。它是后面各章的工具箱：Mellin 与 Laplace 变换、Perron 公式、移动积分路径与留数、孤立零点、Cauchy 估计、Landau 关于非负系数的定理与 Borel–Carathéodory 引理。其中 Landau 定理、Laplace 变换与孤立零点是单侧判据的工具（[[one-sided-criterion]]）。

### 问题本身

[问题本身](#/book/part-problem)有九章，按教材的顺序排列。[黎曼 zeta 函数](#/book/p-zeta)一章从 Dirichlet 级数出发，建立 \(\zeta\) 的 Euler 乘积、解析延拓、\(\Gamma\) 函数与函数方程、完备化的 \(\xi\)、平凡零点与 Hadamard 乘积。[黎曼猜想与临界线](#/book/p-statement)一章区分平凡零点与非平凡零点，证明 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上不为零，陈述猜想，并给出零点计数公式与在临界线上数零点用的 Hardy 函数。[素数定理与显式公式](#/book/p-primes)一章从 von Mangoldt 函数与 Chebyshev 函数出发，经分部求和与 Mertens 估计，推出把素数和写成零点和的显式公式及其 Guinand–Weil 形式。

接下来两章讲猜想说明了什么、已经知道什么。[等价形式与推论](#/book/p-equivalents)一章收集素数误差项、Schoenfeld 显式界、Lindelöf 猜想以及 Robin、Li、Nyman–Beurling 与 Weil 的判据。[已知的部分结果](#/book/p-known)一章讲零点无区域、零密度估计、Turán 的幂和方法、临界线上零点的比例与数值验证。

后面四章把问题放进更大的背景。[Dirichlet 特征与 \(L\) 函数](#/book/p-dirichlet)一章建立特征、Gauss 和与 Dirichlet L 函数的 Euler 乘积、函数方程以及在 \(\operatorname{Re}s=1\) 上的非零性；[广义黎曼猜想与算术级数中的素数](#/book/p-grh)一章陈述广义黎曼猜想，并讲无条件的结果：算术级数中的素数定理、可能的例外零点、Siegel、Linnik 与 Gallagher 的定理。[有限域上的类比](#/book/p-function-field)一章讲曲线的 zeta 函数、Hasse–Weil 界与 Weil 猜想，那里类似的陈述已是定理；[历史上的主要思路](#/book/p-approaches)一章概述各条进攻路线及其停下的地方。

### 证明

[证明的想法](#/book/part-idea)一部先给出整个证明的全貌（[[argument-architecture]]）。要证的是：对每个 Dirichlet 特征 \(\chi\)，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零（\(\chi\) 为主特征时除去 \(s=1\)）；由函数方程，它推出黎曼猜想与 Dirichlet \(L\) 函数的广义黎曼猜想（[[endgame-reduction]]）。单侧判据把这种非零性归结为一个素数余项的上界 \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\)，余项只计入 \(K=\mathbb Q(\sqrt{-d})\) 中不分裂的素数，即惰性的素数与 \(d\)（[[one-sided-criterion]]，[[choice-of-d]]）。这个上界来自一个 Gram 行列式：它的向量的坐标是 CM 椭圆曲线的 theta 函数的导数，在惰性素数处有很高的可除性；定理 A 与 B 从上方、定理 C 从下方界定这个行列式，主量相消，剩下主不等式 \(m\cdot\mathrm{rem}\le f\,a\log^5b\)（[[main-inequality]]）；除以 \(m\ge\sqrt x\) 就得到指数 \(\tfrac12\)（[[one-sided-bound]]）。这一部的另外两章讲这条思路的来源，即 Chebyshev 与 Stepanov 的“大小对可除性”，以及相关的斜率方法与插值行列式。

其后七部按证明的结构排列。[约化](#/book/part-reduction)一部证明最终陈述的推导、单侧判据与 \(d\) 的选取；[格与主不等式](#/book/part-lattices)一部由定理 A、B、C 推出主不等式与单侧界。这两部给出完整的证明，除经典结果（第 1–10 章与背景库）外，只把定理 A、B、C 当作输入。[theta 函数的导数](#/book/part-derivatives)一部讲可除性的来源；[上界：复合提升](#/book/part-upper)与[张成：二阶矩](#/book/part-spanning)两部分别讲定理 A 与定理 B；[下界：行列式与一次提升](#/book/part-determinant)与[下界：同余](#/book/part-congruences)两部讲定理 C。每一部开头先讲本部需要的背景，背景放在第一次需要它的那一部，后面的部链接回来。

### 背景库与这份形式化

[背景库中的已知结果](#/book/part-library)一部对应代码中收放已知结果的背景库：每章写出陈述、文献出处，以及代码用的是哪一种形式，它常常比已发表的形式弱。[这份形式化](#/book/part-formalization)一部讲书中所讲的 Lean 代码本身：它声称证明了什么，他人对它做了哪些机器检查（[这份形式化与社区的核验](#/book/g-claim)）；五条最终陈述怎样读成数学（[五条最终陈述](#/book/s-statements)）；它与紧凑版及更早的原始归档的关系（[版本与所钉的提交](#/book/f-versions)）；以及读懂这些陈述所需的最少的 Lean 知识（[读 Lean 陈述所需的最少知识](#/book/s-bg-lean)）。

### 附录

[附录](#/book/part-appendix)有四个：A 是符号与 Lean 名的对照；B 是讲解文本中的陈述与代码声明的对应表；C 对照各份讲解文本，并列出它们与代码不一致的地方；D 说明原始路线存档在哪里。

## 例子

一个实部大于 \(\tfrac12\) 的零点在问题本身、最终陈述与证明中各出现一次，可以作为全书的一条线索。设 \(\zeta\) 有零点 \(\rho=0.6+100i\)。在[素数定理与显式公式](#/book/p-primes)一章的显式公式中，平滑的 Chebyshev 函数 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) 满足
\[
G(x)=\log2\pi+\sum_{\rho}\frac{x^{\rho}}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
零点和绝对收敛。\(\rho\) 与它的共轭贡献 \(2\operatorname{Re}\bigl(x^{\rho}/(\rho(1-\rho))\bigr)\)，振幅是 \(2x^{0.6}/|\rho(1-\rho)|\approx2.0\cdot10^{-4}\,x^{0.6}\)。如果其余零点都在临界线上，它们的贡献合计不超过 \(\sqrt x\sum_\rho|\rho|^{-2}=(2+\gamma-\log4\pi)\sqrt x\approx0.0462\sqrt x\)。两者之比约为 \(4.33\cdot10^{-3}\,x^{0.1}\)，在 \(x\approx4.3\cdot10^{23}\) 处超过 \(1\)。所以这样的零点在一切数值表里都看不出来，但在足够大的 \(x\) 上会让 \(G(x)\) 正负两侧都超过 \(x^{1/2+\varepsilon}\)（\(\varepsilon<0.1\)）。

在[五条最终陈述](#/book/s-statements)中，排除这样的零点正是其中一条：\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零，\(\chi\) 取模 \(1\) 的平凡特征时 \(L(s,\chi)=\zeta(s)\)。在证明中，它是模 \(q_0\) 的主特征的 \(L\) 函数 \(\zeta(s)\prod_{p\mid q_0}(1-p^{-s})\) 的零点；对选得合适的素数 \(d\)，它是素数余项 \(R_{q_0}\) 的变换在 \(\rho\) 处的一个极点，留数不为零。单侧判据说明：只要对该类中的每个素数 \(d\)，都有 \(R_{q_0}(x)\le x^{\beta-1}\)（\(x\) 充分大），其中 \(\tfrac12<\beta<0.6\)，这样的极点就不存在（[[one-sided-criterion]]）。证明的其余部分就是证明这个上界，而且 \(\beta\) 可以取任何大于 \(\tfrac12\) 的数。

## 在本问题中的作用

全书的组织反映了问题与这条证明的逻辑结构。黎曼猜想本身与它的经典理论在[问题本身](#/book/part-problem)，所需的复分析工具在[预备知识](#/book/part-prelim)，那里的结果都是标准文献中的定理。[证明的想法](#/book/part-idea)一部给出整个论证，其后七部按论证的结构展开，[这份形式化](#/book/part-formalization)一部说明所讲的 Lean 代码陈述了什么。读者可以只读问题本身，也可以按[[guide-how-to-read]]中的路径跳到后面各部。

## 出处

- 各部的划分与各章的内容：本书的目录。
- 论证的结构与各部分所在的部：[[argument-architecture]]；Liu，*The Rhythm of Primes*，§2；Rubinstein，*An outline of the shortened proof*，§0。
- 例子中的公式：Davenport 2000（davenport-2000）的显式公式；常数 \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\)（在黎曼猜想之下）由 Hadamard 乘积推出，见 Davenport 2000；数值用 mpmath 1.3.0 计算。
