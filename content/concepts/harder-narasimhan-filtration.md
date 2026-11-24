## 陈述

定理（Harder–Narasimhan 滤链）。设 \(\overline E\neq0\) 是数域 \(K\) 上的 Hermite 向量丛（[[hermitian-vector-bundles]]）。则有唯一的饱和子模滤链
\[
0=E_0\subsetneq E_1\subsetneq\dots\subsetneq E_s=E ,
\]
使每个逐次商 \(\overline{E_i/E_{i-1}}\)（配以子商度量）半稳定，且斜率严格递减：
\[
\widehat\mu(\overline{E_1/E_0})>\widehat\mu(\overline{E_2/E_1})>\dots>\widehat\mu(\overline{E_s/E_{s-1}}).
\]
第一个斜率是 \(\widehat\mu_{\max}(\overline E)\)，最后一个是 \(\widehat\mu_{\min}(\overline E)\)（[[arakelov-slope]]）；\(E_1\) 是斜率等于 \(\widehat\mu_{\max}\) 的最大子模。等价地，对每个实数 \(\theta\)，令 \(E_\theta\) 为一切满足 \(\widehat\mu_{\min}(\overline F)\ge\theta\) 的非零子模 \(F\) 之和；\(\theta\) 变化时 \(E_\theta\) 恰好跑遍滤链的各项。

把每个逐次商的斜率按它作为 \(\mathcal O_K\) 模的秩重复，得到递减的**斜率序列** \(\mu_1\ge\dots\ge\mu_r\)，共 \(r=\operatorname{rk}_{\mathcal O_K}E\) 项，它们的和是规范化次数 \(\widehat{\deg}\,\overline E/n_K\)。（若改用实现后的 Euclid 格，它的 \(\mathbb Z\) 秩是 \(n_Kr\)，斜率序列有 \(n_Kr\) 项，和是实现的次数；两种约定不要混用。）**Harder–Narasimhan 多边形** \(P\colon[0,r]\to\mathbb R\) 是过点 \(\bigl(\operatorname{rk}E_i,\widehat{\deg}\,\overline{E_i}/n_K\bigr)\) 的折线，在第 \(j\) 段上斜率为 \(\mu_j\)。它是凹的，\(P(r)=\mu_1+\dots+\mu_r=\widehat{\deg}\,\overline E/n_K\)，并且每个非零子模满足
\[
\widehat{\deg}\,\overline F/n_K\le P(\operatorname{rk}F):
\]
\(P\) 是点集 \(\{(\operatorname{rk}F,\widehat{\deg}\,\overline F/n_K)\}\) 的凸包的上边界。

引理（超模性）。对子模 \(A,B\subset E\)，
\[
\widehat{\deg}\,\overline A+\widehat{\deg}\,\overline B\le\widehat{\deg}\,\overline{A+B}+\widehat{\deg}\,\overline{A\cap B}.
\]

## 证明

引理：令 \(U=B_K\)。\((A+B)\cap U\) 是 \(A+B\) 的饱和子模，\(A\cap U\) 是 \(A\) 的饱和子模。自然映射 \(A/(A\cap U)\to(A+B)/((A+B)\cap U)\) 是模同构：它是满的，因为 \(B\subset U\)；它是单的，因为核是 \(A\cap U\)。在每个 \(\sigma\) 处，前者的商范数是到 \((A\cap U)_\sigma\) 的距离，后者是到更大的子空间 \(U_\sigma\cap(A+B)_\sigma\) 的距离，所以这个同构不增范数，从而次数不减。由可加性（[[arakelov-degree]] (c)），
\[
\widehat{\deg}\,\overline{A+B}-\widehat{\deg}\,\overline{(A+B)\cap U}\ \ge\ \widehat{\deg}\,\overline A-\widehat{\deg}\,\overline{A\cap U}.
\]
\(B\) 在 \((A+B)\cap U\) 中、\(A\cap B\) 在 \(A\cap U\) 中都有有限指数，并且 \(x\mapsto x+B\) 给出 \(A\cap U/A\cap B\cong((A+B)\cap U)/B\)，两个指数相等。由 [[arakelov-degree]] (d)，两边的修正项都是这个指数的对数，代入即得引理。

存在性：记 \(m=\widehat\mu_{\max}(\overline E)\)，它被取到（[[arakelov-slope]] (a)）。若 \(\widehat\mu(\overline A)=\widehat\mu(\overline B)=m\)，由引理与 \(\widehat{\deg}\,\overline{A\cap B}\le mn_K\operatorname{rk}(A\cap B)\)，
\[
\widehat{\deg}\,\overline{A+B}\ge mn_K\bigl(\operatorname{rk}A+\operatorname{rk}B-\operatorname{rk}(A\cap B)\bigr)=mn_K\operatorname{rk}(A+B),
\]
所以 \(\widehat\mu(\overline{A+B})=m\)。斜率为 \(m\) 的子模之和仍然斜率为 \(m\)，因此有最大的一个 \(E_1\)；它饱和（饱和化不降低次数），并且半稳定。若 \(F\supsetneq E_1\) 使 \(\widehat\mu(\overline{F/E_1})\ge m\)，由可加性 \(\widehat\mu(\overline F)\ge m\)，与 \(E_1\) 的极大性矛盾；所以 \(\widehat\mu_{\max}(\overline{E/E_1})<m\)。对 \(\overline{E/E_1}\) 归纳，得到斜率严格递减的滤链。唯一性：对任何这样的滤链，沿着它逐层估计可知每个子模的斜率不超过第一个斜率，且斜率等于第一个斜率的子模都含于第一项；所以第一项就是 \(E_1\)，再归纳。多边形不等式由同样的逐层估计得到。∎

## 例子

Gram 矩阵为 \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\) 的秩 \(2\) 格（\(K=\mathbb Q\)）。\(\widehat{\deg}=-\log\sqrt{0.19}\approx0.8304\)。秩 \(1\) 子格 \(\mathbb Zv\) 的斜率是 \(-\log\|v\|\)：\(v=e_1-e_2\) 给出 \(0.8047\)，\(v=e_1\) 给出 \(0\)，\(v=2e_1-e_2\) 给出 \(-0.1682\)，\(v=e_1+e_2\) 给出 \(-0.6675\)。最大的是 \(0.8047>\tfrac12\cdot0.8304\)，所以格不半稳定，滤链是 \(0\subset\mathbb Z(e_1-e_2)\subset E\)，商的斜率是 \(0.8304-0.8047\approx0.0256\)。多边形经过 \((0,0)\)、\((1,0.8047)\)、\((2,0.8304)\)，其他子格的点 \((1,0)\)、\((1,-0.1682)\) 等都在它下方。

正交和 \(E=\mathbb Ze_1\oplus\mathbb Z\tfrac12e_2\oplus\mathbb Z\tfrac12e_3\subset\mathbb R^3\)。\(E_1=\mathbb Z\tfrac12e_2\oplus\mathbb Z\tfrac12e_3\) 是缩小的正方格，半稳定，斜率 \(\log2\)；商 \(E/E_1\cong\mathbb Ze_1\) 的斜率为 \(0\)。斜率序列是 \((\log2,\log2,0)\)，和为 \(2\log2=-\log\tfrac14=\widehat{\deg}\,\overline E\)。

曲线上的对应：射影直线上 \(\mathcal O(2)^2\oplus\mathcal O(-1)\) 的滤链是 \(\mathcal O(2)^2\subset\mathcal E\)，斜率 \(2>-1\)，与上面的格是同一种形状。

## 在本问题中的作用

这条路线证明了 Harder–Narasimhan 理论在它的规范化下的五条性质：超模性、最大与最小斜率的刻画、台阶 \(E_\theta\) 的饱和性与极大性、斜率序列的单调性与和、对偶（[[normalised-slopes]]）。框架定理是这些性质的直接应用：对源格 \(N_u\) 的斜率序列按秩加权用 Markov 不等式，斜率低于平均值减 \(\tau\) 的部分所占比例被分散 \(u_*\) 控制；由斜率不等式，其余部分的像落在目标 \(R^\vee\) 的斜率至少为 \(s-\tau\) 的台阶中；再对 \(\tau\) 积分（[[frame-theorem]]）。Bost 斜率不等式的滤链形式也由逐层估计得到（[[bost-slope-inequality]]）。斜率序列与逐次极小的比较见[[successive-minima]]。

## 出处

- Harder–Narasimhan 1975（曲线上的向量丛）；Stuhler 1976；Grayson 1984（格的滤链与多边形）；Bost 1996；Bost 2020。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/Statement.lean`（`DegSupermod`、`MuChar`、`hnStep`、`HNStep`、`HNSlopes`、`HNExtreme`、`HNSum`、`Duality`、`Example`）；`src/Formalism/HarderNarasimhan/DegSupermodZ.lean`（`DegSupermodZ`）。
