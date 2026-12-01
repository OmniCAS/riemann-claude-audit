## 陈述

记 \(\pi(x)\) 为不超过 \(x\) 的素数个数，\(\psi,\theta\) 为 [[chebyshev-functions]]，\(\operatorname{li}(x)\) 为 \(\int_0^xdt/\log t\) 的主值。

定理（素数定理，带 de la Vallée Poussin 的误差项）。存在常数 \(c>0\)，使得对 \(x\ge2\)
\[
\psi(x)=x+O\bigl(xe^{-c\sqrt{\log x}}\bigr),\qquad \theta(x)=x+O\bigl(xe^{-c\sqrt{\log x}}\bigr),\qquad \pi(x)=\operatorname{li}(x)+O\bigl(xe^{-c\sqrt{\log x}}\bigr).
\]
特别地 \(\psi(x)\sim x\)，\(\pi(x)\sim x/\log x\)。

误差 \(e^{-c\sqrt{\log x}}\) 比 \(\log x\) 的任何负幂都小，却比 \(x\) 的任何负幂都大。已知最好的无条件误差是 \(\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\)，来自更宽的零点区域（[[zero-free-region-zeta]]）。误差的大小由零点的实部决定：若 \(\Theta\) 是非平凡零点实部的上确界，则对每个 \(\varepsilon>0\)，\(\psi(x)-x=O(x^{\Theta+\varepsilon})\)，并且指数不能小于 \(\Theta\)；黎曼猜想就是 \(\Theta=\tfrac12\)（[[rh-and-prime-error]]）。

## 证明

证明由三部分组成：零点区域，截断的显式公式，以及截断高度的选择。

第一步：零点区域。存在 \(c_0>0\)，使 \(\zeta(\sigma+it)\neq0\) 对 \(\sigma\ge1-c_0/\log(|t|+2)\) 成立。这由三角多项式 \(3+4\cos v+\cos2v\ge0\) 与 \(\zeta'/\zeta\) 的部分分式展开得到（[[zero-free-region-zeta]]）；它加强了 \(\zeta(1+it)\neq0\)（[[zeta-nonvanishing-re-one]]）。

第二步：截断的显式公式。对 \(2\le T\le x\)（[[explicit-formula]] 的定理 2，由截断的 [[perron-formula]] 与移线得到），
\[
\psi(x)=x-\sum_{|\gamma|<T}\frac{x^\rho}\rho+O\Bigl(\frac xT\log^2x\Bigr),
\]
\(\rho=\beta+i\gamma\) 取遍非平凡零点。

第三步：零点的个数。高度在 \([t,t+1]\) 中的零点有 \(O(\log(t+2))\) 个（[[zero-counting-riemann-von-mangoldt]]），并且 \(|\gamma|\ge14\)。按单位区间分组，
\[
\sum_{|\gamma|<T}\frac1{|\rho|}\ll\sum_{k<T}\frac{\log(k+2)}{k+1}\ll\log^2T .
\]

第四步：每一项的大小。由第一步，\(|\gamma|<T\) 的零点满足 \(\beta\le1-c_0/\log(T+2)\)，所以 \(|x^\rho|=x^\beta\le x\exp\bigl(-c_0\log x/\log(T+2)\bigr)\)，零点和至多是 \(O\bigl(x\log^2T\cdot\exp(-c_0\log x/\log(T+2))\bigr)\)。

第五步：选择 \(T\)。截断误差要求 \(T\) 大，零点项要求 \(\log T\) 相对 \(\log x\) 小。取 \(T=\exp(\sqrt{\log x})\)，两项分别是 \(O\bigl(x\log^2x\,e^{-\sqrt{\log x}}\bigr)\) 与 \(O\bigl(x\log x\,e^{-\frac{c_0}2\sqrt{\log x}}\bigr)\)（\(x\) 足够大时 \(\log(T+2)\le2\sqrt{\log x}\)）。对任何 \(c<\min(1,\tfrac{c_0}2)\)，两者都是 \(O(xe^{-c\sqrt{\log x}})\)。

第六步：\(\theta\) 与 \(\pi\)。\(\psi(x)-\theta(x)=O(\sqrt x)\)。由分部求和（[[partial-summation]]），
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]
把 \(\theta(t)=t+E(t)\) 代入，主项是 \(\frac x{\log x}+\int_2^x\frac{dt}{\log^2t}=\operatorname{li}(x)+O(1)\)（再做一次分部积分）。误差项中，\(\int_2^{\sqrt x}\) 是 \(O(\sqrt x)\)，\(\int_{\sqrt x}^x\) 至多是 \(O\bigl(xe^{-c\sqrt{\log x/2}}\bigr)\)。把常数 \(c\) 换小即得第三式。

如果只要 \(\psi(x)\sim x\)，第一步可以换成 \(\zeta(1+it)\neq0\)，第二步换成 Wiener–Ikehara 的 Tauber 定理或 Newman 的围道积分；这时没有误差项。

## 例子

由筛法直接计算：

| \(x\) | \(\pi(x)\) | \(\operatorname{li}(x)-\pi(x)\) | \(x/\log x\) | \(\psi(x)-x\) |
|---|---|---|---|---|
| \(10^4\) | \(1229\) | \(17.1\) | \(1085.7\) | \(13.4\) |
| \(10^5\) | \(9592\) | \(37.8\) | \(8685.9\) | \(51.6\) |
| \(10^6\) | \(78498\) | \(129.5\) | \(72382.4\) | \(-413.4\) |
| \(10^7\) | \(664579\) | \(339.4\) | \(620420.7\) | \(-1460.6\) |
| \(10^8\) | \(5761455\) | \(754.4\) | \(5428681.0\) | \(-1757.2\) |

\(\operatorname{li}(x)\) 比 \(x/\log x\) 好得多：\(x=10^8\) 时相对误差分别是 \(1.3\times10^{-4}\) 与 \(5.8\times10^{-2}\)，后者只是 \(\operatorname{li}(x)\) 展开 \(\frac x{\log x}(1+\frac1{\log x}+\cdots)\) 的首项。

误差项的形状。\(x=10^8\) 时实际的相对误差 \(|\psi(x)-x|/x=1.8\times10^{-5}\)；\(e^{-\sqrt{\log x}}=0.0137\)，而黎曼猜想下的形状 \(x^{-1/2}\log^2x=0.034\)，在这么小的 \(x\) 上两者还看不出差别。到了 \(x=10^{24}\)，前者是 \(5.9\times10^{-4}\)，后者是 \(3.1\times10^{-9}\)；\(x=10^{100}\) 时是 \(2.6\times10^{-7}\) 对 \(5.3\times10^{-46}\)。第五步在 \(x=10^{100}\) 时取 \(\log T=\sqrt{\log x}\approx15.2\)，即 \(T\approx3.9\times10^6\)：只用到这个高度以下的零点，而它们离直线 \(\operatorname{Re}s=1\) 的已知距离只有 \(c_0/\log T\) 的量级。

## 在本问题中的作用

素数定理是“\(\zeta\) 的零点控制素数”的第一个定量结果：误差由零点离 \(\operatorname{Re}s=1\) 的距离决定。已知的零点区域都随高度收缩到直线 \(\operatorname{Re}s=1\)，所以无条件的误差永远达不到 \(x\) 的负幂；黎曼猜想要求整个半平面 \(\operatorname{Re}s>\tfrac12\) 中没有零点，等价于误差 \(O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]、[[riemann-hypothesis]]）。素数定理也决定了 Mertens 和 \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) 中的常数（[[mertens-estimates]]）。对 Dirichlet 特征的同样论证给出[[pnt-arithmetic-progressions]]，其中需要单独处理可能的例外零点。

主线在两处用到它。余项的素数定理（[[one-sided-bound]]，定理 4）说：对每个 \(B\)，当 \(y\) 充分大时 \(|R_q(y)|\le(\log y)^{-B}\)。这是模 \(q\) 与模 \(qd\) 的特征的素数定理，带经典的误差项，由 \(\operatorname{Re}s=1\) 附近的无零点区域与一个 Tauber 型定理得到。它确定了余项定义中的常数 \(c_q\)，即使 \(R_q(x)\to0\) 的那个常数；它还使第二个截断 \(x_1\) 处的项可以忽略：单侧界中 \(R_{q_0}(x)\) 由 \(R_{q_0}(x_1)\) 与 \(R_1(x_1)\) 修正，而 \(x_1\ge x^{10^6}\)。另外，[[existence-of-data]] 需要算术级数中的素数：对 \(4\) 的倍数 \(M_0\) 与模 \(M_0^k\)，存在 \(p\equiv1\pmod{M_0^k}\)，使 \(\log p\) 落在一个长度为 \(W\) 的给定区间中；这由 Siegel–Walfisz 定理得到（[[siegel-walfisz]]）。

## 出处

- Hadamard 1896；de la Vallée Poussin 1896、1899（误差项 \(e^{-c\sqrt{\log x}}\)）。
- Davenport 2000（零点区域、截断的显式公式与带误差项的素数定理）；Montgomery–Vaughan 2007，推论 11.19；Ingham 1932。
- Korobov 1958；Vinogradov 1958（更宽的零点区域与误差项）；Newman 1980（短的围道积分证明）。
- Liu，*The Rhythm of Primes*，定理 6.3、6.5、6.6 与引理 6.4（第 22–23 页），定理 8.11（第 33 页）。
- Lean，commit `72fead10`：`New.eventually_abs_primeRemainder_le`、`New.tendsto_primeRemainder`（`New/Reduction/Zeros/PrimeNumberTheorem.lean`）；`New.eventually_abs_le_inv_pow_of_transform`（`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`）；`New.exists_prime_modEq_one_log_mem`（`Lib/Analytic/Primes.lean`，代码用 Newman 的围道论证证明它）。
- 表中数值由筛法到 \(10^8\) 直接计算，\(\operatorname{li}\) 由 mpmath 计算。
