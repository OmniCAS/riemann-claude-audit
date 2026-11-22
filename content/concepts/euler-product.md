## 陈述

**定理。** 对 \(\operatorname{Re}s>1\)，
\[
\zeta(s)=\prod_p\bigl(1-p^{-s}\bigr)^{-1},
\]
乘积遍历全部素数且绝对收敛。更一般地，对模 \(N\) 的任意 Dirichlet 特征 \(\chi\)，\(L(s,\chi)=\prod_p(1-\chi(p)p^{-s})^{-1}\)（\(\operatorname{Re}s>1\)）。推论：

1. \(\zeta(s)\neq0\)、\(L(s,\chi)\neq0\) 对 \(\operatorname{Re}s>1\) 成立；更精确地 \(|\zeta(s)|\ge\zeta(2\sigma)/\zeta(\sigma)\)，\(\sigma=\operatorname{Re}s\)。
2. \(\log\zeta(s)=\sum_p\sum_{k\ge1}\dfrac{p^{-ks}}{k}\)，逐项求导得 \(-\dfrac{\zeta'(s)}{\zeta(s)}=\sum_{n\ge1}\Lambda(n)n^{-s}\)（[[log-derivative-l]]）。
3. 两个 Euler 乘积只在有限个素数处不同时，函数相差有限个 Euler 因子；非本原特征的情形见[[l-function-imprimitive-factors]]。

更一般地，若 \(f\) 是积性函数且 \(\sum|f(n)|n^{-\sigma}<\infty\)，则 \(\sum_nf(n)n^{-s}=\prod_p\bigl(\sum_{k\ge0}f(p^k)p^{-ks}\bigr)\)；完全积性时每个局部因子是几何级数 \((1-f(p)p^{-s})^{-1}\)。

**证明。** 设 \(\sigma=\operatorname{Re}s>1\)。每个因子是收敛的几何级数 \((1-p^{-s})^{-1}=\sum_{k\ge0}p^{-ks}\)。对 \(P\ge2\)，把 \(p\le P\) 的有限个这样的级数相乘并展开（绝对收敛允许任意重排），由算术基本定理，每个素因子都不超过 \(P\) 的 \(n\) 恰好出现一次：
\[
\prod_{p\le P}\bigl(1-p^{-s}\bigr)^{-1}=\sum_{n:\ p\mid n\Rightarrow p\le P}n^{-s}.
\]
所以与 \(\zeta(s)\) 的差不超过 \(\sum_{n>P}n^{-\sigma}\to0\)。乘积绝对收敛，因为 \(\sum_p|p^{-s}|\le\sum_n n^{-\sigma}<\infty\)。

非零性：绝对收敛的无穷乘积，若每个因子都不为零，乘积就不为零。具体地，
\[
\Bigl|\frac1{\zeta(s)}\Bigr|=\prod_p|1-p^{-s}|\le\prod_p\bigl(1+p^{-\sigma}\bigr)=\frac{\zeta(\sigma)}{\zeta(2\sigma)} ,
\]
最后一步用 \(1+x=(1-x^2)/(1-x)\)。特征的情形完全相同：\(\chi\) 完全积性，\(|\chi(p)|\le1\)。

## 直观理解

Euler 乘积是算术基本定理的解析形式：每个整数唯一地分解为素数幂之积，所以对所有整数求和等于对每个素数独立地求和再相乘。素数被"一个一个"地编进 \(\zeta\)：第 \(p\) 个因子 \((1-p^{-s})^{-1}\) 是只由 \(p\) 的幂组成的数的 \(\zeta\) 函数，即局部因子。

非零性的来源是收敛：在 \(\operatorname{Re}s>1\) 中乘积收敛且每个因子都不为零。在临界带里乘积不收敛，这条理由就失效了；\(\zeta\) 在那里有零点，零点在哪里正是 RH 的问题。

乘积还直接说明素数很多。由推论 2，\(\sigma\to1^+\) 时 \(\log\zeta(\sigma)=\sum_pp^{-\sigma}+O(1)\)（\(k\ge2\) 的项之和有界），而 \(\zeta(\sigma)\sim\tfrac1{\sigma-1}\to\infty\)，所以 \(\sum_p1/p\) 发散，素数有无穷多个。这是 Euler 的论证，也是\("\zeta\) 在 \(s=1\) 的极点编码素数的密度"的最初形式。

## 例子

**\(s=2\) 的部分乘积。** 
\[
\prod_{p\le5}\bigl(1-p^{-2}\bigr)^{-1}=\frac43\cdot\frac98\cdot\frac{25}{24}=\frac{900}{576}=1.5625,\qquad \times\frac{49}{48}\ \Rightarrow\ 1.59505 ,
\]
而 \(\zeta(2)=\pi^2/6\approx1.64493\)。\(p\le5\) 的乘积恰好是 \(\sum n^{-2}\) 中只含素因子 2、3、5 的那些项之和：\(1+\tfrac14+\tfrac19+\tfrac1{16}+\tfrac1{25}+\tfrac1{36}+\cdots\)，缺少 \(\tfrac1{49}\) 等项，所以收敛很慢。

**特征的局部因子。** 对模 4 的特征 \(\chi_4\)，\(p=2\) 的因子是 1，\(p\equiv1\pmod4\) 的因子是 \((1-p^{-s})^{-1}\)，\(p\equiv3\pmod4\) 的因子是 \((1+p^{-s})^{-1}\)。在 \(s=2\)：
\[
\prod_{p\le7}\bigl(1-\chi_4(p)p^{-2}\bigr)^{-1}=\frac9{10}\cdot\frac{25}{24}\cdot\frac{49}{50}=0.91875 ,
\]
而 \(L(2,\chi_4)=1-\tfrac19+\tfrac1{25}-\cdots\approx0.91597\)。

**互素的概率。** \(1/\zeta(2)=\prod_p(1-p^{-2})=6/\pi^2\approx0.6079\)：两个整数都被 \(p\) 整除的"概率"是 \(p^{-2}\)，对每个 \(p\) 都不同时整除，乘起来就是互素的概率。

**非零性的下界。** \(s=2+100i\)：\(|\zeta(s)|\ge\zeta(4)/\zeta(2)=(\pi^4/90)/(\pi^2/6)=\pi^2/15\approx0.658\)。不论虚部多大，\(\sigma=2\) 时 \(|\zeta|\) 都不小于这个数。

**对数导数的系数。** 由 \(\log\zeta(s)=\sum_{p,k}p^{-ks}/k\) 求导，\(n=p^k\) 处的系数是 \(\tfrac1k\cdot k\log p=\log p=\Lambda(p^k)\)：von Mangoldt 函数就是这样出现的（[[von-mangoldt-function]]）。

## 在本问题中的作用

\(- **(M2)\) 的一半。** \(\operatorname{Re}s>1\) 上不为零是[[standard-facts-m1-m10|末端所用的标准事实]]的一部分；Mathlib 由 Euler 乘积得到 `riemannZeta_ne_zero_of_one_lt_re` {{status:mathlib}}。
- **Euler 因子。** 非本原特征与诱导它的本原特征只差 \(\prod_{p\mid N}(1-\chi^*(p)p^{-s})\)，这些因子在 \(\operatorname{Re}s>0\) 上不为零（[[euler-factor-nonvanishing]]）。本站认证的末端推导用 Mathlib 的 `LFunction_changeLevel` 与 `RHAudit.factor_ne_zero` 把临界带中的零点转到本原特征上 {{status:certified}}。
- **素数和与零点。** 推论 2 的 \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 是第一部平滑 Chebyshev 函数的 Mellin 变换的出发点（[[mellin-transform-chebyshev]]），零点由此成为极点，进入[[windowed-landau-criterion|带窗口的 Landau 判据]] {{status:paper}}。
- **\(\operatorname{Re}s=1\) 上不为零。** 那里乘积不收敛，但用 Euler 乘积的对数在 \(\sigma>1\) 处的正性仍可推出非零（[[zeta-nonvanishing-re-one]]）。

## 常见误区

- **乘积在 \(\operatorname{Re}s\le1\) 上不收敛。** 在临界带里写 \(\zeta(s)=\prod_p(1-p^{-s})^{-1}\) 没有意义；那里的 \(\zeta\) 是延拓。
- **"\(\operatorname{Re}s>1\) 无零点"是平凡的部分。** 它直接来自收敛性；困难的零点区域在 \(\operatorname{Re}s\le1\)。
- **Mathlib 的乘积是无条件乘积。** `riemannZeta_eulerProduct_hasProd` 用 `HasProd`，即对素数集合的有限子集的网收敛；`riemannZeta_eulerProduct` 另给出按 \(p<n\) 截断的极限形式。
- **\(\log\zeta\) 的分支。** 推论 2 中的 \(\log\zeta(s)\) 指 \(\sum_p-\log(1-p^{-s})\)（每项取主值），它在 \(\operatorname{Re}s>1\) 上收敛并给出 \(\zeta\) 的一个对数；Mathlib 的 `riemannZeta_eulerProduct_exp_log` 正是 \(\exp\bigl(\sum_p-\log(1-p^{-s})\bigr)=\zeta(s)\)，3–4–1 证明就从这里取实部。
- **非本原特征多出的因子。** 它们在虚轴 \(\operatorname{Re}s=0\) 上有零点，但在临界带内没有（[[dirichlet-l-function]]）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：\(\zeta\) 与 \(L(s,\chi)\) 的 Euler 乘积。
- Titchmarsh 1986：Euler 乘积与 \(\operatorname{Re}s>1\) 上的非零性。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean`（`riemannZeta_eulerProduct_hasProd`、`riemannZeta_eulerProduct_tprod`、`riemannZeta_eulerProduct`、`DirichletCharacter.LSeries_eulerProduct_hasProd`、`riemannZeta_eulerProduct_exp_log`）；`Mathlib/NumberTheory/LSeries/Dirichlet.lean`（`riemannZeta_ne_zero_of_one_lt_re`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction_changeLevel`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.factor_ne_zero`、`RHAudit.prim_zero`）。
