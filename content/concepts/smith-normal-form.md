## 陈述

定理 1（Smith 标准形）。设 \(R\) 是主理想整环，\(A\) 是 \(R\) 上的 \(m\times n\) 矩阵。则有 \(P\in\mathrm{GL}_m(R)\)、\(Q\in\mathrm{GL}_n(R)\) 使
\[
PAQ=\operatorname{diag}(d_1,\dots,d_r,0,\dots,0),\qquad d_i\neq0,\quad d_1\mid d_2\mid\dots\mid d_r .
\]
\(d_i\) 称为 \(A\) 的**初等因子**（elementary divisors，也称不变因子），在相差单位的意义下唯一：\(d_1\cdots d_k\) 是 \(A\) 的全体 \(k\) 阶子式的最大公因子。

定理 2（初等因子定理）。设 \(M\) 是秩为 \(n\) 的自由 \(R\) 模，\(N\subset M\) 是子模。则有 \(M\) 的基 \(e_1,\dots,e_n\) 与 \(d_1\mid\dots\mid d_r\)，使 \(N=\bigoplus_{i\le r}d_iRe_i\)。特别地 \(M/N\cong\bigoplus_iR/d_i\oplus R^{n-r}\)；当 \(R=\mathbb Z\) 且 \(N\) 的秩为 \(n\) 时，\([M:N]=|d_1\cdots d_n|\)，它等于 \(N\) 的生成元矩阵的行列式的绝对值。

定理 3（Dedekind 整环上）。设 \(K\) 是数域，\(N\subset M\) 是 \(n\) 维 \(K\) 向量空间 \(V\) 中的两个 \(\mathcal O_K\) 格（张成 \(V\) 的有限生成 \(\mathcal O_K\) 子模，[[ring-of-integers]]）。则有 \(V\) 的基 \(x_1,\dots,x_n\)、分式理想 \(\mathfrak a_1,\dots,\mathfrak a_n\) 与整理想 \(\mathfrak d_1\mid\mathfrak d_2\mid\dots\mid\mathfrak d_n\)，使
\[
M=\bigoplus_i\mathfrak a_ix_i,\qquad N=\bigoplus_i\mathfrak d_i\mathfrak a_ix_i ,
\]
并且 \(\mathfrak d_i\) 由 \(N\subset M\) 唯一决定。在素理想 \(\mathfrak p\) 处，\(M/N\) 的**长度**是 \(\operatorname{len}_{\mathfrak p}(M/N)=\sum_iv_{\mathfrak p}(\mathfrak d_i)\)，而
\[
\#(M/N)=\prod_{\mathfrak p}N(\mathfrak p)^{\operatorname{len}_{\mathfrak p}(M/N)}=N(\mathfrak d_1\cdots\mathfrak d_n).
\]

推论（可除性）。设 \(T\colon L\to M\) 是秩相同的自由 \(\mathbb Z\) 模之间的单射，矩阵为 \(A\)。则 \(T(L)\subset p^eM\) 当且仅当 \(p^e\mid d_1\)，即 \(p^e\) 整除 \(A\) 的一切元素；而 \([M:T(L)]\) 中 \(p\) 的指数是 \(v_p(d_1\cdots d_n)=v_p(\det A)\)。

## 证明

定理 1 在 \(R=\mathbb Z\) 时：在与 \(A\) 等价（行列初等变换）的一切矩阵的非零元中取绝对值最小者 \(\delta\)，移到 \((1,1)\) 位置。\(\delta\) 整除第一行与第一列的每个元素，否则带余除法会给出更小的非零元；于是可以把第一行与第一列的其余元素消去。\(\delta\) 还整除其余每个元素 \(a_{ij}\)：否则把第 \(i\) 行加到第一行，再做带余除法，又得到更小的非零元。对剩下的 \((m-1)\times(n-1)\) 块归纳。由 Cauchy–Binet 公式，乘以可逆矩阵不改变 \(k\) 阶子式的最大公因子，而对角形的这个量是 \(d_1\cdots d_k\)，这给出唯一性。一般主理想整环上用 Bézout 等式代替带余除法。

定理 2：对 \(N\) 的生成元在某组基下的坐标矩阵用定理 1，\(Q\) 给出 \(N\) 的新生成元，\(P^{-1}\) 给出 \(M\) 的新基。定理 3 局部地就是定理 2（\(\mathcal O_K\) 在 \(\mathfrak p\) 处的局部化是主理想整环），整体的形式见出处所列的教材。推论：\(T(L)\) 由 \(A\) 的列生成，在定理 2 的基下 \(T(L)=\bigoplus d_i\mathbb Ze_i\)，它含于 \(p^eM\) 当且仅当 \(p^e\mid d_1\)。∎

## 例子

\(\mathbb Z^2\) 中由 \((4,2)\) 与 \((6,8)\) 张成的子格 \(N\)，矩阵 \(A=\begin{pmatrix}4&6\\2&8\end{pmatrix}\)。交换两行得 \(\begin{pmatrix}2&8\\4&6\end{pmatrix}\)；第二行减去第一行的 \(2\) 倍得 \(\begin{pmatrix}2&8\\0&-10\end{pmatrix}\)；第二列减去第一列的 \(4\) 倍得 \(\begin{pmatrix}2&0\\0&-10\end{pmatrix}\)；改变符号得 \(\operatorname{diag}(2,10)\)。核对：元素的最大公因子是 \(2=d_1\)，\(\det A=32-12=20=d_1d_2\)。所以 \(\mathbb Z^2/N\cong\mathbb Z/2\oplus\mathbb Z/10\)，指数为 \(20\)。\(N\subset2\mathbb Z^2\) 而 \(N\not\subset4\mathbb Z^2\)；\(5\) 整除指数，但 \(N\not\subset5\mathbb Z^2\)。指数中 \(p\) 的次数（这里 \(v_2=2\)，\(v_5=1\)）计入一切初等因子，而可除性 \(T(L)\subset p^eM\) 只看第一个。

Dedekind 情形：\(M=\mathbb Z[i]^2\)，\(N=(1+i)\mathbb Z[i]\oplus3\mathbb Z[i]\)。\((1+i)\) 与 \((3)\) 互素，由中国剩余定理 \(M/N\cong\mathbb Z[i]/(3+3i)\)，所以 \(\mathfrak d_1=(1)\)，\(\mathfrak d_2=(3+3i)\)。长度：在 \((1+i)\) 处为 \(1\)，在 \((3)\) 处为 \(1\)（\(3\) 在 \(\mathbb Z[i]\) 中惯性，\(N((3))=9\)）。于是 \(\#(M/N)=2\cdot9=18=N(3+3i)\)。

## 在本问题中的作用

在记账中，格在有限位处的修改写成 \(N_u=\prod_w\mathfrak p_w^{-k_w}\Lambda_u\)，其中 \(\Lambda_u\) 是基格中在各位 \(w\) 处余长为 \(\operatorname{len}_u(w)\) 的子格。次数公式里的 \(\log\#(M/\Lambda)=\sum_w\operatorname{len}_u(w)\log N(\mathfrak p_w)\) 就是定理 3，它给出 (A2) 中斜率的变化（[[arakelov-degree]]、[[slope-modification-finite-places]]、[[slope-modification-finite-places]]）。可除性 \(T(L)\subset p^eM\) 是关于第一个初等因子的陈述：沿链复合时，若每次提升把 \(\Lambda_{j-1}\) 映进 \(p^{e_j}\Lambda_j\)，复合就把 \(\Lambda_0\) 映进 \(p^{e_1+\dots+e_m}\Lambda_m\)，指数相加（[[iterated-theta-lifts]]）。指数为 \(p\) 的子格也是 Kneser 邻格方法的出发点（[[automorphic-forms-definite-unitary]]）。

## 出处

- Newman 1972（整数矩阵与 Smith 标准形）；Cohen 2000（Dedekind 整环上的 Hermite 与 Smith 标准形）；Neukirch 1999。
- Mathlib：`Module.Basis.SmithNormalForm`、`Submodule.smithNormalForm`。
- paper-adriazola-route §4.5，(4.14)–(4.15)（在有限位处修改的格与次数公式中的余长）。
