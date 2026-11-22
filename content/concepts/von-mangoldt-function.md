## 定义

**von Mangoldt 函数**（von Mangoldt function）是算术函数
\[
\Lambda(n)=\begin{cases}\log p,& n=p^k,\ p\ \text{素数},\ k\ge1,\\ 0,&\text{其他}\ n\ \text{（包括}\ n=1\text{）。}\end{cases}
\]
它非负，只在素数幂上不为零，在 \(p^k\) 上取的是底数的对数 \(\log p\)，不是 \(\log p^k\)。

**基本恒等式。** 对每个 \(n\ge1\)，
\[
\sum_{d\mid n}\Lambda(d)=\log n ,
\]
即 Dirichlet 卷积 \(\Lambda*1=\log\)。证明：写 \(n=\prod_ip_i^{a_i}\)，使 \(\Lambda(d)\neq0\) 的因子只有 \(d=p_i^j\)（\(1\le j\le a_i\)），每个贡献 \(\log p_i\)，合计 \(\sum_ia_i\log p_i=\log n\)。由 Möbius 反演，
\[
\Lambda(n)=\sum_{d\mid n}\mu(d)\log\frac nd=-\sum_{d\mid n}\mu(d)\log d .
\]

**生成函数。** 对 \(\operatorname{Re}s>1\)，\(\sum_n\Lambda(n)n^{-s}=-\zeta'(s)/\zeta(s)\)（[[log-derivative-l]]）；在 Dirichlet 级数（[[dirichlet-series]]）的层面上，这就是 \(\Lambda*1=\log\) 乘以 \(\zeta\) 的写法：\(\bigl(\sum\Lambda(n)n^{-s}\bigr)\zeta(s)=\sum\log n\cdot n^{-s}=-\zeta'(s)\)。部分和 \(\psi(x)=\sum_{n\le x}\Lambda(n)\) 是 Chebyshev 函数（[[chebyshev-functions]]），对正整数 \(N\) 有 \(\psi(N)=\log\operatorname{lcm}(1,2,\dots,N)\)。

## 直观理解

**为什么取对数权重。** 大小在 \(x\) 附近的整数是素数的“概率”约为 \(1/\log x\)；给每个素数 \(p\) 加权 \(\log p\)，期望密度就变成 1。素数定理（[[prime-number-theorem]]）于是写成最干净的形式 \(\psi(x)\sim x\)，而不是 \(\pi(x)\sim x/\log x\)。

**为什么要带上素数幂。** 带上 \(p^k\) 之后，生成函数恰好是对数导数：由 Euler 乘积（[[euler-product]]）\(\log\zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k\)，求导时每个 \(p^k\) 带出一个 \(\log p\)。对数导数的极点都是单极点，在 \(\zeta\) 的 \(m\) 阶零点处留数为 \(-m\)，这正是用留数定理把素数和与零点联系起来所需要的。只数素数的生成函数 \(\sum_pp^{-s}=\sum_{k\ge1}\tfrac{\mu(k)}k\log\zeta(ks)\) 在零点处是对数分支点，没有留数可言。代价很小：\(k\ge2\) 的素数幂对 \(\psi(x)\) 只贡献 \(O(\sqrt x\log x)\)。

**读恒等式。** \(\log n=\sum_{d\mid n}\Lambda(d)\) 可以读成：\(\log n\) 是整除 \(n\) 的所有素数幂 \(p^k\) 各贡献一个 \(\log p\) 之和。\(n=72=2^3\cdot3^2\) 时，整除它的素数幂是 \(2,4,8,3,9\)，合计 \(3\log2+2\log3=\log72\)。所以 \(\Lambda\) 是把 \(\log\) 按素数幂“拆开”后的那一份。

**不是积性函数。** \(\Lambda(6)=0\neq\Lambda(2)\Lambda(3)\)。可乘的结构藏在 \(\Lambda*1=\log\) 与对数导数里，而不在 \(\Lambda\) 本身。

## 例子

**前十二项。**

| \(n\) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | 0 | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | 0 | \(\log7\) | \(\log2\) | \(\log3\) | 0 | \(\log11\) | 0 |

**核对恒等式。** \(12\) 的因子是 \(1,2,3,4,6,12\)，其中 \(\Lambda\) 非零的是 \(2,3,4\)：\(\log2+\log3+\log2=\log12\)。Möbius 形式：\(\mu\) 非零的因子是 \(1,2,3,6\)，\(-\bigl(\mu(2)\log2+\mu(3)\log3+\mu(6)\log6\bigr)=\log2+\log3-\log6=0=\Lambda(12)\)；对 \(n=8\) 只剩 \(-\mu(2)\log2=\log2=\Lambda(8)\)。

**部分和。** \(\psi(12)=3\log2+2\log3+\log5+\log7+\log11=\log(8\cdot9\cdot5\cdot7\cdot11)=\log27720\approx10.230\)，而 \(27720\) 正是 \(1,\dots,12\) 的最小公倍数。再大一些：\(\psi(100)\approx94.045\)，\(\psi(10^6)\approx999586.6\)，比值趋于 1。

**为什么 \(\psi(N)=\log\operatorname{lcm}(1,\dots,N)\)。** 最小公倍数中 \(p\) 的指数是满足 \(p^k\le N\) 的最大 \(k\)，也就是满足 \(p^k\le N\) 的 \(k\) 的个数；每个这样的 \(p^k\) 恰好给 \(\psi(N)\) 贡献一个 \(\log p\)。这个等式把素数和变成一个整数的大小，于是可以用“整数至少是 1”来估计素数。例如对 \(P(x)=x^n(1-x)^n\)，\(I=\int_0^1P(x)\,dx\) 是若干 \(c_k/(k+1)\)（\(c_k\in\mathbb Z\)，\(k\le2n\)）之和，所以 \(\operatorname{lcm}(1,\dots,2n+1)\cdot I\) 是正整数；又 \(x(1-x)\le\tfrac14\)，\(I\le4^{-n}\)。合起来 \(\operatorname{lcm}(1,\dots,2n+1)\ge4^n\)，即 \(\psi(2n+1)\ge n\log4\)：这是 Chebyshev 下界的一种证明。

## 在本问题中的作用

- **平滑 Chebyshev 函数。** 第一部的 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) 与 \(G_\chi\)（[[smoothed-chebyshev-functions]]）都以 \(\Lambda\) 为权。在归档里，`Formalism.Sz` 与 `Formalism.Gz` 直接用 Mathlib 的 `Λ` 写出这个和 {{status:code-review}}。
- **零点进入的方式。** \(-\zeta'/\zeta\) 与 \(-L'/L\) 的系数是 \(\Lambda(n)\) 与 \(\Lambda(n)\chi(n)\)，所以 \(G\) 的 Mellin 变换的极点恰在零点（[[mellin-transform-chebyshev]]），这是[[windowed-landau-criterion|带窗口的 Landau 判据]]的起点。
- **初等估计。** 由 \(\Lambda*1=\log\) 得到 Mertens 估计 \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\)（[[mertens-estimates]]），它给出 \(G\) 的 Lipschitz 界。
- **要证明的上界。** 第三至第九部最终控制的，是层级函数 \(G_\Lambda\) 在窗口上的上界（[[window-inequality]]），其系数是 \(\Lambda(n)\bigl(1+\sum_{\psi\neq1}w(\psi)\operatorname{Re}\psi(n)\bigr)\) {{status:paper}}。公告把这个对象称作长度为 \(X\) 的 von Mangoldt 和，并说 theta 提升链的长度取 \(\sqrt X\)（[[iterated-lifts-multiplicity-idea]]）{{status:unverified}}。
- **第二部。** 上面“整数至少是 1、而积分很小”的论证，是第二部 Chebyshev 一章的原型：主线论文 §3.3 用 Hilbert 矩阵的行列式做同样的比较，作为“零点对极点”的最简单模型（[[chebyshev-erdos-divisibility]]）{{status:paper}}。

## 常见误区

- **记号冲突。** \(\Lambda\) 在本书里还表示完全 \(\zeta\) 函数 \(\Lambda(s)\)（[[completed-zeta]]）和层级 \(\Lambda\)（\(G_\Lambda\) 中的下标）；靠自变量与上下文区分。
- **\(\Lambda(p^k)=\log p\)，不是 \(k\log p\)。** 带 \(k\) 的版本是 \(\log\) 本身在素数幂上的值。
- **\(\sum\Lambda(n)/n\) 发散。** 它的部分和约为 \(\log x\)（[[mertens-estimates]]），对应 \(-\zeta'/\zeta\) 在 \(s=1\) 的极点；对非主特征，\(\sum\Lambda(n)\chi(n)/n\) 才收敛到 \(-\tfrac{L'}{L}(1,\chi)\)，而这一步要用到特征的素数定理。
- **Mathlib 中是实值函数。** `ArithmeticFunction.vonMangoldt` 取值在 \(\mathbb R\)，素数由 `minFac` 取出；用于复 \(L\) 级数时要先转成复数（`↗Λ`）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）；Apostol 1976（*Introduction to Analytic Number Theory*）：定义、\(\Lambda*1=\log\) 与对数导数。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/ArithmeticFunction/VonMangoldt.lean`（`ArithmeticFunction.vonMangoldt`、`vonMangoldt_sum`、`vonMangoldt_mul_zeta`）；`Mathlib/NumberTheory/Chebyshev.lean`（`Chebyshev.psi_eq_log_lcmUpto`）。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的定义 (2.1) 与所用的经典事实）。
- 公告（alpoge-remark）第 1 页（von Mangoldt 和与链长 \(\sqrt X\)）。
- 归档：`src/Formalism/StatementOC.lean`（`Formalism.Sz`、`Formalism.Gz`）。
