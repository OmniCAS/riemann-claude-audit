## 内容

### 陈述

在半平面 \(\operatorname{Re}s>1\) 上，[[riemann-zeta-function]]由一个绝对收敛的级数和一个 Euler 乘积给出：
\[
\zeta(s)=\sum_{n=1}^{\infty}\frac1{n^{s}}=\prod_{p}\Bigl(1-\frac1{p^{s}}\Bigr)^{-1}.
\]
乘积收敛，每个因子都不为零，所以 \(\zeta\) 在 \(\operatorname{Re}s>1\) 上没有零点。\(\zeta\) 可以延拓为整个复平面上的亚纯函数，唯一的极点是 \(s=1\) 处留数为 \(1\) 的单极点。完备化的函数
\[
\xi(s)=\tfrac12\,s(s-1)\,\pi^{-s/2}\,\Gamma\bigl(\tfrac s2\bigr)\,\zeta(s)
\]
是整函数，满足[[functional-equation-zeta|函数方程]] \(\xi(s)=\xi(1-s)\) 以及 \(\xi(\bar s)=\overline{\xi(s)}\)。由函数方程，\(\zeta\) 在 \(\operatorname{Re}s<0\) 中的零点恰好是 \(s=-2,-4,-6,\dots\)，它们来自 \(\Gamma(s/2)\) 的极点，称为[[trivial-zeros|平凡零点]]。其余的零点称为**非平凡零点**，它们恰好是 \(\xi\) 的零点。因为 \(\zeta\) 在直线 \(\operatorname{Re}s=1\) 上也不为零，再由函数方程，非平凡零点都落在临界带 \(0<\operatorname{Re}s<1\) 内，并且关于实轴和关于临界线 \(\operatorname{Re}s=\tfrac12\) 对称（[[critical-strip-line]]）。

**黎曼猜想**（Riemann Hypothesis，简称 RH）断言：\(\zeta\) 的每个非平凡零点 \(\rho\) 都满足 \(\operatorname{Re}\rho=\tfrac12\)。等价地，实变量的偶函数 \(\Xi(t)=\xi(\tfrac12+it)\) 只有实零点。零点的个数是已知的：虚部在 \((0,T]\) 中的非平凡零点有 \(\frac{T}{2\pi}\log\frac{T}{2\pi e}+O(\log T)\) 个（[[zero-counting-riemann-von-mangoldt]]），猜想说的是它们全部在一条直线上。精确的陈述与它的各种等价形式见[[riemann-hypothesis]]。

### 素数

记 \(\pi(x)\) 为不超过 \(x\) 的素数个数，\(\psi(x)=\sum_{n\le x}\Lambda(n)\) 为[[chebyshev-functions|Chebyshev 函数]]。素数定理说 \(\pi(x)\sim x/\log x\)，等价地 \(\psi(x)\sim x\)。误差的大小由 \(\zeta\) 的零点决定，这是[[explicit-formula]]的内容：对不是素数幂的 \(x>1\)，
\[
\psi(x)=x-\sum_{\rho}\frac{x^{\rho}}{\rho}-\log 2\pi-\tfrac12\log\bigl(1-x^{-2}\bigr),
\]
其中 \(\rho\) 取遍非平凡零点，求和按 \(|\operatorname{Im}\rho|<T\)、\(T\to\infty\) 对称地取极限。每个零点贡献一个大小为 \(x^{\operatorname{Re}\rho}/|\rho|\) 的振荡项。记 \(\Theta\) 为非平凡零点实部的上确界，那么 \(\psi(x)-x=O(x^{\Theta}\log^2x)\)，并且对任何 \(\varepsilon>0\) 都不是 \(O(x^{\Theta-\varepsilon})\)。因此误差项的指数就是 \(\Theta\)，而黎曼猜想等价于
\[
\pi(x)=\operatorname{li}(x)+O\bigl(\sqrt x\log x\bigr),\qquad \operatorname{li}(x)=\int_0^x\frac{dt}{\log t}\ \text{（主值）},
\]
即素数的个数与它的光滑近似只差 \(\sqrt x\) 的量级（[[rh-and-prime-error]]）。无条件地，目前连 \(\Theta<1\) 都不知道；已知最好的误差项是 \(x\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\)，比 \(x^{1-\delta}\) 大得多。

### 历史

1859 年，Riemann 在一篇八页的论文里把 \(\zeta\) 当作复变量的函数来研究：他证明了延拓与函数方程，写出了用零点表示素数计数的公式，并说 \(\Xi\) 的零点很可能全是实数。这就是黎曼猜想。1896 年 Hadamard 与 de la Vallée Poussin 证明了 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上没有零点，由此得到素数定理；1901 年 von Koch 证明了上面的误差项与黎曼猜想等价。1900 年 Hilbert 在巴黎的国际数学家大会上把它列为第八问题，2000 年它又成为 Clay 研究所的七个千禧年问题之一。

此后的部分结果大致有四类（详见[已知的部分结果](#/book/p-known)一章）。临界线上的零点：Hardy 在 1914 年证明有无穷多个，Selberg 在 1942 年证明占正比例，Levinson（1974）、Conrey（1989）把比例提高到三分之一、五分之二以上，目前已知超过 \(5/12\)（[[critical-line-zeros-proportion]]）。零点无区域：de la Vallée Poussin 的 \(\sigma>1-c/\log|t|\) 被 Vinogradov 与 Korobov（1958）改进到 \(\sigma>1-c(\log|t|)^{-2/3}(\log\log|t|)^{-1/3}\)，但宽度仍随 \(|t|\) 趋于零（[[zero-free-region-zeta]]）。零密度估计：偏离临界线的零点即使存在也很少，2024 年 Guth 与 Maynard 得到 \(N(\sigma,T)\le T^{30(1-\sigma)/13+o(1)}\)（[[zero-density-estimates]]）。数值验证：虚部不超过 \(3\cdot10^{12}\) 的非平凡零点都在临界线上（[[numerical-verification-rh]]）。另一方面，有限域上曲线的类比由 Weil 在 1948 年证明，Deligne 在 1974 年推广到有限域上一切光滑射影簇（[[weil-conjectures]]），这为整数情形提供了模型，但它的证明不能直接搬过来。

### 现状

在已发表并经过审阅的数学文献中，黎曼猜想仍是公开问题，上面的部分结果都远不足以推出它。2026 年 11 月 20 日公布的一份 Lean 4 形式化（约 17.5 万个文件、1700 余万行，建立在 Mathlib 之上）声称给出了黎曼猜想以及 Dirichlet L 函数的广义黎曼猜想的证明。它的最终定理只用 Mathlib 中 \(\zeta\)、Dirichlet 特征与 \(L\) 函数的标准定义，忠实地陈述了这两个猜想。整个证明归结为一条深部陈述：对每个本原 Dirichlet 特征 \(\chi\)，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零；从这条陈述推出最终定理的末端推导，经本书的 comparator 核验认证。对整个形式化的机器检查来自第三方：构建与公理检查、官方内核对全部模块的逐个重放、几个独立实现的检查器对导出证明的检查都报告通过；截至 2026 年 11 月 22 日，官方内核对完整导出的那一遍与 comparator 的全流程仍在运行，本书没有复现这些检查。至今没有经人审阅的完整自然语言证明：几份由 AI 协助写成、未经审阅的重构给出了证明路线与部分步骤的论证，另一些深部步骤还没有人追踪到代码。准确的说法是：有一份陈述忠实、多项机器检查报告通过的形式证明，它的数学还没有被人读懂和审阅。事件与核验的经过见[核验与代码](#/book/part-event)。

## 例子

前十个非平凡零点是 \(\tfrac12+i\gamma\)，其中
\[
\gamma=14.1347,\ 21.0220,\ 25.0109,\ 30.4249,\ 32.9351,\ 37.5862,\ 40.9187,\ 43.3271,\ 48.0052,\ 49.7738 .
\]
虚部在 \((0,100]\) 中的零点有 29 个，在 \((0,1000]\) 中有 649 个，它们都在临界线上。

显式公式可以直接验算。取 \(x=100\)，按素数幂相加得 \(\psi(100)\approx94.045\)。公式中不含零点的部分是 \(100-\log2\pi-\tfrac12\log(1-10^{-4})\approx98.162\)；每对共轭零点贡献 \(-2\operatorname{Re}(x^{\rho}/\rho)\)，第一对的振幅是 \(2\sqrt{100}/|\rho_1|\approx1.41\)。依次加入前 1、10、100、200 对零点，右边分别是 \(97.104\)、\(95.040\)、\(93.670\)、\(93.722\)，围绕真值振荡着收敛；零点和只条件收敛，所以收敛得很慢。

误差项的量级可以从素数计数中看出（\(\pi(x)\) 是精确值）：

| \(x\) | \(\pi(x)\) | \(\operatorname{li}(x)-\pi(x)\) | \(\pi(x)-x/\log x\) | \(\sqrt x\log x/(8\pi)\) |
|---|---|---|---|---|
| \(10^{6}\) | \(78\,498\) | \(129.5\) | \(6\,115.6\) | \(549.7\) |
| \(10^{9}\) | \(50\,847\,534\) | \(1\,701.0\) | \(2\,592\,591.6\) | \(26\,074.6\) |
| \(10^{12}\) | \(37\,607\,912\,018\) | \(38\,262.8\) | \(1\,416\,705\,193.0\) | \(1\,099\,403.4\) |

\(x/\log x\) 的误差大约是 \(x/\log^2x\)，与零点无关；\(\operatorname{li}(x)\) 的误差小得多，并且始终在最后一列以内。最后一列是 Schoenfeld 的显式界：在黎曼猜想之下，当 \(x\ge2657\) 时 \(|\pi(x)-\operatorname{li}(x)|<\sqrt x\log x/(8\pi)\)（[[schoenfeld-bounds]]）。数据与这个界相容，但有限的计算不能代替对一切 \(x\) 的陈述。

![Hardy 函数在 0 到 60 之间的图像](figures/hardy-z.svg)

*图：Hardy 函数 \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\) 取实值，\(|Z(t)|=|\zeta(\tfrac12+it)|\)，它的每次变号是临界线上的一个零点；橙点是上面的前十个零点。高度 1000 以下的 649 个零点都这样数出，见[计算一栏](#/computations?at=zeta-zeros-1000)。*

## 在本问题中的作用

这一页给出全书要讨论的命题。[问题本身](#/book/part-problem)一组按教材的方式展开它：\(\zeta\) 函数及其函数方程、素数定理与显式公式、等价形式、已知的部分结果、Dirichlet L 函数与[[grh-dirichlet]]、有限域上的类比以及历史上的思路。[核验与代码](#/book/part-event)一组讲 2026 年的 Lean 形式化声称证明了什么、谁检查了什么。从[解析框架](#/book/part-statement)开始的各组按这条证明路线逐步展开：先用函数方程把黎曼猜想与 Dirichlet L 函数的广义黎曼猜想归结为半平面 \(\operatorname{Re}s>\tfrac12\) 上的非零性（[[endgame-reduction]]），再用[[windowed-landau-criterion]]把非零性归结为素数和在一列窗口上的单侧上界。上面的显式公式正是这一归结的出发点：一个实部 \(\beta>\tfrac12\) 的零点会在素数和中留下大小为 \(x^{\beta}\) 的振荡，单侧的上界就足以把它排除。

## 出处

- Riemann 1859（Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse）：\(\zeta\) 的延拓、函数方程、零点个数的公式与黎曼猜想。
- Titchmarsh 1986（第二版，Heath-Brown 修订）；Edwards 1974；Davenport 2000（davenport-2000）；Montgomery–Vaughan 2007（montgomery-vaughan-2007）：延拓、函数方程、显式公式、素数定理与误差项。
- 历史：Hadamard 1896、de la Vallée Poussin 1896 与 1899、von Koch 1901、Hilbert 1900（第八问题）、Hardy 1914、Selberg 1942、Levinson 1974、Conrey 1989、Pratt–Robles–Zaharescu–Zeindler 2020（超过 5/12）、Vinogradov 1958 与 Korobov 1958、Guth–Maynard 2024（arXiv:2405.20552）、Platt–Trudgian 2021（高度 \(3\cdot10^{12}\) 的数值验证，arXiv:2004.09765）、Weil 1948、Deligne 1974；Bombieri 2000（千禧年问题的官方陈述）。
- Schoenfeld 1976：在黎曼猜想之下 \(\pi(x)\) 与 \(\psi(x)\) 误差的显式界。
- 2026 年的形式化：公告（alpoge-remark）与归档（alpoge-lean-archive）；第三方的检查以 MIT 的核验记录（verify-mit-sutherland）2026-11-22 16:20 UTC 的状态为准；末端推导的认证见[本书的 comparator 核验](#/our-check)；各份重构见[文献](#/papers)中“重构与导读”一组。
- 例子中的数值：\(\pi(x)\) 用 Lucy 型的素数计数算法精确计算，\(\operatorname{li}(x)\)、零点与显式公式的部分和用 mpmath 1.3.0 计算；零点个数与图见[计算一栏](#/computations?at=zeta-zeros-1000)。
