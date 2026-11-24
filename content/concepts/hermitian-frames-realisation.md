## 定义

这条路线中的格都是数域 \(K\) 的整数环上的模，带着每个无穷位上的 Hermite 度量。路线用矩阵记录这些度量，称为框架；再把格放进一个 Euclid 空间，称为实现。之后的斜率、高度与斜率不等式都通过实现来计算（[[normalised-slopes]]）。

设 \(K\) 是 \(n_K\) 次数域，\(P\) 是它的无穷位的集合，对每个 \(v\in P\) 取定一个嵌入 \(\sigma_v\colon K\to\mathbb C\)（复位的两个共轭嵌入中取一个）。路线所用的 \(K\) 都是全复的，例如 CM 域（[[cm-fields]]），所以每个 \(v\) 都是复位，\(n_K=2|P|\)。设 \(V\) 是 \(n\) 维 \(K\) 向量空间，取定基 \(b_1,\dots,b_n\)；对 \(x=\sum_ix_ib_i\) 记 \(\operatorname{vec}_v(x)=\bigl(\sigma_v(x_1),\dots,\sigma_v(x_n)\bigr)\in\mathbb C^n\)。

定义 1。\(V\)（相对于基 \(b\)）的一个**框架**（frame）是一族可逆复矩阵 \(X=(X_v)_{v\in P}\)，\(X_v\in\mathrm{GL}_n(\mathbb C)\)。它在 \(v\) 处定义范数
\[
\|x\|_v=\bigl|X_v^{-1}\operatorname{vec}_v(x)\bigr|,
\]
右边是 \(\mathbb C^n\) 的标准 Hermite 范数。

\(V\otimes_{\sigma_v}\mathbb C\cong\mathbb C^n\) 上的每个 Hermite 内积都是这样得到的：\(\langle u,w\rangle=u^*(X_vX_v^*)^{-1}w\)，\(X_v\) 的列是这个内积的一组正交归一基，\(X_v\) 在右乘酉矩阵之下唯一确定。

定义 2。设 \(h\) 是 \(V\) 上的 Hermite 型（相对于 \(K\) 的复共轭），\(G_v=\bigl(\sigma_v(h(b_i,b_j))\bigr)_{i,j}\)。若 \(X_v^*G_vX_v=\operatorname{diag}(\varepsilon_1,\dots,\varepsilon_n)\)，\(\varepsilon_i=\pm1\)，就说 \(X_v\) 是 \(h\) 在 \(v\) 处的框架。\(h\) 在 \(v\) 处正定时 \(\varepsilon_i=1\)，\(\|x\|_v^2=\sigma_v(h(x,x))\)；一般情形下 \(\|\cdot\|_v\) 是 \(h\) 的优化范数（majorant）：\(|\sigma_v(h(x,x))|\le\|x\|_v^2\)。

定义 3。框架 \(X\) 的**实现**（realisation）是加法同态
\[
\rho_X\colon V\to\bigoplus_{v\in P}\mathbb C^n\cong\mathbb R^{2n|P|},\qquad x\mapsto\bigl(X_v^{-1}\operatorname{vec}_v(x)\bigr)_{v\in P},
\]
取实部与虚部作为坐标。于是 \(\|\rho_X(x)\|^2=\sum_{v\in P}\|x\|_v^2\)，每个复位只算一次。

命题 1。设 \(K\) 全复，\(L\subset V\) 是有限生成的 \(\mathcal O_K\) 子模，它张成的 \(K\) 子空间维数为 \(r\)。则 \(\rho_X(L)\) 是 \(\mathbb R^{2n|P|}\) 中秩为 \(n_Kr\) 的离散子群，即一个 Euclid 格（[[euclidean-lattice]]）。把每个 \(X_v\) 换成 \(c_vX_v\)（\(c_v>0\)），\(v\) 处的范数除以 \(c_v\)，协体积乘以 \(\prod_vc_v^{-2r}\)。

证明梗概。取 \(L\) 所张子空间的一组基 \(e_1,\dots,e_r\subset L\)，则 \(\sum\mathcal O_Ke_i\subset L\subset\frac1D\sum\mathcal O_Ke_i\)（\(D\) 为某个正整数）。由 Minkowski 的定理，\(\mathcal O_K\to\mathbb C^{P}\)，\(\alpha\mapsto(\sigma_v(\alpha))_v\) 的像是 \(\mathbb R^{n_K}\) 中的满秩格，所以 \(\sum\mathcal O_Ke_i\) 的像是 \(r\) 个这样的格经可逆实线性映射拼成的满秩格，\(L\) 的像夹在它与它的 \(\frac1D\) 倍之间。缩放时，每个 \(v\) 处有 \(2r\) 个实方向被乘以 \(c_v^{-1}\)。

## 例子

\(K=\mathbb Q(i)\)，\(V=K\)，\(b_1=1\)，\(X=(1)\)：\(\rho_X(\mathbb Z[i])=\mathbb Z^2\subset\mathbb R^2\)，协体积 1。把框架换成 \((c)\)，协体积变成 \(c^{-2}\)。

\(K=\mathbb Q(\sqrt{-5})\)，\(\mathcal O_K=\mathbb Z[\sqrt{-5}]\)：\(\rho(\mathcal O_K)\) 的基是 \((1,0)\)、\((0,\sqrt5)\)，协体积 \(\sqrt5=2^{-1}\sqrt{|d_K|}\)，\(d_K=-20\)。一般地，标准框架下 \(\rho(\mathcal O_K)\) 的协体积是 \(2^{-|P|}\sqrt{|d_K|}\)。素理想 \(\mathfrak p=(2,1+\sqrt{-5})\) 的像以 \((2,0)\)、\((1,\sqrt5)\) 为基，协体积 \(2\sqrt5=N\mathfrak p\cdot\sqrt5\)。

\(K=\mathbb Q(i)\)，\(V=K^2\)，\(h\) 的 Gram 矩阵 \(G=\begin{pmatrix}2&1\\1&1\end{pmatrix}\)。Cholesky 分解 \(G=R^*R\)，\(R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&1/\sqrt2\end{pmatrix}\)，取 \(X=R^{-1}=\begin{pmatrix}1/\sqrt2&-1/\sqrt2\\0&\sqrt2\end{pmatrix}\)，则 \(X^*GX=I\)，\(\|x\|^2=2|x_1|^2+2\operatorname{Re}(\bar x_1x_2)+|x_2|^2\)。若改取 \(h=\operatorname{diag}(1,-1)\)，\(X=I\) 是框架，\(\varepsilon=(1,-1)\)，\(\|x\|^2=|x_1|^2+|x_2|^2\) 是不定型 \(|x_1|^2-|x_2|^2\) 的优化范数。

## 在本问题中的作用

框架是 Hermite 向量丛（[[hermitian-vector-bundles]]）的度量在选定基下的矩阵形式；把度量写成矩阵，是为了让格、映射与它们的范数都成为可以逐位计算的对象。在[链的记账](#/book/part-chain)中，每个词 \(u\) 的格 \(N_u\)、目标格 \(R^\vee\) 与周期配对 \(B_u\colon N_u\to R^\vee\) 都带着这样的框架，路线的斜率与高度由实现给出（[[normalised-slopes]]），斜率不等式也在实现上证明，再对每个位分别缩放框架，得到各位平均的形式（[[bost-type-slope-inequality]]）。[整结构与记录](#/book/w-records)一章在每个尺度上构造这些格与框架。

## 出处

- Neukirch 1999（Minkowski 理论，\(\mathcal O_K\) 的协体积）；bost-1996（数域上的 Hermite 向量丛）。
- alpoge-lean-archive：`src/Formalism/HermitianLattices/StatementMaj.lean`（`IsFrame`、`fcoord`、`normAt`、`majAt`、`realize`）；`src/Formalism/HarderNarasimhan/StatementPl.lean`（`PlLat`、`RescaleCovol`、`HtGram`）。
