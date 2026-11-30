## 陈述

本页的矩阵都是复矩阵。Hermite 矩阵 \(A\in M_N(\mathbb C)\) **半正定**，记作 \(A\succeq0\)，是指对一切 \(x\in\mathbb C^N\) 有 \(x^*Ax\ge0\)；若还有 \(x\ne0\) 时 \(x^*Ax>0\)，就说它**正定**，记作 \(A\succ0\)。\(P\preceq Q\) 指 \(Q-P\succeq0\)。半正定矩阵的特征值非负，所以它的行列式是非负实数；它的主子矩阵仍是半正定的。对半正定的 \(\Gamma\in M_C(\mathbb C)\) 与 \(\mathbb C^C\) 中的一族向量 \(v=(v_1,\dots,v_n)\)，令
\[
\operatorname{Gram}_\Gamma(v)=\bigl(v_i^*\Gamma v_k\bigr)_{1\le i,k\le n}.
\]
对 \(x\in\mathbb C^n\) 与 \(w=\sum_kx_kv_k\)，有 \(x^*\operatorname{Gram}_\Gamma(v)\,x=w^*\Gamma w\ge0\)，所以 \(\operatorname{Gram}_\Gamma(v)\) 半正定。

**定理 1.** 设 \(A\succeq0\)，写成分块形式
\[
A=\begin{pmatrix}P&B\\B^*&Q\end{pmatrix}
\]
其中 \(P\) 与 \(Q\) 是方阵。

(a)（Fischer）\(\det A\le\det P\cdot\det Q\)。

(b)（Hadamard）\(\det A\le a_{11}a_{22}\cdots a_{NN}\)。

(c)（行列式的 Cauchy–Schwarz 不等式）若 \(P\)、\(B\)、\(Q\) 都是 \(n\times n\) 矩阵，则 \(|\det B|^2\le\det P\cdot\det Q\)。

**推论 2.** 设 \(\Gamma\in M_C(\mathbb C)\) 半正定，\(v_1,\dots,v_n\) 与 \(w_1,\dots,w_{n'}\) 是 \(\mathbb C^C\) 中的向量，\((v,w)\) 是把两族接起来所得的一族。

(a) 若对每个 \(i\) 有 \(v_i^*\Gamma v_i\le e^{\mu}\)，则 \(\det\operatorname{Gram}_\Gamma(v)\le e^{n\mu}\)。

(b) \(\det\operatorname{Gram}_\Gamma(v,w)\le\det\operatorname{Gram}_\Gamma(v)\cdot\det\operatorname{Gram}_\Gamma(w)\)。

(c) 若 \(n'=n\)，则 \(\bigl|\det\bigl(v_i^*\Gamma w_k\bigr)_{i,k}\bigr|^2\le\det\operatorname{Gram}_\Gamma(v)\cdot\det\operatorname{Gram}_\Gamma(w)\)。

\(\Gamma=1\) 时，\(\det\operatorname{Gram}_\Gamma(v)\) 是 \(v_1,\dots,v_n\) 张成的平行体的体积的平方，(a) 说体积不超过各边长之积。\(\Gamma\) 在外幂 \(\Lambda^n\mathbb C^C\) 上诱导的半正定 Hermite 型满足 \(\langle v_1\wedge\dots\wedge v_n,\,w_1\wedge\dots\wedge w_n\rangle=\det(v_i^*\Gamma w_k)\)，所以 (c) 就是外幂中的 Cauchy–Schwarz 不等式。

## 证明

三个不等式都从下面这个引理推出。

**引理 3**（Ostrowski–Taussky）。设 \(H\in M_N(\mathbb C)\) 半正定，\(S\in M_N(\mathbb C)\) 使 \(S+S^*-H\succeq0\)。则 \(\det H\le2^N|\det S|\)。

*证明。* 若 \(\det H=0\)，无需证明。否则 \(H\succ0\)。设 \(\lambda\) 是 \(M=2H^{-1}S\) 的特征值，\(v\ne0\) 是相应的特征向量，即 \(2S v=\lambda Hv\)。于是 \(2v^*S v=\lambda\,v^*Hv\)，其中 \(v^*Hv>0\)。取实部：
\[
\operatorname{Re}\lambda\cdot v^*Hv=v^*S v+v^*S^*v=v^*(S+S^*)v\ge v^*Hv ,
\]
所以 \(\operatorname{Re}\lambda\ge1\)，从而 \(|\lambda|\ge1\)。\(\det M\) 是 \(M\) 的特征值（计重数）之积，所以 \(2^N|\det S|/\det H=|\det M|\ge1\)。\(\blacksquare\)

**推论 4.** 若 \(0\preceq P\preceq Q\)，则 \(\det P\le\det Q\)。

*证明。* 对 \(H=2P\)、\(S=Q\) 用引理 3：\(S+S^*-H=2(Q-P)\succeq0\)，所以 \(2^N\det P\le2^N\det Q\)。\(\blacksquare\)

*定理 1 的证明。* (a) 令 \(H=2A\)，
\[
S=\begin{pmatrix}P&2B\\0&Q\end{pmatrix}.
\]
则 \(S+S^*=2A=H\)，所以引理 3 的假设成立；而 \(\det H=2^N\det A\)，\(\det S=\det P\cdot\det Q\)。

(b) 对 \(N\) 归纳。\(N=1\) 时等号成立。\(N\ge2\) 时，取 \(P\) 为左上角的 \((N-1)\times(N-1)\) 块、\(Q=(a_{NN})\)。由 (a)，\(\det A\le\det P\cdot a_{NN}\)；\(P\) 半正定，由归纳假设 \(\det P\le a_{11}\cdots a_{N-1,N-1}\)，而 \(a_{NN}\ge0\)。

(c) 先注意：若 \(A\succeq0\) 且 \(x^*Ax=0\)，则 \(Ax=0\)。这是因为对实数 \(t\) 与任意 \(y\)，\(0\le(x+ty)^*A(x+ty)=2t\operatorname{Re}(y^*Ax)+t^2y^*Ay\)，所以 \(\operatorname{Re}(y^*Ax)=0\)；取 \(y=Ax\) 即得 \(Ax=0\)。

若 \(\det Q=0\)，取 \(v\ne0\) 使 \(Qv=0\)，令 \(x=(0,v)\)。则 \(x^*Ax=v^*Qv=0\)，所以 \(Ax=(Bv,Qv)=0\)，于是 \(Bv=0\)，\(\det B=0\)。

若 \(\det Q\ne0\)，则 \(Q\succ0\)。对 \(x\in\mathbb C^n\)，令 \(y=-Q^{-1}B^*x\)；展开得
\[
(x,y)^*A(x,y)=x^*Px+x^*By+y^*B^*x+y^*Qy=x^*\bigl(P-BQ^{-1}B^*\bigr)x\ge0 .
\]
所以 \(0\preceq BQ^{-1}B^*\preceq P\)，其中左边的不等号是因为 \(x^*BQ^{-1}B^*x=(B^*x)^*Q^{-1}(B^*x)\ge0\)。由推论 4，\(|\det B|^2/\det Q=\det(BQ^{-1}B^*)\le\det P\)。\(\blacksquare\)

*推论 2 的证明。* (a) 是对 \(\operatorname{Gram}_\Gamma(v)\) 用定理 1 (b)，它的对角元至多为 \(e^{\mu}\)。\(\operatorname{Gram}_\Gamma(v,w)\) 的两个对角块是 \(\operatorname{Gram}_\Gamma(v)\) 与 \(\operatorname{Gram}_\Gamma(w)\)，右上块是 \((v_i^*\Gamma w_k)_{i,k}\)；对它用定理 1 (a) 得 (b)，用定理 1 (c) 得 (c)。\(\blacksquare\)

## 例子

*二阶。* 对 \(A=\begin{pmatrix}p&b\\\bar b&q\end{pmatrix}\succeq0\)，(a) 与 (b) 都是 \(pq-|b|^2\le pq\)，(c) 是 \(|b|^2\le pq\)，即 \(\mathbb C^2\) 中的 Cauchy–Schwarz 不等式。

*三个向量。* 取 \(\Gamma=1\)，\(v_1=(1,1,0)\)，\(v_2=(0,1,1)\)，\(v_3=(1,0,1)\)。则
\[
\operatorname{Gram}(v_1,v_2,v_3)=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix},\qquad\det=4 .
\]
Hadamard 的界是 \(2\cdot2\cdot2=8\)；Fischer 的界（分成 \(\{v_1,v_2\}\) 与 \(\{v_3\}\)）是 \(\det\begin{pmatrix}2&1\\1&2\end{pmatrix}\cdot2=6\)。对 \(v=(v_1,v_2)\) 与 \(w=(v_2,v_3)\)，
\[
\det\bigl(v_i^*w_k\bigr)=\det\begin{pmatrix}1&1\\2&1\end{pmatrix}=-1,
\]
而 \(\det\operatorname{Gram}(v)=\det\operatorname{Gram}(w)=3\)，所以 (c) 给出 \(1\le9\)。

## 在本问题中的作用

在证明路线里，\(\Gamma\) 是提升所在空间的内积在一组固定坐标下的有理正定矩阵，一族向量是提升的坐标向量，并对每个坐标施加同一个 \(\mathbb C\) 的自同构 \(\sigma\)。

- 推论 2 (a) 是协体积的上界：若一族的每个成员在每个共轭处的长度平方至多为 \(e^B\)，这一族的协体积至多为 \(nB\)。主不等式的证明用它处理定理 A 给出的短形式，其中 \(B=h-m\,\mathrm{rem}+E_0\)（[[main-inequality]]）。
- 推论 2 (b) 与 (a) 合起来：协体积至多为 \(c\) 的一族补上 \(n'\) 个长度平方至多为 \(e^{\mu}\) 的向量，协体积至多为 \(c+n'\mu\)。推论 2 (c) 由各共轭处的 Gram 行列式的界推出 Gram 行列式本身的每个共轭的界；这里要配对的两族是用 \(\sigma\) 与 \(z\mapsto\overline{\sigma(\bar z)}\) 作用后的坐标向量，因为 \(\mathbb C\) 的自同构不一定与复共轭交换。两者都用在每个素数一个扭的定理中（[[twist-for-each-prime]]），即定理 C 背后的下界。
- [[gram-determinant-squeeze]] 的引理 3 就是定理 1 (b)，那里的证明用特征值的算术–几何平均不等式。

## 出处

- Lean，在提交 `72fead10` 处对照：`New.ostrowski_taussky`（引理 3，在 `Lib/General/Analysis/GaussianIntegral.lean`）；`New.norm_det_le_norm_det_of_posSemidef`（推论 4）与 `New.norm_det_sq_le_of_posSemidef`（定理 1 (c)），在 `Lib/General/LinearAlgebra/HermitianMatrices.lean`；`New.fischer_det_inequality`（定理 1 (a)）与 `New.hadamard_det_inequality`（定理 1 (b)，同样由 Fischer 不等式归纳得到），在 `Lib/General/LinearAlgebra/MinorProducts.lean`；`New.formGram`、`New.posSemidef_formGram`、`New.norm_det_formGram_le`（推论 2 (a)）与 `New.norm_det_pairing_sq_le`（推论 2 (c)），在 `Lib/General/LinearAlgebra/GramDeterminant.lean`。代码对复矩阵写出这些不等式，两边取绝对值；对半正定矩阵，行列式与对角元都是非负实数，与上文相同。
- 用到这些结果的文件是 `New/Reduction/Lattices/TwistedLattice.lean`：`New.TwistedLattice.covolumeLe_of_normSqAt_le`（推论 2 (a)）、`New.TwistedLattice.CovolumeLe.sumElim`（推论 2 (a) 与 (b)）、`New.TwistedLattice.CovolumeLe.norm_map_det_gram_le`（推论 2 (c)）；以及 `New/Reduction/MainInequality.lean`，它对短形式调用 `New.TwistedLattice.covolumeLe_of_normSqAt_le`。
- Liu，*The Rhythm of Primes*，§7.3，引理 7.10（Hadamard 与 Fischer）与引理 7.11（外幂中的 Cauchy–Schwarz 不等式），第 27 页。Rubinstein，*An outline of the shortened proof*，第 8 步“A Gram determinant”。
- J. Hadamard，*Résolution d'une question relative aux déterminants*，Bull. Sci. Math. 17（1893）；E. Fischer，*Über den Hadamardschen Determinantensatz*，Arch. Math. Phys. (3) 13（1908）；A. Ostrowski 与 O. Taussky，*On the variation of the determinant of a positive definite matrix*，Indag. Math. 13（1951）；R. A. Horn 与 C. R. Johnson，*Matrix Analysis*，第二版，Cambridge University Press（2013）。
