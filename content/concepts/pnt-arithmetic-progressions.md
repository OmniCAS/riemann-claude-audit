## 陈述

[[dirichlet-theorem-primes-ap|Dirichlet 定理]]中的发散结论没有给出素数的计数渐近式。为得到这个渐近式，固定正整数 \(q\) 和与它互素的整数 \(a\)，记 \(\pi(x;q,a)\) 为不超过 \(x\) 且同余于 \(a\bmod q\) 的素数个数，并置
\[
\psi(x;q,a)=\sum_{\substack{n\le x\\ n\equiv a\bmod q}}\Lambda(n),\qquad
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n),
\]
其中 \(\Lambda(p^m)=\log p\) 对素数幂成立，在其余正整数上取零。**算术级数素数定理**（prime number theorem in arithmetic progressions）断言，随 \(x\) 趋于无穷，
\[
\psi(x;q,a)\sim\frac{x}{\varphi(q)},\qquad
\pi(x;q,a)\sim\frac{\operatorname{Li}(x)}{\varphi(q)},\qquad
\operatorname{Li}(x)=\int_2^x\frac{dt}{\log t}.
\]
这里模数固定。若[[grh-dirichlet|广义黎曼猜想]]对所有 Dirichlet 特征成立，则对 \(x\ge2\) 与 \(1\le q\le x\) 有绝对常数所给的一致界
\[
\psi(x;q,a)=\frac{x}{\varphi(q)}+O\!\left(\sqrt{x}\log^2 x\right).
\]

## 证明

在绝对收敛半平面，\(-L'(s,\chi)/L(s,\chi)\) 是以 \(\Lambda(n)\chi(n)\) 为系数的级数。将它们按正交系数 \(\overline{\chi(a)}/\varphi(q)\) 取线性组合，就得到以该剩余类中的 \(\Lambda(n)\) 为系数的级数。主特征的函数在 \(1\) 处有单极点，所以其负对数导数在该处的留数为 \(1\)。非主特征的函数在整条 \(\operatorname{Re}s=1\) 上不为零，负对数导数在该线上解析。减去 \(1/(\varphi(q)(s-1))\) 后，线性组合在这条边界上局部解析。系数非负，故可用解析型陶伯定理得到第一个渐近式。素数的二次及更高次幂总权重为 \(O(\sqrt x\log^2x)\)，去掉它们后再作分部求和，便得到第二式。

在 GRH 假设下，可以用截断[[explicit-formula|显式公式]]得到一致误差。每个本原函数的零点项含 \(x^\rho/\rho\)，分子模长为 \(\sqrt x\)。按单位高度区间数零点，再对 \(1/|\rho|\) 求和，在截断高度与 \(x\) 同量级时给出 \(O(\sqrt x\log^2(qx))\) 的总量，截断误差也可控制在同一界内。改回非本原特征时，增减的素数幂都以模数的素因子为底，每个这样的素数贡献至多 \(\log x\)。最后，正交组合中各系数的绝对值之和为 \(1\)，所以误差没有再乘上 \(\varphi(q)\)。

对所有固定模数而言，平方根型的断言还有一个逆向推导。若每个可逆类的误差都是 \(O_q(\sqrt x\log^2 x)\)，可乘以 \(\chi(a)\) 再对 \(a\) 求和，得到相应的扭曲误差界。其 Mellin 积分
\[
s\int_1^\infty
\bigl(\psi(x,\chi)-\mathbf1_{\chi=\chi_0}x\bigr)x^{-s-1}\,dx
\]
在 \(\operatorname{Re}s>\tfrac12\) 全纯。在绝对收敛半平面，这个积分等于负对数导数减去 \(\mathbf1_{\chi=\chi_0}s/(s-1)\)。因此除了主项已扣除的极点，右半平面内不可能出现由零点产生的对数导数极点。再用函数方程，就回到广义黎曼猜想。

## 例子

取 \(q=4\)、\(x=16\)。在类 \(1\) 中有素数 \(5,13\)，还有素数幂 \(9\)。在类 \(3\) 中只有素数 \(3,7,11\)。因此
\[
\psi(16;4,1)=\log195\approx5.273,\qquad
\psi(16;4,3)=\log231\approx5.442.
\]
对模 \(4\) 的非主特征，\(\psi(16,\chi)=\log(65/77)\approx-0.169\)。这个差包含了 \(9\) 所贡献的 \(\log 3\)。两类的普通素数计数相差 \(1\)，而对数加权后的差很小。渐近式的两个主项都是 \(16/2=8\)，在这样短的范围内仍有可见的误差。

要比较不同模数的精度，应把误差除以主项。即使假定 GRH，一致的绝对误差也不能保证每个 \(q\le x\) 的可逆类中都有素数。只有当 \(x/\varphi(q)\) 足够大于 \(\sqrt x\log^2 x\) 时，这个上界才直接给出相对渐近式。

## 在本问题中的作用

模数变化时，单凭边界上的非零性读不出误差的大小，[[zero-free-region-dirichlet|无零点区域]]给出这个大小。主线在两处用带误差项的定理，两处的模数都不会出现例外零点。对固定模数，以平滑的形式：对每个 \(B\)，充分大的 \(y\) 有 \(|R_q(y)|\le(\log y)^{-B}\)，它作用于模 \(q\) 与 \(qd\) 的特征，使第二个截断 \(x_1\) 处的余项可以忽略（[[one-sided-bound]] 的定理 4）。对模数 \(M_0^k\le W^A\)，即一个固定的 \(4\) 的倍数 \(M_0\) 的各次幂：对每个窗口 \([U,U+W]\)（\(W\le U\le W^A\)），有素数 \(p\equiv1\pmod{M_0^k}\) 使 \(\log p\) 落在其中（[[existence-of-data]] 的定理 3）。

## 出处

Davenport 2000。Montgomery–Vaughan 2007。陶伯定理及截断显式公式见 Iwaniec–Kowalski 2004。Lean，commit `72fead10`：`New/Reduction/Zeros/PrimeNumberTheorem.lean` 中的 `New.eventually_abs_primeRemainder_le`，用到 `Lib/Analytic/PrimeNumberTheorem/Tauberian.lean` 的 `New.eventually_abs_le_inv_pow_of_transform`；`Lib/Analytic/Primes.lean` 中的 `New.exists_prime_modEq_one_log_mem`。
