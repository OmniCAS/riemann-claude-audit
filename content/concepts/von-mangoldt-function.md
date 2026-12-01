## 定义

**von Mangoldt 函数**（von Mangoldt function）是算术函数
\[
\Lambda(n)=\begin{cases}\log p,& n=p^k,\ p\ \text{为素数},\ k\ge1,\\ 0,&\text{其他情形（包括}\ n=1\text{）}.\end{cases}
\]
它非负，只在素数幂上不为零，并且在 \(p^k\) 处取的是底数的对数 \(\log p\)，而不是 \(\log p^k\)。它不是积性函数：\(\Lambda(6)=0\)，而 \(\Lambda(2)\Lambda(3)\neq0\)。

命题 1。对每个正整数 \(n\)，
\[
\sum_{d\mid n}\Lambda(d)=\log n ,
\]
即 Dirichlet 卷积 \(\Lambda*1=\log\)。等价地，\(\Lambda(n)=\sum_{d\mid n}\mu(d)\log\frac nd=-\sum_{d\mid n}\mu(d)\log d\)，\(\mu\) 是 Möbius 函数。

命题 2。对 \(\operatorname{Re}s>1\)，
\[
\sum_{n\ge1}\frac{\Lambda(n)}{n^s}=-\frac{\zeta'(s)}{\zeta(s)} .
\]

命题 3。对正整数 \(N\)，\(\sum_{n\le N}\Lambda(n)=\log\operatorname{lcm}(1,2,\dots,N)\)。

## 证明

命题 1：写 \(n=\prod_ip_i^{a_i}\)。使 \(\Lambda(d)\neq0\) 的因子 \(d\mid n\) 恰是 \(p_i^j\)（\(1\le j\le a_i\)），每个贡献 \(\log p_i\)，合计 \(\sum_ia_i\log p_i=\log n\)。由 Möbius 反演得 \(\Lambda(n)=\sum_{d\mid n}\mu(d)\log(n/d)\)；又 \(\sum_{d\mid n}\mu(d)\) 在 \(n>1\) 时为零，而 \(n=1\) 时 \(\log n=0\)，所以第二种写法也成立。

命题 2：由 \(0\le\Lambda(n)\le\log n\)，左边的级数在 \(\operatorname{Re}s>1\) 上绝对收敛。两个绝对收敛的 Dirichlet 级数相乘，系数做 Dirichlet 卷积（[[dirichlet-series]]），所以由命题 1，
\[
\Bigl(\sum_{n}\frac{\Lambda(n)}{n^s}\Bigr)\zeta(s)=\sum_n\frac{\log n}{n^s}=-\zeta'(s).
\]
由 [[euler-product]]，\(\zeta(s)\neq0\)（\(\operatorname{Re}s>1\)），两边除以 \(\zeta(s)\) 即得。

命题 3：\(\operatorname{lcm}(1,\dots,N)\) 中素数 \(p\) 的指数是满足 \(p^k\le N\) 的最大的 \(k\)，也就是满足 \(p^k\le N\) 的 \(k\ge1\) 的个数；每个这样的 \(p^k\) 恰给左边贡献一个 \(\log p\)。

## 直观理解

按素数定理，\(x\) 附近的整数是素数的“概率”约为 \(1/\log x\)。给每个素数加权 \(\log p\)，加权后的密度就是 1，素数定理（[[prime-number-theorem]]）于是写成 \(\sum_{n\le x}\Lambda(n)\sim x\)，比 \(\pi(x)\sim x/\log x\) 干净。

把素数幂也算进来，是为了命题 2。对数导数把 \(\zeta\) 的每个零点变成一个单极点，留数是负的重数（[[log-derivative-l]]），留数定理因此能把素数和与零点联系起来。只数素数的生成函数 \(\sum_pp^{-s}=\sum_{k\ge1}\frac{\mu(k)}k\log\zeta(ks)\) 在零点处是对数分支点，没有留数可用。代价很小：\(k\ge2\) 的素数幂对部分和的贡献只有 \(O(\sqrt x)\)（[[chebyshev-functions]]）。

## 例子

前十二个值是

| \(n\) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | 0 | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | 0 | \(\log7\) | \(\log2\) | \(\log3\) | 0 | \(\log11\) | 0 |

在 \(n=12\) 处验证命题 1：因子 \(1,2,3,4,6,12\) 中 \(\Lambda\) 非零的是 \(2,3,4\)，和为 \(\log2+\log3+\log2=\log12\)。Möbius 形式中 \(\mu\) 非零的因子是 \(1,2,3,6\)，于是 \(-\bigl(\mu(2)\log2+\mu(3)\log3+\mu(6)\log6\bigr)=\log2+\log3-\log6=0=\Lambda(12)\)。在 \(n=72=2^3\cdot3^2\) 处，整除 72 的素数幂是 \(2,4,8,3,9\)，和为 \(3\log2+2\log3=\log72\)。

部分和 \(\sum_{n\le12}\Lambda(n)=3\log2+2\log3+\log5+\log7+\log11=\log27720\approx10.230\)，而 \(27720=\operatorname{lcm}(1,\dots,12)\)，与命题 3 相符。

命题 3 把素数和变成一个整数的对数，于是可以用“正整数至少是 1”来估计素数。令 \(I_n=\int_0^1x^n(1-x)^n\,dx\)。展开被积函数，\(I_n\) 是若干 \(c_k/(k+1)\)（\(c_k\in\mathbb Z\)，\(n\le k\le2n\)）之和，所以 \(\operatorname{lcm}(1,\dots,2n+1)\,I_n\) 是正整数；又 \(x(1-x)\le\tfrac14\)，故 \(I_n\le4^{-n}\)。两者合起来给出 \(\operatorname{lcm}(1,\dots,2n+1)\ge4^n\)，即 \(\sum_{m\le2n+1}\Lambda(m)\ge n\log4\)。\(n=1\) 时 \(I_1=\tfrac16\)，\(\operatorname{lcm}(1,2,3)\,I_1=1\)；\(n=2\) 时 \(I_2=\tfrac1{30}\)，\(\operatorname{lcm}(1,\dots,5)\,I_2=2\)。这是 Chebyshev 下界的一种证明。

## 在本问题中的作用

素数分布的问题，在解析数论里几乎总是以 \(\Lambda\) 为权来问。命题 2 是关键：\(\sum_{n\le x}\Lambda(n)\) 的 Mellin 变换就是 \(-\zeta'/\zeta\) 除以 \(s\)，它的极点在 \(\zeta\) 的零点处，误差 \(\sum_{n\le x}\Lambda(n)-x\) 的大小因此由零点的实部决定（[[explicit-formula]]）。黎曼猜想等价于这个误差是 \(O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]）。对 Dirichlet 特征 \(\chi\)，以 \(\Lambda(n)\chi(n)\) 为系数的级数是 \(-L'/L(s,\chi)\)，起同样的作用。

主线的算术都以 \(\Lambda\) 的一个变形为权。设 \(d\) 是素数，\(\chi_d\) 是模 \(d\) 的 Legendre 符号；素数余项用的权是 \(\lambda_q(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\)（\(n\equiv1\pmod q\)，其余为 \(0\)）（[[one-sided-criterion]]）。当 \(d\equiv3\pmod4\) 时，\(1-\chi_d(p^k)\) 在 \(\mathbb Q(\sqrt{-d})\) 中分裂的素数处为 \(0\)，在惰性素数的奇次幂处为 \(2\)、偶次幂处为 \(0\)，在 \(d\) 的幂处为 \(1\)，所以 \(\lambda_q\) 只计入不分裂的素数，即惰性的素数与 \(d\)。由命题 2 与特征的正交性，\(\lambda_q\) 的 Dirichlet 级数是模 \(q\) 的 \(L(s,\psi)\) 与扭 \(L(s,\psi\chi_d)\) 的对数导数的组合，它的极点在这些 \(L\) 函数的零点处。同一个权在另一侧以整除性出现：CM 椭圆曲线的 theta 函数的高阶导数在不分裂的素数 \(p\) 处被 \(p\) 的高次幂整除。对 \(y\) 阶导数，构造保证的指数乘以 \(\log p\) 求和，得到素数和 \(\sum_{\nu\le a}\Lambda(\nu)\bigl(1-\chi_d(\nu)\bigr)\bigl(y/\nu-\kappa\bigr)_+\)，其中权 \(\kappa\) 依赖于位（[[total-remainder]]，[[derivative-count]]）。这是构造所保证的可除性，不是精确的指数。

## 常见误区

\(\Lambda\) 在本书中还表示完全 zeta 函数 \(\Lambda(s)\)（[[completed-zeta]]），靠自变量区分。另外 \(\sum_n\Lambda(n)/n\) 发散，部分和约为 \(\log x\)（[[mertens-estimates]]），对应 \(-\zeta'/\zeta\) 在 \(s=1\) 处的极点。

## 出处

- Davenport 2000；Apostol 1976：定义、\(\Lambda*1=\log\) 与对数导数。
- Liu，*The Rhythm of Primes*，定义 4.1（第 15 页），§9.1（第 35 页）。
- Lean，commit `72fead10`：`New.lambdaKResidueClass`、`New.lambdaKResidueClass_le_two_mul_vonMangoldt`（`New/Reduction/Zeros/PrimeError.lean`）；Mathlib 的 `ArithmeticFunction.vonMangoldt`。
