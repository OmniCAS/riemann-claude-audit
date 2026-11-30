## 定义

设 \(E/F\) 是 CM 扩张，\(c\) 是复共轭（[[cm-fields]]），\(V\) 是 \(n\) 维 \(E\) 向量空间，\(h\colon V\times V\to E\) 是非退化的 Hermite 型：对第一个变量 \(E\) 线性，且 \(h(y,x)=c(h(x,y))\)（[[hermitian-spaces]]）。\(V\) 中的 **Hermite 格**（Hermitian lattice）是张成 \(V\) 的有限生成 \(\mathcal O_E\) 子模 \(L\)。它的**对偶**是
\[
L^\sharp=\{x\in V:\ h(x,L)\subset\mathcal O_E\}.
\]
\(L\) 称为**整的**，如果 \(h(L,L)\subset\mathcal O_E\)，即 \(L\subset L^\sharp\)；称为**幺模的**（unimodular）或自对偶的，如果 \(L=L^\sharp\)。这些条件都是局部的：在每个素理想 \(\mathfrak p\) 处把 \(L\) 换成它的局部化，定义照搬，\(L\) 幺模当且仅当它在每个 \(\mathfrak p\) 处幺模。在每个 \(\mathfrak p\) 处都局部等距的格构成一个**亏格**（[[genus-and-class]]）。若改用迹形式 \(\operatorname{Tr}_{E/\mathbb Q}h\)，对偶变成 \(\mathfrak D_E^{-1}L^\sharp\)，多出逆差分（[[discriminant-different]]）。

设 \(h\) 全正定，即对每个嵌入 \(\sigma\colon E\to\mathbb C\) 与 \(x\neq0\)，\(\sigma(h(x,x))>0\)。则在 \(V\otimes_{E,\sigma}\mathbb C\) 上 \(h_\sigma(x\otimes a,y\otimes b)=a\bar b\,\sigma(h(x,y))\) 是正定 Hermite 型，\(\|x\|_\sigma^2=\sigma(h(x,x))\)。于是 \(\overline L=(L,(\|\cdot\|_\sigma)_\sigma)\) 是 \(\mathcal O_E\) 上的 Hermite 向量丛，有 Arakelov 次数与斜率（[[arakelov-degree]]、[[bost-slope-inequality]]）。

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
它在 \(L\) 中的指数是 \(2\)，以 \((1,1)\)、\((0,1+i)\) 为基，Gram 矩阵是 \(H=\begin{pmatrix}2&1-i\\1+i&2\end{pmatrix}\)，\(\det H=4-2=2\)，\(N_{E/\mathbb Q}(2)=4\)。所以 \([L'^\sharp:L']=4\)，\(\widehat{\deg}\,\overline{L'}=-\log2\)，规范化斜率 \(\widehat\mu(\overline{L'})=-\tfrac{\log2}{2\cdot2}\approx-0.1733\)。事实上 \(h(L',L')\subset(1+i)\)，\(L'^\sharp=(1+i)^{-1}L'\)。把 \(\mathbb C^2\) 看作 \(\mathbb R^4\)，\(L\) 变成 \(\mathbb Z^4\)，而 \(a\equiv b\pmod{1+i}\) 当且仅当四个实坐标之和为偶数：\(L'\) 就是 \(D_4\) 格，有 \(24\) 个长度为 \(\sqrt2\) 的最短向量，协体积为 \(2\)，作为 Euclid 格的斜率是 \(-\tfrac14\log2\)，与上面的 \(\widehat\mu\) 相同。两者相同并不是一般的现象。设 \(M\) 是 \(E\) 上秩为 \(r\) 的 Hermite 格，\(n_E=[E:\mathbb Q]\)。由 [[arakelov-degree]] 的 (e)，限制标量 \(\pi_*\overline M\) 的次数是 \(\widehat{\deg}\,\overline M-\tfrac r2\log|d_E|\)。\(\pi_*\overline M\) 的范数平方是 \(\sum_\sigma\|x\|_\sigma^2\)，每个复位计两次，所以每个复位只取一次的实现是 \(\pi_*\overline M\) 乘以 \(1/\sqrt2\)：这个秩为 \(rn_E\) 的 Euclid 格的协体积乘以 \(2^{-rn_E/2}\)，次数增加 \(\tfrac{rn_E}2\log2\)。除以 \(rn_E\)，它的斜率是 \(\widehat\mu(\overline M)-\frac{\log|d_E|}{2n_E}+\tfrac12\log2\)。对 \(E=\mathbb Q(i)\)，\(|d_E|=4=2^{n_E}\)，后两项抵消。\(L'\) 是整的，与 (b) 一致：它的秩 \(1\) 子模 \(\mathbb Z[i]x\) 满足 \(h(x,x)\in2\mathbb Z\)，次数至多 \(-\tfrac12\log4=-\log2\)，斜率至多 \(-\tfrac12\log2\)，小于 \(\widehat\mu(\overline{L'})\)，所以 \(\overline{L'}\) 半稳定。

## 在本问题中的作用

主线中的 Hermite 空间都在 \(E/E^+\) 上。每个空间由一个 Hermite 矩阵 \(J\) 与一个“点” \(x\in\mathrm{GL}_n(\mathbb A_E)\) 给出，在有限位处 \(x^{\mathsf H}Jx=1\)；所以格 \(E^n\cap x_f\hat{\mathcal O}_E^n\) 在每个有限位与标准格 \(\mathcal O_E^n\)（Hermite 型为 \(\sum_iz_i\bar w_i\)）局部等距，是幺模的，属于标准格的亏格。\(X_j\)、\(Y_j\)、\(W_j\)、\(V_j\) 都是这样的空间；\(Y_0\) 是 \(X_0\) 加上 \(\varrho\) 个双曲平面与一条范数为 \(-N\) 的直线，它的格在有限位仍是幺模的（[[spaces-x-y-w-v]]）。代数模形式是这个亏格中有限多个格类上的函数（[[algebraic-modular-forms]]、[[genus-and-class]]）。命题 (b) 的形式出现两次：定号空间中整格的非零向量的 Hermite 范数是全正的非零代数整数，所以第一极小为 \(1\)，由此得到格中 \(n\) 个线性无关的短向量，它们是 \(E^n\) 的一组基，不一定是格的基（[[successive-minima]]、[[short-forms-span]]）；定理 B 的余项估计中，一个类的格的向量组构成的 Euclid 格内积为整数，协体积至少为 \(1\)（[[euclidean-lattice]]）。[[gram-determinant-squeeze]] 中定理 1 (b) 的证明，在指标为 \(0\)、Gram 矩阵为有理矩阵时，就是 (b) 的论证：整 Hermite 格的子模的次数不为正（[[arakelov-degree]]）。

## 出处

- Shimura 1964；Jacobowitz 1962（Hermite 格、对偶、幺模格与局部分类）；Conway–Sloane 1999（\(D_4\) 格）；Bost 1996（Hermite 向量丛的次数）。
- Lean，在提交 `72fead10` 处对照：`New.Space`、`New.Space.baseLattice` 与 `New.stdLevel`（带一个点的 Hermite 空间、它的格，以及标准格的稳定子，在 `Lib/Adelic/Unitary/Defs.lean`）；`New.Space.isIntegral_form`、`New.Space.one_le_firstMinimum`（在 `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`）；`New.Data.spaceY`、`New.Data.spaceY_gram_eq` 与 `New.Data.spaceW`（在 `New/UpperBound/Objects/Rows.lean`，有限位处格的幺模性在 `New.Data.spaceY` 的构造中证明）；`New.StdClasses`（层 \(K\) 下的类 \(\Gamma\backslash G_f/K\)，\(K\) 取 `New.stdLevel` 时就是标准格的亏格中的类，在 `Lib/Adelic/AutomorphicForms/PAdicGauge.lean`）；`New.Filling.columnLattice`（在 `New/Spanning/RemainingTerms/ColumnLattice.lean`）。
- Liu，*The Rhythm of Primes*，§15.5，定义 15.7，第 86 页；§20.1，命题 20.1，第 137 页；§27.2，引理 27.7，第 198 页。
