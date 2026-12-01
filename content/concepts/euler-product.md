## 陈述

设 \(\operatorname{Re}s=\sigma>1\)。则
\[
\zeta(s)=\prod_p\bigl(1-p^{-s}\bigr)^{-1},
\]
乘积遍历全部素数并且绝对收敛，即 \(\sum_p|p^{-s}|<\infty\)。特别地 \(\zeta(s)\neq0\)，并且
\[
|\zeta(s)|\ge\frac{\zeta(2\sigma)}{\zeta(\sigma)} .
\]
更一般地，若 \(f\) 是积性函数且 \(\sum_n|f(n)|n^{-\sigma}<\infty\)，则 \(\sum_nf(n)n^{-s}=\prod_p\bigl(\sum_{k\ge0}f(p^k)p^{-ks}\bigr)\)；当 \(f\) 完全积性时，每个因子是几何级数之和 \((1-f(p)p^{-s})^{-1}\)。对后面要讲的 [[dirichlet-character|Dirichlet 特征]] \(\chi\)，这给出 \(L(s,\chi)=\prod_p(1-\chi(p)p^{-s})^{-1}\)（\(\operatorname{Re}s>1\)）。每个因子 \((1-p^{-s})^{-1}\) 称为 \(p\) 处的**局部因子**（Euler 因子）。

在 \(\operatorname{Re}s>1\) 上定义
\[
\log\zeta(s)=\sum_p\sum_{k\ge1}\frac{p^{-ks}}{k}=-\sum_p\operatorname{Log}\bigl(1-p^{-s}\bigr),
\]
每一项取主值。这个二重级数绝对收敛，并在 \(\operatorname{Re}s\ge1+\delta\) 上一致收敛，所以它是全纯函数；它的指数是 \(\zeta(s)\)，在实轴 \(s>1\) 上取实值。因此它是 \(\zeta\) 在 \(\operatorname{Re}s>1\) 上那个在实轴上为实数的对数。逐项求导得
\[
-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge1}\frac{\log p}{p^{ks}}=\sum_{n\ge1}\Lambda(n)n^{-s},
\]
\(\Lambda\) 是 [[von-mangoldt-function]]：\(n=p^k\) 时 \(\Lambda(n)=\log p\)，否则为 0。

## 证明

每个因子是收敛的几何级数 \((1-p^{-s})^{-1}=\sum_{k\ge0}p^{-ks}\)。对 \(P\ge2\)，把 \(p\le P\) 的有限个这样的级数相乘并展开（绝对收敛允许任意重排）。由算术基本定理，每个素因子都不超过 \(P\) 的正整数 \(n\) 恰好出现一次，所以
\[
\prod_{p\le P}\bigl(1-p^{-s}\bigr)^{-1}=\sum_{n:\ p\mid n\Rightarrow p\le P}n^{-s},
\]
它与 \(\zeta(s)\) 的差不超过 \(\sum_{n>P}n^{-\sigma}\)，当 \(P\to\infty\) 时趋于 0。又 \(\sum_p|p^{-s}|\le\sum_nn^{-\sigma}<\infty\)，所以乘积绝对收敛。积性函数的情形完全相同。

绝对收敛的无穷乘积若每个因子都不为零，则乘积不为零。具体地，
\[
\Bigl|\frac1{\zeta(s)}\Bigr|=\prod_p\bigl|1-p^{-s}\bigr|\le\prod_p\bigl(1+p^{-\sigma}\bigr)=\prod_p\frac{1-p^{-2\sigma}}{1-p^{-\sigma}}=\frac{\zeta(\sigma)}{\zeta(2\sigma)} .
\]
特征的情形相同，因为 \(\chi\) 完全积性且 \(|\chi(p)|\le1\)。

## 直观理解

Euler 乘积是算术基本定理的解析形式：每个正整数唯一地分解为素数幂之积，所以对全体整数求和等于对每个素数独立地求和再相乘。第 \(p\) 个因子是只由 \(p\) 的幂组成的那些数的 zeta 函数。

乘积也直接说明素数有无穷多个。由 \(\log\zeta\) 的级数，当 \(\sigma\to1^+\) 时 \(\log\zeta(\sigma)=\sum_pp^{-\sigma}+O(1)\)，因为 \(k\ge2\) 的项之和不超过 \(\sum_p\sum_{k\ge2}p^{-k}<1\)；而 \(\zeta(\sigma)\ge\tfrac1{\sigma-1}\to\infty\)，所以 \(\sum_p1/p\) 发散。这是 Euler 的论证，也是“\(\zeta\) 在 \(s=1\) 的极点编码素数的密度”的最初形式。

乘积恰好在 \(\operatorname{Re}s>1\) 上绝对收敛。在直线 \(\operatorname{Re}s=1\)（\(s\neq1\)）上部分乘积仍然收敛到 \(\zeta(s)\)，但这一事实与素数定理同样深。在 \(\tfrac12<\operatorname{Re}s<1\) 中部分乘积不收敛到非零的极限：那里 \(\log\) 部分乘积等于 \(\sum_{p\le P}p^{-s}\) 加上一个收敛的部分，而 \(\sum_pp^{-s}\) 发散。后一点可以这样看：\(\sum_pp^{-s}\) 是 Dirichlet 级数，若它在某个 \(s_0\) 收敛，就在一切实数 \(\sigma>\operatorname{Re}s_0\) 处收敛，但 \(\sum_pp^{-\sigma}\) 在 \(\sigma\le1\) 时发散。所以在 \(\zeta\) 的零点可能出现的地方，乘积不能用来计算 \(\zeta\)，“每个因子不为零”的理由也就失效了。

## 例子

取 \(s=2\)。前几个部分乘积是
\[
\prod_{p\le5}\bigl(1-p^{-2}\bigr)^{-1}=\frac43\cdot\frac98\cdot\frac{25}{24}=1.5625,\qquad \prod_{p\le7}\bigl(1-p^{-2}\bigr)^{-1}=1.5625\cdot\frac{49}{48}\approx1.59505 ,
\]
到 \(p\le100\) 时约为 \(1.64195\)，而 \(\zeta(2)=\pi^2/6\approx1.64493\)。\(p\le5\) 的乘积恰好是 \(\sum n^{-2}\) 中只含素因子 2、3、5 的项之和，缺 \(\tfrac1{49}\) 等项，所以收敛很慢。

对模 4 的非主特征 \(\chi_4\)，\(p=2\) 的因子是 1，\(p\equiv1\pmod4\) 的因子是 \((1-p^{-s})^{-1}\)，\(p\equiv3\pmod4\) 的因子是 \((1+p^{-s})^{-1}\)。在 \(s=2\)：
\[
\prod_{p\le7}\bigl(1-\chi_4(p)p^{-2}\bigr)^{-1}=\frac9{10}\cdot\frac{25}{24}\cdot\frac{49}{50}=0.91875 ,
\]
而 \(L(2,\chi_4)=1-\tfrac19+\tfrac1{25}-\cdots\approx0.91597\)。

\(1/\zeta(2)=\prod_p(1-p^{-2})=6/\pi^2\approx0.60793\) 是两个整数互素的密度，确切的意思如下。由 \(\sum_{d\mid m}\mu(d)=[m=1]\)，
\[
\#\{(m,n)\in[1,X]^2:\gcd(m,n)=1\}=\sum_{d\le X}\mu(d)\Bigl\lfloor\frac Xd\Bigr\rfloor^2=X^2\sum_{d\le X}\frac{\mu(d)}{d^2}+O(X\log X)=\frac{X^2}{\zeta(2)}+O(X\log X),
\]
最后一步用 \(\sum_d\mu(d)d^{-2}=\prod_p(1-p^{-2})=1/\zeta(2)\) 与尾部 \(\sum_{d>X}d^{-2}\le1/X\)。实际数一数：\(X=10\) 时有 63 对，\(X=100\) 时 6087 对，\(X=1000\) 时 608383 对，比例 \(0.63\)、\(0.6087\)、\(0.608383\)。

非零性的下界不依赖虚部：\(\sigma=2\) 时 \(|\zeta(s)|\ge\zeta(4)/\zeta(2)=\pi^2/15\approx0.658\)，例如对 \(s=2+100i\) 也是如此。

## 在本问题中的作用

“\(\zeta\) 在 \(\operatorname{Re}s>1\) 上不为零”是零点问题中平凡的部分，它直接来自乘积的收敛。乘积在两个更深的地方仍然起作用。其一，\(\log\zeta\) 的级数系数非负，由此得到的 \(3+4\cos t+\cos2t\ge0\) 论证推出 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上不为零（[[zeta-nonvanishing-re-one]]）。其二，对数导数 \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 把素数和与零点联系起来（[[log-derivative-l]]、[[explicit-formula]]）。

主线在三处用到局部因子。单侧判据的引理 4 由 \(-\frac{L'}{L}(s,\chi)=\sum\chi(n)\Lambda(n)n^{-s}\) 得到，这是对 Euler 乘积取对数导数的结果（[[one-sided-criterion]]）。设模 \(N\) 的特征 \(\chi\) 由本原特征 \(\psi\) 诱导，则在 \(\operatorname{Re}s>1\) 上比较两个 Euler 乘积得 \(L(s,\chi)=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr)\)，再由延拓推广到整个平面（[[endgame-reduction]]，引理 4）。这些因子在 \(\operatorname{Re}s\ne0\) 时不为零（同页引理 3），所以 \(0<\operatorname{Re}s<1\) 中的零点可以在 \(\chi\) 与 \(\psi\) 之间来回转移：最后一步的推导由此把临界线陈述推广到非本原特征，[[choice-of-d]] 由此把一个扭的零点转到诱导它的本原特征上。

## 出处

- Davenport 2000：\(\zeta\) 与 \(L(s,\chi)\) 的 Euler 乘积、Euler 关于素数无穷的论证。
- Titchmarsh 1986：Euler 乘积与 \(\operatorname{Re}s>1\) 上的非零性。
- Montgomery–Vaughan 2007：积性函数的 Euler 乘积；系数非负的 Dirichlet 级数的收敛横坐标。
- Hardy–Wright 2008（G. H. Hardy, E. M. Wright, *An Introduction to the Theory of Numbers*, 6th ed.）：互素整数对的密度 \(6/\pi^2\)。
- Liu，*The Rhythm of Primes*，引理 B.16（第 463 页）。
- Lean，commit `72fead10`：`New.prod_euler_factor_ne_zero`（`Lib/Analytic/ZeroSymmetry.lean`）；Mathlib 的 `DirichletCharacter.LFunction_changeLevel`。
- 互素对的个数与部分乘积的数值：用 Python 直接计算。
