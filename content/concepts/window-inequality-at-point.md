## 陈述

这一页把本章的结果合成一个陈述：在一个尺度 \(x\) 上，若宿主满足宿主条件，并且有满足核心假设的斜率记录，则 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)，而且“\(x\) 足够大”的阈值不依赖于宿主。它是[[window-inequality|窗口不等式]]的条件形式 (I) 在单点处的内容。

定义 1（核心假设 (K1)–(K8)）。设宿主（[[host-field-existence]]）的 Galois 群为 \(\mathcal G=(\mathbb Z/2)^2\times H\)，\(A_0\le H\)，\(T\subseteq H\) 是顶的集合，\(e_D,e_L,K_{\mathrm{err}},c_F,e_K\) 与 \(\varepsilon>0\) 是常数（\(K_{\mathrm{err}}\)、\(c_F\)、\(e_K\) 是 [[three-error-shapes]] 命题 1 中的 \(K\)、\(c_F\)、\(e_K\)）。称 \((K1)\)–\((K8)\) 在 \(x\) 处成立，如果存在基指标集 \(U\) 与平移映射 \(\operatorname{tr}\colon U\to H\)、提升次数 \(m\)、斜率记录及其常数系统、常数族 \(\ell\)、厚集 \(T_2\)、顶的权 \(a_\tau\)、节点 \(w(u_0,j,\rho)\) 与参数 \(\eta',X',\theta\)，使得：

(K1) \(\ell\) 与宿主相容（[[fourier-dictionary]]）；

(K2) 记录的尺度是 \((x,\varepsilon)\)，它的常数满足 \(e_{\mathrm{Div}}\le e_D\)、\(e_{\mathrm{Loss}}\le e_L\)，记录的框架常数不超过 \(c_F\)；

(K3) 平移覆盖 \(A_0\)：每个 \(s\in A_0\) 都是某个 \(\operatorname{tr}(u)\)；

(K4) 识别假设 (Id)（[[gap-bound-top-inequality]]）；

(K5) 记录满足簿记引理的十一条假设 (H1)–(H11)（[[bookkeeping-lemma]]）与误差窗口（[[three-error-shapes]] 命题 1）；

(K6) \(B_0\le2nmb\,x^\varepsilon\)，\(N_c\le|T_2|\,kb\,x^{2\varepsilon}/n^2\)；

(K7) 节点与参数满足 (N1)–(N3)、细尺度条件 (TS) 与成本窗口 (CW)（[[weight-cost-conditions]]）；

(K8) 余项大小 (RS) 成立，并且 \(T_2\subseteq A_0\)。

定理（单点处的窗口不等式）。设 \(\psi_0\) 是本原特征，\(\Lambda=\operatorname{cyc}\psi_0\)，\(e_D,e_L,K_{\mathrm{err}},c_F,e_K,C\) 是常数，\(\varepsilon>0\)。存在 \(x_1\)，使得对每个 \(x\ge x_1\)、每个框架、每个宿主与每个顶集 \(T\)：若宿主条件 (E1)–(E6) 以常数 \(C\) 成立（[[host-conditions]]），并且 (K1)–(K8) 在 \(x\) 处成立，则
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]
\(x_1\) 只依赖于 \(\Lambda\) 与这些常数，不依赖于框架、宿主与 \(T\)。

引理（大小窗口）。(RS)、误差窗口中的 \(m\le x^{1/2+\varepsilon/2}\) 与 \(xm\le k\)、\(T_2\subseteq H\)，以及 \(x^{3\varepsilon/8}\ge26\)，一起给出大小窗口 (SW)（[[weight-cost-conditions]]），即 [[three-error-shapes]] 命题 2 的全部假设（取 \(N_T=|T|\)，\(N_2=|T_2|\)）。

## 证明

引理。(RS) 给出 \(a\le2xb\)、\(N_T\ge\tfrac12x^{-\varepsilon/8}n\)、\(N_2\ge x^{-\varepsilon}n\)、\(m\ge x^{1/2-\varepsilon}\)、\(k\le n^2x^{1/2-\varepsilon}\)；\(N_2\le n\) 因为 \(T_2\subseteq H\)；其余两条来自误差窗口。

定理。分四步，每一步的阈值都只依赖于常数。

第一步，每个平移上的间隙。由 (K4)–(K6) 与间隙界（[[gap-bound-top-inequality]]），当 \(x\) 满足 [[three-error-shapes]] 命题 1 中的“足够大”（\(\log x\le x^\varepsilon\) 与 \(200(1+K_{\mathrm{err}})^2(1+c_F)(1+e_K)\le x^\varepsilon\)）时，对每个 \(u\)，\(\operatorname{gap}(\operatorname{tr}u)\le x^{(e_D+e_L+3)\varepsilon}\mathcal B\)。由 (K3)，这对每个 \(u_0\in A_0\) 成立，所以对 \(A_0\) 的平均也不超过 \(\mathrm{Err}=x^{C'\varepsilon}\mathcal B\)，\(C'=e_D+e_L+3\)。

第二步，特征假设。宿主满足宿主事实（[[host]] 命题 2），平衡恒等式适用，间隙等于 \(\operatorname{Re}\mathrm{De}\) 之和。由 (K1) 与宿主条件，特征假设 (KB) 以 \(c=\tfrac1{3o+1}\)、\(M_\Psi=4o\) 成立（[[kept-and-bounded-characters]] 命题 3）。

第三步，核心不等式。由 (K7)、(K8) 与引理，[[core-inequality]] 的推论 2 适用，给出 \(G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C'+4)\varepsilon}=x^{1/2+(e_D+e_L+7)\varepsilon}\)，只要 \(x\) 超过推论 2 中只依赖于 \(\varepsilon,C',o\) 与 (KB) 的常数的阈值。

第四步，一致性。所用的阈值是：命题 1 的两条、\(x^{3\varepsilon/8}\ge26\)、推论 2 中 (R) 的阈值与 \(x^\varepsilon\ge1+4o\)。它们只涉及 \(\varepsilon\)、\(e_D,e_L,K_{\mathrm{err}},c_F,e_K,C\)、\(o\) 与 \(K_o=\sum_{\xi\in K_\psi,\xi\ne1}|\frac{L'}L(1,\xi)|\)，后两者由层级决定。取 \(x_1\) 为它们的最大值。

### 指数的账目

| 步骤 | 指数 | 来源 |
|---|---|---|
| 每个平移的间隙 | \((e_D+e_L+3)\varepsilon\) | 簿记引理与误差的吸收 |
| 除以厚样本的权重，\(\tfrac{10}{13}+\tfrac3{13}\) | \(+3\varepsilon\) | 大小的算术；细节点、厚节点、\(x\) 附近的取值、份额的偏差 |
| 有界特征 \(4o\,x^{1/2+\varepsilon}\) | \(+\varepsilon\) | 宿主条件 (E5)，\(x^\varepsilon\ge1+4o\) |
| 合计 | \(\tfrac12+(e_D+e_L+7)\varepsilon\) | 路线中 \(e_D=2\)、\(e_L=0\)：\(\tfrac12+9\varepsilon\) |

## 例子

取 \(\varepsilon=\tfrac1{100}\)、\(e_D=2\)、\(e_L=0\)，指数是 \(0.59\)。阈值的量级：\(x^{3\varepsilon/8}\ge26\) 要求 \(x\ge26^{800/3}\approx10^{377.3}\)；对模 \(7\) 的三阶特征（\(o=3\)），\(x^\varepsilon\ge13\) 要求 \(x\ge13^{100}\approx10^{111.4}\)；\(K_{\mathrm{err}}=1\)、\(c_F=e_K=0\) 时，\(200\cdot4\le x^\varepsilon\) 要求 \(x\ge800^{100}\approx10^{290.3}\)。所以单点处的窗口不等式是一个关于极大的 \(x\) 的陈述；带窗口的判据只需要任意远处的窗口，这已足够（[[main-theorem-analytic]]）。

数值上，在 [[level]] 的例子中 \(G_{\operatorname{cyc}\psi}(x)\) 在 \(x\le2\cdot10^6\) 上都远小于 \(\sqrt x\)；这与定理无关：定理不是数值估计，它的内容在假设 (K5) 中。

## 在本问题中的作用

这是接口陈述 R6 在一个尺度上的形式。把它用于数据族的窗口集中的每个尺度，就得到窗口不等式的条件形式 (I)（[[window-inequality-on-families]]、[[window-inequality]]）；核心假设由联系链条件遗忘联系之后得到（[[window-inequality-on-families]]、[[tied-chain-condition]]），宿主条件由宿主的供给给出（[[supply-theorem]]）。

定理的证明完全在有限群、实数与初等解析数论之内，在本章中完整给出。它的数学内容全在假设中：(K5) 中的十一条不等式要对一条真实 theta 提升链的格成立，(K4) 要把这些格的数与素数等同起来。这条路线声称在后面各部对实际的格证明它们（[[seven-inequalities]]），并在 (V) 之下构造带联系的数据族（[接口陈述与联系数据的存在](#/book/x-interface)、[[assembly-theorem]]）；这些声称是几何核心的内容，不在这一页。

## 出处

- paper-adriazola-route §7.4（三个陈述 `ch_top`、`ch_core`、`sigA_le` 与它们的组合，\(x^\varepsilon\ge1+4o\)），§6（R6）。
- paper-jaswal-zenodo §3.7 Proposition 3.4（对每个本原 \(\psi\)、一切 \(e_D,e_L,C\) 的窗口不等式；常数只移动 \(x_1\)），§3.9。
- paper-kramer-unpacking Part IV。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean`（`UpperTheory.Comparison₂.core_gm`，即定理）；`Development/AutomorphicArithmetic/PrimitiveCosets/CoreAtH.lean`（`CoreAtH`，即 (K1)–(K8)；`HostAddCharCompatible`）；`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`ChainCoreH`）；`Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean`（`SizeWindows`，即引理中的条件）；`Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean`（`SizeWindowsOfBracket`）；`Formalism/SizeWindowBrackets/SChain.lean`（`RestSize`、`CostWindows`）；`Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean`（在族的尺度上的应用）。
