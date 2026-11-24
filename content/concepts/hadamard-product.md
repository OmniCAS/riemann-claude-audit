## 陈述

设 \(f\) 是整函数，\(f(0)\neq0\)，并且对每个 \(\varepsilon>0\)，当 \(|z|\) 充分大时 \(|f(z)|\le\exp(|z|^{1+\varepsilon})\)，即 \(f\) 的**阶**（order）不超过 \(1\)。设 \(a_1,a_2,\dots\) 是 \(f\) 的零点（按重数排列）。**Hadamard 分解定理**（一阶的情形）说：对每个 \(\varepsilon>0\) 有 \(\sum_n|a_n|^{-1-\varepsilon}<\infty\)，并且存在常数 \(A,B\) 使
\[
f(z)=e^{A+Bz}\prod_n\Bigl(1-\frac z{a_n}\Bigr)e^{z/a_n},
\]
乘积在紧集上绝对一致收敛。

把它用于 Riemann 的 \(\xi\) 函数 \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\)（[[completed-zeta]]）。\(\xi\) 是阶为 \(1\) 的整函数，零点恰为 \(\zeta\) 的非平凡零点 \(\rho\)，于是
\[
\xi(s)=e^{A+Bs}\prod_\rho\Bigl(1-\frac s\rho\Bigr)e^{s/\rho},\qquad e^A=\xi(0)=\frac12,\quad B=\frac{\xi'(0)}{\xi(0)}=-\frac\gamma2-1+\frac12\log4\pi\approx-0.0230957 ,
\]
\(\gamma\) 是 [[euler-mascheroni-constant]]。级数 \(\sum_\rho|\rho|^{-1-\varepsilon}\) 收敛，而 \(\sum_\rho|\rho|^{-1}\) 发散，所以收敛因子 \(e^{s/\rho}\) 不能省。常数 \(B\) 也可以用零点表示：
\[
B=-\sum_\rho\operatorname{Re}\frac1\rho=-\frac12\sum_\rho\frac1{\rho(1-\rho)},
\]
两个级数都绝对收敛，因为 \(0<\operatorname{Re}\rho<1\) 给出 \(\operatorname{Re}(1/\rho)\le|\rho|^{-2}\)。

取对数导数，并用 \(\tfrac12s\Gamma(s/2)=\Gamma(\tfrac s2+1)\)，得到 \(\zeta'/\zeta\) 的部分分式展开，作为亚纯函数的恒等式：
\[
\frac{\zeta'}{\zeta}(s)=B-\frac1{s-1}+\frac12\log\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr).
\]
对模 \(N\) 的非主本原特征 \(\chi\)（奇偶指标 \(\mathfrak a\)），[[completed-dirichlet-l-function|完全 \(L\) 函数]] \(\xi(s,\chi)\) 也是阶为 \(1\) 的整函数，零点是 \(L(s,\chi)\) 的非平凡零点，同样有 \(\xi(s,\chi)=e^{A(\chi)+B(\chi)s}\prod_\rho(1-s/\rho)e^{s/\rho}\) 与
\[
\frac{L'}{L}(s,\chi)=-\frac12\log\frac N\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac{s+\mathfrak a}2\Bigr)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad\operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho .
\]

## 证明

一般定理的证明分三步，细节见出处中的复分析教材。第一步是 Jensen 公式：对 \(f(0)\neq0\)，
\[
\log|f(0)|+\sum_{|a_n|<R}\log\frac R{|a_n|}=\frac1{2\pi}\int_0^{2\pi}\log\bigl|f(Re^{i\theta})\bigr|\,d\theta .
\]
\(|a_n|<R\) 的每个零点在半径 \(2R\) 的公式中至少贡献 \(\log2\)，所以 \(|a_n|<R\) 的零点个数不超过 \(\bigl(\max_{|z|=2R}\log|f(z)|-\log|f(0)|\bigr)/\log2\)，对一阶函数是 \(O(R^{1+\varepsilon})\)，由此 \(\sum|a_n|^{-1-2\varepsilon}<\infty\)。第二步，典范乘积 \(P(z)=\prod_n(1-z/a_n)e^{z/a_n}\) 收敛，\(f/P\) 是没有零点的整函数，可以写成 \(e^{g(z)}\)。第三步，在避开零点的圆周上给 \(|P|\) 一个下界，再用增长条件与 Borel–Carathéodory 引理（[[borel-caratheodory]]）证明 \(g\) 是至多一次的多项式。

对 \(\xi\)，在 \(\operatorname{Re}s\ge\tfrac12\)、\(|s|\ge2\) 上，Stirling 公式给出 \(|\Gamma(s/2)|\le\exp(C|s|\log|s|)\)，积分表示 \(\zeta(s)=\tfrac s{s-1}-s\int_1^\infty\{x\}x^{-s-1}dx\)（[[riemann-zeta-function]]）给出 \(\zeta(s)=O(|s|)\)，所以 \(|\xi(s)|\le\exp(C|s|\log|s|)\)；由 \(\xi(s)=\xi(1-s)\)，这在整个平面上成立，阶不超过 \(1\)。在实轴上 \(\log\xi(\sigma)\sim\log\Gamma(\sigma/2)\sim\tfrac12\sigma\log\sigma\)。若 \(\sum_\rho|\rho|^{-1}<\infty\)，乘积 \(\prod_\rho(1-s/\rho)\) 本身收敛，并且 \(|\xi(s)|\le e^{C'|s|}\)，与实轴上的增长矛盾；所以这个级数发散，特别地 \(\zeta\) 有无穷多个非平凡零点。

常数：\(e^A=\xi(0)=\tfrac12\)；\(B=\xi'(0)/\xi(0)\) 的值由 \(\zeta(0)=-\tfrac12\)、\(\zeta'(0)=-\tfrac12\log2\pi\) 与 \(\Gamma'(1)=-\gamma\) 直接算出。对数导数满足 \(\tfrac{\xi'}{\xi}(s)=-\tfrac{\xi'}{\xi}(1-s)\)，在 \(s=0\) 处得 \(B=-B-\sum_\rho\bigl(\tfrac1{1-\rho}+\tfrac1\rho\bigr)\)，即 \(B=-\tfrac12\sum_\rho\tfrac1{\rho(1-\rho)}\)。取实部，并注意到 \(\rho\mapsto1-\bar\rho\) 是零点集的一个置换，\(\operatorname{Re}\tfrac1{1-\rho}\) 的和等于 \(\operatorname{Re}\tfrac1\rho\) 的和，就得到 \(B=-\sum_\rho\operatorname{Re}\tfrac1\rho\)。对 \(\chi\)，同样的计算用 \(\xi'/\xi(s,\chi)=-\xi'/\xi(1-s,\bar\chi)\)、\(B(\bar\chi)=\overline{B(\chi)}\) 与 \(\bar\chi\) 的零点是 \(\bar\rho\)，给出 \(2\operatorname{Re}B(\chi)=-2\sum_\rho\operatorname{Re}\tfrac1\rho\)。

## 直观理解

多项式由它的根决定到差一个常数；一阶整函数由它的零点决定到差一个因子 \(e^{A+Bz}\)。对数导数把乘积变成和：\(\zeta'/\zeta\) 是零点处单极点的叠加，加上 \(\Gamma\) 因子与 \(s=1\) 处极点的贡献。这条公式是零点与素数之间的桥梁，用法有两种。

一种是积分。对 \(-\zeta'/\zeta(s)=\sum\Lambda(n)n^{-s}\) 作 Perron 积分并左移积分路径，每个零点贡献一项 \(x^\rho/\rho\)，这就是[[explicit-formula|显式公式]]；部分分式保证了左移时积分有可以控制的界。

另一种是正性。取实部时 \(B\) 与 \(\sum\operatorname{Re}(1/\rho)\) 抵消，
\[
-\operatorname{Re}\frac{\zeta'}{\zeta}(s)=\operatorname{Re}\frac1{s-1}-\frac12\log\pi+\frac12\operatorname{Re}\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)-\sum_\rho\operatorname{Re}\frac1{s-\rho}.
\]
对 \(\sigma=\operatorname{Re}s>1\)，每一项 \(\operatorname{Re}\tfrac1{s-\rho}=\tfrac{\sigma-\operatorname{Re}\rho}{|s-\rho|^2}\) 都是正的，所以丢掉除一个零点 \(\rho_0=\beta_0+i\gamma_0\) 之外的全部项，在 \(s=\sigma+i\gamma_0\) 处得到上界 \(-\operatorname{Re}\tfrac{\zeta'}{\zeta}(s)\le O\bigl(\log(|\gamma_0|+2)\bigr)-\tfrac1{\sigma-\beta_0}\)。与 3–4–1 不等式结合，这推出零点不能太靠近直线 \(\operatorname{Re}s=1\)：de la Vallée Poussin 的零点区域与 Landau–Page 定理都是这样得到的（[[zero-free-region-zeta]]、[[exceptional-zero-landau-page]]）。

## 例子

正弦的乘积。\(\dfrac{\sin\pi z}{\pi z}=\prod_{n\ge1}\Bigl(1-\dfrac{z^2}{n^2}\Bigr)\) 是一阶整函数的 Hadamard 乘积：零点 \(\pm n\) 配对后指数因子相消，\(B=0\)。取对数导数，
\[
\pi\cot\pi z=\frac1z+\sum_{n\ge1}\frac{2z}{z^2-n^2}.
\]
在 \(z=\tfrac12\)，左边是 \(\pi\cot\tfrac\pi2=0\)；右边是 \(2+\sum_{n\ge1}\dfrac1{\frac14-n^2}=2-2\sum_{n\ge1}\Bigl(\dfrac1{2n-1}-\dfrac1{2n+1}\Bigr)=2-2=0\)。

零点上的一个和。由上面的公式，
\[
\sum_\rho\frac1{\rho(1-\rho)}=-2B=2+\gamma-\log4\pi\approx0.0461914 .
\]
前 \(200\) 个零点 \(\tfrac12\pm i\gamma\) 都在临界线上，那里 \(\rho(1-\rho)=\tfrac14+\gamma^2\)。第一对零点（\(\gamma\approx14.134725\)）贡献 \(2/(\tfrac14+\gamma^2)\approx0.0099980\)，约占总和的 \(22\%\)；前 \(200\) 对共贡献 \(0.0420697\)。余下的部分收敛得很慢：按零点密度 \(\tfrac1{2\pi}\log\tfrac t{2\pi}\) 估计，高度 \(H\) 以上的零点贡献约 \(\tfrac{\log(H/2\pi)+1}{\pi H}\)，在 \(H=\gamma_{200}\approx396.38\) 处约为 \(0.0041312\)，合计 \(0.0462010\)。

部分分式的数值核对。在 \(s=2\)，\(\tfrac{\zeta'}{\zeta}(2)\approx-0.5699610\)；非零点的各项之和是 \(B-1+\tfrac12\log\pi-\tfrac12(1-\gamma)\approx-0.6621229\)，所以零点和应当是 \(0.0921619\)。一对线上的零点贡献 \(\tfrac3{9/4+\gamma^2}+\tfrac1{1/4+\gamma^2}\)；前 \(200\) 对共 \(0.0839186\)，余项按同样的密度估计约 \(0.0082625\)，合计 \(0.0921810\)。

平滑 Chebyshev 函数的界。对 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\)，显式公式是 \(G(x)=\log2\pi+\sum_\rho x^\rho/\bigl(\rho(1-\rho)\bigr)-T(x)\)，其中 \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\) 来自平凡零点。若黎曼猜想成立，则 \(\rho(1-\rho)=|\rho|^2\)，于是 \(|G(x)-\log2\pi+T(x)|\le0.0462\sqrt x\)。

![归一化的平滑 Chebyshev 函数与黎曼猜想下的界](figures/g-normalised.svg)

*图：\((G(x)-\log2\pi+T(x))/\sqrt x\) 在 \(10\le x\le10^7\) 上，虚线是 \(\pm(2+\gamma-\log4\pi)\)；在这个范围内绝对值的最大值约为 \(0.0227\)，不到界的一半。见[计算一栏](#/computations?at=g-function-bound)。*

## 在本问题中的作用

在黎曼猜想的理论里，乘积公式与它的部分分式是许多经典结果的起点：显式公式（[[explicit-formula]]）、零点区域（[[zero-free-region-zeta]]、[[zero-free-region-dirichlet]]）、Landau–Page 定理（[[exceptional-zero-landau-page]]），以及与辐角原理一起给出的零点计数（[[zero-counting-riemann-von-mangoldt]]）。黎曼猜想的某些等价形式直接写成零点上的和，例如 Li 判据（[[li-criterion]]）。

[证明路线](#/book/part-statement)的解析框架不用乘积公式：它只用 \(G\) 与 \(G_\chi\) 的 Mellin 恒等式与[[windowed-landau-criterion|带窗口的 Landau 判据]]。上面关于 \(G\) 的显式公式与常数 \(0.0462\) 只用来说明 \(G\) 的实际大小（[[smoothed-chebyshev-functions]]）。选取辅助素数时（[宿主域与辅助素数](#/book/part-host)）用到的经典输入，即带例外零点的特征的素数定理、截断的显式公式、Page 定理与零密度估计，标准证明都从 \(L'/L\) 的部分分式出发（[[zero-density-estimates]]）。其中把 \(\tfrac{L'}{L}(1,\chi)\) 写成零点上的和、误差为 \(O(\log3N)\) 的估计（[[lit-hecke-tate-functional-equation]]），就是从上面的公式在 \(s=1\) 处得到的。

## 常见误区

乘积必须带收敛因子。\(\sum_\rho1/|\rho|\) 发散，\(\prod_\rho(1-s/\rho)\) 不绝对收敛；去掉 \(e^{s/\rho}\) 时，只能把高度 \(|\operatorname{Im}\rho|<T\) 的零点一起相乘再令 \(T\to\infty\)。同样，\(\sum_\rho1/\rho\) 要按这种对称的顺序求和才收敛，这时它等于 \(-B\)。

一般的 Hadamard 分解中，常数 \(A,B\) 不由零点集决定：乘以 \(e^{a+bz}\) 不改变零点。对 \(\xi\)，\(B\) 由 \(\xi\) 本身确定，函数方程再把它写成零点的和。对复特征，\(B(\chi)\) 一般不是实数；上面的恒等式给出它的实部，零点区域一类的应用只用到这一点。

阶为 \(1\) 不等于指数型。\(\xi\) 的增长是 \(\exp(C|s|\log|s|)\)，比任何 \(\exp(C|s|)\) 都快，这正等价于 \(\sum_\rho1/|\rho|\) 发散。由 Jensen 公式只能得到零点个数的上界 \(O(T\log T)\)；渐近式 \(\tfrac T{2\pi}\log\tfrac T{2\pi e}\) 要用辐角原理，即 Riemann–von Mangoldt 公式。

## 出处

- Davenport 2000：\(\xi(s)\) 与 \(\xi(s,\chi)\) 的乘积、常数 \(B\) 与 \(B(\chi)\)、\(\zeta'/\zeta\) 与 \(L'/L\) 的部分分式，零点区域。
- Titchmarsh 1986：\(\xi\) 的阶与乘积。
- Ahlfors 1979：Hadamard 分解定理与 Jensen 公式。
- paper-adriazola-route §2.6：\(G\) 的显式公式、常数 \(2+\gamma-\log4\pi\) 与 Figure 1；§8.1：经典陈述 (C2)–(C5)。
- 零点的数值：mpmath 计算；\(G\) 的数值：计算一栏 g-function-bound。
