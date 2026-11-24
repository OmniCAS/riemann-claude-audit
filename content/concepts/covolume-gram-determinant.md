## 定义

设 \(\overline E\) 是秩为 \(n\) 的 Euclid 格（[[euclidean-lattice]]），\(e_1,\dots,e_n\) 是一组基，\(G\) 是 Gram 矩阵。\(\overline E\) 的**协体积**（covolume）是
\[
\operatorname{covol}(\overline E)=\det(G)^{1/2}=\|e_1\wedge\dots\wedge e_n\|.
\]
换基时 \(G\) 变成 \(P^{\mathsf T}GP\)，\(\det P=\pm1\)，所以协体积与基无关；它是 \(E_{\mathbb R}/E\) 的体积，也就是基本平行体的体积。\(\overline E\) 的 **Arakelov 次数**与**斜率**是
\[
\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E),\qquad\widehat\mu(\overline E)=\frac{\widehat{\deg}\,\overline E}{n},
\]
约定零格的次数为 \(0\)。短向量多的格协体积小、次数大。一般数域上的次数见[[arakelov-degree]]，最大与最小斜率见[[arakelov-slope]]。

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

\(\widehat{\deg}=-\log\operatorname{covol}\) 是这条路线比较“大小”时的基本量（[[normalised-slopes]]）。(b) 中次数沿饱和滤链的可加性是斜率不等式的滤链形式与 Harder–Narasimhan 理论的基本步骤（[[bost-slope-inequality]]、[[harder-narasimhan-filtration]]）；最小斜率也是用饱和子格的商格定义的（[[arakelov-slope]]）。(a) 是“在有限位处修改格时次数怎样变化”的 \(\mathbb Z\) 上的形式：放大到指数为 \(N\) 的超格，次数增加 \(\log N\)（[[arakelov-degree]]、[[slope-modification-finite-places]]）。对数域上的格，路线的规范化斜率是 \(\mu=2\operatorname{slope}_\rho-\log2+\log|d_K|/n_K\)，其中 \(\operatorname{slope}_\rho\) 是实现 \(\rho\) 的斜率，用的正是这里以平方根定义的协体积；系数 \(2\) 表示它用范数的平方度量大小，所以路线的斜率恰为 Bost 斜率的两倍（[[normalised-slopes]]、[[arakelov-degree]]）。

## 出处

- Cassels 1959（协体积、指数、Hadamard 不等式）；Bost 2020（Euclid 格的次数、饱和子格与商格）。
- paper-adriazola-route §3.2（协体积、次数与次数的可加性）。
- alpoge-lean-archive：`src/Formalism/LatticeSlopes/Statement.lean`（`covol`、`deg`、`slope`、`IsSaturated`、`quot`、`DegQuot`、`CovolEqGram`）。
- Mathlib：`ZLattice.covolume`。
