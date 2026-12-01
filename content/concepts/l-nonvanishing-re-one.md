## 陈述

设 \(N\ge1\)，\(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，\(\operatorname{Re}s\ge1\)。若 \(\chi\neq\mathbf 1_N\) 或 \(s\neq1\)，则
\[
L(s,\chi)\neq0 .
\]
被排除的只有主特征在 \(s=1\) 处的情形，那里 \(L(s,\mathbf 1_N)\) 有单极点。特别地，\(\chi\neq\mathbf 1_N\) 时 \(L(1,\chi)\neq0\)，这是 Dirichlet 关于算术级数中素数的定理的核心。\(N=1\) 时定理就是 \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上不为零（[[zeta-nonvanishing-re-one]]）。

## 证明

记 \(s=\sigma+it\)。分三种情形。

第一，\(\sigma>1\)。[[dirichlet-l-function|Euler 乘积]]绝对收敛，每个因子满足 \(|1-\chi(p)p^{-s}|^{-1}\ge(1+p^{-\sigma})^{-1}\)，所以
\[
|L(s,\chi)|\ge\prod_p(1+p^{-\sigma})^{-1}=\frac{\zeta(2\sigma)}{\zeta(\sigma)}>0 .
\]

第二，\(\sigma=1\)，并且 \(\chi\) 不是实特征或 \(t\neq0\)。这时 \(L(s,\chi^2)\) 在 \(1+2it\) 处没有极点：\(\chi^2\neq\mathbf 1_N\) 时 \(L(s,\chi^2)\) 是整函数，\(\chi^2=\mathbf 1_N\) 时它的唯一极点 \(s=1\) 不等于 \(1+2it\)。对 \(\sigma>1\)，取 Euler 乘积的对数，写 \(\chi(p)p^{-it}=e^{i\varphi_p}\)（\(p\nmid N\)），得
\[
\log\bigl|L(\sigma,\mathbf 1_N)^3\,L(\sigma+it,\chi)^4\,L(\sigma+2it,\chi^2)\bigr|=\sum_{p\nmid N}\sum_{k\ge1}\frac{p^{-k\sigma}}k\bigl(3+4\cos k\varphi_p+\cos2k\varphi_p\bigr)\ge0,
\]
因为 \(3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0\)。设 \(L(1+it,\chi)=0\)，阶为 \(m\ge1\)。令 \(\sigma\to1^+\)：\(|L(\sigma,\mathbf 1_N)|^3\) 按 \((\sigma-1)^{-3}\) 增长，\(|L(\sigma+it,\chi)|^4\) 不超过常数乘 \((\sigma-1)^{4m}\)，\(|L(\sigma+2it,\chi^2)|\) 有界，所以乘积是 \(O\bigl((\sigma-1)^{4m-3}\bigr)\to0\)，与它不小于 \(1\) 矛盾。

第三，\(\chi\neq\mathbf 1_N\) 是实特征，\(s=1\)。令
\[
F(s)=\zeta(s)L(s,\chi)=\sum_{n\ge1}a_nn^{-s},\qquad a_n=\sum_{d\mid n}\chi(d).
\]
\(a_n\) 是积性的；在素数幂 \(p^k\) 处，\(\chi(p)=1\) 时 \(a_{p^k}=k+1\)，\(\chi(p)=0\) 时 \(a_{p^k}=1\)，\(\chi(p)=-1\) 时 \(k\) 偶取 \(1\)、\(k\) 奇取 \(0\)。所以 \(a_n\ge0\)，并且 \(a_{m^2}\ge1\)。若 \(L(1,\chi)=0\)，\(\zeta\) 在 \(s=1\) 的极点被抵消，\(F\) 是整函数。由 [[landau-nonnegative-coefficients|Landau 定理]]，系数非负的 Dirichlet 级数在它的收敛横坐标的实点处有奇点；\(F\) 没有奇点，所以它的级数对一切 \(s\) 收敛，特别地 \(\sum_na_nn^{-1/2}<\infty\)。但这个非负项级数的平方项部分已经发散：\(\sum_ma_{m^2}/m\ge\sum_m1/m=\infty\)，矛盾。

非本原特征也可以先换成诱导它的本原特征，因为多出的 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零（[[l-function-imprimitive-factors]]）。实本原特征都是二次域的特征 \(\chi_D\)（[[quadratic-character-field]]），对它们[[quadratic-character-field|类数公式]]把 \(L(1,\chi_D)\) 表成类数与调节子的正的倍数，也给出第三种情形。

## 直观理解

\(L(1,\chi)\neq0\) 为什么重要，可以从素数的和看出。对 \(\gcd(a,N)=1\) 与 \(\sigma>1\)，由[[character-orthogonality|正交关系]]与 \(\log L(\sigma,\chi)=\sum_p\chi(p)p^{-\sigma}+O(1)\)，
\[
\sum_{p\equiv a\ (\mathrm{mod}\ N)}p^{-\sigma}=\frac1{\varphi(N)}\sum_\chi\bar\chi(a)\log L(\sigma,\chi)+O(1).
\]
主特征的一项是 \(\tfrac1{\varphi(N)}\log\tfrac1{\sigma-1}+O(1)\)；非主特征的 \(\log L(\sigma,\chi)\) 在 \(\sigma\to1^+\) 时有界，当且仅当 \(L(1,\chi)\neq0\)。所以全部 \(L(1,\chi)\neq0\) 推出 \(\sum_{p\equiv a}p^{-\sigma}\sim\tfrac1{\varphi(N)}\log\tfrac1{\sigma-1}\)：每个与 \(N\) 互素的剩余类中有无穷多个素数，并且按这种对数的权重各占 \(1/\varphi(N)\)（[[dirichlet-theorem-primes-ap]]）。

3–4–1 论证是数阶数。在 \(\sigma\to1^+\) 时，三个对数分别像 \(3\log\tfrac1{\sigma-1}\)、\(-4m\log\tfrac1{\sigma-1}\) 与 \(m'\log\tfrac1{\sigma-1}\) 那样变化，其中 \(m'=1\) 当 \(L(s,\chi^2)\) 在 \(1+2it\) 有极点，否则 \(m'\le0\)。总和非负要求 \(3-4m+m'\ge0\)。若没有极点，\(m\ge1\) 就不可能；起作用的是 \(\cos\theta\) 的系数 \(4\) 大于常数项 \(3\)。若有极点（\(\chi\) 是实特征且 \(t=0\)），\(3-4+1=0\)，论证恰好失效，所以实特征在 \(s=1\) 要单独处理。定量上这也是最难的情形：\(L(s,\chi)\) 可能在 \(1\) 的左边很近处有一个实零点（[[exceptional-zero-landau-page]]）。

## 例子

几个具体的值：\(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\)；\(L\bigl(1,(\cdot/5)\bigr)=\tfrac{2}{\sqrt5}\log\tfrac{1+\sqrt5}2\approx0.430409\)；\(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\)；后两个来自类数公式，两个域的类数都是 \(1\)。对模 \(5\) 的复特征 \(\chi_1\)（\(\chi_1(2)=i\)），数值计算给出 \(L(1,\chi_1)\approx0.864806+0.204153\,i\)。

第三种情形的系数。对 \(\chi_{-3}\)，\(a_n=\sum_{d\mid n}\chi_{-3}(d)\) 在 \(n=1,\dots,12\) 上依次是
\[
1,\,0,\,1,\,1,\,0,\,0,\,2,\,0,\,1,\,0,\,0,\,1 .
\]
\(a_7=2\)，因为 \(7\equiv1\pmod3\) 在 \(\mathbb Q(\sqrt{-3})\) 中分裂；\(a_2=0\) 而 \(a_4=1\)，因为 \(2\) 惯性；\(a_3=a_9=1\)，因为 \(3\) 分歧。\(a_n\) 是 \(\mathbb Z[\tfrac{1+\sqrt{-3}}2]\) 中范数为 \(n\) 的理想的个数，\(F=\zeta\cdot L(s,\chi_{-3})\) 是这个域的 Dedekind zeta 函数，系数非负的原因就在这里。

3–4–1 不等式的等号。\(2(1+\cos\theta)^2=0\) 当且仅当 \(\theta\equiv\pi\pmod{2\pi}\)，例如 \(\theta=\pi\) 时 \(3-4+1=0\)。在 \(\sigma=1.1\)、\(\chi=\mathbf 1_1\)、\(t=14.134725\)（\(\zeta\) 第一个非平凡零点的高度）处，三个因子分别是 \(|\zeta(1.1)|^3\approx1185.8\)、\(|\zeta(1.1+ti)|^4\approx0.0202\) 与 \(|\zeta(1.1+2ti)|\approx1.849\)：中间的因子很小，但乘积约为 \(44.35\)，仍不小于 \(1\)；在 \(\sigma=1.01\) 处乘积约为 \(2.38\times10^4\)。

## 在本问题中的作用

这条定理是广义黎曼猜想的边界情形：猜想把非零的区域从 \(\operatorname{Re}s\ge1\) 推到 \(\operatorname{Re}s>\tfrac12\)。它本身配合 Tauber 型的论证，给出算术级数中的素数定理 \(\psi(x;N,a)\sim x/\varphi(N)\)（[[pnt-arithmetic-progressions]]）。

主线在三处用到它。在[[one-sided-criterion]]中，模 \(q\) 的各特征 \(\psi\) 及其扭 \(\psi\chi_d\) 的整函数 \(E_\psi\)（即 \(L(s,\psi)\)，主特征时为 \((s-1)L(s,\psi)\)）在 \(\operatorname{Re}s\ge1\) 上没有零点；所以余项的变换在 \(\operatorname{Re}s\ge1\) 上全纯，常数 \(c_q=G_q(1)\) 有限。\(q=1\) 时 \(c_1=\tfrac{L'}{L}(1,\chi_d)-\gamma-1\)，它有意义正因为 \(L(1,\chi_d)\ne0\)。在[[choice-of-d]]中，它把扭在方盒中的每个零点限制在 \(\operatorname{Re}s\le1\)，即应用三线定理的带中。判据的推论 3，即 (S2)，在 \(s=1\) 处就是这条定理（[[endgame-reduction]]）；反过来，(S3) 加上这条定理又给出 (S2)。在 \(\operatorname{Re}s=1\) 左侧，主线只在两处需要定量形式：远截断处的素数定理与对数窗口中的素数，用的是一个粗糙的零点区域（[[zero-free-region-dirichlet]]，[[one-sided-bound]]，[[existence-of-data]]）。

## 常见误区

主特征在 \(s=1\) 是极点，不是零点；陈述排除的正是这一点。

\(L(1,\chi)\neq0\) 是定性的，不给出下界。实特征的 \(L(1,\chi)\) 能有多小，正是例外零点的问题。

只有 \(\operatorname{Re}s=1\) 上的非零性，得不到误差项。算术级数中素数定理的误差项要靠 \(\operatorname{Re}s=1\) 左边的零点区域（[[zero-free-region-dirichlet]]）。

## 出处

- Davenport 2000：Dirichlet 定理，\(L(1,\chi)\neq0\) 对复特征与实特征的证明，\(\operatorname{Re}s=1\) 上的非零性，类数公式。
- Montgomery–Vaughan 2007：3–4–1 不等式与 \(\operatorname{Re}s=1\) 上的非零性。
- 数值：mpmath 计算。
- Lean，commit `72fead10`：Mathlib 的 `DirichletCharacter.LFunction_ne_zero_of_one_le_re`，用于 `New/Reduction/OneSidedBound.lean` 的 `New.grh`（\(\rho=1\) 的情形）、`Lib/Analytic/EntireLFunction.lean`（\(E\) 在 \(\operatorname{Re}s\ge1\) 上没有零点）与 `Lib/Analytic/QuadraticTwist.lean`；`New/Reduction/Zeros/PrimeError.lean` 中的 `New.re_logDerivMean_one`（\(c_1\)）。
