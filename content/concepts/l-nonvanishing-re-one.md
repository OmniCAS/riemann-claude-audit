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

在[证明路线](#/book/part-statement)里，平滑 Chebyshev 函数
\[
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+x\operatorname{Re}\frac{L'}{L}(1,\chi)
\]
的线性项要求 \(L(1,\chi)\neq0\)（[[smoothed-chebyshev-functions]]）。它的 Mellin 变换是 \(\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\)，其中 \(F_\chi(s)=-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\)；线性项抵消了 \(s=1\) 处的极点，所以在 \(\operatorname{Re}s>0\) 中，变换的极点恰在 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点。惰性素数恒等式的主项也含 \(\tfrac{L'}{L}(1,\chi)\)，\(\chi\) 是模 \(d\) 的二次特征（[[inert-prime-identity]]）。最终陈述中的半平面非零性（[[final-statement-nonvanishing]]）在 \(\operatorname{Re}s\ge1\) 的部分就是本页的定理，排除的情形也完全相同。选取辅助素数时（[宿主域与辅助素数](#/book/part-host)）需要的是定量形式：零点区域、Landau–Page 定理与 Siegel 定理（[[zero-free-region-dirichlet]]、[[siegel-theorem]]），以及用零点表示 \(\tfrac{L'}{L}(1,\chi)\) 的界（[[lit-hecke-tate-functional-equation]]）。

## 常见误区

主特征在 \(s=1\) 是极点，不是零点；陈述排除的正是这一点。

\(L(1,\chi)\neq0\) 是定性的，不给出下界。实特征的 \(L(1,\chi)\) 能有多小，正是例外零点的问题。

只有 \(\operatorname{Re}s=1\) 上的非零性，得不到误差项。算术级数中素数定理的误差项要靠 \(\operatorname{Re}s=1\) 左边的零点区域（[[zero-free-region-dirichlet]]）。

## 出处

- Davenport 2000：Dirichlet 定理，\(L(1,\chi)\neq0\) 对复特征与实特征的证明，\(\operatorname{Re}s=1\) 上的非零性，类数公式。
- Montgomery–Vaughan 2007：3–4–1 不等式与 \(\operatorname{Re}s=1\) 上的非零性。
- paper-adriazola-route §2.1：\(G_\chi\) 的定义 (2.2) 与 Mellin 变换 (2.3)–(2.5)；Proposition 5.1（Result 3）：惰性素数恒等式。
- 数值：mpmath 计算。
