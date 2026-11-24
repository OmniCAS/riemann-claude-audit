## 陈述

沿用[[jacobi-sums-over-primes]]中“合格”的定义与集合 \(P=P(m_0,a_0,U)\)。固定 \(K\ge1\)，令 \(Z=Y^{400K}\)。对奇素数 \(q\)、\(y\ge1\) 与满足 \(|\kappa(n)|\le1\) 的函数 \(\kappa\)，令
\[
S(y,q,\kappa)=\sum_{n\le Z}\Lambda(n)\min\Bigl(1,\frac yn\Bigr)\kappa(n)\Bigl(\frac nq\Bigr).
\]

定理 1（均方 (MS)）。存在绝对常数 \(C\)，使对 \(0<\varepsilon\le1\)、\(K\ge1\) 与充分大的 \(Y\)：对每个合格的 \((m_0,a_0,U)\)，若 \(m_0\) 的每个素因子或者不超过 \(Y^{\varepsilon/5}\)，或者大于 \(Z\)，则对一切 \(y\in[Y,Y^K]\) 与一切 \(|\kappa|\le1\)，
\[
\sum_{q\in P}|S(y,q,\kappa)|^2\le Cy\log y\,|P| .
\]

定理 2（整个窗口上的几乎所有 \(q\)）。设 \(\tau>0\)。在定理 1 的条件下，使 \(|S(y,q,\kappa)|>\tfrac12y^{1/2+\tau}\) 对某个 \(y\in[Y,Y^K]\) 成立的 \(q\in P\) 至多有 \(C_\tau Y^{-\tau}|P|\) 个。特别地，对任意 \(\eta>0\)，\(Y\) 充分大时它们至多占 \(P\) 的比例 \(\eta\)。

定理 1 对单个 \(y\) 给出大多数 \(q\) 上的平方根抵消；定理 2 要的是对窗口 \([Y,Y^K]\) 中的一切 \(y\) 同时成立，这一步只损失一个 \(\log\) 因子。

## 证明

定理 1。记 \(c_n=\Lambda(n)\min(1,y/n)\)。展开平方，
\[
\sum_{q\in P}|S(y,q,\kappa)|^2\le\sum_{n,n'\le Z}c_nc_{n'}\Bigl|\sum_{q\in P}\Bigl(\frac{nn'}q\Bigr)\Bigr| .
\]
每个 \(q\in P\) 都大于 \(Z^2\ge nn'\)，因为 \(\log q>\tfrac12\log U\ge\tfrac12Y^{\varepsilon/6}\)，而 \(\log Z^2=800K\log Y\)。令 \(s\) 为在 \(nn'\) 中以奇数次出现、且不整除 \(m_0\) 的素数之积。\(P\) 中的 \(q\) 都在模 \(m_0\) 的同一个类里且 \(8\mid m_0\)，所以由二次互反律与它的补充律，\((\tfrac{nn'}q)=\pm(\tfrac qs)\)，符号与 \(q\) 无关。对 \(s\le Z^2=Y^{800K}\) 用[[jacobi-sums-over-primes]]（取 \(\ell=800K\)、\(B=K+1\)）：内层和至多 \(Y^{-K-1}|P|\)，除非 \(s=1\) 或 \(s=n^*\)，那时用 \(|P|\) 来界。

\(s=1\) 的对。\(n,n'\) 或者是同一素数的幂且指数同奇偶，或者都是“中性的”：偶次素数幂，或整除 \(m_0\) 的素数的幂。中性的 \(n\) 上 \(c_n\) 之和至多 \(C\sqrt y\)：偶次幂贡献 \(O(\sqrt y)\)；整除 \(m_0\) 且不超过 \(Z\) 的素数都不超过 \(Y^{\varepsilon/5}\)，至多 \(Y^{\varepsilon/5}\) 个，每个贡献至多 \(3\log y\)，合计不超过 \(\sqrt y\)。由[[quadratic-twist-families]]的命题 2，这些对合计 \(O(y\log y)|P|\)。

\(s=n^*\) 的对。这些对的 \(nn'\) 是 \(n^*\) 乘以整除 \(m_0\) 的素数之积再乘以平方数，后一部分可以有很多种（第二阶段多达 \(2^{\pi(z)}\) 种），所以不能逐个 \(s\) 地用命题 2。改用同样的中性权论证。记 \(\sigma(p)=\sum_{j\ge1}c_{p^j}\)，由[[quadratic-twist-families]]命题 2 的证明，\(\sigma(p)\le3\log y\)。\(n,n'\) 是素数幂，所以 \(n^*\) 是一个素数 \(p^*\) 或两个素数之积 \(p^*p'^*\)。前一种情形，\(n,n'\) 中一个是 \(p^*\) 的奇次幂，另一个是中性的，或者两者都是 \(p^*\) 的幂；这些对合计至多 \(2\sigma(p^*)\cdot C\sqrt y+\sigma(p^*)^2\)。后一种情形，\(n,n'\) 分别是 \(p^*\)、\(p'^*\) 的奇次幂，合计至多 \(2\sigma(p^*)\sigma(p'^*)\)。由 \(\sigma(p)\le3\log y\)，两种情形都是 \(O(\sqrt y\log y)|P|\)。其余的对贡献至多 \(Y^{-K-1}\bigl(\sum_nc_n\bigr)^2|P|\le Y^{-K-1}\bigl(y(\log Z+C)\bigr)^2|P|=O(y)|P|\)，因为 \(y\le Y^K\)。

定理 2。作为 \(y\) 的函数，\(S(y)=S(y,q,\kappa)\) 连续、分段线性，导数是
\[
S'(y)=\sum_{y<n\le Z}\frac{\Lambda(n)\kappa(n)}n\Bigl(\frac nq\Bigr),\qquad yS'(y)=S(y,q,\kappa\cdot\mathbf 1_{n>y}) .
\]
定理 1 对 \(\kappa\) 一致，所以也给出 \(\sum_q|S'(y)|^2\le C|P|\log y/y\)。在区间 \(I=[W,\min(2W,Y^K)]\)（\(W\ge Y\)）上，\(S(y)=S(W)+\int_W^yS'\)，由 Cauchy–Schwarz 不等式 \(|S(y)|^2\le2|S(W)|^2+2W\int_I|S'|^2\)，于是
\[
\sum_{q\in P}\max_{y\in I}|S(y)|^2\le C'W\log W\,|P| .
\]
由 Chebyshev 不等式，在 \(I\) 上某处 \(|S|>\tfrac12W^{1/2+\tau}\) 的 \(q\) 至多 \(4C'W^{-2\tau}\log W\,|P|\le C_\tau''W^{-\tau}|P|\) 个。对 \(W=2^iY\) 求和，\(\sum_i(2^iY)^{-\tau}=Y^{-\tau}/(1-2^{-\tau})\)。最后，若 \(|S(y)|>\tfrac12y^{1/2+\tau}\) 且 \(y\in I\)，则 \(\max_I|S|>\tfrac12W^{1/2+\tau}\)。

## 例子

对 \(10^{10}\) 之上最小的 \(1000\) 个素数 \(q\equiv3\pmod8\)，取 \(Z=10^5\)、\(\kappa=1\)，在 \([10^2,10^4]\) 的 \(21\) 个对数等距点上计算 \(S_q(y)\)。均值 \(\frac1{|P|}\sum_q|S_q(y)|^2\) 与对角和 \(D(y)=\sum_{nn'=\square}c_nc_{n'}\) 之比在 \(0.96\) 与 \(1.01\) 之间，\(D(y)/(y\log y)\) 从 \(2.61\)（\(y=100\)）降到 \(2.16\)（\(y=10^4\)）。令 \(r_q=\max_y|S_q(y)|/\sqrt{D(y)}\)。\(r_q>2\) 的有 \(127\) 个 \(q\)，而在单个点上超过 \(2\sqrt{D(y)}\) 的至多 \(50\) 个，Chebyshev 不等式允许 \(252\) 个；\(r_q>3\) 的有 \(3\) 个；\(r_q>4\) 的没有，最大的 \(r_q\approx3.27\)。

所以取遍 \(21\) 个点的最大值只比单点多付出有限的代价，这正是定理 2 的机制。在这样小的 \(y\) 上，\(y^\tau\) 还不足以超过 \(\sqrt{\log y}\)，所以定理 2 中 \(\tfrac12y^{1/2+\tau}\) 这个门槛本身无法在这里检验。见[计算一栏](#/computations?at=aux-pairs)。

## 在本问题中的作用

[[engine-theorem]]对每个 \(\xi\in\Xi\) 以 \(\kappa=\xi\)、\(\tau=\varepsilon/2\) 应用定理 2：除比例 \(\eta\) 外的候选者 \(q\) 使 \(\widehat G_{\xi(\cdot/q)}\) 截断到 \(Z\) 的那一部分在整个窗口 \([Y,Y^K]\) 上不超过 \(\tfrac12y^{1/2+\varepsilon/2}\)。这里的平方根是一族和的均方大小；在 \(q\) 的选择之前，没有用到任何单个特征的零点信息。

## 出处

- paper-adriazola-route §8.4 Proposition 8.4 与 Lemma 8.5，§8.5 Proposition 8.6（由二进区间得到整个窗口）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 的证明 Step 2（式 (III.11)–(III.13)）与 Step 3（\(yS'(y)=S(y,q,\kappa_y)\) 的技巧，那里导数记为 \(D\)）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean`（`S`、`MeanSq`）；`Development/AutomorphicArithmetic/MeanSquareBounds/meanSqK.lean`（`meanSqK`）；`Development/AutomorphicArithmetic/MeanSquareBounds/BadShare.lean`（`bad_share`）。
