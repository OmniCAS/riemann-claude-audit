## 陈述

对素数 \(\ell\)，\(\overline{\mathbb Q}_\ell\) 是 \(\mathbb Q_\ell\) 的代数闭包，其绝对值 \(|\cdot|_\ell\) 延拓 \(|\ell|_\ell=\ell^{-1}\)。\(\mathbb C\) 与 \(\overline{\mathbb Q}_\ell\) 都是基数为 \(2^{\aleph_0}\) 的特征 \(0\) 代数闭域，由下面的引理 4，它们之间有域同构。

**定义 1.** **素位**是一对 \(\iota=(\ell,j)\)，由素数 \(\ell\) 与域同构 \(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\) 组成，记作 \(\iota\mid\ell\)；对 \(z\in\mathbb C\) 记 \(\iota(z)=j(z)\)，即 \(\iota\) 也指这个同构。对 \(z\in\mathbb C\)，令 \(|z|_\iota=|\iota(z)|_\ell\)。**共轭素位**是 \(\bar\iota=(\ell,\,z\mapsto j(\bar z))\)，它也在 \(\ell\) 之上。\(\mathcal O_\iota=\{z\in\mathbb C:|z|_\iota\le1\}\) 是 \(\mathbb C\) 的一个赋值环；\(z\in\mathcal O_\iota\) 时说 \(z\) 在 \(\iota\) 处**整**。

\(|\cdot|_\iota\) 是 \(\mathbb C\) 上的非阿基米德绝对值，值群是 \(\ell^{\mathbb Q}\)：每个素位都看得到所有代数数，而不只是某个固定数域中的数。

**定义 2.** 设 \(y=(y_\iota)\) 是以素位为指标的一族复数，\(c\in\mathbb R\)。若有 \(H\in\mathbb C^\times\)、实数 \(\alpha\) 与实数 \(h_\ell\ge0\)（每个素数 \(\ell\) 一个），使得

1. 对 \(\mathbb C\) 的每个域自同构 \(\sigma\)，\(|\sigma(H)|\le e^\alpha\)；
2. 对每个素位 \(\iota\mid\ell\)，\(|Hy_\iota|_\iota\le\ell^{h_\ell}\)；
3. 对每个有限的素数集 \(T\)，\(\alpha+\sum_{\ell\in T}h_\ell\log\ell\le c\)，

就说 \(y\) 的**高度至多为 \(c\)**，记作 \(h(y)\le c\)。

乘子 \(H\)，从而阿基米德处的界，对所有 \(\iota\) 是同一个，而 \(y_\iota\) 可以随 \(\iota\) 变化：每个素位可以取自己的数。高度可以是负的。“\(h(y)\le c\)”只是一个记号，并没有定义一个数 \(h(y)\)。

**引理 3**（高度的运算）。设 \(y\)、\(y'\) 是以素位为指标的两族复数。

(a) 若 \(h(y)\le c\le c'\)，且对一切 \(\iota\) 有 \(|y'_\iota|_\iota\le|y_\iota|_\iota\)，则 \(h(y')\le c'\)。

(b) 若 \(h(y)\le c\)、\(h(y')\le c'\)，则逐点乘积满足 \(h(yy')\le c+c'\)。因此有限多族 \(h(y^{(i)})\le c_i\) 的乘积满足 \(h\bigl(\prod_iy^{(i)}\bigr)\le\sum_ic_i\)，并且 \(h(y^n)\le nc\)。

(c) 若 \(h(y)\le c\le c'\)，\(N_\iota\) 是与 \(\iota\) 的素数互素的正整数，\(e_\iota\in\mathbb Q\)，则一族 \(N_\iota^{e_\iota}y_\iota\)（正实数的幂）的高度至多为 \(c'\)。

(d) 若 \(H\ne0\)，实数 \(\alpha\) 与实数 \(e_\ell\)（符号任意）满足：对一切 \(\sigma\) 有 \(|\sigma H|\le e^\alpha\)，对一切 \(\iota\mid\ell\) 有 \(|Hy_\iota|_\iota\le e^{e_\ell}\)，对一切有限素数集 \(T\) 有 \(\alpha+\sum_{\ell\in T}e_\ell\le c\)，则 \(h(y)\le c\)。特别地（\(H=1\)，\(\alpha=0\)），若 \(|y_\iota|_\iota\le e^{e_\ell}\) 且 \(\sum_{\ell\in T}e_\ell\le c\) 对一切有限的 \(T\) 成立，则 \(h(y)\le c\)。

(e) 若 \(H\ne0\) 且对一切 \(\sigma\) 有 \(|\sigma H|\le e^c\)，则常数族 \(H^{-1}\) 的高度至多为 \(c\)。

**引理 4**（Steinitz）。设 \(K\) 是可数域，\(\Omega\) 是基数为 \(2^{\aleph_0}\) 的代数闭域，\(f\colon K\to\mathbb C\) 与 \(g\colon K\to\Omega\) 是域嵌入。则有域同构 \(\sigma\colon\mathbb C\to\Omega\) 使 \(\sigma\circ f=g\)。特别地，数域 \(F\subset\mathbb C\) 到 \(\mathbb C\) 的每个嵌入都延拓为 \(\mathbb C\) 的自同构，\(F\) 到 \(\overline{\mathbb Q}_\ell\) 的每个嵌入都延拓为同构 \(\mathbb C\to\overline{\mathbb Q}_\ell\)。

**定理 5**（乘积公式）。若常数族 \(1\) 的高度至多为 \(c\)，则 \(c\ge0\)。

**推论 6.** 设 \(z\in\mathbb C^\times\)，常数族 \(z\) 的高度至多为 \(c\)，且对 \(\mathbb C\) 的每个自同构 \(\sigma\) 有 \(|\sigma(z)|\le e^{c'}\)。则 \(-c\le c'\)。

推论 6 是“非零整数至少为 \(1\)”的推广：一个非零的数，若分母受控（\(h(z)\le c\)），就不能在所有共轭处都小。只有常数族能用于推论 6；一族随 \(\iota\) 变化的数的高度可以更小，见下面的例子。

## 证明

*引理 3 的证明。* (a) 保留 \(H\)、\(\alpha\)、\(h_\ell\)。(b) 取乘子 \(HH'\)，数 \(\alpha+\alpha'\) 与 \(h_\ell+h'_\ell\)；\(|HH'y_\iota y'_\iota|_\iota=|Hy_\iota|_\iota|H'y'_\iota|_\iota\le\ell^{h_\ell+h'_\ell}\)。有限乘积对因子个数归纳，空乘积是常数族 \(1\)，取 \(H=1\) 知其高度至多为 \(0\)。(c) 设 \(e_\iota=u/w\)，\(w\ge1\)，\(\rho=N_\iota^{e_\iota}>0\)。则 \(\rho^w=N_\iota^u\)，而 \(N_\iota\) 与 \(\ell\) 互素，\(|N_\iota|_\iota=|N_\iota|_\ell=1\)，所以 \(|\rho|_\iota=1\)，\(|\rho y_\iota|_\iota=|y_\iota|_\iota\)；用 (a)。(d) 取 \(h_\ell=\max(e_\ell,0)/\log\ell\)。则 \(|Hy_\iota|_\iota\le e^{e_\ell}\le e^{\max(e_\ell,0)}=\ell^{h_\ell}\)；对有限的 \(T\)，\(\alpha+\sum_{\ell\in T}h_\ell\log\ell\) 等于 \(\alpha\) 加上满足 \(\ell\in T\) 与 \(e_\ell\ge0\) 的那些 \(e_\ell\)，对这个子集用假设，它至多为 \(c\)。(e) 对 \(y=H^{-1}\) 与 \(e_\ell=0\) 用 (d)。\(\blacksquare\)

*引理 4 的证明。* 取 \(\mathbb C\) 在 \(f(K)\) 上的超越基 \(B\)，与 \(\Omega\) 在 \(g(K)\) 上的超越基 \(B'\)。无限域上的代数扩张与该域等势，而 \(f(K)(B)\) 的基数是 \(\max(\aleph_0,|B|)\)；所以 \(|B|=2^{\aleph_0}\)，同理 \(|B'|=2^{\aleph_0}\)。取双射 \(B\to B'\)，它与 \(g\circ f^{-1}\) 一起给出纯超越扩张的同构 \(f(K)(B)\to g(K)(B')\)。\(\mathbb C\) 与 \(\Omega\) 分别是这两个域的代数闭包，由代数闭包的唯一性，这个同构延拓为 \(\mathbb C\to\Omega\)。最后，\(\mathbb Q_\ell\) 的基数是 \(2^{\aleph_0}\)（\(\ell\) 进展开），它的代数闭包与之等势。\(\blacksquare\)

**引理 7**（\(\mathbb Q\) 的乘积公式）。对 \(q\in\mathbb Q^\times\)，\(\log|q|+\sum_p\log|q|_p=0\)；和取遍素数，只有整除 \(q\) 的分子或分母的素数给出非零项。

*证明。* 由唯一分解，\(|q|=\prod_pp^{v_p(q)}\)，而 \(|q|_p=p^{-v_p(q)}\)。\(\blacksquare\)

**引理 8**（代数性）。若对某个素数 \(\ell\) 有常数 \(C\)，使 \(|H|_\iota\le C\) 对一切 \(\iota\mid\ell\) 成立，则 \(H\) 在 \(\mathbb Q\) 上是代数的。

*证明。* \(\overline{\mathbb Q}_\ell\) 不可数，而其中在 \(\mathbb Q\) 上代数的元素可数，所以有在 \(\mathbb Q\) 上超越的 \(t\in\overline{\mathbb Q}_\ell\)。设 \(H\) 超越。对每个 \(k\ge0\)，\(\ell^{-k}t\) 也超越，域同构 \(\mathbb Q(H)\to\mathbb Q(\ell^{-k}t)\)，\(H\mapsto\ell^{-k}t\)，由引理 4（取 \(K=\mathbb Q(X)\)）延拓为某个 \(\iota\colon\mathbb C\to\overline{\mathbb Q}_\ell\)。于是 \(|H|_\iota=\ell^k|t|_\ell\)，对 \(k\) 无界，矛盾。\(\blacksquare\)

**引理 9**（共轭给出范数的界）。设 \(H\) 是代数数，\(F=\mathbb Q(H)\)，\(n=[F:\mathbb Q]\)，\(q=N_{F/\mathbb Q}(H)\)。设 \(\Omega\) 是 \(\mathbb C\) 或某个 \(\overline{\mathbb Q}_\ell\)，带有它的绝对值。若对每个域同构 \(\iota\colon\mathbb C\to\Omega\) 有 \(|\iota(H)|\le e^{\mu}\)，则 \(|q|\le e^{n\mu}\)；\(\Omega=\overline{\mathbb Q}_\ell\) 时左边是有理数 \(q\) 的 \(\ell\) 进绝对值。

*证明。* \(q=\prod_\tau\tau(H)\)，乘积取遍 \(F\) 到 \(\Omega\) 的 \(n\) 个嵌入 \(\tau\)。由引理 4，每个 \(\tau\) 是某个同构 \(\iota\colon\mathbb C\to\Omega\) 在 \(F\) 上的限制，所以每个因子至多为 \(e^{\mu}\)。\(\blacksquare\)

*定理 5 的证明。* 设 \(H\)、\(\alpha\)、\(h_\ell\) 见证 \(h(1)\le c\)。由条件 2，对一切 \(\iota\mid\ell\) 有 \(|H|_\iota\le\ell^{h_\ell}\)；取 \(\ell=2\)，这个界与 \(\iota\) 无关，由引理 8，\(H\) 是代数数。令 \(n=[\mathbb Q(H):\mathbb Q]\ge1\)，\(q=N_{\mathbb Q(H)/\mathbb Q}(H)\)，它属于 \(\mathbb Q^\times\)，因为 \(H\ne0\)。引理 9 对 \(\Omega=\mathbb C\) 与条件 1 给出 \(\log|q|\le n\alpha\)，对 \(\Omega=\overline{\mathbb Q}_\ell\) 与条件 2 给出 \(\log|q|_\ell\le nh_\ell\log\ell\)。设 \(T\) 是整除 \(q\) 的分子或分母的素数之集。由引理 7 与条件 3，
\[
0=\log|q|+\sum_{\ell\in T}\log|q|_\ell\le n\Bigl(\alpha+\sum_{\ell\in T}h_\ell\log\ell\Bigr)\le nc ,
\]
所以 \(c\ge0\)。\(\blacksquare\)

*推论 6 的证明。* 由引理 3 (e)（取 \(H=z\)），常数族 \(z^{-1}\) 的高度至多为 \(c'\)；由引理 3 (b)，常数族 \(z^{-1}\cdot z=1\) 的高度至多为 \(c'+c\)。由定理 5，\(c+c'\ge0\)。\(\blacksquare\)

对数域 \(F=\mathbb Q(H)\)，\(F\) 到 \(\overline{\mathbb Q}_\ell\) 的嵌入按 \(F\) 在 \(\ell\) 之上的素理想 \(\mathfrak p\) 分组，每组有 \(e_{\mathfrak p}f_{\mathfrak p}\) 个，所以引理 9 中的乘积就是各 \(\mathfrak p\) 处局部范数之积，定理 5 的证明是数域乘积公式（[[places-completions]]；[[gram-determinant-squeeze]] 的引理 4）换成以素位为指标的写法。

## 例子

*有理数的常数族。* 对 \(q\in\mathbb Q^\times\)，取 \(H=q^{-1}\)、\(\alpha=-\log|q|\)、\(h_\ell=0\)，知常数族 \(q\) 的高度至多为 \(-\log|q|\)；由推论 6（取 \(c'=\log|q|\)），更小的 \(c\) 不行。所以 \(12\) 的高度至多为 \(-\log12\)，\(1/12\) 的高度至多为 \(\log12\)：可除性使高度变小，分母使它变大。对非零整数 \(z\)，取 \(H=1\) 知 \(h(z)\le0\)，推论 6 给出 \(|z|\ge1\)。

*一个 Gauss 整数。* 设 \(z=2+i\)。\(\mathbb C\) 的自同构把 \(i\) 映到 \(\pm i\)，所以 \(|\sigma(z)|=\sqrt5\)。取 \(H=z\)，常数族 \(z^{-1}\) 的高度至多为 \(\tfrac12\log5\)；对 \(z^{-1}\) 用推论 6（\(|\sigma(z^{-1})|=5^{-1/2}\)），知不能取更小的界。

*随素位变化的一族。* 多项式 \(X^2+1\) 在 \(\mathbb Z_5\) 中有两个根，模 \(5\) 分别同余于 \(2\) 与 \(3\)。所以对 \(\iota\mid5\)，\(\iota(i)\) 模 \(5\) 同余于 \(2\) 或 \(3\)。\(\iota(2+i)\) 与 \(\iota(2-i)\) 之积是 \(5\)，之和 \(4\) 是单位，所以恰有一个的绝对值是 \(1/5\)，另一个是单位。令 \(y_\iota=(2+i)^{-1}\)，若 \(2+i\) 在 \(\iota\) 处是单位；否则 \(y_\iota=(2-i)^{-1}\)。对 \(\ell\ne5\)，\(2\pm i\) 都是 \(\ell\) 处的单位，取 \(y_\iota=(2+i)^{-1}\)。于是对一切 \(\iota\) 有 \(|y_\iota|_\iota=1\)，由引理 3 (d)（\(H=1\)，\(e_\ell=0\)），\(h(y)\le0\)，小于两个常数族 \((2\pm i)^{-1}\) 各自所需的 \(\tfrac12\log5\)。推论 6 不适用于 \(y\)，它不是常数族。

## 在本问题中的作用

定理 C 的下界来自推论 6，所用的常数族是一组基的未扭提升的 Gram 行列式 \(\operatorname{Gram}(1)\)。在每个素位 \(\iota\) 处，把 \(\operatorname{Gram}(1)\) 写成一个随 \(\iota\) 选取的扭 \(\xi_\iota\) 的 Gram 行列式与 \(Z(1)/Z(\xi_\iota)\) 等因子之积；各因子的高度由引理 3 相加，于是常数族 \(\operatorname{Gram}(1)\) 的高度受控，而它的共轭由协体积控制（[[twist-for-each-prime]]）。这正是定义 2 让 \(y_\iota\) 随 \(\iota\) 变化、却让乘子 \(H\) 固定的原因：每个素数可以用自己的扭来读赋值，阿基米德处的大小只读一次。比值 \(Z(1)/Z(\xi_\iota)\) 的高度在定理 C 的证明中估计（[[proof-of-theorem-c]]）。

## 出处

- Lean，在提交 `72fead10` 处对照，文件 `New/Reduction/Lattices/Heights.lean`：`New.PrimePadicIso`（定义 1；共轭 `New.PrimePadicIso.conj` 与赋值环 `New.PrimePadicIso.integers` 在 `New/Reduction/Lattices/TwistedLattice.lean`）；`New.HeightLe`（定义 2）；`New.HeightLe.mono`（引理 3 (a)）、`New.HeightLe.mul`、`New.HeightLe.prod`、`New.HeightLe.pow`（(b)）、`New.HeightLe.rpow_mul`（(c)）、`New.HeightLe.of_mul_le` 与 `New.HeightLe.of_le`（(d)）、`New.HeightLe.inv_const`（(e)）；`New.log_product_formula`（引理 7，和取在一个大于 \(q\) 的分子与分母的界以下的素数上）；`New.HeightLe.norm_algebraMap_norm_gen_le`（引理 9）；`New.HeightLe.nonneg_of_one`（定理 5）；`New.HeightLe.neg_le_of_norm_map_le`（推论 6）。代码中的 \(\overline{\mathbb Q}_\ell\) 是 `PadicAlgCl ℓ`，即代数闭包而不是它的完备化，范数延拓 \(\ell\) 进范数。
- 引理 4 与引理 8：`New.exists_ringEquiv_extend`（在 `Lib/General/Geometry/GaloisCovers.lean`，对可数环与单射写出）、`New.mk_complex_eq_mk_padicAlgCl`（\(\mathbb C\) 与 \(\overline{\mathbb Q}_\ell\) 等势，在 `Lib/PadicHodge/PeriodRings/Ainf.lean`）、`New.isAlgebraic_of_norm_complexToCp_le`（在 `Lib/General/NumberTheory/PadicLimitsValuation.lean`；代码用超越元在 \(\overline{\mathbb Q}_\ell\) 中稠密取一个范数大的超越元，上文按 Liu 用 \(\ell^{-k}t\)）。
- Liu，*The Rhythm of Primes*，§7.1，定义 7.1、定义 7.2、引理 7.3 与命题 7.4，第 24 页；上文的证明依循此书。
- 相关工作：É. Gaudron，*Pentes des fibrés vectoriels adéliques sur un corps global*，Rend. Sem. Mat. Univ. Padova 119（2008）；E. Bombieri 与 W. Gubler，*Heights in Diophantine Geometry*，Cambridge University Press（2006），第 1 章；J. Neukirch，*Algebraic Number Theory*，Springer（1999）（乘积公式）；E. Steinitz，*Algebraische Theorie der Körper*，J. reine angew. Math. 137（1910）（代数闭域按特征与超越次数分类）。
