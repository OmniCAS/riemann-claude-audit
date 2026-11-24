## 陈述

一个**特征族**（character family）\(\mathcal F\) 是有限个容许的 Dirichlet 特征 \(\chi_i\)（模 \(N_i\)；容许指 \(N_i=1\) 而 \(\chi_i\) 平凡，或者 \(\chi_i\) 非主）配上正的权重 \(a_i>0\)。它的加权平滑 Chebyshev 函数是
\[
G_{\mathcal F}(x)=\sum_ia_i\,G_{\chi_i}(x),
\]
其中 \(G_{\chi}\) 是[[smoothed-chebyshev-functions]]，模 \(1\) 的平凡特征给出 \(G\)。特征不必本原，\(G\) 也不必出现。

定理（带窗口的 Landau 判据）。设 \(\mathcal F\) 是特征族，\(0<\theta<1\)，\(\lambda>1\)，\(C\) 是实数。若对任意大的 \(Y\)，
\[
G_{\mathcal F}(x)\le Cx^\theta\qquad\text{对一切 }x\in[Y,Y^\lambda],
\]
则对每个 \(i\) 与每个 \(\operatorname{Re}s>\theta\)，\(L(s,\chi_i)\neq0\)（对平凡特征，即 \(\zeta(s)\neq0\)，\(s\neq1\)）。窗口上的逐点上界可以换成积分形式的假设 \((\mathrm{IW})_{\theta,\lambda}\)（[[windowed-landau-pole-data]]）。

用[[windows-of-exponent|窗口]]的语言：若集合 \(\{x:G_{\mathcal F}(x)\le Cx^\theta\}\) 有指数 \(\lambda\) 的窗口，则族中每个 \(L\) 函数在 \(\operatorname{Re}s>\theta\) 上不为零。它的逆否命题是一个振荡陈述：若族中某个 \(L(s,\chi_i)\) 在 \(\operatorname{Re}s>\theta\) 中有零点，则对每个 \(\lambda>1\) 与每个 \(C\)，每个足够远的窗口 \([Y,Y^\lambda]\) 中都有 \(x\) 使 \(G_{\mathcal F}(x)>Cx^\theta\)。

## 证明

验证 \(H=G_{\mathcal F}\) 给出一个极点数据，然后应用[[windowed-landau-pole-data|窗口上的单侧界定理]]。

\(H\) 是有限个分段连续函数的组合，可测；由 [[smoothed-chebyshev-functions]] 的命题 1(d)，\(|H(x)|\le Bx^2\)。由 [[mellin-transform-chebyshev]]，对 \(\operatorname{Re}s>2\)
\[
\int_1^\infty H(x)x^{-s-1}\,dx=A(s):=\sum_ia_i\cdot\tfrac12\bigl(F_{\chi_i}(s)+F_{\bar\chi_i}(s)\bigr),
\]
\(A\) 在 \(\mathbb C\) 上亚纯，在 \(s=1\) 全纯。令 \(Z\) 为 \(\operatorname{Re}s>0\) 中使某个 \(L(s,\chi_i)\) 或 \(L(s,\bar\chi_i)\) 为零的点，也就是族中 \(L\) 函数的零点及其共轭。非主特征的 \(L(s,\chi)\) 是整函数，\((s-1)\zeta(s)\) 也是，它们都不恒为零，所以 \(Z\) 在 \(\operatorname{Re}s>0\) 中没有聚点；\(A\) 在 \(\{\operatorname{Re}s>0\}\setminus Z\) 上全纯。在 \(\rho\in Z\) 处，\(A\) 是单极点，留数
\[
c_\rho=\frac{S_\rho}{\rho(1-\rho)},\qquad S_\rho=\sum_ia_i\cdot\tfrac12\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr)>0,
\]
因为每个阶数非负、至少一个为正，而每个 \(a_i>0\)。\(L\) 函数在 \(\operatorname{Re}s\ge1\) 上没有零点（[[l-nonvanishing-re-one]]、[[zeta-nonvanishing-re-one]]），所以实的 \(\rho\in Z\) 落在 \((0,1)\) 中，\(\rho(1-\rho)>0\)，\(c_\rho>0\)。于是 \((H,A,Z)\) 是极点数据。由逐点假设推出 \((\mathrm{IW})_{\theta,\lambda}\)（窗口定理的推论），窗口定理给出：每个 \(\rho\in Z\) 都满足 \(\operatorname{Re}\rho\le\theta\)。

最后，设 \(\operatorname{Re}s>\theta\)。若 \(\operatorname{Re}s\ge1\)，\(L(s,\chi_i)\neq0\) 是经典的；若 \(\operatorname{Re}s<1\) 而 \(L(s,\chi_i)=0\)，则 \(s\in Z\)，与 \(\operatorname{Re}s\le\theta\) 矛盾。

### 用到的是哪种正性

证明用到三样“正”的东西：单侧的上界；权重 \(a_i>0\)，它保证不同 \(L\) 函数的零点在 \(S_\rho\) 中只能相加、不能相消；以及实零点处留数的符号，它来自斜坡权的核 \(\frac1{s(s-1)}\)：对 \(0<\beta<1\)，\(\beta(1-\beta)>0\)，不需要任何关于零点或特征的假设。证明没有用到 \(G_{\mathcal F}\) 的 Dirichlet 系数非负。[[level]] 中的组合碰巧系数为正，但这里的论证对系数为负的函数照样成立，见下面的第一个例子。反过来，差 \(G-\sum_iw_iG_{\chi_i}\) 的变换在实零点处的留数可能为负，所以对差的类似判据必须另外排除实零点。

### 变体

采样和。若上界不是对 \(G(x)\) 本身，而是对 \(x\) 附近的加权平均成立，结论不变。设对每个 \(0<\varepsilon<1-\theta\)，在任意大的窗口 \([Y,Y^\lambda]\) 中的每个 \(x\) 处都有点 \(x_j\ge1\) 与权重 \(\omega_j\ge0\)，\(\sum_j\omega_j=1\)，\(|x_j/x-1|\le\min(\tfrac12,x^{\theta-1+\varepsilon})\)，且 \(\sum_j\omega_j\frac x{x_j}G(x_j)\le C_\varepsilon x^{\theta+\varepsilon}\)。由线性界与 Lipschitz 界（常数 \(B,K\)）以及 \(x/x_j\le2\)，
\[
\Bigl|\frac x{x_j}G(x_j)-G(x)\Bigr|\le\Bigl|\frac x{x_j}-1\Bigr||G(x_j)|+|G(x_j)-G(x)|\le(3B+K)\,x\Bigl|\frac{x_j}x-1\Bigr|\le(3B+K)x^{\theta+\varepsilon},
\]
平均后 \(G(x)\le(C_\varepsilon+3B+K)x^{\theta+\varepsilon}\) 在窗口上成立，判据给出 \(\operatorname{Re}s>\theta+\varepsilon\) 中没有零点，\(\varepsilon\) 任意。路线给出的是 \(G_\Lambda(x)\) 的逐点上界，用不到这个变体。

不带窗口的形式。若上界对一切大 \(x\) 成立，结论是本定理的特例（窗口的性质 (ii)）；它也有经典的单调收敛证明，见 [[non-windowed-criterion]]。

振荡形式。上面的逆否命题与定理等价；路线使用的是蕴含形式。

## 例子

一个有实零点的玩具例子。令 \(f(s)=1-2^{3/4-s}\)，它的零点恰好是 \(\tfrac34+2\pi ik/\log2\)（\(k\in\mathbb Z\)），包括实零点 \(\tfrac34\)。对数导数 \(-\frac{f'}f(s)=\sum_{k\ge1}b_{2^k}2^{-ks}\)，\(b_{2^k}=-2^{3k/4}\log2<0\)。仿照 \(G_\chi\) 定义 \(G_f(x)=\sum_{n\le x}b_n(x/n-1)+x\frac{f'}f(1)\)，整理得
\[
G_f(x)=\log2\Bigl(\sum_{1\le k,\ 2^k\le x}2^{3k/4}+x\sum_{2^k>x}2^{-k/4}\Bigr)>0 .
\]
它的 Mellin 变换 \(-\frac{f'}f(s)\frac1{s(s-1)}+\frac{f'}f(1)\frac1{s-1}\) 在 \(s=1\) 全纯，在实零点 \(\tfrac34\) 的留数是 \(1/(\tfrac34\cdot\tfrac14)=\tfrac{16}3>0\)。数值上 \(G_f(x)/x^{3/4}\) 渐近地是 \(\log_2x\) 的周期函数，在 \(5.3134\) 与 \(5.3732\) 之间摆动，平均值正是 \(16/3\)；复零点只贡献平均为零的小振荡。所以对任何 \(\theta<\tfrac34\)，上界 \(G_f(x)\le Cx^\theta\) 在每个足够远的窗口上都不成立，与判据一致。系数 \(b_n\) 全是负的：起作用的是实零点处留数的符号，不是系数的符号。

![玩具例子中归一化的平滑素数和](figures/landau-toy.svg)

*图：\(G_f(x)/x^{3/4}\) 在 \(2^{40}\le x\le2^{43}\) 上，以 \(\log_2x\) 为周期摆动，平均值是实零点处的留数 \(16/3\)。计算见[计算一栏](#/computations?at=landau-toy)。*

特征族。取平凡特征带权重 \(1\)、\(\chi_{-4}\) 带权重 \(\tfrac17\)，则 \(G_{\mathcal F}=G+\tfrac17G_{\chi_{-4}}\)。它的变换的极点是 \(\zeta\) 与 \(L(s,\chi_{-4})\) 的零点；\(\chi_{-4}\) 是实特征，\(L(s,\chi_{-4})\) 的零点关于实轴对称，在 \(\rho\) 处 \(S_\rho=m_\zeta(\rho)+\tfrac17m_{\chi_{-4}}(\rho)\)。判据说：只要在一列指数大于 \(1\) 的窗口上 \(G+\tfrac17G_{\chi_{-4}}\le Cx^{1/2+\varepsilon}\)，\(\zeta\) 与 \(L(s,\chi_{-4})\) 在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上就都不为零。实际的值见 [[level]] 的例子：在 \(x=10^4,10^5,10^6,2\cdot10^6\) 处，这个组合分别约为 \(2.75\)、\(6.25\)、\(8.35\)、\(-4.59\)，远小于 \(\sqrt x\)。

## 在本问题中的作用

[证明路线](#/book/part-statement)对每个本原特征 \(\psi\) 取它的循环层级（[[level]]），一个以平凡特征与诱导 \(\psi\) 各次幂的本原特征为成员、权重为 \(1\) 与 \(\frac1{3o+1}\) 的特征族；判据把半平面上的非零性 (ZF)（[[zf-statement]]）归结为这个组合在指数 \(\tfrac32\) 的窗口上满足 \(G_\Lambda(x)\le x^{1/2+O(\varepsilon)}\)，即 [[window-inequality]]；组合在一起的论证是 [[main-theorem-analytic]]。层级中各 \(L\) 函数的零点只在这里出现：此后的各部都在为这个上界服务，只通过零点密度估计用到辅助特征的零点。

需要窗口是因为下游的算术数据只在依赖于选择的尺度上存在：宿主域与辅助素数（[宿主域与辅助素数](#/book/part-host)）只在某些窗口上提供所需的界。要求一切大 \(x\) 的判据接不上这样的输入。判据只是转换，并不削弱问题：由于 \(\zeta\) 在 \(\operatorname{Re}s=\tfrac12\) 上有零点，对 \(\theta<\tfrac12\)，上界在每个足够远的窗口里都会失败；反过来，广义黎曼猜想加上显式公式给出对一切大 \(x\) 的界（[[chebyshev-normalisation-heuristic]]、[[window-inequality-strength]]）。

## 常见误区

经典的 Landau 定理要求系数非负，这里不要求；用到的只是单侧上界与实极点处留数为正。“在窗口上”不是“对一切大 \(x\)”：假设只涉及一列稀疏、越来越长的区间 \([Y,Y^\lambda]\)，结论却与要求一切大 \(x\) 时相同；固定比例的区间 \([Y,cY]\) 则不够（[[windows-of-exponent]]）。常数 \(C\) 无关紧要：把 \(\theta\) 稍微增大就能吸收它，路线取 \(C=1\)。判据本身是无条件的定理，假设里没有关于零点位置的东西，它的难度不超过 Landau 定理加上 Taylor 系数的估计；全部难度在窗口不等式。

## 出处

- Landau 1905：非负系数的 Landau 定理。
- paper-adriazola-route §1.1（Result 1）、§2.4（Corollary 2.5，正组合；Corollary 2.6，差的下界）、§2.5（Proposition 2.7、2.8，采样和）、§7.4（式 (7.9) 的组合）。
- paper-zhang-ihes Proposition 2.1。
- paper-kramer-unpacking §2.4（判据中的量词）、§2.5（特征族的正留数）。
- paper-jaswal-zenodo §3.3、Theorem 3.2。
- alpoge-lean-archive，目录 `Development/AutomorphicArithmetic/DedekindLFunctions/`：`CharFamily.lean`（`CharFamily`、`Gm`、`ZeroFree`、`WindowHyp`）；`LandauZeroFreeCriterion.lean`（`zeroSet`）；`LandauTheorems/poleData.lean`（`poleData`）、`lemmaL.lean`（`lemmaL`）、`ZeroFreeOfRpowWindow.lean`（`zeroFree_of_rpow_window`）、`CharFamilyLFunctionNeZeroOfOneLeRe.lean`。层级的形式：`Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean`（`UpperTheory.Comparison₂.formB`）、`PrimitiveCosets/LevelFamily.lean`（`level_family`）；振荡形式只作为定义出现（`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean` 中的 `Level.LandauWinAt`），既未被证明也未被引用；使用的是同一文件中的蕴含形式 `Level.FormBAt`。
- 玩具例子的数值：[计算一栏](#/computations?at=landau-toy)。
