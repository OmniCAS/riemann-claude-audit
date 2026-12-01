## 定义

整数 \(D\neq1\) 称为**基本判别式**（fundamental discriminant），如果 \(D\equiv1\pmod4\) 且无平方因子，或者 \(D=4m\)，其中 \(m\equiv2,3\pmod4\) 且无平方因子。它们恰是[[quadratic-fields|二次域]] \(K=\mathbb Q(\sqrt D)\) 的判别式。对这样的 \(D\)，**Kronecker 符号** \(\chi_D(n)=(D/n)\) 是整数上的完全积性函数，由下面的值确定：
\[
\chi_D(p)=\Bigl(\frac Dp\Bigr)\ (p\ \text{奇素数，Legendre 符号}),\qquad
\chi_D(2)=\begin{cases}0,&D\ \text{偶},\\ 1,&D\equiv\pm1\pmod8,\\ -1,&D\equiv\pm3\pmod8,\end{cases}
\]
以及 \(\chi_D(-1)=\operatorname{sgn}D\)，\(\chi_D(0)=0\)。把 \(n=\pm\prod p^{e_p}\) 代入完全积性即得 \(\chi_D(n)\)。在正奇数 \(n\) 上，它就是 [[legendre-jacobi-symbol|Jacobi 符号]] \((D/n)\)。

设 \(D\) 是基本判别式，\(K=\mathbb Q(\sqrt D)\)。关于 \(\chi_D\) 有下面四条经典结果。

1. \(\chi_D\) 是导子为 \(|D|\) 的实本原 [[dirichlet-character|Dirichlet 特征]]，\(\chi_D(-1)=\operatorname{sgn}D\)。反之，每个非主的实本原特征都恰是一个基本判别式的 \(\chi_D\)。
2. 素数 \(p\) 在 \(K\) 中分裂、惯性或分歧，分别当且仅当 \(\chi_D(p)=1,-1,0\)（[[prime-splitting-ramification]]）。
3. 对 \(\operatorname{Re}s>1\)，\(K\) 的 Dedekind zeta 函数满足 \(\zeta_K(s)=\zeta(s)L(s,\chi_D)\)。
4. 设 \(h\) 是 \(K\) 的类数，\(w\) 是 \(K\) 中单位根的个数，\(D>0\) 时 \(\varepsilon_D>1\) 是基本单位。则
\[
L(1,\chi_D)=\frac{2\pi h}{w\sqrt{|D|}}\quad(D<0),\qquad L(1,\chi_D)=\frac{2h\log\varepsilon_D}{\sqrt D}\quad(D>0).
\]

第 3 条由第 2 条比较 Euler 因子得到。右边在素数 \(p\) 处的因子是 \((1-p^{-s})^{-1}(1-\chi_D(p)p^{-s})^{-1}\)。\(p\) 分裂时 \(p\) 上有两个范数为 \(p\) 的素理想，\(\zeta_K\) 的因子是 \((1-p^{-s})^{-2}\)；\(p\) 惯性时只有一个范数为 \(p^2\) 的素理想，因子是 \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\)；\(p\) 分歧时只有一个范数为 \(p\) 的素理想，因子是 \((1-p^{-s})^{-1}\)。三种情形分别与 \(\chi_D(p)=1,-1,0\) 时的右边相同。

## 直观理解

\(K/\mathbb Q\) 的 Galois 群是 \(\{\pm1\}\)，素数 \(p\nmid D\) 的 Frobenius 元就是 \(\chi_D(p)\)：\(p\) 分裂时 Frobenius 平凡，惯性时是非平凡元。深刻之处在于这个符号只依赖于 \(p\bmod|D|\)，也就是说它是一个 Dirichlet 特征。这是二次互反律，也是 Kronecker–Weber 定理最简单的情形（[[cyclotomic-fields]]）。

类数公式说明 \(L(1,\chi_D)\) 记录了 \(K\) 的算术：它小，意味着类数小，或者（实二次域时）基本单位小。\(L(1,\chi_D)\) 的大小又与 \(1\) 附近的实零点相连。若 \(L(\beta,\chi_D)=0\)，\(\beta\) 是靠近 \(1\) 的实数，由中值定理 \(L(1,\chi_D)=(1-\beta)L'(\sigma,\chi_D)\)，其中 \(\beta<\sigma<1\)；而在 \(1-1/\log|D|\le\sigma\le1\) 上 \(|L'(\sigma,\chi_D)|\ll\log^2|D|\)。所以零点越靠近 \(1\)，\(L(1,\chi_D)\) 越小。已知的下界有两种。\(D<0\) 时由 \(h\ge1\)、\(w\le6\) 得到可计算的 \(L(1,\chi_D)\ge\pi/(3\sqrt{|D|})\)。Siegel 定理给出：对每个 \(\varepsilon>0\) 存在 \(c(\varepsilon)>0\)，使 \(L(1,\chi_D)>c(\varepsilon)|D|^{-\varepsilon}\)，相应地实零点满足 \(\beta<1-c'(\varepsilon)|D|^{-\varepsilon}\)，但常数 \(c(\varepsilon)\) 无法有效计算（[[siegel-theorem]]）。实零点能否真的这样靠近 \(1\)，是[[exceptional-zero-landau-page|例外零点]]问题。

## 例子

\(K=\mathbb Q(\sqrt{-7})\)，\(D=-7\)。由互反律，\(\chi_{-7}(n)=(n/7)\)，在 \(n=1,\dots,6\) 上依次取 \(1,1,-1,1,-1,-1\)。整数环是 \(\mathbb Z[\alpha]\)，\(\alpha=\tfrac{1+\sqrt{-7}}2\)，极小多项式为 \(x^2-x+2\)。素数 \(2\)：\(-7\equiv1\pmod8\)，\(\chi_{-7}(2)=1\)，\(2\) 分裂为 \(\alpha\bar\alpha\)，\(\alpha\) 的范数是 \(\tfrac{1+7}4=2\)。素数 \(3\)：\((3/7)=-1\)，\(3\) 惯性；\(x^2-x+2\) 在 \(x=0,1,2\) 处模 \(3\) 取 \(2,2,1\)，没有根。素数 \(11\)：\((11/7)=(4/7)=1\)，\(11=(2+\sqrt{-7})(2-\sqrt{-7})\)。素数 \(7\) 分歧：\(7=-(\sqrt{-7})^2\)。\(\chi_{-7}(-1)=\chi_{-7}(6)=-1\)，与 \(D<0\) 一致。类数 \(h=1\)，\(w=2\)，类数公式给出 \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\)。数 \(\tfrac{L'}{L}(1,\chi_{-7})\approx0.015636\) 由 Hurwitz zeta 函数在 \(s=1\) 的 Laurent 展开计算，见[计算一栏](#/computations?at=class-number-formula)；对 \(d=7\)、\(q=1\)，素数余项的常数是 \(c_1=\tfrac{L'}{L}(1,\chi_{-7})-\gamma-1\approx-1.561580\)（[[one-sided-criterion]]）。

\(K=\mathbb Q(\sqrt5)\)，\(D=5\)。因为 \(5\equiv1\pmod4\)，互反律给出 \((5/p)=(p/5)\)，所以 \(\chi_5(n)=(n/5)\)，它是偶的，与 \(D>0\) 一致。\(5\equiv5\pmod8\)，所以 \(\chi_5(2)=-1\)，\(2\) 惯性：\(x^2-x-1\) 模 \(2\) 没有根。\(\chi_5(11)=(11/5)=1\)，\(11\) 分裂：\(11=\tfrac{7+\sqrt5}2\cdot\tfrac{7-\sqrt5}2\)。基本单位 \(\varepsilon_5=\tfrac{1+\sqrt5}2\)，类数为 \(1\)，类数公式给出 \(L(1,\chi_5)=2\log\varepsilon_5/\sqrt5\approx0.430409\)。

## 在本问题中的作用

主线在 \(K=\mathbb Q(\sqrt{-d})\) 上工作，\(d\) 是 \(\equiv7\pmod8\) 的素数。这时 \(-d\) 是基本判别式，并且对一切整数 \(n\) 有 \(\chi_{-d}(n)=(n/d)\)：在奇素数处由互反律，在 \(2\) 处两边都是 \(1\)，在 \(-1\) 处两边都是 \(-1\)。第 2 条决定了素数余项的权 \(\lambda_q(n)=\Lambda(n)(1-\chi_d(n))\)：\(1-\chi_d(p^i)\) 在惰性素数的奇次幂处为 \(2\)，在惰性素数的偶次幂与分裂素数的一切幂处为 \(0\)，在 \(d\) 的幂处为 \(1\)（[[one-sided-criterion]]）。惰性素数正是以 \(K\) 为复乘的椭圆曲线超奇异约化的素数，构造中的可除性就来自那里（[[argument-architecture]]）。第 3 条在代码中对这些域证明，连同类数是奇数这一事实。由于 \(L(1,\chi_d)\ne0\)（[[l-nonvanishing-re-one]]），\(\tfrac{L'}{L}(1,\chi_d)\) 是有限数；它进入素数余项的常数，\(q=1\) 时 \(c_1=\tfrac{L'}{L}(1,\chi_d)-\gamma-1\)，也进入 CM 曲线的周期 \(\Omega=\exp\bigl(\gamma-\tfrac{L'}{L}(1,\chi_d)\bigr)\cdot2\pi/\mathrm{rd}_E\)（[[sizes-of-data]]）。

## 常见误区

\(\chi_D\) 的模是 \(|D|\)，不是 \(|D|\) 的无平方部分。例如 \(\mathbb Q(i)\) 的特征是模 \(4\) 的 \(\chi_{-4}\)，\(\mathbb Q(\sqrt3)\) 的特征的模是 \(12\)（见 [[primitive-character-conductor]] 的例子）。同理，\(d\equiv1\pmod4\) 时 \(\mathbb Q(\sqrt{-d})\) 的判别式是 \(-4d\)，它的特征不是 \((\cdot/d)\)。

## 出处

- Davenport 2000：Kronecker 符号、实本原特征与类数公式，Siegel 定理。
- Ireland–Rosen 1990：二次域中素数的分解。
- Lean，commit `72fead10`：`Lib/General/NumberTheory/ImaginaryQuadraticField.lean` 中的 `New.chiK`（Legendre 符号作为 \(K\) 的特征）、`New.QuadField.q_eq_iff_chiK_ne_neg_one` 与 `New.QuadField.span_eq_or_exists_span_eq_mul`（\(p\ne d\) 时的第 2 条）、`New.chowlaSelbergConst`（\(\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\)）；`Lib/CM/ChowlaSelberg.lean` 中的 `New.QuadField.eulerProd_one_eq_zeta_mul`（实数 \(s>1\) 时的第 3 条）与 `New.QuadField.classGroup_sq_bijective`（类数是奇数）；`New/Reduction/Zeros/PrimeError.lean` 中的 `New.re_logDerivMean_one`（\(c_1\)）。
