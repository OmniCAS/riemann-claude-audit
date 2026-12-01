## 陈述

主线把每个导数的大小记作 \(s_\infty(j)=\log j!+j\log(M/\Omega)\)，其中的常数 \(\Omega\) 是 CM 椭圆曲线的一个平均周期（[[total-remainder]]）。这一页给出它的三种等价写法。记号：\(d\equiv7\pmod8\) 是素数（于是 \(d\equiv3\pmod4\)，\(d>3\)），\(K=\mathbb Q(\sqrt{-d})\) 的类数为 \(h\)，\(\chi=\chi_{-d}=(\tfrac\cdot d)\)；\(E\supseteq K\) 是 CM 域，根判别式 \(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\)，主线中 \(E=K(\zeta)\)，\(\zeta\) 是 \(q_1\) 次本原单位根（[[sizes-of-data]]）。对判别式 \(-d\) 的约化型 \(Q=(a,b,c)\)，记 \(\tau_Q=\frac{-b+i\sqrt d}{2a}\)，\(y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt d}{2a}\)。

**定义**。**CM 周期**是正数
\[
\Omega=\exp\Bigl(\gamma-\frac{L'}L(1,\chi)\Bigr)\frac{2\pi}{\operatorname{rd}_E}.
\]
\(\chi\) 是实特征，所以 \(\frac{L'}L(1,\chi)\) 是实数。

**命题**（CM 周期的三种写法）。在上述记号下，
\[
\begin{aligned}
\text{(i)}\quad \log\Omega&=\frac1h\sum_Q\log\bigl(4\pi y_Q\,|\eta(\tau_Q)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d},\\
\text{(ii)}\quad \log\Omega&=\frac1h\sum_{m=1}^{d-1}\chi(m)\log\Gamma\Bigl(\frac md\Bigr)-\log\operatorname{rd}_E,\\
\text{(iii)}\quad \log\Omega&=\frac{L'}L(0,\chi)-\log\frac{\operatorname{rd}_E}d .
\end{aligned}
\]
特别地 \(\Omega=\operatorname{rd}_E^{-1}\prod_{m=1}^{d-1}\Gamma(m/d)^{\chi(m)/h}\)。\(E=K\) 时 \(\operatorname{rd}_E=\sqrt d\)，\(\Omega\) 就是 \(4\pi y_Q|\eta(\tau_Q)|^4\) 在理想类上的几何平均，即 \(K\) 的**平均 CM 周期**；\(E\) 更大时，再除以 \(\operatorname{rd}_E/\sqrt d\)，这是相对差分 \(\mathfrak D_{E/K}\) 的贡献。

## 证明

三种写法都来自 [[chowla-selberg-formula]] 中的计算。(i) 是那里的类平均 (KLF)：\(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi)\)，再用 \(\log\frac{2\pi}{\operatorname{rd}_E}=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\)。

(ii) Chowla–Selberg 公式取对数，单位根个数 \(w=2\)，说的是类平均等于 \(-\tfrac12\log d+\frac1h\sum_m\chi(m)\log\Gamma(m/d)\)。代入 (i)，并用 \(-\tfrac12\log d-\log\frac{\operatorname{rd}_E}{\sqrt d}=-\log\operatorname{rd}_E\)。

(iii) Chowla–Selberg 公式证明的第二步由 \(L(s,\chi)\) 的函数方程得到 \(\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}d-\frac{L'}L(0,\chi)\)。代入定义，\(\log\Omega=\log\frac{2\pi}{\operatorname{rd}_E}-\log\frac{2\pi}d+\frac{L'}L(0,\chi)\)，即 (iii)。∎

相对差分经由判别式的传递公式进入：\(|\operatorname{disc}E|=d^{[E:K]}\,N_{E/\mathbb Q}(\mathfrak D_{E/K})\)，取 \([E:\mathbb Q]=2[E:K]\) 次方根的对数，得 \(\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K})\)。

### 作为 Taylor 级数尺度的周期

主线按定义中的式子定义 \(\Omega\)（式中取 \(\operatorname{Re}\frac{L'}L\)），并把它读成 theta 函数 Taylor 级数的尺度。取格为 \(\Omega_0\mathcal O_K\) 的 CM 格 \(\mathcal E_0\)。由 [[chowla-selberg-formula]] 中主线所用的形式，有一个在每个 \(p\) 进位处都是单位的数 \(u\)，使 \(\operatorname{area}(\mathcal E_0^\sigma)|\sigma(u)|^2=\pi e^{c}\frac{2\pi}{\sqrt d}\)（\(c=\gamma-\frac{L'}L(1,\chi)\)）对 \(K\) 上的一切自同构 \(\sigma\) 成立；由 \(E\) 的 Weil 数据，真空根 \(s_0\) 满足 \(|\sigma(s_0)|^2=\operatorname{rd}_E/\sqrt d\)（[[weil-data-e]]）。令尺度 \(\mathsf a=\frac{s_0}u\sqrt{2\pi/\sqrt d}\,\big/\,\Omega_0\)。由 \(\operatorname{area}(\Omega_0\mathcal O_K)=|\Omega_0|^2\sqrt d/2\)，
\[
|\mathsf a|^2=\frac{\operatorname{rd}_E}{\sqrt d}\cdot\frac{|\Omega_0|^2\sqrt d/2}{\pi e^{c}\cdot2\pi/\sqrt d}\cdot\frac{2\pi/\sqrt d}{|\Omega_0|^2}=\frac{\operatorname{rd}_E}{2\pi e^{c}}=\Omega^{-1},
\]
对每个共轭也一样。所以 \(\Omega\) 是对全部 Galois 共轭取平均的周期：\(u\) 的各个共轭把各个共轭格同时放缩到 (KLF) 给出的平均面积，而因子 \(\operatorname{rd}_E/\sqrt d\) 来自相对差分。

## 例子

\(d=7\)：\(h=1\)，唯一的约化型是 \((1,1,2)\)，\(\tau=\frac{-1+i\sqrt7}2\)；\(\chi(m)\) 在 \(m=1,2,4\) 处为 \(1\)，在 \(m=3,5,6\) 处为 \(-1\)。类平均是 \(1.4265019668\)，所以 \(\mathbb Q(\sqrt{-7})\) 的平均 CM 周期是
\[
\Omega_{K}=\frac1{\sqrt7}\,\frac{\Gamma(\frac17)\Gamma(\frac27)\Gamma(\frac47)}{\Gamma(\frac37)\Gamma(\frac57)\Gamma(\frac67)}=e^{1.4265019668}=4.1641075 .
\]
写法 (iii) 可以核对：\(\frac{L'}L(0,\chi_{-7})=0.4535468923\)，而 \(0.4535468923+\tfrac12\log7=1.4265019668\)。

\(E\) 更大时的影响。主线的 \(E=K(\zeta)\) 是 \(K\) 上的分圆扩张；最小的类似例子是 \(E=K(\zeta_4)=\mathbb Q(\sqrt{-7},i)\)。它是四次 Galois CM 域，\(|\operatorname{disc}E|=4\cdot7\cdot28=784\)（三个二次子域 \(\mathbb Q(i)\)、\(\mathbb Q(\sqrt{-7})\)、\(\mathbb Q(\sqrt7)\) 的判别式之积的绝对值），所以 \(\operatorname{rd}_E=784^{1/4}=2\sqrt7=5.2915\)。传递公式给出 \(N(\mathfrak D_{E/K})=784/49=2^4\)：素数 \(2\) 在 \(K\) 中分裂，它上面的两个素理想在 \(E\) 中都分歧。于是 \(\log\frac{\operatorname{rd}_E}{\sqrt7}=\log2=0.6931472\)，\(\log\Omega=1.4265020-0.6931472=0.7333548\)。

类平均恒等式已对 \(7\le d\le83\) 中 \(d\equiv3\pmod4\) 的十二个素数算到 30 位（恒等式对这些素数也成立；[计算一栏](#/computations?at=cm-period)），Chowla–Selberg 的乘积形式对十五个基本判别式算过，其中包括 \(d=7,23,47,71,163\)（[计算一栏](#/computations?at=chowla-selberg)）。

## 在本问题中的作用

\(\Omega\) 进入主线的大小一侧：\(j\) 阶导数被记 \(s_\infty(j)=\log j!+j\log(M/\Omega)\)，因为 Taylor 级数的尺度的模平方是 \(\Omega^{-1}\)（上一小节，[[tight-frames]]、[[jets]]）。数据的大小给出 \(x^{-13}\le\Omega\le1\)，于是 \(20\log b\le\log(M/\Omega)\le23\log b\)（[[sizes-of-data]]）。可除性一侧，素数余项 \(R_1\) 的常数 \(c_1\) 含同一个 \(\frac{L'}L(1,\chi)\)：\(\log(M/\Omega)=1+c_1+\log(M\operatorname{rd}_E/2\pi)\)，所以 \(c_1\) 在 \(s_\infty(a)-s_{\mathrm{main}}\) 中消去，主量里不留下 \(\frac{L'}L(1,\chi)\)（[[total-remainder]]、[[archimedean-size]]）。

## 出处

- Chowla–Selberg 1967（类群上周期之积；类和及其用 \(\Gamma\) 值的表示，§12）；Siegel 1961、Lang 1987（Kronecker 第一极限公式）；Neukirch 1999（判别式的传递公式）。
- Lean（提交 `72fead10`）：`New/Reduction/Data/FieldsAndPlaces.lean`（`New.Parameters.bigOmega`：\(\Omega\) 的定义）；`New/Derivatives/Vacuum/TightFrames.lean`（`New.Parameters.jetScale`）与 `New/Derivatives/Vacuum/Scale.lean`（`New.Parameters.norm_jetScale_sq`：\(|\mathsf a|^2=\Omega^{-1}\)）；`Lib/General/NumberTheory/ImaginaryQuadraticField.lean`（`New.chowlaSelbergConst`）；`Lib/CM/ChowlaSelberg.lean`（`New.CMLattice.chowla_selberg`）；`New/Derivatives/Field/WeilData.lean`（`New.Parameters.norm_gal_vacuumRoot`）。
- Liu，*The Rhythm of Primes*，§13.2，命题 13.1，第 60 页；§10.3，命题 10.12，第 44 页；附录 B.9，定理 B.21，第 466 页。
- 数值：\(\Gamma\)、\(\eta\) 与 \(L'/L\) 的值用 mpmath 算到 30 位。
