## 内容

### Euler 常数

记 \(H_N=\sum_{k\le N}1/k\)。**Euler 常数**（Euler–Mascheroni constant）是
\[
\gamma=\lim_{N\to\infty}\bigl(H_N-\log N\bigr)=0.5772156649\ldots
\]
极限存在，因为
\[
H_N-\log(N+1)=\sum_{k=1}^{N}\Bigl(\frac1k-\log\Bigl(1+\frac1k\Bigr)\Bigr)=\sum_{k=1}^N\int_k^{k+1}\Bigl(\frac1k-\frac1x\Bigr)dx ,
\]
每一项是 \([k,k+1]\) 上常数 \(1/k\) 与曲线 \(1/x\) 之间的面积，为正，且不超过 \(\tfrac1k-\tfrac1{k+1}\)；所以级数收敛，而 \(\log(N+1)-\log N\to0\)。另一种写法用小数部分 \(\{x\}\)：由 \(\int_1^N\lfloor x\rfloor x^{-2}\,dx=H_N-1\) 得 \(\int_1^N\{x\}x^{-2}\,dx=\log N-H_N+1\)，令 \(N\to\infty\)，
\[
\gamma=1-\int_1^\infty\{x\}\,x^{-2}\,dx .
\]
\(\gamma\) 是否为无理数至今未知。

### \(\zeta\) 在 \(s=1\) 处的展开

对 \(\operatorname{Re}s>0\) 有 \(\zeta(s)=\tfrac{s}{s-1}-s\int_1^\infty\{x\}x^{-s-1}\,dx\)（[[riemann-zeta-function]]），右边的积分在 \(s=1\) 处全纯，在 \(s=1\) 的值是 \(1-\gamma\)。所以
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad (s-1)\zeta(s)=1+\gamma(s-1)+O\bigl((s-1)^2\bigr),
\]
即 \((s-1)\zeta(s)\) 在 \(s=1\) 处可去，值为 1，导数为 \(\gamma\)。取对数导数得
\[
-\frac{\zeta'(s)}{\zeta(s)}=\frac1{s-1}-\gamma+O(s-1).
\]
同一个常数也出现在 [[gamma-function]] 中：\(\Gamma'(1)=\int_0^\infty e^{-t}\log t\,dt=-\gamma\)。

### 在素数和中

上面 \(-\zeta'/\zeta\) 展开中的常数 \(-\gamma\) 对应一个素数和的常数项。Mertens 的估计给出 \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\)（[[mertens-estimates]]）；把 \(O(1)\) 改进为
\[
\sum_{n\le x}\frac{\Lambda(n)}n=\log x-\gamma+o(1)
\]
需要 [[prime-number-theorem]]，事实上这一改进与素数定理等价。另一方面，Mertens 的乘积公式 \(\prod_{p\le x}(1-1/p)\sim e^{-\gamma}/\log x\) 不需要素数定理。

## 直观理解

平滑 Chebyshev 函数
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x
\]
中的 \((1+\gamma)x\) 由 \(\gamma\) 决定，原因如下。斜坡和的 Mellin 变换是 \(-\tfrac{\zeta'}{\zeta}(s)\cdot\tfrac1{s(s-1)}\)（[[dirichlet-series]]）。把上面的展开与 \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\) 相乘，
\[
-\frac{\zeta'}{\zeta}(s)\cdot\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1).
\]
而 \(\tfrac1{(s-1)^2}\) 与 \(\tfrac1{s-1}\) 分别是 \(x\log x\) 与 \(x\) 的 Mellin 变换（\(\int_1^\infty x\log x\cdot x^{-s-1}dx=(s-1)^{-2}\)）。所以斜坡和的主项是 \(x\log x-(1+\gamma)x\)，\(G\) 恰好减去了它，于是 \(G\) 的 Mellin 变换在 \(s=1\) 处没有极点。

从导数看也是一样。在非整数点，\(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\)。由 Mertens 的估计，这个导数有界，所以 \(G\) 是 Lipschitz 函数，且 \(|G(x)|\le Bx\)；由素数定理，当 \(x\to\infty\) 时 \(G'(x)\to0\)。换句话说，线性项 \(\gamma x\) 恰好消去了 \(G\) 的线性增长，剩下的是零点造成的振荡。

## 例子

前三项面积是 \(1-\log2\approx0.30685\)、\(\tfrac12-\log\tfrac32\approx0.09453\)、\(\tfrac13-\log\tfrac43\approx0.04565\)，和为 \(0.44704\)；其余各项之和是 \(\gamma-0.44704\approx0.13018\)。第 \(k\) 项约为 \(\tfrac1{2k^2}-\tfrac1{3k^3}\)，所以收敛不快。

\(H_{10}-\log10=2.928968-2.302585=0.626383\)，比 \(\gamma\) 大约 \(0.0492\)，与 \(H_N-\log N-\gamma\approx\tfrac1{2N}=0.05\) 相符。

素数和的常数可以直接算出：\(\sum_{n\le10^6}\Lambda(n)/n-\log10^6\approx-0.577618\)，与 \(-\gamma\approx-0.577216\) 相差约 \(4\times10^{-4}\)。Mertens 乘积：\(\prod_{p\le10}(1-\tfrac1p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac{48}{210}\approx0.2286\)，而 \(e^{-\gamma}/\log10\approx0.2438\)；到 \(p\le100\) 时两者是 \(0.12032\) 与 \(0.12192\)，到 \(p\le1000\) 时是 \(0.080965\) 与 \(0.081280\)。

\(G(10)\) 可以手算。\(n\le10\) 的素数幂是 \(2,3,4,5,7,8,9\)：
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=4\log2+\tfrac73\log3+\tfrac32\log2+\log5+\tfrac37\log7+\tfrac14\log2+\tfrac19\log3\approx9.1145 .
\]
主项是 \(10\log10-(1+\gamma)\cdot10\approx23.0259-15.7722=7.2537\)，所以 \(G(10)\approx1.8608\)。显式公式的常数项是 \(\log2\pi\approx1.8379\)，两者只差 \(0.023\)。若漏掉 \(\gamma x\) 这一项，\(G(10)\) 会偏离 \(10\gamma\approx5.77\)。

## 在本问题中的作用

\(\gamma\) 是 \(\zeta\) 在极点处 Laurent 展开的常数项，所以凡是把 \(s=1\) 处的主部减干净的公式里都有它：显式公式、Hadamard 乘积中的常数 \(B=-\tfrac\gamma2-1+\tfrac12\log4\pi\)（[[hadamard-product]]）、素数和的常数项。

在主线中，\(\gamma\) 出现在素数余项 \(R_1\) 的常数里。由 \(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\)，斜坡和满足 \(\sum_{n\le x}\Lambda(n)\bigl(\frac1n-\frac1x\bigr)=\log x-1-\gamma+o(1)\)；对模奇素数 \(d\) 的 Legendre 符号 \(\chi_d\)，\(\sum_{n\le x}\Lambda(n)\chi_d(n)\bigl(\frac1n-\frac1x\bigr)\to-\frac{L'}{L}(1,\chi_d)\)。相减，\(q=1\) 时余项中的常数是
\[
c_1=-1-\gamma+\frac{L'}{L}(1,\chi_d)
\]
（[[one-sided-criterion]]）。同一个组合 \(\gamma-\frac{L'}{L}(1,\chi_d)\) 是 Chowla–Selberg 公式给出的 CM 椭圆曲线周期的指数（[[chowla-selberg-formula]]），它出现在周期 \(\Omega=\exp\bigl(\gamma-\frac{L'}{L}(1,\chi_d)\bigr)\frac{2\pi}{\mathrm{rd}_E}\) 中（[[sizes-of-data]]）。所以 \(\log(M/\Omega)=1+c_1+\log(M\mathrm{rd}_E/2\pi)\)：一个导数的大小与素数和的期望值都含 \(c_1\)，两者相减时 \(c_1\) 恰好消去，\(\gamma\) 也随之消去（[[total-remainder]]）。

## 出处

- Titchmarsh 1986：\(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\)。
- Davenport 2000：Euler 常数与 \(\zeta\) 在 1 附近的行为。
- Montgomery–Vaughan 2007：Mertens 的估计与乘积公式；\(\sum_{n\le x}\Lambda(n)/n\) 的常数项与素数定理。
- Liu，*The Rhythm of Primes*，§8.2（第 30 页），§13.2（第 60 页），命题 20.3（第 139 页），定理 B.21（第 466 页）。
- Lean，commit `72fead10`：`New.re_logDerivMean_one_eq_add_re_logDeriv`、`New.re_logDerivMean_one`（`New/Reduction/Zeros/PrimeError.lean`）；`New.chowlaSelbergConst`（`Lib/General/NumberTheory/ImaginaryQuadraticField.lean`）；`New.Parameters.bigOmega`（`New/Reduction/Data/FieldsAndPlaces.lean`）；`New.Data.jetSize_sub_mainPrimeSum_le`（`New/UpperBound/Size/ArchimedeanSize.lean`）；Mathlib 的 `Real.eulerMascheroniConstant`。
- \(\sum\Lambda(n)/n\)、Mertens 乘积与 \(G(10)\) 的数值：用 Python 直接计算。
