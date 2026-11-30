## 陈述

本页讲相关工作。单侧界的证明不用到它。

**Euclid 格** \(\bar E=(E,\|\cdot\|)\) 是有限秩的自由 \(\mathbb Z\) 模 \(E\)，连同 \(E_{\mathbb R}=E\otimes\mathbb R\) 上的一个 Euclid 范数（[[euclidean-lattice]]）。它的**协体积** \(\operatorname{covol}(\bar E)\) 是 \(E_{\mathbb R}/E\) 的体积，即一组基的 Gram 行列式的平方根；它的**次数**是 \(\widehat\deg\,\bar E=-\log\operatorname{covol}(\bar E)\)，**斜率**是 \(\widehat\mu(\bar E)=\widehat\deg\,\bar E/\operatorname{rk}E\)。非零子模带限制范数，\(\widehat\mu_{\max}(\bar E)\) 是 \(E\) 的非零子模的斜率的上确界。对 Euclid 格之间的同态 \(\varphi\colon E\to F\)，\(\|\varphi\|\) 是 \(\varphi_{\mathbb R}\) 的算子范数；若 \(\varphi\) 单且 \(n=\operatorname{rk}E\)，令 \(\|\Lambda^n\varphi\|=\operatorname{covol}(\varphi(E))/\operatorname{covol}(\bar E)\)，其中 \(\varphi(E)\) 带 \(\bar F\) 的范数。

**定理 1**（\(\mathbb Z\) 上的斜率不等式）。设 \(\varphi\colon E\to F\) 是 Euclid 格之间的单同态，\(n=\operatorname{rk}E\)。

(a) \(\widehat\deg\,\bar E\le n\,\widehat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\)。

(b) 若此外对某个整数 \(D\ge1\) 有 \(\varphi(E)\subset D\cdot F\)，则 \(\widehat\deg\,\bar E\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|-\log D\bigr)\)。

**定理 2**（Laurent 对插值行列式的估计）。设 \(0<r\le R\)，\(f_1,\dots,f_L\) 在圆盘 \(|z|\le R\) 的一个邻域上全纯，\(\zeta_1,\dots,\zeta_L\) 满足 \(|\zeta_j|\le r\)。则
\[
\bigl|\det\bigl(f_i(\zeta_j)\bigr)_{1\le i,j\le L}\bigr|\le\Bigl(\frac rR\Bigr)^{L(L-1)/2}L!\prod_{i=1}^L|f_i|_R ,\qquad|f|_R=\max_{|z|=R}|f(z)| .
\]

两者都是“大小对可除性”这一比较的一半。在定理 1 中，算术信息在 \(\widehat\mu_{\max}(\bar F)\) 里，映射的可除性降低源的次数的上界，如 (b)。定理 2 是一个取值行列式的解析一半：当点彼此靠近、而函数在大半径上有界时，它很小。若它的元素是代数整数且行列式不为零，乘积公式又从下方界定它；参数取得合适时，两个界互相矛盾。这就是 Laurent 的插值行列式方法。

## 证明

**引理 3**。\(\widehat\mu_{\max}(\bar F)\) 有限。

*证明。* 设 \(F'\subset F\) 是秩为 \(k\) 的子模，基为 \(v_1,\dots,v_k\)。则 \(v_1\wedge\cdots\wedge v_k\) 是 Euclid 空间 \(\Lambda^kF_{\mathbb R}\) 中的格 \(\Lambda^kF\) 的非零元，它的范数是 \(\operatorname{covol}(F')\)。所以 \(\operatorname{covol}(F')\ge m_k\)，其中 \(m_k\) 是 \(\Lambda^kF\) 的非零向量的最小范数，从而 \(\widehat\mu(F')\le-\tfrac1k\log m_k\)。这里 \(k\) 只取有限多个值。\(\blacksquare\)

*定理 1 的证明。* (a) \(\varphi(E)\) 是 \(F\) 的秩为 \(n\) 的子模，所以由 \(\widehat\mu_{\max}\) 的定义，\(\widehat\deg\,\varphi(E)\le n\,\widehat\mu_{\max}(\bar F)\)；而 \(\widehat\deg\,\varphi(E)=-\log\operatorname{covol}(\varphi(E))=\widehat\deg\,\bar E-\log\|\Lambda^n\varphi\|\)。在 \(E_{\mathbb R}\) 与 \(\varphi(E)_{\mathbb R}\) 的标准正交基下，\(\|\Lambda^n\varphi\|\) 是 \(\varphi_{\mathbb R}\) 的行列式的绝对值，即它的 \(n\) 个奇异值之积，而每个奇异值至多为 \(\|\varphi\|\)。(b) 映射 \(D^{-1}\varphi\) 仍把 \(E\) 单射地送进 \(F\)，范数是 \(\|\varphi\|/D\)；对它用 (a)。\(\blacksquare\)

*定理 2 的证明。* 对 \(|z|\le R/r\) 令 \(\Delta(z)=\det\bigl(f_i(z\zeta_j)\bigr)\)；由于 \(|z\zeta_j|\le R\)，它在这个圆盘的一个邻域上全纯。在 \(0\) 附近写 \(f_i(w)=\sum_ka_{ik}w^k\)。由对各列的多重线性，在 \(0\) 附近
\[
\Delta(z)=\sum_{k_1,\dots,k_L\ge0}\det\bigl(a_{i,k_j}\bigr)_{i,j}\prod_j(z\zeta_j)^{k_j},
\]
而有两个 \(k_j\) 相等的项为零，因为它的矩阵有两列相同。所以每个非零项关于 \(z\) 的次数 \(k_1+\cdots+k_L\ge0+1+\cdots+(L-1)=\tfrac{L(L-1)}2\)，\(\Delta(z)/z^{L(L-1)/2}\) 在圆盘上全纯。由最大模原理，
\[
|\Delta(1)|\le\Bigl(\frac rR\Bigr)^{L(L-1)/2}\max_{|z|=R/r}|\Delta(z)| .
\]
当 \(|z|=R/r\) 时，各点 \(z\zeta_j\) 都在 \(|w|\le R\) 中，由最大模原理那里 \(|f_i(w)|\le|f_i|_R\)；行列式是 \(L!\) 个乘积之和，所以 \(|\Delta(z)|\le L!\prod_i|f_i|_R\)。最后 \(\Delta(1)=\det\bigl(f_i(\zeta_j)\bigr)\)。\(\blacksquare\)

## 数域上

在数域 \(K\) 的整数环 \(\mathcal O_K\) 上，格换成 Hermite 向量丛 \(\bar E\)（[[hermitian-vector-bundles]]），次数按 \([K:\mathbb Q]\) 规范化，范数的对数换成 \(K\) 线性映射 \(\varphi\colon E_K\to F_K\) 的**高度**
\[
h(\varphi)=\frac1{[K:\mathbb Q]}\Bigl(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}+\sum_{\sigma\colon K\to\mathbb C}\log\|\varphi_\sigma\|\Bigr),
\]
其中 \(\|\varphi\|_{\mathfrak p}\) 是两个格所定义的 \(\mathfrak p\) 进范数下的算子范数，规范化使单值化元的范数为 \(N\mathfrak p^{-1}\)。Bost 的斜率不等式说：若 \(\varphi\) 单，则 \(\widehat\mu(\bar E)\le\widehat\mu_{\max}(\bar F)+h(\varphi)\)。它的证明沿定理 1 的证明，以 \(\Lambda^n\varphi\) 代替协体积之比：\(\varphi\) 只是 \(K\) 线性的，而乘积公式可以由任一非零有理截面算出 Hermite 线丛的次数。本页不给出这个证明。在素理想 \(\mathfrak p\) 处的可除性使 \(\|\varphi\|_{\mathfrak p}<1\)，从而降低 \(h(\varphi)\)，与定理 1 (b) 中的 \(D\) 一样。

超越论中的斜率方法用的是带滤链的形式。辅助空间 \(E\) 由次数有界的多项式组成，按在一点处的消失阶过滤，\(\varphi\) 记录那里的 Taylor 系数；在滤链的每一级上，\(\varphi\) 的阿基米德范数由一个 Schwarz 引理变小，这一步相当于定理 2；斜率不等式再把 \(E\) 的次数与这些范数比较。斜率方法以不需要零点估计著称：它只要求 \(\varphi\) 在整个滤链上是单射，即消失到无穷阶的元素为零。在 Bost 的周期定理中，Taylor 系数取在一个形式子群的方向上，辅助截面取在这个形式子群的 Zariski 闭包上；形式子群在其中 Zariski 稠密，所以沿它消失到无穷阶的截面为零。Laurent 的方法用定理 2 中的行列式代替辅助多项式，由同样的函数与点构成，需要一个零点估计来保证它不为零。

## 例子

*把 Hilbert 矩阵读成斜率不等式。* 设 \(E\) 是次数小于 \(n\) 的整系数多项式，带 \(L^2(0,1)\) 的范数；在基 \(1,x,\dots,x^{n-1}\) 下它的 Gram 矩阵是 Hilbert 矩阵 \(H_n\)，所以 \(\widehat\deg\,\bar E=-\tfrac12\log\det H_n\)。令 \(d=\operatorname{lcm}(1,\dots,2n-1)\)，\(\varphi(P)=\bigl(d\int_0^1x^jP(x)\,dx\bigr)_{j<n}\in\mathbb Z^n\)，\(\mathbb Z^n\) 带标准范数；\(\varphi\) 的矩阵是 \(dH_n\)。\(\mathbb Z^n\) 的每个非零子模的 Gram 行列式都是正整数，所以 \(\widehat\mu_{\max}(\mathbb Z^n)=0\)，由 \(\mathbb Ze_1\) 达到。这里 \(\|\Lambda^n\varphi\|=d^n\det H_n/(\det H_n)^{1/2}\)，定理 1 (a) 的第一个不等式就是 \(-\tfrac12\log\det H_n\le n\log d+\tfrac12\log\det H_n\)，即 \(d^n\det H_n\ge1\)：这正是 [[chebyshev-erdos-divisibility]] 中整性的一步。\(n=3\) 时，\(\widehat\deg\,\bar E=\tfrac12\log2160=3.839\)，\(\log\|\Lambda^3\varphi\|=\log100+3.839=8.444\)。第二个不等式用 \(\|\varphi\|=60\,\lambda_{\max}(H_3)^{1/2}=71.20\)，其中 \(\lambda_{\max}(H_3)=1.40832\)，右边是 \(3\log71.20=12.80\)：把 \(\|\Lambda^n\varphi\|\) 换成 \(\|\varphi\|^n\) 损失的因子随 \(n\) 增大。

*单项式时的定理 2。* 取 \(f_i=z^{i-1}\)，行列式是 Vandermonde 行列式 \(\prod_{i<j}(\zeta_j-\zeta_i)\)，定理 2 给出 \(\bigl|\prod_{i<j}(\zeta_j-\zeta_i)\bigr|\le L!\,r^{L(L-1)/2}\)，与 \(R\) 无关。\(L=2\) 时这就是 \(|\zeta_2-\zeta_1|\le2r\)，在 \(\zeta_2=-\zeta_1\)、\(|\zeta_1|=r\) 时取等号。

## 在本问题中的作用

本页与单侧界证明的关系只在形状上。那个证明的下界，即定理 C，是一个 Gram 行列式的“大小对可除性”不等式，与插值行列式和斜率不等式属于同一传统。对整向量，下界就是整性本身：若 \(v_1,\dots,v_n\in\mathbb Z^N\) 线性无关，\(G\) 是整的正定型，则 \(\operatorname{Gram}(v)\) 是正整数，所以至少为 \(1\)（[[gram-determinant-squeeze]]）。定理 1 只在 \(\varphi\) 不是等距包含时才有内容，如 Hilbert 矩阵的例子；对等距包含，(a) 的第一个不等式就是 \(\widehat\mu_{\max}\) 的定义。不同之处有三。上界来自对已知很短的向量用 Hadamard 不等式，而不是 Schwarz 引理。在每个素数 \(\ell\) 处，整结构通过另一个映射来读，即在 \(\ell\) 处允许的扭，这是单个 Hermite 向量丛所没有的（[[twist-for-each-prime]]）。也没有零点估计：行列式不为零，是因为线性无关的目标形式的提升线性无关。

## 出处

- J.-B. Bost，*Périodes et isogénies des variétés abéliennes sur les corps de nombres*，Séminaire Bourbaki 1994/95，Astérisque 237（1996）（斜率不等式，以及用于周期与同源的斜率方法；周期定理中的单射性来自形式子群的 Zariski 稠密性，不用零点估计）；J.-B. Bost，*Algebraic leaves of algebraic foliations over number fields*，Publ. Math. IHÉS 93（2001）（斜率方法，带滤链的形式）。
- M. Laurent，*Linear forms in two logarithms and interpolation determinants*，Acta Arith. 66（1994）（插值行列式与定理 2 的估计）；M. Waldschmidt，*Diophantine Approximation on Linear Algebraic Groups*，Grundlehren 326，Springer（2000）（插值行列式、Schwarz 引理与零点估计）。
- É. Gaudron，*Pentes des fibrés vectoriels adéliques sur un corps global*，Rend. Sem. Mat. Univ. Padova 119（2008）；E. Bombieri 与 W. Gubler，*Heights in Diophantine Geometry*，Cambridge University Press（2006），第 1 章（高度与乘积公式）。
- 扭转格与高度两个文件的开头把 Bost 2001、Laurent 1994、Gaudron 与 Bombieri–Gubler 列为相关工作（`New/Reduction/Lattices/TwistedLattice.lean` 与 `New/Reduction/Lattices/Heights.lean` 的“Relation to the literature”一节，提交 `72fead10`）；Liu，*The Rhythm of Primes*，§7 的引言。
- 数值 \(\lambda_{\max}(H_3)=1.40832\) 是数值计算的结果。
