## 陈述

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character]]，\(L(s,\chi)\) 是它的 [[dirichlet-l-function]]，\(\Lambda\) 是 [[von-mangoldt-function]]。亚纯函数 \(f\) 的**对数导数**（logarithmic derivative）是 \(f'/f\)。[[chebyshev-functions|Chebyshev 函数]]与这里的对数导数是同一组系数 \(\Lambda(n)\) 的两种写法：前者是部分和，后者是 Dirichlet 级数。

命题 1。对 \(\operatorname{Re}s>1\)，
\[
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\frac{\Lambda(n)}{n^s},\qquad -\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s},
\]
两个级数都绝对收敛。

命题 2。\(-L'/L(s,\chi)\) 在 \(\mathbb C\) 上亚纯，它的极点都是单极点，恰好位于 \(L(s,\chi)\) 的零点与极点：在 \(m\) 阶零点处留数是 \(-m\)，在 \(m\) 阶极点处留数是 \(+m\)。Dirichlet \(L\) 函数中只有 \(\zeta\) 与主特征的 \(L(s,\chi_0)\) 有极点，都是 \(s=1\) 处的单极点，并且
\[
-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\qquad(s\to1),
\]
其中 \(\gamma\) 是 [[euler-mascheroni-constant|Euler 常数]]。

命题 3。若 \(\chi\) 不是主特征，则 \(-L'/L(s,\chi)\) 在 \(s=1\) 处全纯，因为 \(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]）。若 \(\chi_0\) 是模 \(N\) 的主特征，则
\[
-\frac{L'}{L}(s,\chi_0)=-\frac{\zeta'}{\zeta}(s)-\sum_{p\mid N}\frac{\log p}{p^s-1},
\]
右边的有限和只在直线 \(\operatorname{Re}s=0\) 上有极点。

## 证明

命题 1 有两种证法。其一取 [[euler-product]] 的对数：\(\operatorname{Re}s>1\) 时 \(\log L(s,\chi)=\sum_p\sum_{k\ge1}\chi(p)^kp^{-ks}/k\) 在紧集上一致绝对收敛，可以逐项求导，由 \(\tfrac{d}{ds}p^{-ks}=-k\log p\cdot p^{-ks}\) 得
\[
-\frac{L'}{L}(s,\chi)=\sum_p\sum_{k\ge1}\chi(p^k)\log p\cdot p^{-ks}=\sum_n\frac{\Lambda(n)\chi(n)}{n^s}.
\]
其二用卷积：\(\chi\) 完全积性，所以 \(\sum_{d\mid n}\Lambda(d)\chi(d)\chi(n/d)=\chi(n)\sum_{d\mid n}\Lambda(d)=\chi(n)\log n\)；两边取 Dirichlet 级数，得 \(\bigl(\sum_n\Lambda(n)\chi(n)n^{-s}\bigr)L(s,\chi)=\sum_n\chi(n)\log n\cdot n^{-s}=-L'(s,\chi)\)，再除以不为零的 \(L(s,\chi)\)。绝对收敛来自 \(|\Lambda(n)\chi(n)|\le\log n\)。

命题 2：若在 \(\rho\) 附近 \(L(s)=(s-\rho)^mh(s)\)，\(h\) 全纯且 \(h(\rho)\neq0\)（\(m\) 为负数时 \(\rho\) 是 \(-m\) 阶极点），则 \(L'/L=m/(s-\rho)+h'/h\)，后一项在 \(\rho\) 附近全纯。在 \(s=1\) 处 \(\zeta(s)=\frac1{s-1}+\gamma+O(s-1)=\frac1{s-1}\bigl(1+\gamma(s-1)+O((s-1)^2)\bigr)\)，取对数再求导即得展开式。

命题 3：\(L(s,\chi_0)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\)，而 \(\frac{d}{ds}\log(1-p^{-s})=\frac{\log p}{p^s-1}\)；\(p^s=1\) 当且仅当 \(s\in\frac{2\pi i}{\log p}\mathbb Z\)。

## 直观理解

对数导数把乘法变成加法：Euler 乘积的每个因子贡献一列 \(\chi(p^k)\log p\cdot p^{-ks}\)，\(L\) 的每个零点变成一个留数为整数的单极点。于是在 \(\operatorname{Re}s>1\) 上由素数幂定义的同一个函数，延拓到临界带之后就“看得见”零点。素数和可以写成 \(-L'/L\) 乘以一个核 \(K(s)\) 的竖线积分（[[perron-formula]]），把积分线左移，每个零点 \(\rho\) 留下一项 \(-m\,K(\rho)x^\rho\)，这就是[[explicit-formula]]。零点越靠右，它的项增长越快。

同一个性质也用来数零点。由辐角原理，对不经过零点与极点的闭曲线 \(C\)，\(\frac1{2\pi i}\oint_C\frac{L'}{L}(s)\,ds\) 等于 \(C\) 内的零点个数减去极点个数（按重数计）。取 \(C\) 为临界带中高度 \(T\) 以下的矩形，用函数方程与 Stirling 公式估计边上的积分，就得到 [[zero-counting-riemann-von-mangoldt]]。

第三个用途是正性。对 \(\sigma>1\)，\(-\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+it)=\sum_n\Lambda(n)n^{-\sigma}\cos(t\log n)\)，由 \(3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2\ge0\) 得
\[
-3\frac{\zeta'}{\zeta}(\sigma)-4\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+it)-\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+2it)\ge0 .
\]
若 \(t\neq0\) 而 \(\zeta(1+it)=0\)，阶为 \(m\ge1\)，令 \(\sigma\to1^+\)，由命题 2 左边至多是 \(\frac{3-4m}{\sigma-1}+O(1)\)（\(1+2it\) 处若也有零点只会使它更小），趋于 \(-\infty\)，矛盾。这是 [[zeta-nonvanishing-re-one]] 的对数导数形式的证明；把同一个不等式与 [[hadamard-product]] 给出的 \(\zeta'/\zeta\) 的部分分式结合，就得到 [[zero-free-region-zeta]]。

## 例子

在 \(s=2\) 处，\(-\zeta'(2)/\zeta(2)\approx0.569961\)。级数的前七个非零项（\(n\le9\)）是
\[
\frac{\log2}{4}+\frac{\log3}{9}+\frac{\log2}{16}+\frac{\log5}{25}+\frac{\log7}{49}+\frac{\log2}{64}+\frac{\log3}{81}\approx0.4672 ,
\]
加到 \(n\le10^6\) 得 \(0.569960\)，比 \(-\zeta'(2)/\zeta(2)\) 小约 \(10^{-6}\)，与尾项 \(\sum_{n>N}\Lambda(n)n^{-2}\approx1/N\) 的估计一致。

在 \(s=1\) 附近检验命题 2 的展开式：\(s=1.1\) 时 \(-\zeta'/\zeta(s)\approx9.4410\)，而 \(\frac1{0.1}-\gamma\approx9.4228\)；\(s=1.01\) 时两者是 \(99.4247\) 与 \(99.4228\)。差从 \(0.0182\) 降到 \(0.0019\)，随 \(s-1\) 线性变小。

在 \(s=0\) 处，由函数方程（[[functional-equation-zeta]]）有 \(\zeta(0)=-\tfrac12\)、\(\zeta'(0)=-\tfrac12\log2\pi\)，所以 \(\zeta'(0)/\zeta(0)=\log2\pi\approx1.8379\)。它是显式公式中 \(s=0\) 处的项：\(\psi(x)\) 的公式里的常数 \(-\log2\pi\)，以及平滑 Chebyshev 函数 \(G\) 的公式里的常数项 \(\log2\pi\)；在黎曼猜想下 \(G(x)-\log2\pi=O(\sqrt x)\)。

对模 4 的非主特征 \(\chi_{-4}\)，\(L(1,\chi_{-4})=\pi/4\)，并且 \(\frac{L'}{L}(1,\chi_{-4})=\gamma+2\log2+3\log\pi-4\log\Gamma(\tfrac14)\approx0.245610\)。在 \(s=1\) 处级数已不绝对收敛。部分和 \(\sum_{n\le x}\Lambda(n)\chi_{-4}(n)/n\) 在 \(x=10,10^2,10^4,10^6\) 处分别约为 \(-0.2002\)、\(-0.2463\)、\(-0.2421\)、\(-0.2465\)，缓慢地振荡着趋向 \(-0.2456\)。它们有界是 Mertens 型的估计（[[mertens-estimates]]），收敛到 \(-\frac{L'}{L}(1,\chi_{-4})\) 则要用算术级数中的素数定理（[[pnt-arithmetic-progressions]]）。

最后一个例子说明留数的符号怎样起作用。\(f(s)=1-2^{3/4-s}\) 的零点是 \(\tfrac34+2\pi ik/\log2\)（\(k\in\mathbb Z\)），并且
\[
\frac{f'}{f}(s)=\sum_{k\ge1}\frac{2^{3k/4}\log2}{2^{ks}} .
\]
\(f'/f\) 的系数非负，它的绝对收敛横坐标 \(\tfrac34\) 正是一个极点，与 [[landau-nonnegative-coefficients]] 一致。\(-f'/f\) 的系数全为负，在 \(\tfrac34\) 处的留数是 \(-1\)，与任何单零点一样；乘以核 \(\frac1{s(s-1)}\) 之后，留数变成 \(-1/(\tfrac34\cdot(-\tfrac14))=\tfrac{16}3>0\)。相应的斜坡和处处为正，平均地像 \(\tfrac{16}3x^{3/4}\) 那样增长（[计算一栏](#/computations?at=landau-toy)）。起作用的是乘上核之后留数的符号，而不是系数的符号。

## 在本问题中的作用

对数导数是素数与零点之间的枢纽：留数给出显式公式，辐角原理给出零点计数，系数的正性给出 \(\operatorname{Re}s=1\) 上没有零点与零点区域，从而给出 [[prime-number-theorem]]。黎曼猜想本身可以写成对数导数的性质：它等价于 \(-\frac{\zeta'}{\zeta}(s)-\frac1{s-1}\) 在 \(\operatorname{Re}s>\tfrac12\) 上全纯。由于 \(\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1}\)，这又把它与误差 \(\psi(x)-x\) 的大小联系起来（[[rh-and-prime-error]]）。

证明路线用的是乘以 \(\frac1{s(s-1)}\) 之后的对数导数。[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]] \(G\) 的 Mellin 变换是
\[
F(s)=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1},
\]
命题 2 的展开式与 \(\frac1{s(s-1)}=\frac1{s-1}-1+O(s-1)\) 使它在 \(s=1\) 处全纯；对非主特征，\(-\frac{L'}{L}(s,\chi)\frac1{s(s-1)}+\frac{L'}{L}(1,\chi)\frac1{s-1}\) 由命题 3 在 \(s=1\) 处全纯（[[mellin-transform-chebyshev]]）。在 \(m\) 阶零点 \(\rho\) 处留数是 \(-m/\bigl(\rho(\rho-1)\bigr)\)，于是在实零点 \(\beta\in(0,1)\) 处留数是 \(m/\bigl(\beta(1-\beta)\bigr)>0\)（[[windowed-landau-criterion]]）。极点恰在零点处、都是单极点、实极点处留数为正，这正是 [[windowed-landau-criterion]] 所要的全部极点信息。选取辅助素数时（[宿主域与辅助素数](#/book/part-host)），\(G_\chi\) 的线性项 \(\frac{L'}{L}(1,\chi)x\) 的大小要单独估计（[[tail-and-log-derivative]]），所用的文献输入把 \(\frac{L'}{L}(1,\chi)\) 与零点和 \(\sum_\rho1/(1-\rho)\) 相比较（[[lit-hecke-tate-functional-equation]]）。

## 常见误区

命题 1 的级数表示只在 \(\operatorname{Re}s>1\) 上成立；在临界带里 \(-L'/L\) 指的是亚纯延拓，不是级数的和。留数的符号容易弄反：\(L'/L\) 在 \(m\) 阶零点处的留数是 \(+m\)，\(-L'/L\) 是 \(-m\)，而 \(\zeta\) 的极点给 \(-\zeta'/\zeta\) 的留数是 \(+1\)；这些符号决定了显式公式中主项 \(x\) 与零点项 \(-x^\rho/\rho\) 的正负。\(\frac{L'}{L}(1,\chi)\) 只对非主特征有意义；对主特征，\(-L'/L(s,\chi_0)\) 与 \(-\zeta'/\zeta\) 一样在 \(s=1\) 有极点。

## 出处

- Davenport 2000：对数导数与零点处的留数、\(\zeta'(0)/\zeta(0)=\log2\pi\)、3–4–1 不等式与零点区域。
- Apostol 1976：\(\Lambda*1=\log\) 与对数导数的级数表示。
- paper-adriazola-route §2.1，式 (2.3)–(2.5)（\(G\) 与 \(G_\chi\) 的 Mellin 变换、\(s=1\) 处的展开、零点处的留数）；§2.4，Corollary 2.5（实零点处的留数为正）；§8.7（尾项与 \(L'/L(1,\chi)\)）。
- 数值：\(\zeta'/\zeta\) 与 \(L'/L(1,\chi_{-4})\) 用 mpmath 计算，部分和由筛法直接累加。
