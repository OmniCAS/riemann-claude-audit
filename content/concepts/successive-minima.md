## 陈述

设 \(\Lambda\subset\mathbb R^n\) 是满秩格，\(C\) 是关于原点对称的紧凸体，原点在其内部。第 \(i\) 个**逐次极小**（successive minimum）是
\[
\lambda_i(\Lambda,C)=\inf\{t>0:\ tC\ \text{含有}\ \Lambda\ \text{中}\ i\ \text{个线性无关的向量}\},\qquad1\le i\le n .
\]
显然 \(\lambda_1\le\dots\le\lambda_n\)。有界集中只有有限个格点，所以下确界都能取到：有线性无关的 \(v_1,\dots,v_n\in\Lambda\) 使 \(v_i\in\lambda_iC\)。对 Euclid 格 \(\overline E\) 取 \(C\) 为单位球，记作 \(\lambda_i(\overline E)\)；\(\lambda_1\) 是最短非零向量的长度。

定理（Minkowski 第二定理）。
\[
\frac{2^n}{n!}\operatorname{covol}(\Lambda)\;\le\;\lambda_1\cdots\lambda_n\operatorname{vol}(C)\;\le\;2^n\operatorname{covol}(\Lambda).
\]

右边的不等式加强了凸体定理（[[minkowski-convex-body]]）：那里只说 \(\lambda_1^n\operatorname{vol}(C)\le2^n\operatorname{covol}(\Lambda)\)。对 Euclid 格，取对数得
\[
\sum_{i=1}^n\log\lambda_i(\overline E)=\log\operatorname{covol}(\overline E)+O(n\log n),
\]
其中的误差项夹在 \(n\log2-\log n!-\log\operatorname{vol}(B_n)\) 与 \(n\log2-\log\operatorname{vol}(B_n)\) 之间。

命题（逐次极小与子格的次数）。对 \(1\le k\le n\)，令 \(D_k\) 是 \(\overline E\) 的秩为 \(k\) 的子格的次数 \(\widehat{\deg}=-\log\operatorname{covol}\) 的上确界（[[covolume-gram-determinant]]）。它能取到：秩为 \(k\) 的子格 \(F\) 的协体积是外幂 \(\bigwedge^kE\) 这个格中一个非零向量的长度 \(\|f_1\wedge\dots\wedge f_k\|\)，而格中非零向量的长度构成离散集。则
\[
-\log\lambda_1-\dots-\log\lambda_k\;\le\;D_k\;\le\;-\log\lambda_1-\dots-\log\lambda_k+\log\frac{2^k}{\operatorname{vol}(B_k)} .
\]
右边的常数在 \(k=1\) 时为 \(0\)，所以 \(D_1=-\log\lambda_1\)；在 \(k=2\) 时为 \(\log(4/\pi)\approx0.2416\)。

## 证明

第二定理的左边：\(v_i/\lambda_i\in C\)，由凸性与对称性，以 \(\pm v_i/\lambda_i\) 为顶点的交叉多面体含于 \(C\)。它的体积是 \(\frac{2^n}{n!}|\det(v_1,\dots,v_n)|/(\lambda_1\cdots\lambda_n)\)，而 \(v_i\) 张成 \(\Lambda\) 的有限指数子格，\(|\det(v_1,\dots,v_n)|\ge\operatorname{covol}(\Lambda)\)。右边的证明较长，见出处所列的教材。

命题：令 \(F\) 为 \(v_1,\dots,v_k\) 张成的子格（不必饱和）。由 Hadamard 不等式（[[covolume-gram-determinant]]），\(\operatorname{covol}(\overline F)\le\prod_{i\le k}\|v_i\|=\prod_{i\le k}\lambda_i\)，即 \(\widehat{\deg}\,\overline F\ge-\sum_{i\le k}\log\lambda_i\)，这是左边的不等式。右边：设 \(F\) 是任一秩为 \(k\) 的子格。对 \(F\)（在 \(F_{\mathbb R}\) 中取单位球 \(B_k\)）用第二定理的右边，并注意 \(\lambda_i(\overline F)\ge\lambda_i(\overline E)\)：\(\operatorname{covol}(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline E)\)，取 \(-\log\) 即得。∎

## 例子

\(\Lambda=\mathbb Z^5+\mathbb Z\cdot\tfrac12(1,1,1,1,1)\subset\mathbb R^5\)，\(C\) 为单位球。\(\operatorname{covol}(\Lambda)=\tfrac12\)。不在 \(\mathbb Z^5\) 中的格点每个坐标都是半奇数，长度至少 \(\tfrac{\sqrt5}2>1\)，所以 \(\lambda_1=\dots=\lambda_5=1\)，由 \(e_1,\dots,e_5\) 取到。但 \(e_1,\dots,e_5\) 只张成指数为 \(2\) 的子格 \(\mathbb Z^5\)：实现逐次极小的向量不一定构成格的基。第二定理：\(\lambda_1\cdots\lambda_5\operatorname{vol}(B_5)=\tfrac{8\pi^2}{15}\approx5.2638\)，确实落在 \(\tfrac{2^5}{5!}\cdot\tfrac12\approx0.1333\) 与 \(2^5\cdot\tfrac12=16\) 之间。

Gram 矩阵为 \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\) 的秩 \(2\) 格：最短向量是 \(\pm(e_1-e_2)\)，长度 \(\sqrt{0.2}\approx0.4472\)；与它无关的最短向量是 \(e_1\)，所以 \(\lambda_1\approx0.4472\)，\(\lambda_2=1\)，\(-\log\lambda_1\approx0.8047\)，\(-\log\lambda_2=0\)。这里 \(D_1=-\log\lambda_1\approx0.8047\)，而 \(D_2=\widehat{\deg}\,\overline E=-\tfrac12\log0.19\approx0.8304\)；命题给出 \(0.8047\le0.8304\le0.8047+0.2416\)。

## 在本问题中的作用

主线用到逐次极小的两种形式。其一，第一极小与短向量：对 \(E\) 上带一个点的 Hermite 空间，格的第一极小（截断到 \(1\)）定义了阿代尔酉群上的高度，自守形式的缓增与速降都相对于它度量；在定号空间中格是整的，非零向量的 Hermite 范数是非零代数整数，第一极小等于 \(1\)，转移定理于是给出格中 \(n\) 个线性无关的短向量，它们是 \(E^n\) 的一组基，不一定是格的基（[[dual-lattice]]、[[short-forms-span]]）。其二，Minkowski 第二定理的右边，以阿代尔的形式：对 \(\mathrm{GL}_n(\mathbb A_E)\) 的元素 \(y\) 所定义的格，格中有 \(E^n\) 的一组基，使 \(|\det y|\) 乘以各长度的 \(2f\) 次幂之积有只依赖于 \(f\)、\(n\) 与判别式的界；证明取逐次极小，再把第一定理用于一个不含非零格点的盒子。数域上的 Siegel 引理由此得到，并用于定理 B 的余项估计（[[siegel-lemma-number-fields]]、[[remaining-terms-bound]]）。

## 出处

- Cassels 1959（逐次极小、Minkowski 第二定理）；Borek 2005（逐次极小与斜率的比较）；Bost 2020。
- Lean，在提交 `72fead10` 处对照：`New.Core.minkowski_second_theorem`（只证右边，阿代尔形式，在 `Lib/Adelic/Reduction/MinkowskiTheorems.lean`），用于 `New.Filling.siegel_lemma`（在 `New/Spanning/RemainingTerms/SiegelLemma.lean`）；`New.Space.firstMinimum`、`New.Space.height`、`New.Space.one_le_firstMinimum`、`New.Space.firstMinimum_move_eq_one` 与 `New.Space.exists_short_basis`（在 `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`）。
- Liu，*The Rhythm of Primes*，§20.1，命题 20.1，第 137 页；§27.1，命题 27.3，第 195 页；附录 B，定理 B.26，第 469 页。
