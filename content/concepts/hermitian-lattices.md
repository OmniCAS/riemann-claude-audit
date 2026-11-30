## 定义

设 \(E/F\) 是 CM 扩张，\(c\) 是复共轭（[[cm-fields]]），\(V\) 是 \(n\) 维 \(E\) 向量空间，\(h\colon V\times V\to E\) 是非退化的 Hermite 型：对第一个变量 \(E\) 线性，且 \(h(y,x)=c(h(x,y))\)（[[hermitian-spaces]]）。\(V\) 中的 **Hermite 格**（Hermitian lattice）是张成 \(V\) 的有限生成 \(\mathcal O_E\) 子模 \(L\)。它的**对偶**是
\[
L^\sharp=\{x\in V:\ h(x,L)\subset\mathcal O_E\}.
\]
\(L\) 称为**整的**，如果 \(h(L,L)\subset\mathcal O_E\)，即 \(L\subset L^\sharp\)；称为**幺模的**（unimodular）或自对偶的，如果 \(L=L^\sharp\)。这些条件都是局部的：在每个素理想 \(\mathfrak p\) 处把 \(L\) 换成它的局部化，定义照搬，\(L\) 幺模当且仅当它在每个 \(\mathfrak p\) 处幺模。在每个 \(\mathfrak p\) 处都局部等距的格构成一个**亏格**（[[genus-and-class]]）。若改用迹形式 \(\operatorname{Tr}_{E/\mathbb Q}h\)，对偶变成 \(\mathfrak D_E^{-1}L^\sharp\)，多出逆差分（[[discriminant-different]]）。

设 \(h\) 全正定，即对每个嵌入 \(\sigma\colon E\to\mathbb C\) 与 \(x\neq0\)，\(\sigma(h(x,x))>0\)。则在 \(V\otimes_{E,\sigma}\mathbb C\) 上 \(h_\sigma(x\otimes a,y\otimes b)=a\bar b\,\sigma(h(x,y))\) 是正定 Hermite 型，\(\|x\|_\sigma^2=\sigma(h(x,x))\)。于是 \(\overline L=(L,(\|\cdot\|_\sigma)_\sigma)\) 是 \(\mathcal O_E\) 上的 Hermite 向量丛（[[hermitian-vector-bundles]]），有 Arakelov 次数与斜率（[[arakelov-degree]]、[[bost-slope-inequality]]）。

命题。设 \(h\) 全正定，\(L\) 是秩为 \(n\) 的 Hermite 格。

(a) \(\widehat{\deg}\,\overline L=-\tfrac12\log[L^\sharp:L]\)，其中 \([L^\sharp:L]=\#\bigl(L^\sharp/(L\cap L^\sharp)\bigr)/\#\bigl(L/(L\cap L^\sharp)\bigr)\) 是广义指数。若 \(L\) 有基 \(e_1,\dots,e_n\)，Gram 矩阵为 \(H=(h(e_i,e_j))\)，则 \([L^\sharp:L]=|N_{E/\mathbb Q}(\det H)|\)。

(b) 若 \(L\) 是整的，则它的每个非零 \(\mathcal O_E\) 子模的次数都 \(\le0\)，所以 \(\widehat\mu_{\max}(\overline L)\le0\)。

(c) 若 \(L\) 幺模，则 \(\widehat{\deg}\,\overline L=0\)，并且 \(\overline L\) 是斜率为 \(0\) 的半稳定 Hermite 向量丛。

## 证明

(a)：先设 \(L\) 自由。由定义 \(\widehat{\deg}\,\overline L=-\sum_\sigma\log\|e_1\wedge\dots\wedge e_n\|_\sigma=-\tfrac12\sum_\sigma\log\det\sigma(H)=-\tfrac12\log|N_{E/\mathbb Q}(\det H)|\)。\(L^\sharp\) 以 \(e_i\) 关于 \(h\) 的对偶基为基，从 \(L^\sharp\) 到 \(L\) 的坐标变换矩阵是 \(H\) 的转置或其共轭，所以 \([L^\sharp:L]=|N_{E/\mathbb Q}(\det H)|\)。一般情形：取 \(L\) 中的 \(E\) 基 \(s_i\)，令 \(S=\bigoplus\mathcal O_Es_i\subset L\)。对偶反转包含关系并保持指数，\([S^\sharp:L^\sharp]=[L:S]\)，所以 \([L^\sharp:L]=[S^\sharp:S]/[L:S]^2\)。而 \(\widehat{\deg}\,\overline L=\log[L:S]-\tfrac12\log[S^\sharp:S]\)，两式一致。

(b)：设 \(M\subset L\) 是非零子模，在它张成的子空间 \(M_E\) 上 \(h\) 仍全正定，且 \(h(M,M)\subset\mathcal O_E\)，即 \(M\) 含于它在 \(M_E\) 中的对偶。由 (a)，\(\widehat{\deg}\,\overline M=-\tfrac12\log[M^\sharp:M]\le0\)。

(c)：由 (a)，\(\widehat{\deg}\,\overline L=0\)；由 (b)，\(\widehat\mu_{\max}(\overline L)\le0=\widehat\mu(\overline L)\)。∎

## 例子

\(E=\mathbb Q(i)\)，\(V=E^2\)，\(h(x,y)=x_1\bar y_1+x_2\bar y_2\)。标准格 \(L=\mathbb Z[i]^2\) 是幺模的，次数为 \(0\)。令
\[
L'=\{(a,b)\in\mathbb Z[i]^2:\ a\equiv b\pmod{1+i}\},
\]
它在 \(L\) 中的指数是 \(2\)，以 \((1,1)\)、\((0,1+i)\) 为基，Gram 矩阵是 \(H=\begin{pmatrix}2&1-i\\1+i&2\end{pmatrix}\)，\(\det H=4-2=2\)，\(N_{E/\mathbb Q}(2)=4\)。所以 \([L'^\sharp:L']=4\)，\(\widehat{\deg}\,\overline{L'}=-\log2\)，规范化斜率 \(\widehat\mu(\overline{L'})=-\tfrac{\log2}{2\cdot2}\approx-0.1733\)。事实上 \(h(L',L')\subset(1+i)\)，\(L'^\sharp=(1+i)^{-1}L'\)。把 \(\mathbb C^2\) 看作 \(\mathbb R^4\)，\(L\) 变成 \(\mathbb Z^4\)，而 \(a\equiv b\pmod{1+i}\) 当且仅当四个实坐标之和为偶数：\(L'\) 就是 \(D_4\) 格，有 \(24\) 个长度为 \(\sqrt2\) 的最短向量，协体积为 \(2\)，作为 Euclid 格的斜率是 \(-\tfrac14\log2\)，与上面的 \(\widehat\mu\) 相同。这只是因为 \(|d_{\mathbb Q(i)}|=4=2^{n_K}\)：一般地，以每个复位取一次的实现的斜率是 \(\widehat\mu-\log|d_K|/(2n_K)+\tfrac12\log2\)（[[arakelov-degree]]）。\(L'\) 是整的，与 (b) 一致：它的秩 \(1\) 子模 \(\mathbb Z[i]x\) 满足 \(h(x,x)\in2\mathbb Z\)，次数至多 \(-\tfrac12\log4=-\log2\)，斜率至多 \(-\tfrac12\log2\)，小于 \(\widehat\mu(\overline{L'})\)，所以 \(\overline{L'}\) 半稳定。按路线的规范化，它的斜率是 \(2\widehat\mu=-\tfrac12\log2\)（[[normalised-slopes]]）。

## 在本问题中的作用

定号酉群上的自守形式是一个亏格中有限多个 Hermite 格类上的函数（[[automorphic-forms-definite-unitary]]）；theta 提升的矩阵按格对 \((L,L')\) 编号，矩阵元来自格对的 theta 函数（[[iterated-theta-lifts]]、[[theta-series]]）。标准格 \(\mathcal O_E^n\)（\(h=\sum x_i\bar y_i\)）是幺模的；路线为了界住它的亏格的质量，在亏格中每个自对偶格里找 \(n\) 个线性无关的短向量（[[successive-minima]]、[[siegel-mass-formula]]）。命题 (b) 在路线中以对偶的形式出现：若 Hermite 格包含自己的对偶，则对偶是整的，其最大斜率不超过 \(0\)，这给出目标格斜率的上界。记账中所说的 Hermite 格 \(N_u\)、\(R\) 更一般：它们是自守形式空间中的 \(\mathcal O_K\) 格，度量来自 Petersson 内积，也就是 Hermite 向量丛（[[pretrace-formula]]、[[seven-inequalities]]）。

## 出处

- Shimura 1964；Jacobowitz 1962（Hermite 格、对偶、幺模格与局部分类）；Conway–Sloane 1999（\(D_4\) 格）；Bost 1996（Hermite 向量丛的次数）。
- alpoge-lean-archive：`src/Formalism/HermitianLattices/StatementLat.lean`（`dual`、`IsIntegralLat`、`IsUnimodular`、`genus`）；`src/Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/HermitianSelfDualMaxSlope.lean`（`muMaxDual_nonpos`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsBoundedBasis.lean`（`exists_bounded_basis`、`mass_le`）。
