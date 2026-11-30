## 定义

**Euclid 格**（Euclidean lattice）是一对 \(\overline E=(E,\|\cdot\|)\)，其中 \(E\) 是有限秩 \(n\) 的自由 \(\mathbb Z\) 模，\(\|\cdot\|\) 是 \(E_{\mathbb R}=E\otimes_{\mathbb Z}\mathbb R\) 上由内积 \(\langle\,,\rangle\) 给出的 Euclid 范数。等价地，Euclid 格是 Euclid 空间 \(V\) 中的离散子群 \(\Lambda\)，配以 \(V\) 的范数；它张成 \(V\) 时称为满秩的。

取 \(E\) 的一组基 \(e_1,\dots,e_n\)，**Gram 矩阵** \(G=(\langle e_i,e_j\rangle)\) 是正定对称矩阵。换一组基 \(e'=eP\)，\(P\in\mathrm{GL}_n(\mathbb Z)\)，Gram 矩阵变成 \(P^{\mathsf T}GP\)。所以秩为 \(n\) 的 Euclid 格的等距类，与正定对称矩阵在 \(\mathrm{GL}_n(\mathbb Z)\) 作用下的轨道一一对应。

子群 \(F\subset E\) 配以限制的范数称为**子格**；饱和子格与商格在[[covolume-gram-determinant]]中讨论。Euclid 格之间的态射是 \(\mathbb Z\) 线性映射 \(\varphi\colon E\to F\)，它的范数 \(\|\varphi\|\) 指 \(\varphi\otimes\mathbb R\) 的算子范数。常用的构造有正交直和、缩放 \(t\overline E=(E,t\|\cdot\|)\)（\(t>0\)），以及外幂 \(\Lambda^kE\)，其内积由
\[
\langle v_1\wedge\dots\wedge v_k,\ w_1\wedge\dots\wedge w_k\rangle=\det\bigl(\langle v_i,w_j\rangle\bigr)
\]
给出，所以 \(\|v_1\wedge\dots\wedge v_k\|^2\) 是 \(v_1,\dots,v_k\) 的 Gram 行列式。

命题。有限维实向量空间 \(V\) 的子群 \(\Lambda\) 是离散的，当且仅当它由一组 \(\mathbb R\) 线性无关的向量生成。

## 证明

线性无关向量生成的子群显然离散。反之，设 \(\Lambda\) 离散，\(v_1,\dots,v_k\in\Lambda\) 是 \(\Lambda\) 中极大的线性无关组，\(\Lambda_0=\bigoplus\mathbb Zv_i\)。每个 \(x\in\Lambda\) 都在 \(v_i\) 张成的空间中，减去 \(\Lambda_0\) 的元素后落在有界的平行体 \(\{\sum t_iv_i:0\le t_i<1\}\) 中；有界集与离散子群的交有限，所以 \(N=[\Lambda:\Lambda_0]\) 有限，\(\Lambda\subset\frac1N\Lambda_0\)。秩为 \(k\) 的自由交换群的子群是自由的，\(\Lambda\) 又包含 \(\Lambda_0\)，所以 \(\Lambda\) 是秩为 \(k\) 的自由交换群；它的一组基张成 \(k\) 维空间，因而线性无关。∎

## 例子

\(\mathbb Z^n\) 配标准范数。六角格 \(A_2=\mathbb Z[\omega]\subset\mathbb C=\mathbb R^2\)，\(\omega=e^{2\pi i/3}\)：在基 \(1,\omega\) 下 Gram 矩阵是 \(\begin{pmatrix}1&-1/2\\-1/2&1\end{pmatrix}\)，最短向量是 \(\pm1,\pm\omega,\pm\omega^2\) 这六个，长度为 \(1\)。

次数小于 \(2\) 的整系数多项式 \(a+bx\) 配以 \(L^2(0,1)\) 范数，构成秩为 \(2\) 的 Euclid 格。在基 \(1,x\) 下它的 Gram 矩阵是 Hilbert 矩阵 \(H_2=\begin{pmatrix}1&1/2\\1/2&1/3\end{pmatrix}\)，范数平方是 \(a^2+ab+b^2/3\)。最短向量是 \(\pm x\)、\(\pm(1-x)\)、\(\pm(1-2x)\)，范数平方都是 \(\tfrac13\)；在基 \(x,1-x\) 下 Gram 矩阵是 \(\tfrac13\begin{pmatrix}1&1/2\\1/2&1\end{pmatrix}\)。所以这个格与缩放后的六角格 \(\tfrac1{\sqrt3}A_2\) 等距。一般地，次数小于 \(n\) 的整系数多项式在 \(L^2(0,1)\) 中构成 Gram 矩阵为 Hilbert 矩阵 \(H_n\) 的格，它是 Chebyshev 下界的格论证明的出发点（[[chebyshev-erdos-divisibility]]）。

数域的整数环在 Minkowski 空间中是满秩格（[[discriminant-different]]）：\(\mathbb Z[i]\subset\mathbb C\) 是正方格，\(\mathbb Z\bigl[\tfrac{1+\sqrt{-7}}2\bigr]\subset\mathbb C\) 的基本区域面积为 \(\tfrac{\sqrt7}2\)。反例：\(\mathbb Z+\mathbb Z\sqrt2\subset\mathbb R\) 是秩为 \(2\) 的自由交换群，但在 \(\mathbb R\) 中稠密，不是格。

## 在本问题中的作用

主线在定理 B 的余项估计中直接用到 Euclid 格。一个类的格 \(\Lambda\cap X_0\) 中的向量组，经 \(E\) 在各复位的嵌入放进这些复位的乘积，构成一个 Euclid 格。两点的实内积是 \(\sum_v\operatorname{Re}\sigma_v(z)=\tfrac12\operatorname{Tr}_{E/\mathbb Q}(z)\)，其中 \(z\) 是它们的 Hermite 积，是代数整数，\(\sigma_v\) 是位 \(v\) 处取定的嵌入。主线的 \(E\) 含 \(q_1\) 次本原单位根，而 \(4\mid q_1\)，所以 \(i\in E\)；在这个条件下实内积是整数，没有 \(i\) 时则可以不成立：在 \(\mathbb Q(\sqrt{-7})\) 中取 Hermite 型 \(x\bar y\)，\(x=\tfrac{1+\sqrt{-7}}2\) 与 \(y=1\) 的实内积是 \(\tfrac12\)。证明如下。令 \(\sigma'_v\) 是位 \(v\) 处把 \(i\) 映到 \(i\) 的嵌入，\(t=\sum_v\sigma'_v(z)\)。则 \(t\) 是代数整数，\(t=\tfrac12\bigl(\operatorname{Tr}z-i\operatorname{Tr}(iz)\bigr)\)，所以 \(|t|^2=\tfrac14\bigl((\operatorname{Tr}z)^2+(\operatorname{Tr}(iz))^2\bigr)\) 是有理的代数整数，即整数；平方模 \(4\) 只能是 \(0\) 或 \(1\)，所以 \(\operatorname{Tr}z\) 是偶数。于是这个格是整的，Gram 行列式是正整数，协体积至少为 \(1\)；轨道上的 Schur 检验用它数格点（[[schur-test-orbits]]、[[remaining-terms-bound]]）。同一处的计数还用到 \(\mathcal O_E\) 在 Minkowski 空间中的离散性，形式是：各无穷位上绝对值都小于 \(1\) 的代数整数为 \(0\)（[[places-completions]]）。Gram 行列式两边估计中的“协体积”是一族向量的 Gram 行列式的对数，并不要求这族向量张成一个离散子群；离散性在那里由整性与乘积公式代替（[[gram-determinant-squeeze]]）。上面 Hilbert 矩阵的例子是这一机制在 \(\mathbb Q\) 上的原型（[[chebyshev-erdos-divisibility]]、[[bost-slope-inequality]]）。

## 出处

- Cassels 1959；Conway–Sloane 1999（格、Gram 矩阵、六角格）；Bost 2020（Euclid 格作为 \(\operatorname{Spec}\mathbb Z\) 上的 Hermite 向量丛）。
- Mathlib：`IsZLattice`、`ZLattice.covolume`。
- Lean，在提交 `72fead10` 处对照，文件 `New/Spanning/RemainingTerms/ColumnLattice.lean`：`New.Filling.columnLattice`、`New.Filling.exists_isAddFundamentalDomain_columnLattice`、`New.Filling.isIntegral_conjTranspose_mul` 与 `New.Filling.exists_int_eq_sum_re`（实内积为整数；假设 `HasPrimitiveRoot5040`，即 \(E\) 含 \(5040\) 次本原单位根，从而含 \(i\)），用于 `New/Spanning/RemainingTerms/SchurOrbit.lean`；`New.eq_zero_of_forall_norm_lt_one`（在 `Lib/General/NumberTheory/SUnitsAndClassNumber.lean`，用于 `New/Spanning/RemainingTerms/Box.lean` 与 `New/Spanning/Unfolding/Packing.lean`）。
- Liu，*The Rhythm of Primes*，§27.2，引理 27.7 与定理 27.10，第 198–201 页。
