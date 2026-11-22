## 陈述

**记号。** \(\Lambda(n)\) 是 von Mangoldt 函数，\(\gamma\) 是 Euler 常数。[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]是

\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad
G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+x\,\frac{L'}{L}(1,\chi)\quad(\chi\neq1).
\]

一个[[level|层级]] \(\Lambda\) 由三样数据组成：本原特征的有限集 \(K\)，含平凡特征且在 \(\psi\mapsto\psi^{-1}\) 下封闭；至多一个“特殊”特征 \(\psi_K\in K\)，要求是奇的实特征；以及自然数 \(o\)。权重为 \(w(\psi_K)=1\)，其余 \(w(\psi)=(3o+1)^{-1}\)。层级的[[weighted-g-lambda|加权函数]]是

\[
G_\Lambda(x)=G(x)+\sum_{\psi\in K\setminus\{1\}}w(\psi)\,\operatorname{Re}G_\psi(x).
\]

集合 \(S\subset\mathbb R\) **有指数 \(\lambda\) 的窗口**（[[windows-of-exponent]]），指对每个 \(y\) 都有 \(Y\ge y\) 使 \([Y,Y^\lambda]\subset S\)。

**定理（开发的形式）。** 对每个层级 \(\Lambda\)、每个 \(\lambda>1\) 与每个 \(0<\theta<1\)：若集合 \(\{x:\ G_\Lambda(x)\le x^\theta\}\) 有指数 \(\lambda\) 的窗口，则对每个 \(\psi\in K\) 与每个 \(\operatorname{Re}s>\theta\)，\(L(s,\psi)\neq0\)。

在归档中这是 `UpperTheory.Comparison₂.formB : ∀ Λ : Level, Λ.FormB`，其中 `Level.FormBAt la` 说的正是上面的蕴含，`HasWindows` 是窗口的定义；这一读法来自本站对源码的阅读 {{status:code-review}}。这条定理在归档中有 Lean 证明，全部模块的内核重放由第三方报告通过 {{status:third-party}}。它的数学证明由主线论文在文中给出 {{status:paper}}。

**数学形式（主线论文 Theorem 2.4）。** 设 \(H:[1,\infty)\to\mathbb R\) 可测且 \(|H(x)|\le Bx\)；\(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\)（\(\operatorname{Re}s>1\)）延拓为 \(\mathbb C\) 上的亚纯函数；\(0\le\theta<1\)；\(A\) 在 \(\operatorname{Re}s>\theta\) 中的每个极点都是单极点且实部小于 1，在每个实极点 \(p>\theta\) 处的留数为正。若有常数 \(\lambda>1\) 与 \(C\)，使得对任意大的 \(Y\)，不等式 \(H(x)\le Cx^\theta\) 对一切 \(x\in[Y,Y^\lambda]\) 成立，则 \(A\) 在 \(\operatorname{Re}s>\theta\) 中没有极点 {{status:paper}}。

取 \(H=G_\Lambda\) 即得开发的形式（主线论文 Corollary 2.5）：\(G\) 与 \(G_\chi\) 的 Mellin 变换在 \(s=1\) 处解析，在 \(\operatorname{Re}s>0\) 中的极点恰在 \(\zeta\) 与 \(L(s,\chi)\)、\(L(s,\bar\chi)\) 的零点 \(\rho\)，留数为 \(-c_\rho/\bigl(\rho(\rho-1)\bigr)\)，其中 \(c_\rho\ge0\) 是零点阶数的正权组合 {{status:paper}}。对实零点 \(\rho\in(\theta,1)\) 有 \(\rho(\rho-1)<0\)，留数自动为正；没有用到任何关于零点的假设。

**振荡形式。** 逆否命题读作：若某个 \(\psi\in K\) 在 \(\operatorname{Re}s>\theta\) 中有零点，则对每个 \(\lambda>1\)，每个足够远的窗口 \([Y,Y^\lambda]\) 中都有 \(y\) 使 \(G_\Lambda(y)>y^\theta\)。归档把它写成 `Level.LandauWinAt`，但只在定义它的文件中出现，没有被证明也没有被引用（[[oscillation-form-unused]]）{{status:code-review}}。

## 直观理解

**为什么单侧界就够。** 按显式公式，\(G_\Lambda(x)=\sum_\rho c_\rho\,x^\rho/\bigl(\rho(1-\rho)\bigr)+O(\log x)\)，和遍历诸 \(L\) 函数的非平凡零点。实部 \(\beta>\theta\) 的零点 \(\rho=\beta+i\gamma_\rho\) 贡献大小约 \(x^\beta\) 的项。若 \(\rho\) 是实的，这一项是**正的** \(c_\rho x^\beta/(\beta(1-\beta))\)，它把 \(G_\Lambda\) 往上推；若 \(\rho\) 是复的，这一对共轭零点贡献 \(2|c|x^\beta\cos(\gamma_\rho\log x+\alpha)\)，在对数尺度上振荡。窗口 \([Y,Y^\lambda]\) 在对数尺度上的长度是 \((\lambda-1)\log Y\to\infty\)，所以振荡在每个足够远的窗口里都会到达正的峰值。两种情形中，零点都使 \(G_\Lambda\) 在某处大于 \(x^\theta\)；所以只需要**上界**，只需要在窗口上，唯一需要的符号是实零点处留数的符号，而它来自 \(\rho(1-\rho)>0\) 与正权重（[[positive-residue-real-zeros]]、[[which-positivity-is-used]]）。

**证明的想法。** 经典的 Landau 定理（[[landau-nonnegative-coefficients]]）说：非负函数的 Dirichlet 积分在其收敛横坐标的实点处必有奇点。把它用在 \(Cx^\theta-H(x)\) 上需要这个函数对**一切**大 \(x\) 非负；只在窗口上有界时这一论证失效。替代办法是数 Taylor 系数：令 \(u=\log x\)，在一个很大的实点 \(\sigma\) 处
\[
T_k=\frac{(-1)^k}{k!}A^{(k)}(\sigma)=\int_0^\infty H(e^u)\,e^{-\sigma u}\,\frac{u^k}{k!}\,du .
\]
核 \(e^{-\sigma u}u^k/k!\) 集中在 \(u\approx k/\sigma\) 附近，相对宽度约 \(k^{-1/2}\)，所以 \(k\asymp\sigma\log Y\) 时 \(T_k\) 只“看见”一个窗口：窗口上的上界给出 \(T_k\lesssim C(\sigma-\theta)^{-k-1}\) 加上可控的尾项。另一方面，若 \(A\) 在 \(\operatorname{Re}s>\theta\) 有极点，取离 \(\sigma\) 最近的极点，距离 \(r<\sigma-\theta\)，它给 \(T_k\) 贡献 \(R\,r^{-k-1}\)（实极点，\(R>0\)）或 \(2|R|r^{-k-1}\cos(\alpha+(k+1)\varphi)\)（共轭对，对正比例的 \(k\) 余弦至少为 \(\tfrac12\)），其余极点由 Cauchy 估计压低。因为 \(r^{-1}>(\sigma-\theta)^{-1}\)，\(k\to\infty\) 时两者矛盾（[[taylor-window-lemmas]]、[[pole-location-lemmas]]、[[windowed-landau-pole-data]]）{{status:paper}}。归档的证明走同一个思路，换到对数变量后用 Laplace 变换的[[pole-datum|极点数据]]与积分形式的[[integrated-window-hypothesis|窗口假设]]表述 {{status:code-review}}。

## 例子

**一个有实零点的玩具 \(L\) 函数。** 令 \(f(s)=1-2^{3/4-s}\)。它的零点恰好是 \(s=\tfrac34+2\pi ik/\log2\)（\(k\in\mathbb Z\)），包括实零点 \(\tfrac34\)。对数导数
\[
-\frac{f'}{f}(s)=\sum_{k\ge1}b_{2^k}\,2^{-ks},\qquad b_{2^k}=-2^{3k/4}\log2<0 .
\]
仿照 \(G_\chi\) 定义 \(G_f(x)=\sum_{n\le x}b_n(x/n-1)+x\,\tfrac{f'}{f}(1)\)，整理得
\[
G_f(x)=\log2\Bigl(\sum_{2^k\le x}2^{3k/4}+x\sum_{2^k>x}2^{-k/4}\Bigr)>0 .
\]
它的 Mellin 变换 \(\bigl(-\tfrac{f'}{f}(s)\bigr)/\bigl(s(s-1)\bigr)+\tfrac{f'}{f}(1)/(s-1)\) 在 \(s=1\) 处解析，在实零点 \(\tfrac34\) 的留数是 \(1/(\tfrac34\cdot\tfrac14)=\tfrac{16}3\)。数值上 \(G_f(x)/x^{3/4}\) 是 \(\log_2x\) 的周期函数，在 \(5.31\) 与 \(5.37\) 之间摆动，平均值正是 \(16/3\approx5.333\)；复零点 \(\tfrac34\pm2\pi ik/\log2\) 只贡献平均为零的小振荡。所以对任何 \(\theta<\tfrac34\)，上界 \(G_f(x)\le Cx^\theta\) 在每个足够远的窗口上都不成立，与定理一致。注意系数 \(b_n\) 全是**负的**：起作用的不是系数的符号，而是实零点处留数的符号。

**为什么区间必须越来越长。** 取 \(H(x)=x^{0.8}\cos(\log x)\)，则 \(A(s)=(s-0.8)/\bigl((s-0.8)^2+1\bigr)\)，极点 \(0.8\pm i\)，没有实极点。上界 \(H(x)\le x^{0.6}\) 在每个 \(\cos(\log x)\le0\) 的区间 \([e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}]\) 上成立；这些区间的端点比固定为 \(e^\pi\approx23\)，在对数尺度上长度固定为 \(\pi\)，不是指数 \(\lambda>1\) 的窗口。指数 \(\tfrac32\) 的窗口 \([Y,Y^{3/2}]\) 在对数尺度上是 \([U,\tfrac32U]\)，\(U=\log Y\ge4\pi\)（即 \(Y\ge2.9\cdot10^5\)）时长度超过 \(2\pi\)，必然含有 \(\cos(\log x)=1\) 的点，那里 \(H(x)=x^{0.8}>x^{0.6}\)。所以在固定比例的区间上成立的界推不出任何东西，窗口的长度随 \(Y\) 增长是定理成立的原因。

**\(\zeta\) 本身。** 主线论文 §2.6 用不超过 \(2\cdot10^6\) 的素数画出 \((G(x)-\log2\pi)/\sqrt x\)：在 RH 下它应停在 \(\pm(2+\gamma-\log4\pi)\approx\pm0.0462\) 之间（略去一个很小的项）。判据说，只要在一列窗口上证明 \(G(x)\le C_\varepsilon x^{1/2+\varepsilon}\) 就够了。

![玩具例子中归一化的 G 函数](figures/landau-toy.svg)

*图：上面例子中的 \(G_f(x)/x^{3/4}\)：它以 \(\log_2x\) 为周期摆动，平均值是实零点处的留数 \(16/3\)，所以 \(G_f\) 在每个足够远的窗口上都超过 \(x^\theta\)（\(\theta<\tfrac34\)）。*

![归一化的平滑 Chebyshev 函数](figures/g-normalised.svg)

*图：\(\zeta\) 本身：\((G(x)-\log2\pi+T(x))/\sqrt x\) 在 \(x\le10^7\) 上始终在 RH 给出的界 \(\pm(2+\gamma-\log4\pi)\) 之内，最大不到界的一半，见[计算一栏](#/computations?at=g-function-bound)。*

## 在本问题中的作用

**位置。** 这是主线论文五步中的第二步，也是零点唯一进入论证的地方：此后的一切都在为 \(G_\Lambda\) 在窗口上的上界服务，不再提到零点。

**开发中的路径。** 最终组装 `UpperTheory.Top.zeroFreeAll_of_topG` 以 \(\lambda=\tfrac32\) 调用 `zeroFreeOn_of_tiedWin_cyc`，后者用到 `UpperTheory.Comparison₂.formB`；`formB` 把层级写成[[character-family|特征族]]（`UpperTheory.Comparison₂.level_family`），再调用 `Deduction.zeroFree_of_rpow_window`，它经 `Deduction.lemmaL` 归结到 `Deduction.poleData` 与 `Deduction.landau_window` {{status:code-review}}。

**它把什么归约成什么。** 对本原特征 \(\psi\)，取[[cyclotomic-level|循环层级]]（\(K\) 由 \(\langle\psi\rangle\) 中各特征诱导的本原特征组成，没有特殊特征），则判据把 (ZF)（[[zf-statement]]）归为：对每个小 \(\varepsilon\)，集合 \(\{x:\ G_\Lambda(x)\le x^{1/2+C\varepsilon}\}\) 有指数 \(\tfrac32\) 的窗口，即[[window-inequality|窗口不等式]]；取 \(\theta=\tfrac12+C\varepsilon\) 再令 \(\varepsilon\to0\)（[[main-theorem-analytic]]）{{status:paper}}。第三至第九部的任务就是对实际构造的数据族证明这个窗口不等式。

**为什么需要窗口。** 下游的宿主域与辅助素数对 \((q,d)\) 只在依赖于这对素数的窗口上提供所需的界；主线论文的 Result 5 也是在 \(Y\le y\le Y^K\) 这样的区间上陈述扭特征的平方根界 {{status:paper}}。一个要求一切大 \(x\) 的判据接不上这样的输入。

**强度没有降低。** 由于 \(1\in K\) 而 \(\zeta\) 在 \(\operatorname{Re}s=\tfrac12\) 上有零点，由判据本身，对 \(\theta<\tfrac12\) 上界在每个足够远的窗口里都会失败；反过来，GRH 加显式公式给出对一切大 \(x\) 的 \(G_\Lambda(x)\le x^{1/2+\varepsilon}\)。所以指数 \(\tfrac12+\varepsilon\) 的窗口不等式与 \(K\) 中诸特征的 GRH 同等强度（[[window-inequality-strength]]）{{status:paper}}。判据只是转换，不是削弱：难点被原样移到了窗口不等式上。

## 常见误区

- **以为用到了系数非负。** 经典 Landau 定理要求系数非负；这里不用。循环层级的系数 \(\Lambda(n)\bigl(1+\sum_{\psi\neq1}w(\psi)\operatorname{Re}\psi(n)\bigr)\) 碰巧非负，但证明没有用到；上面的玩具例子系数全负，结论照样成立。用到的只是单侧上界与实极点处留数为正 {{status:paper}}。
- **以为“窗口”就是“一切大 \(x\)”。** 假设只要求一列稀疏的、越来越长的区间 \([Y,Y^\lambda]\)；结论与要求一切大 \(x\) 的版本相同。反过来，固定比例的区间 \([Y,cY]\) 不够，见上面的第二个例子。
- **以为振荡形式被证明了。** `Level.LandauWinAt` 只被陈述；实际使用的是蕴含形式 `FormB` {{status:code-review}}。两者在数学上等价，这一差别无害，但不应把“开发中记录了振荡形式”读成“开发证明了振荡形式”。
- **以为判据本身包含 RH 的难度。** 判据是一个无条件的定理，假设里没有任何关于零点位置的东西；它的难度不超过 Landau 定理加上 Taylor 系数的估计。全部难度都在窗口不等式。
- **把常数 \(C\) 看得太重。** 开发的形式取 \(C=1\)，数学形式允许任意常数；把 \(\theta\) 稍微增大就能吸收常数，两者等价。

## 出处

- 主线论文（paper-adriazola-route）§2.1（\(G\)、\(G_\chi\) 的定义 (2.1)–(2.2)、Mellin 变换 (2.3)–(2.5)）、§2.2（Lemma 2.1–2.3）、§2.3 Theorem 2.4（窗口定理与证明）、§2.4 Corollary 2.5（正组合的上界）、§2.6（数值图）、§1.1 Result 1 与 Result 5、§7.4（最终组装中的 \(G_\Xi\) 与权重 \(1/(3o+1)\)）。
- 代码地图导读（paper-jaswal-zenodo）§3.2（`Level.cyc`、`Level.Gm`、`Level.wt`）、§3.3 Theorem 3.2（归档的窗口形式及证明梗概，`landau_window_key`、`landau_dichotomy`、`landau_nearest`、`landau_window`）、Remark 3.7（整体推导没有文献先例）。
\(- \zeta\) 情形导读（paper-rubinstein-zeta）§I.1（区间上的 Landau 引理），证明在 Part II §1。
- 读者地图 repo-community-issue5（窗口判据在导出常量表中的最终路径）。
- Landau 1905（E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61）：非负系数的 Landau 定理；Montgomery–Vaughan 2007（Landau 定理的应用，据 \(\zeta\) 情形导读的引用）。
- 归档：`src/Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean`（`UpperTheory.Comparison₂.formB`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean`（`HasWindows`、`Level.LandauWinAt`、`Level.FormBAt`、`Level.FormB`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Level`、`Level.wt`、`Level.Gm`、`Level.ZeroFreeAbove`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean`（`KSet`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ZeroFreeOfRpowWindow.lean`、`lemmaL.lean`、`landauWindow.lean`、`poleData.lean`；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean`（`PoleData`、`WindowHypU`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean`（`CharFamily`、`Gchi`、`WindowHyp`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.zeroFreeAll_of_topG`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`la := 3 / 2`）。
- MIT 的核验记录（verify-mit-sutherland）：全部模块的 `leanchecker` 重放。
