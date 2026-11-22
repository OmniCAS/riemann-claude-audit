## 陈述

设 \(\chi\) 是模 \(N\) 的 Dirichlet 特征（[[dirichlet-character]]），\(L(s,\chi)\) 是它的 \(L\) 函数（[[dirichlet-l-function]]），\(\Lambda\) 是 [[von-mangoldt-function|von Mangoldt 函数]]。

1. **级数表示。** 对 \(\operatorname{Re}s>1\)，
\[
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\frac{\Lambda(n)}{n^s},\qquad -\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s},
\]
两个级数都绝对收敛。
2. **奇点。** \(-L'/L\) 在 \(\mathbb C\) 上亚纯，极点都是单极点，位于 \(L\) 的零点与极点：在 \(m\) 阶零点 \(\rho\) 处留数为 \(-m\)；\(\zeta\) 在 \(s=1\) 的单极点给 \(-\zeta'/\zeta\) 留数 \(+1\)，并且
\[
-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\qquad(s\to1),
\]
\(\gamma\) 是 [[euler-mascheroni-constant|Euler 常数]]。

**证明。** (1) 两种写法。其一取 Euler 乘积（[[euler-product]]）的对数：\(\operatorname{Re}s>1\) 时 \(\log L(s,\chi)=\sum_p\sum_{k\ge1}\chi(p)^kp^{-ks}/k\) 绝对收敛，逐项求导，\(\tfrac{d}{ds}p^{-ks}=-k\log p\cdot p^{-ks}\)，得 \(-\tfrac{L'}{L}=\sum_p\sum_k\chi(p^k)\log p\cdot p^{-ks}=\sum_n\Lambda(n)\chi(n)n^{-s}\)。其二用卷积：\(\chi\) 完全积性，所以 \(\sum_{d\mid n}\Lambda(d)\chi(d)\chi(n/d)=\chi(n)\sum_{d\mid n}\Lambda(d)=\chi(n)\log n\)，两边取 Dirichlet 级数得 \(\bigl(\sum\Lambda(n)\chi(n)n^{-s}\bigr)L(s,\chi)=\sum\chi(n)\log n\cdot n^{-s}=-L'(s,\chi)\)，再除以不为零的 \(L(s,\chi)\)。Mathlib 走的是第二条路。
(2) 若 \(L(s)=(s-\rho)^mh(s)\) 且 \(h(\rho)\neq0\)，则 \(L'/L=m/(s-\rho)+h'/h\)。在 \(s=1\) 处 \(\zeta(s)=\tfrac1{s-1}\bigl(1+\gamma(s-1)+O((s-1)^2)\bigr)\)，取对数再求导即得展开式。

## 直观理解

对数导数把乘法结构变成加法：Euler 乘积的每个因子贡献一列 \(\Lambda(p^k)\chi(p^k)p^{-ks}\)，而 \(L\) 的每个零点变成一个整数留数的单极点。于是在 \(\operatorname{Re}s>1\) 中由素数幂给出的同一个函数，延拓到临界带里就“看见”了零点：素数和写成 \(-L'/L\) 的围道积分（[[perron-formula]]），把积分线左移时，每个零点 \(\rho\) 留下一项 \(-m\,x^\rho/\rho\)（[[explicit-formula]]）。零点越靠右，这一项增长越快；黎曼猜想就是说这些项都不超过 \(\sqrt x\) 的量级。

同一个性质也是数零点的工具。由辐角原理，对不经过零点与极点的闭曲线 \(C\)，\(\frac1{2\pi i}\oint_CL'/L\,ds\) 等于 \(C\) 内零点个数减去极点个数（都按重数）。取 \(C\) 为临界带中高度 \(T\) 以下的矩形，再用函数方程与 Stirling 公式估计边上的积分，就得到零点计数 \(N(T)\)（[[zero-counting-riemann-von-mangoldt]]）。所以“留数是整数”这件事，既让素数和看见零点，也让零点可以被数出来。

正性也从这里来。对实数 \(\sigma>1\)，\(-\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+it)=\sum\Lambda(n)n^{-\sigma}\cos(t\log n)\)，系数非负；由 \(3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2\ge0\)，组合 \(-3\tfrac{\zeta'}{\zeta}(\sigma)-4\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+it)-\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+2it)\ge0\)。若 \(\zeta(1+it)=0\)，令 \(\sigma\to1^+\)，左边不超过 \((3-4m)/(\sigma-1)+O(1)\)（\(m\ge1\) 是零点阶数；\(1+2it\) 处若也有零点只会使它更小），趋于 \(-\infty\)，矛盾。这就是 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上不为零的经典证明（[[zeta-nonvanishing-re-one]]）。

## 例子

**系数核对。** \(\zeta(s)\cdot\bigl(-\tfrac{\zeta'}{\zeta}(s)\bigr)=-\zeta'(s)=\sum_n\log n\cdot n^{-s}\)。比较 \(12^{-s}\) 的系数：左边是 \(\sum_{d\mid12}\Lambda(d)\cdot1=\log2+\log3+\log2=\log12\)，与右边相同。

**在 \(s=2\) 处的值。** \(-\zeta'(2)/\zeta(2)\approx0.569961\)。手算前几项：
\[
\frac{\log2}{4}+\frac{\log3}{9}+\frac{\log2}{16}+\frac{\log5}{25}+\frac{\log7}{49}+\frac{\log2}{64}+\frac{\log3}{81}\approx0.4672 ,
\]
加到 \(n\le10^7\) 得 \(0.569961\)，与 \(\zeta'(2)/\zeta(2)\) 相差约 \(10^{-7}\)（尾项大约是 \(1/10^7\)）。

**在 \(s=1\) 附近。** 展开式 \(-\zeta'/\zeta(s)=\tfrac1{s-1}-\gamma+O(s-1)\) 的数值：\(s=1.1\) 时左边约为 \(9.4410\)，\(\tfrac1{0.1}-\gamma\approx9.4228\)；\(s=1.01\) 时分别是 \(99.4247\) 与 \(99.4228\)。差随 \(s-1\) 线性变小，与 \(O(s-1)\) 一致。正是这个常数 \(-\gamma\) 决定了 \(G\) 里减去的 \((1+\gamma)x\)。

**在 \(s=0\) 处的值。** 由函数方程（[[functional-equation-zeta]]）可得 \(\zeta'(0)/\zeta(0)=\log2\pi\approx1.8379\)。它是显式公式里 \(s=0\) 那一项，也就是 \(G(x)\) 在 RH 下的“中心值”\(\log2\pi\) 的来源。

**一个有实零点的玩具。** \(f(s)=1-2^{3/4-s}\) 的零点是 \(\tfrac34+2\pi ik/\log2\)；\(-f'/f(s)=-\sum_{k\ge1}2^{3k/4}\log2\cdot2^{-ks}\)，系数全为负，却在实零点 \(\tfrac34\) 处有留数 \(-1\) 的极点。[[windowed-landau-criterion]]一页用它说明起作用的是留数的符号，数值核对见计算一栏（[计算](#/computations?at=landau-toy)）。

## 在本问题中的作用

- **\(G\) 的 Mellin 变换。** 以 \((x/n-1)_+\) 为权时，系数 \(\Lambda(n)\) 对应 \(-\zeta'/\zeta\) 除以 \(s(s-1)\)：\(\int_1^\infty G(x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\)。上面的 Laurent 展开与 \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\) 使它在 \(s=1\) 处解析；在零点 \(\rho\) 处留数为 \(-m/\bigl(\rho(\rho-1)\bigr)\)（[[mellin-transform-chebyshev]]）{{status:paper}}。对 \(\chi\neq1\) 同样有 \(-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\)，这里用到 \(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]）。
- **判据的机制。** [[windowed-landau-criterion]]只需要知道：极点恰在零点、是单极点、实零点处的留数为正（[[positive-residue-real-zeros]]）。这三条都是本页 (2) 的直接推论。
- **辅助素数。** 第八部用到 \(L'/L(1,\chi)\) 的大小。归档从文献引入一条把 \(L'/L(1,\chi)\) 与 \(\sum_\rho1/(1-\rho)\) 比较的估计（[[lit-log-derivative-at-one]]，归档中的 `GlobalTheory.Mem.An.LogDerOne`），它是截断显式公式那条界的前提之一 {{status:code-review}}；主线论文用 \(L'/L(1,\chi)\) 的粗界控制 \(G_\chi\) 的尾项（[[tail-and-log-derivative]]）{{status:paper}}。

## 常见误区

- **级数只在 \(\operatorname{Re}s>1\) 成立。** 在临界带里 \(-L'/L\) 是延拓，不是级数的和。Mathlib 的 `LSeries_twist_vonMangoldt_eq` 说的是级数 `L ↗χ` 的对数导数，它在 \(\operatorname{Re}s>1\) 上才等于 `LFunction`。
- **留数的符号。** \(L'/L\) 在零点处留数 \(+m\)，\(-L'/L\) 是 \(-m\)；\(\zeta\) 的极点给 \(-\zeta'/\zeta\) 的留数是 \(+1\)。符号决定了显式公式中主项 \(x\) 与零点项 \(-x^\rho/\rho\) 的正负。
- **\(L'/L(1,\chi)\) 要求 \(\chi\) 非主特征。** 对主特征，\(L(s,\chi_0)\) 在 \(s=1\) 有极点，\(-L'/L\) 在那里也有极点，处理方式与 \(\zeta\) 相同。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：对数导数、零点处的留数、\(\zeta'/\zeta(0)=\log2\pi\)。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/LSeries/Dirichlet.lean`（`ArithmeticFunction.LSeries_vonMangoldt_eq_deriv_riemannZeta_div`、`DirichletCharacter.LSeries_twist_vonMangoldt_eq`、`ArithmeticFunction.LSeriesSummable_vonMangoldt`）。
- 主线论文（paper-adriazola-route）§2.1（Mellin 变换 (2.3)–(2.5) 与 \(s=1\) 处的展开）。
- 归档：`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/Psi0TruncatedExplicitFormulaStatement.lean`（以 `GlobalTheory.Mem.An.LogDerOne` 为前提）；`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LogDerOne.lean`。
