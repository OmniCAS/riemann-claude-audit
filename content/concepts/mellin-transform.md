## 定义

设 \(f:(0,\infty)\to\mathbb C\) 局部可积。它的 **Mellin 变换**（Mellin transform）是
\[
\mathcal Mf(s)=\int_0^\infty f(y)\,y^{s-1}\,dy ,
\]
在积分绝对收敛的地方定义。若 \(y\to0\) 时 \(f(y)=O(y^{-a})\)，\(y\to\infty\) 时 \(f(y)=O(y^{-b})\)，\(a<b\)，则它在竖带 \(a<\operatorname{Re}s<b\) 中绝对收敛并且全纯。

**基本性质。**
- **反演。** 若 \(c\) 在收敛带内，\(\mathcal Mf\) 在直线 \(\operatorname{Re}s=c\) 上可积，\(f\) 在 \(y\) 处连续，则 \(f(y)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}\mathcal Mf(s)\,y^{-s}\,ds\)。
- **伸缩。** 对 \(c>0\)，\(\mathcal M[f(cy)](s)=c^{-s}\mathcal Mf(s)\)；对实数 \(a\)，\(\mathcal M[y^af](s)=\mathcal Mf(s+a)\)。前一条是 Dirichlet 级数出现的原因：\(\sum_na_nf(ny)\) 的变换是 \(\bigl(\sum_na_nn^{-s}\bigr)\mathcal Mf(s)\)。
- **乘性卷积。** 令 \((f\star g)(y)=\int_0^\infty f(y/t)g(t)\,dt/t\)，则 \(\mathcal M(f\star g)=\mathcal Mf\cdot\mathcal Mg\)。
- **与 Fourier 变换的关系。** 代换 \(y=e^{-u}\)：\(\mathcal Mf(\sigma+it)=\int_{\mathbb R}f(e^{-u})e^{-\sigma u}e^{-itu}\,du\)，即 \(u\mapsto f(e^{-u})e^{-\sigma u}\) 的 Fourier 变换；只看 \(u\ge0\) 一侧就是 Laplace 变换（[[laplace-transform]]）。

**本书的约定。** 对 \([1,\infty)\) 上的函数 \(H\)，书中写
\[
A(s)=\int_1^\infty H(x)\,x^{-s-1}\,dx ,
\]
它是 \(H\cdot\mathbf 1_{[1,\infty)}\) 的 Mellin 变换在 \(-s\) 处的值，也是 \(y\mapsto H(1/y)\mathbf 1_{(0,1]}(y)\) 的 Mellin 变换在 \(s\) 处的值。这样写是为了让 Dirichlet 级数以 \(n^{-s}\) 的形式出现：若 \(A_a(x)=\sum_{n\le x}a_n\)，则 \(\sum_na_nn^{-s}=s\int_1^\infty A_a(x)x^{-s-1}\,dx\)（[[partial-summation]]），所以 Dirichlet 级数（[[dirichlet-series]]）是阶梯函数的 Mellin 变换。反演公式相应地写成 \(H(x)=\frac1{2\pi i}\int_{(c)}A(s)x^s\,ds\)。

**几个标准例子。** \(\mathcal M[e^{-y}](s)=\Gamma(s)\)（\(\operatorname{Re}s>0\)，[[gamma-function]]）；\(\mathcal M[\mathbf 1_{(0,1]}](s)=1/s\)（\(\operatorname{Re}s>0\)）；\(\mathcal M[e^{-ny}](s)=\Gamma(s)n^{-s}\)，对 \(n\) 求和得 \(\Gamma(s)\zeta(s)=\int_0^\infty\frac{y^{s-1}}{e^y-1}\,dy\)（\(\operatorname{Re}s>1\)）。

## 直观理解

Mellin 变换是乘法群 \((0,\infty)\)（Haar 测度 \(dy/y\)）上的 Fourier 变换，特征是 \(y\mapsto y^s\)。整数的乘法结构因此直接对应于变换的乘积。变换的极点对应函数的渐近项：若 \(A(s)\) 在 \(s=\rho\) 有单极点、留数 \(R\)，把反演积分线移过 \(\rho\)（[[contour-shift-residues]]）就从 \(H(x)\) 里分出一项 \(Rx^\rho\)。最右边的奇点决定增长速度；对非负函数，收敛横坐标本身就是一个奇点（[[landau-nonnegative-coefficients]]）。零点问题于是变成极点问题。

## 例子

**斜坡核。** 对 \(n\ge1\)、\(\operatorname{Re}s>1\)：
\[
\int_1^\infty\Bigl(\frac xn-1\Bigr)_+x^{-s-1}\,dx=\frac1n\int_n^\infty x^{-s}\,dx-\int_n^\infty x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}s=\frac{n^{-s}}{s(s-1)} .
\]
\(n=1\)、\(s=2\) 时左边是 \(\int_1^\infty(x^{-2}-x^{-3})\,dx=1-\tfrac12=\tfrac12\)，右边是 \(\tfrac1{2\cdot1}\)。

**反演核对。** 对 \(c>1\)、\(y>0\)，\(\frac1{2\pi i}\int_{(c)}\frac{y^s}{s(s-1)}\,ds=(y-1)_+\)。\(y>1\) 时向左闭合，留数为 \(s=1\) 处的 \(y\) 与 \(s=0\) 处的 \(-1\)，和为 \(y-1\)；\(0<y<1\) 时向右闭合，没有极点，得 0。被积函数衰减如 \(|s|^{-2}\)，积分绝对收敛。

**\(\Gamma(s)\zeta(s)\) 在 \(s=2\)。** 由伸缩性质 \(\mathcal M[e^{-ny}](s)=\Gamma(s)n^{-s}\)；\(\operatorname{Re}s>1\) 时对 \(n\) 求和可以与积分交换，\(\sum_{n\ge1}e^{-ny}=1/(e^y-1)\)。\(s=2\) 时得 \(\int_0^\infty\frac{y}{e^y-1}\,dy=\Gamma(2)\zeta(2)=\tfrac{\pi^2}6\approx1.6449\)；被积函数在 \(y\to0\) 时趋于 1，在 \(y\to\infty\) 时指数衰减，收敛带正是 \(\operatorname{Re}s>1\)。

**主项对应 \(s=1\) 处的极点。** \(\int_1^\infty x\cdot x^{-s-1}\,dx=\tfrac1{s-1}\)；对 \(s\) 求导，\(\int_1^\infty x\log x\cdot x^{-s-1}\,dx=\tfrac1{(s-1)^2}\)。一般地 \(x^\rho(\log x)^j/j!\) 对应 \((s-\rho)^{-j-1}\)：极点的阶数就是渐近项中对数的次数加一。

**\(G\) 的变换。** 把斜坡核对 \(\Lambda(n)\) 求和，再加上 \(x\log x\) 与 \(x\) 的变换 \((s-1)^{-2}\)、\((s-1)^{-1}\)，得
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}\qquad(\operatorname{Re}s>1),
\]
它在 \(s=1\) 处解析（[[mellin-transform-chebyshev]]、[[log-derivative-l]]）。

## 在本问题中的作用

- **判据用 Mellin 变换陈述。** 主线论文 Theorem 2.4 的假设与结论都是关于 \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\) 的：它延拓为亚纯函数，极点是单极点，实极点处留数为正，结论是 \(\operatorname{Re}s>\theta\) 中没有极点（[[windowed-landau-criterion]]）{{status:paper}}。取 \(H=G_\Lambda\)，极点就是 \(L\) 函数的零点。
- **Taylor 系数。** 判据的证明看 \(A\) 在大的实点 \(\sigma\) 处的高阶 Taylor 系数：\(\frac{(-1)^k}{k!}A^{(k)}(\sigma)=\int_0^\infty H(e^u)e^{-\sigma u}\frac{u^k}{k!}\,du\)，换到对数变量后是 Laplace 变换的语言（[[laplace-transform]]、[[taylor-window-lemmas]]）{{status:paper}}。
- **\(\zeta\) 本身。** Mathlib 的 `riemannZeta` 由 Jacobi \(\theta\) 函数的 Mellin 变换构造（[[riemann-zeta-function]]、[[hurwitz-zeta]]）{{status:mathlib}}。

## 常见误区

- **符号约定。** \(y^{s-1}\) 与 \(x^{-s-1}\) 两种写法相差 \(s\mapsto-s\)（以及 \(y=1/x\)）；收敛的是左半平面还是右半平面随之改变。读公式时先看清约定。
- **Mathlib 的 `mellin` 处处有定义。** 积分不收敛时 Bochner 积分取 0，所以 `mellin f s` 只在 `MellinConvergent f s` 成立时才有意义。
- **收敛只在右半平面。** 若 \(|H(x)|\le Bx\)，\(A(s)\) 只在 \(\operatorname{Re}s>1\) 上由积分定义；判据里“\(A\) 延拓为亚纯函数”是额外的信息，对 \(G\) 它来自 \(\zeta\) 的延拓，而不是来自积分。
- **极点与渐近项的对应需要竖线上的增长控制。** 把反演积分线左移时，要知道 \(A(s)\) 在竖线上与水平线段上不太大；对 \(G\)，这来自 \(\zeta'/\zeta\) 的增长界与因子 \(1/(s(s-1))\)。只知道极点在哪里，并不能自动得到展开式。
- **反演需要可积性。** 斜坡核的反演积分绝对收敛；截断核 \(1/s\) 的反演只条件收敛，在跳点处给出左右极限的平均值（[[perron-formula]]）。

## 出处

- Titchmarsh 1948（*Introduction to the Theory of Fourier Integrals*）：Mellin 变换与反演。
- Davenport 2000（*Multiplicative Number Theory*）：Dirichlet 级数与 Mellin 变换、Perron 公式。
- Mathlib（本站固定版本）：`Mathlib/Analysis/MellinTransform.lean`（`mellin`、`mellinInv`、`MellinConvergent`、`hasMellin_one_Ioc`、`mellin_comp_inv`）；`Mathlib/Analysis/MellinInversion.lean`（`mellinInv_mellin_eq`、`mellin_eq_fourier`）；`Mathlib/NumberTheory/LSeries/MellinEqDirichlet.lean`（`hasSum_mellin`）。
- 主线论文（paper-adriazola-route）§2.1（(2.3)–(2.5)）、§2.3 Theorem 2.4。
