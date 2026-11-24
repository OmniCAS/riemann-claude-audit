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

命题（逐次极小与斜率）。设 \(\mu_1\ge\dots\ge\mu_n\) 是 \(\overline E\) 的 Harder–Narasimhan 斜率（按秩计重数，[[harder-narasimhan-filtration]]）。则对每个 \(k\)，
\[
\mu_1+\dots+\mu_k\;\ge\;-\log\lambda_1-\dots-\log\lambda_k .
\]
反方向的不等式在差一个只依赖于 \(n\) 的常数时成立：在 Harder–Narasimhan 多边形的每个顶点 \(k\) 处，左边至多是右边加上 \(\log\bigl(2^k/\operatorname{vol}(B_k)\bigr)\)；这个常数在 \(k=1\) 时为 \(0\)，在 \(k=2\) 时为 \(\log(4/\pi)\approx0.2416\)。

## 证明

第二定理的左边：\(v_i/\lambda_i\in C\)，由凸性与对称性，以 \(\pm v_i/\lambda_i\) 为顶点的交叉多面体含于 \(C\)。它的体积是 \(\frac{2^n}{n!}|\det(v_1,\dots,v_n)|/(\lambda_1\cdots\lambda_n)\)，而 \(v_i\) 张成 \(\Lambda\) 的有限指数子格，\(|\det(v_1,\dots,v_n)|\ge\operatorname{covol}(\Lambda)\)。右边的证明较长，见出处所列的教材。

命题：令 \(F\) 为 \(v_1,\dots,v_k\) 张成的子格（不必饱和）。由 Hadamard 不等式（[[covolume-gram-determinant]]），\(\operatorname{covol}(\overline F)\le\prod_{i\le k}\|v_i\|=\prod_{i\le k}\lambda_i\)，即 \(\widehat{\deg}\,\overline F\ge-\sum_{i\le k}\log\lambda_i\)；而秩为 \(k\) 的子格的次数不超过 Harder–Narasimhan 多边形在 \(k\) 处的值 \(\mu_1+\dots+\mu_k\)。反方向：在顶点 \(k\) 处，多边形的值是某个秩为 \(k\) 的子格 \(F\) 的次数。对 \(F\)（在 \(F_{\mathbb R}\) 中取单位球 \(B_k\)）用第二定理的右边，并注意 \(\lambda_i(\overline F)\ge\lambda_i(\overline E)\)：\(\operatorname{covol}(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline E)\)，取 \(-\log\) 即得。∎

## 例子

\(\Lambda=\mathbb Z^5+\mathbb Z\cdot\tfrac12(1,1,1,1,1)\subset\mathbb R^5\)，\(C\) 为单位球。\(\operatorname{covol}(\Lambda)=\tfrac12\)。不在 \(\mathbb Z^5\) 中的格点每个坐标都是半奇数，长度至少 \(\tfrac{\sqrt5}2>1\)，所以 \(\lambda_1=\dots=\lambda_5=1\)，由 \(e_1,\dots,e_5\) 取到。但 \(e_1,\dots,e_5\) 只张成指数为 \(2\) 的子格 \(\mathbb Z^5\)：实现逐次极小的向量不一定构成格的基。第二定理：\(\lambda_1\cdots\lambda_5\operatorname{vol}(B_5)=\tfrac{8\pi^2}{15}\approx5.2638\)，确实落在 \(\tfrac{2^5}{5!}\cdot\tfrac12\approx0.1333\) 与 \(2^5\cdot\tfrac12=16\) 之间。

Gram 矩阵为 \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\) 的秩 \(2\) 格：最短向量是 \(\pm(e_1-e_2)\)，长度 \(\sqrt{0.2}\approx0.4472\)；与它无关的最短向量是 \(e_1\)，所以 \(\lambda_1\approx0.4472\)，\(\lambda_2=1\)，\(-\log\lambda_1\approx0.8047\)，\(-\log\lambda_2=0\)。它的 Harder–Narasimhan 斜率是 \(0.8047\) 与 \(0.0256\)（见[[harder-narasimhan-filtration]]的例子）：\(\mu_1=-\log\lambda_1\)，\(\mu_1+\mu_2\approx0.8304\ge0.8047\)，与命题一致。

## 在本问题中的作用

逐次极小是 Harder–Narasimhan 斜率的经典对应物：斜率由次数（协体积）定义，逐次极小由短向量定义，命题说二者只差一个只依赖于秩的量。阿基米德侧需要的是短向量本身。例如，路线为了界住标准 Hermite 格的亏格的质量，用逐次极小与对偶格的转移定理（[[dual-lattice]]）在每个自对偶 Hermite 格中找 \(n\) 个线性无关的短向量（它们构成 \(V\) 的 \(E\) 基，但不一定是格的基）：在数域 \(E\) 上，它们两两的 Hermite 内积在各个嵌入下的值不超过 \(2[E:\mathbb Q]\,n^2\,\mathrm{rd}_E^{\,2}\)（[[siegel-mass-formula]]、[[hermitian-lattices]]）。路线的格库里证明了第二定理的右边。在超越论中，同样的角色由 Siegel 引理扮演（[[bost-method-transcendence]]）。

## 出处

- Cassels 1959（逐次极小、Minkowski 第二定理）；Borek 2005（逐次极小与斜率的比较）；Bost 2020。
- alpoge-lean-archive：`src/Formalism/SuccessiveMinima/StatementMink.lean`（`succMin`、`MinkowskiIIUpper`、`MinkowskiIILower`）、`src/Formalism/SuccessiveMinima/MinkowskiIIUpper.lean`（`minkowskiIIUpper`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsBoundedBasis.lean`（`exists_bounded_basis`、`mass_le`）。
