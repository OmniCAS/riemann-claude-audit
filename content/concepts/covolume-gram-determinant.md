## 定义

设 \(\overline E\) 是秩为 \(n\) 的 Euclid 格（[[euclidean-lattice]]），\(e_1,\dots,e_n\) 是一组基，\(G\) 是 Gram 矩阵。\(\overline E\) 的**协体积**（covolume）是
\[
\operatorname{covol}(\overline E)=\det(G)^{1/2}=\|e_1\wedge\dots\wedge e_n\|.
\]
换基时 \(G\) 变成 \(P^{\mathsf T}GP\)，\(\det P=\pm1\)，所以协体积与基无关；它是 \(E_{\mathbb R}/E\) 的体积，也就是基本平行体的体积。\(\overline E\) 的 **Arakelov 次数**与**斜率**是
\[
\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E),\qquad\widehat\mu(\overline E)=\frac{\widehat{\deg}\,\overline E}{n},
\]
约定零格的次数为 \(0\)。短向量多的格协体积小、次数大。一般数域上的次数见[[arakelov-degree]]，最大斜率见[[bost-slope-inequality]]，最小斜率见[[dual-lattice]]。

子格 \(F\subset E\) 称为**饱和的**（saturated），如果 \(F=E\cap F_{\mathbb R}\)，等价地，\(E/F\) 无挠（从而是自由模）。任一子格 \(F\) 的**饱和化** \(F^{\mathrm{sat}}=E\cap F_{\mathbb R}\) 是包含 \(F\) 的饱和子格，\([F^{\mathrm{sat}}:F]\) 有限。设 \(F\) 饱和，\(\pi\) 是 \(E_{\mathbb R}\) 到 \(F_{\mathbb R}^{\perp}\) 的正交投影。\(\pi\) 在 \(E\) 上的核是 \(E\cap F_{\mathbb R}=F\)，所以 \(\pi(E)\cong E/F\)。配以范数
\[
\|x+F\|=\min_{y\in F_{\mathbb R}}\|x+y\|=\|\pi(x)\|,
\]
\(E/F\) 成为一个 Euclid 格，称为**商格**，记作 \(\overline{E/F}\)。

定理。(a)（指数公式）若 \(F\subset E\) 秩相同，则 \(\operatorname{covol}(\overline F)=[E:F]\,\operatorname{covol}(\overline E)\)。

(b)（乘法性）若 \(F\) 饱和，则 \(\operatorname{covol}(\overline E)=\operatorname{covol}(\overline F)\operatorname{covol}(\overline{E/F})\)，即
\[
\widehat{\deg}\,\overline E=\widehat{\deg}\,\overline F+\widehat{\deg}\,\overline{E/F}.
\]
对一般的子格，\(\operatorname{covol}(\overline F)\operatorname{covol}(\overline{E/F^{\mathrm{sat}}})=[F^{\mathrm{sat}}:F]\operatorname{covol}(\overline E)\)。

(c)（Hadamard 不等式）对任一组基，\(\operatorname{covol}(\overline E)\le\prod_i\|e_i\|\)，等号当且仅当基两两正交。

## 证明

(a)：\(F\) 的基是 \(eP\)，\(P\) 是行列式非零的整数矩阵，\(|\det P|=[E:F]\)（由 [[smith-normal-form]]，\(E/F\) 的阶是初等因子之积）；\(F\) 的 Gram 矩阵是 \(P^{\mathsf T}GP\)。

(b)：\(E/F\) 自由，所以 \(F\) 的基 \(e_1,\dots,e_k\) 可以扩充为 \(E\) 的基 \(e_1,\dots,e_n\)。令 \(\bar e_j=\pi(e_j)\)（\(j>k\)），它们是 \(\pi(E)\) 的一组基，且线性无关，所以 \(\pi(E)\) 离散。\(e_j-\bar e_j\in F_{\mathbb R}\)，所以
\[
e_1\wedge\dots\wedge e_n=e_1\wedge\dots\wedge e_k\wedge\bar e_{k+1}\wedge\dots\wedge\bar e_n .
\]
\(\bar e_j\) 与 \(F_{\mathbb R}\) 正交，右边的 Gram 矩阵是分块对角的，行列式是两块之积。一般情形由 (a) 应用于 \(F\subset F^{\mathrm{sat}}\) 得到。

(c)：Gram–Schmidt 正交化给出 \(\operatorname{covol}(\overline E)=\prod_j\|e_j^*\|\)，其中 \(e_j^*\) 是 \(e_j\) 到 \(e_1,\dots,e_{j-1}\) 张成空间的正交补上的投影，\(\|e_j^*\|\le\|e_j\|\)。这也是 (b) 对 \(F=\mathbb Ze_1\oplus\dots\oplus\mathbb Ze_k\) 的逐次应用。∎

## 例子

六角格 \(A_2=\mathbb Z[\omega]\)，\(\det G=1-\tfrac14=\tfrac34\)，\(\operatorname{covol}=\tfrac{\sqrt3}2\approx0.8660\)。子格 \(F=\mathbb Z\cdot1\) 是饱和的；\(\omega=-\tfrac12+\tfrac{\sqrt3}2i\) 在 \(i\mathbb R\) 上的投影长 \(\tfrac{\sqrt3}2\)，所以 \(\operatorname{covol}(\overline{E/F})=\tfrac{\sqrt3}2\)，\(1\cdot\tfrac{\sqrt3}2\) 正是 \(\operatorname{covol}(A_2)\)。子格 \(2\mathbb Z\cdot1\) 不饱和，它的协体积是 \(2=[\mathbb Z\cdot1:2\mathbb Z\cdot1]\cdot1\)。Hadamard 不等式给出 \(\tfrac{\sqrt3}2<1\cdot1\)。

整系数一次多项式在 \(L^2(0,1)\) 中的格：Gram 矩阵 \(H_2\) 的行列式是 \(\tfrac13-\tfrac14=\tfrac1{12}\)，\(\operatorname{covol}=\tfrac1{2\sqrt3}\approx0.2887\)，\(\widehat{\deg}=\log(2\sqrt3)\approx1.2425\)。常数构成饱和子格 \(F=\mathbb Z\cdot1\)，协体积 \(1\)；商格由 \(x\) 在常数的正交补上的投影 \(x-\tfrac12\) 生成，\(\|x-\tfrac12\|^2=\int_0^1(x-\tfrac12)^2dx=\tfrac1{12}\)。于是 \(\widehat{\deg}\,\overline E=0+\log(2\sqrt3)\)，与 (b) 一致。

指数公式：\(\mathbb Z^2\) 中由 \((4,2)\) 与 \((6,8)\) 张成的子格，协体积 \(|4\cdot8-6\cdot2|=20\)，指数也是 \(20\)。

## 在本问题中的作用

Gram 行列式是主不等式的中心量。如 [[gram-determinant-squeeze]] 中那样（[[twist-for-each-prime]] 也是如此），一族向量“协体积至多为 \(c\)”是说它在每个共轭处的 Gram 行列式至多为 \(e^c\)：\(c\) 是本页协体积平方的对数的上界，不等于它。上界来自 (c) 的 Hadamard 不等式（[[hadamard-inequality]]）；下界来自整性与乘积公式。指数公式 (a) 在那里的形式是指标：“指标至多为 \(\delta\)”是说 \(\delta\) 是 \(\sum_\ell\delta_\ell\log\ell\) 的上界，其中在 \(\ell\) 之上的每个素理想处有一个把这一族变成整向量的矩阵，它的行列式的绝对值至少为 \(\ell^{-\delta_\ell}\)；\(\delta\) 同样不等于所界的量。Gram 行列式在这样的变换下乘上这个行列式与它的共轭（[[colength]]）。乘法性 (b) 的不等式形式（Fischer 不等式）给出补全一族向量的代价：协体积至多为 \(c\) 的一族补上 \(n'\) 个长度平方至多为 \(e^{b}\) 的向量，协体积至多为 \(c+n'b\)。在定理 B 的证明中，(a) 的阿代尔形式计算由有限阿代尔矩阵切出的格的协体积，而 (b) 与对偶合起来给出格与它的正交补之间的 Jacobi 恒等式（[[proof-of-theorem-b]]、[[dual-lattice]]）。

## 出处

- Cassels 1959（协体积、指数、Hadamard 不等式）；Bost 2020（Euclid 格的次数、饱和子格与商格）。
- Mathlib：`ZLattice.covolume`。
- Lean，在提交 `72fead10` 处对照：`New.formGram`、`New.det_gram_comp` 与 `New.norm_det_formGram_le`（在 `Lib/General/LinearAlgebra/GramDeterminant.lean`）；`New.TwistedLattice.CovolumeLe`、`New.TwistedLattice.IndexLe` 与 `New.TwistedLattice.CovolumeLe.sumElim`（在 `New/Reduction/Lattices/TwistedLattice.lean`；`CovolumeLe y c` 说 Gram 行列式的绝对值至多为 \(e^c\)）；`New.genIndex_det_conj_of_isIntMatrix`、`New.exists_fundamental_domain_classLattice`（用于 `New/Spanning/Unfolding/CutoffIntegral.lean`）、`New.genIndex_det_orthogonal_mul_submoduleIndex_sq` 与 `New.Filling.jacobi_perp_discriminant`，在 `Lib/General/NumberTheory/LatticeCovolumes.lean`。
- Liu，*The Rhythm of Primes*，§7.3，定义 7.8 与引理 7.10–7.12，第 26–27 页；§27.1，引理 27.1 与命题 27.3，第 194–195 页。
