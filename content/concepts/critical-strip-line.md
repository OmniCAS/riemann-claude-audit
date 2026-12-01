## 定义

记 \(s=\sigma+it\)。**临界带**（critical strip）是开带 \(0<\operatorname{Re}s<1\)，**临界线**（critical line）是它的中线 \(\operatorname{Re}s=\tfrac12\)。[[riemann-zeta-function]]在[[trivial-zeros]] \(-2,-4,-6,\dots\) 之外的零点称为**非平凡零点**（non-trivial zeros），习惯上记作 \(\rho=\beta+i\gamma\)。

研究非平凡零点的基本工具是 Riemann 的 \(\xi\) 函数（[[completed-zeta]]）
\[
\xi(s)=\tfrac12\,s(s-1)\,\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s).
\]
它是整函数，在实轴上取实值，并满足函数方程 \(\xi(1-s)=\xi(s)\)（[[functional-equation-zeta]]）。下面两个命题说明，非平凡零点恰好是 \(\zeta\) 在临界带中的零点，也恰好是 \(\xi\) 的零点，并且它们的位置有两重对称。

命题 1（零点的范围）。(a) \(\operatorname{Re}s>1\) 中 \(\zeta(s)\neq0\)。(b) 若 \(\operatorname{Re}s\le0\) 且 \(\zeta(s)=0\)，则 \(s\) 是平凡零点，并且是单零点。(c) 对 \(0<\sigma<1\) 有 \(\zeta(\sigma)<0\)。因此非平凡零点都在临界带中，都不是实数；在临界带中 \(\zeta\) 与 \(\xi\) 的零点相同，重数也相同，而 \(\xi\) 在带外没有零点。

命题 2（对称性）。若 \(\rho\) 是 \(m\) 重的非平凡零点，则 \(\bar\rho\)、\(1-\rho\)、\(1-\bar\rho\) 也是 \(m\) 重的非平凡零点。

## 证明

(a) 当 \(\sigma>1\) 时，由 [[euler-product]] 与 \(|1-p^{-s}|\le1+p^{-\sigma}\)，
\[
|\zeta(s)|=\prod_p|1-p^{-s}|^{-1}\ge\prod_p(1+p^{-\sigma})^{-1}=\prod_p\frac{1-p^{-\sigma}}{1-p^{-2\sigma}}=\frac{\zeta(2\sigma)}{\zeta(\sigma)}>0 .
\]

(b) 设 \(\operatorname{Re}s\le0\)，\(s\neq0\)，令 \(s'=1-s\)，则 \(\operatorname{Re}s'\ge1\) 且 \(s'\neq1\)。因子 \(\tfrac12s'(s'-1)\)、\(\pi^{-s'/2}\)、\(\Gamma(s'/2)\) 在 \(s'\) 处有限且不为零，而 \(\zeta(s')\neq0\)：\(\operatorname{Re}s'>1\) 时由 (a)，\(\operatorname{Re}s'=1\) 时由下一节的 [[zeta-nonvanishing-re-one]]。所以 \(\xi(s)=\xi(s')\neq0\)。若 \(s\) 不是负偶数，\(\Gamma(s/2)\) 在 \(s\) 处有限，于是 \(\zeta(s)\neq0\)。若 \(s=-2n\)（\(n\ge1\)），\(\Gamma(s/2)\) 有单极点而 \(\xi(s)\) 有限且非零，所以 \(\zeta\) 在 \(s\) 处恰有单零点。最后 \(\zeta(0)=-\tfrac12\)。

(c) 交错级数 \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) 在 \(\operatorname{Re}s>0\) 上收敛，并且 \(\eta(s)=(1-2^{1-s})\zeta(s)\)：两边在 \(\operatorname{Re}s>1\) 上相等，由[[analytic-continuation]]的唯一性在 \(\operatorname{Re}s>0\) 上相等。对 \(0<\sigma<1\)，\(\eta(\sigma)\) 的各项绝对值单调递减，所以 \(\eta(\sigma)\ge1-2^{-\sigma}>0\)，而 \(1-2^{1-\sigma}<0\)，故 \(\zeta(\sigma)<0\)。

由 (a)、(b) 与下一节，零点不在 \(\operatorname{Re}s\ge1\) 中，带外只有平凡零点；由 (c)，带中的零点不是实数。在临界带中，\(\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\) 全纯且不为零，所以 \(\xi\) 与 \(\zeta\) 的零点及重数相同；在带外，\(\xi\) 在平凡零点处是 \(\zeta\) 的单零点与 \(\Gamma(s/2)\) 的单极点相消，在 \(s=0,1\) 处等于 \(\tfrac12\)。

命题 2：\(\zeta\) 在 \((1,\infty)\) 上取实值，由 Schwarz 反射原理 \(\zeta(\bar s)=\overline{\zeta(s)}\)，所以 \(\rho\) 与 \(\bar\rho\) 的重数相同；由 \(\xi(1-s)=\xi(s)\)，\(\rho\) 与 \(1-\rho\) 的重数相同。两者复合得到 \(\rho\mapsto1-\bar\rho\)，即关于临界线的反射。

## 例子

命题 2 说明，不在临界线上的零点四个一组：若 \(\rho=\beta+i\gamma\) 且 \(\beta\neq\tfrac12\)，则 \(\rho,\bar\rho,1-\rho,1-\bar\rho\) 是四个不同的点（\(\gamma\neq0\) 由命题 1 (c) 保证）。例如一个假想的零点 \(0.6+100i\) 会带来 \(0.6-100i\)、\(0.4+100i\)、\(0.4-100i\)，其中两个在临界线左侧，两个在右侧。在临界线上 \(1-\bar\rho=\rho\)，四元组退化为一对 \(\rho,\bar\rho\)。按虚部从小到大，\(\gamma>0\) 的前三个非平凡零点的虚部约为 \(14.134725\)、\(21.022040\)、\(25.010858\)，实部都是 \(\tfrac12\)。

命题 1 (a) 的下界可以直接算：在 \(\sigma=2\) 上，\(|\zeta(2+it)|\ge\zeta(4)/\zeta(2)=(\pi^4/90)/(\pi^2/6)=\pi^2/15\approx0.658\)。命题 1 (c) 在 \(\sigma=\tfrac12\) 处给出 \(\eta(\tfrac12)=1-\tfrac1{\sqrt2}+\tfrac1{\sqrt3}-\cdots\approx0.604899\)，\(1-\sqrt2\approx-0.414214\)，所以 \(\zeta(\tfrac12)\approx-1.460355\)。

平凡零点的重数也可以由函数方程读出。在 \(s=-2\) 附近 \(\Gamma(s/2)\sim-2/(s+2)\)，\(\zeta(s)=\zeta'(-2)(s+2)+O((s+2)^2)\)，所以 \(\xi(s)\to3\cdot\pi\cdot(-2)\,\zeta'(-2)=-6\pi\zeta'(-2)\)；另一方面 \(\xi(-2)=\xi(3)=3\pi^{-3/2}\Gamma(\tfrac32)\zeta(3)=\tfrac{3}{2\pi}\zeta(3)\)。于是 \(\zeta'(-2)=-\zeta(3)/(4\pi^2)\approx-0.030448\neq0\)，\(-2\) 是单零点。

## 在本问题中的作用

非平凡零点的全部问题都在临界带里。命题 2 说明零点关于临界线对称，所以“全部在临界线上”是对称性允许的最强结论；它也说明[[riemann-hypothesis]]等价于临界带的右半 \(\tfrac12<\operatorname{Re}s<1\) 中没有零点：若有零点 \(\rho\) 满足 \(\operatorname{Re}\rho<\tfrac12\)，则 \(1-\rho\) 是右半带中的零点。由 \(\xi(\tfrac12+it)=\xi(\tfrac12-it)=\overline{\xi(\tfrac12+it)}\)，\(\xi\) 在临界线上取实值，临界线上的零点因此可以由变号找到，这是[[hardy-z-function]]的出发点；[[zero-counting-riemann-von-mangoldt]]给出带中零点的个数。

对 Dirichlet L 函数，对称性的形式不同。对本原特征 \(\chi\)，函数方程把 \(L(s,\chi)\) 的零点 \(\rho\) 送到 \(L(s,\bar\chi)\) 的零点 \(1-\rho\)（[[functional-equation-dirichlet]]），取共轭又把 \(\rho\) 送到 \(L(s,\bar\chi)\) 的零点 \(\bar\rho\)；两者复合，\(\rho\mapsto1-\bar\rho\) 保持 \(L(s,\chi)\) 自己的零点集。所以一个固定的 \(L\) 函数的零点关于临界线对称，但当 \(\chi\) 不是实特征时不一定关于实轴对称。非本原特征的 \(L\) 函数与诱导它的本原特征只差有限个因子 \(1-\chi^*(p)p^{-s}\)，这些因子只在 \(\operatorname{Re}s=0\) 上为零，所以两者在临界带中的零点相同。

这本书讲的证明要证的正是右半平面形式：每个 Dirichlet \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 中没有零点（主特征除去 \(s=1\)）；由它经上面的反射得到临界线上的结论（[[endgame-reduction]]）。单侧判据还用到 \(\zeta\) 与 \(L(s,\chi)\) 在 \(\operatorname{Re}s\ge1\) 上不为零（[[zeta-nonvanishing-re-one]]）：判据中由对数导数组成的函数 \(G_q\) 因此在 \(\operatorname{Re}s\ge1\) 上全纯（[[one-sided-criterion]]）。

## 出处

- Titchmarsh 1986；Davenport 2000；Edwards 1974：非平凡零点、\(\xi\) 函数与零点的对称性。
- Liu，*The Rhythm of Primes*，定理 9.8（第 38 页），引理 4.6（第 17 页）。
- Lean，commit `72fead10`：`New.zeros_on_line`（`New/Main.lean`）；`New.entireL_ne_zero`（`Lib/Analytic/EntireLFunction.lean`）。
- 前三个零点的虚部、\(\zeta(\tfrac12)\) 与 \(\zeta'(-2)\) 的数值用 mpmath 计算。
