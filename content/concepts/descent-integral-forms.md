## 陈述

theta 提升的系数先验地落在一个很大的数域里：要在 CM 点上取值并用水平结构标记陪集，需要把系数域扩大到包含相关的 CM 值与单位根。记账要的格却定义在系数域 \(\mathbb L\) 上（[[seven-inequalities]]）。这一页讲两件纯代数的事：整形式怎样从大的域下降到小的域，以及在各个素数处分别选好的局部格怎样粘成一个整体的格。两者都有完整的证明。

### 形式陈述

在这条路线中，下降的陈述是这样的。设 \(\ell\) 是素数，\(C\) 是塔的一个覆叠，水平与 \(\ell\) 互素，覆叠的系数域 \(K\) 在 \(\ell\) 之上的素理想集合 \(S\) 处不分歧，\(k\) 是基础的系数域。则覆叠上每个在 \(S\) 处整、并且在基础水平 \(K_f\) 下不变的形式 \(\varphi\) 都可以写成
\[
\varphi=\sum_{a}x_a\,\psi_a ,
\]
其中 \(x_a\in K\) 在 \(S\) 处整，\(\psi_a\) 是基础上在 \(S\) 之下的素理想处整的形式。这在形式陈述中是一条定理，证明没有与下面的论证逐行比较。

### 代数的核心

定理 1（整的下降）。设 \(k\subset K\) 是数域，\(\ell\) 是素数，\(R\) 是 \(k\) 的整数环在 \(\ell\) 之上全部素理想处的局部化（即分母与 \(\ell\) 互素），\(R_K\) 是 \(R\) 在 \(K\) 中的整闭包。设 \(X\) 是集合，群 \(\Gamma\) 作用于 \(X\)，\(V\subset k^X\) 是 \(\Gamma\) 稳定的 \(k\) 子空间。则每个满足 \(\varphi(\gamma x)=\varphi(x)\) 的 \(\varphi\in V\otimes_kK\subset K^X\)，若其值都在 \(R_K\) 中，就可以写成
\[
\varphi=\sum_{a=1}^dx_a\psi_a,\qquad x_a\in R_K,\quad \psi_a\in V,\quad \psi_a(X)\subset R,\quad \psi_a\circ\gamma=\psi_a ,
\]
其中 \(d=[K:k]\)，\(x_1,\dots,x_d\) 是 \(R_K\) 的一组 \(R\) 基，与 \(\varphi\) 无关。

推论（Galois 下降）。若 \(K/k\) 是 Galois 扩张，\(\varphi\) 在 Galois 群对值的作用下不变，则 \(\varphi\in V\) 且 \(\varphi(X)\subset R\)。

引理 2（局部格的粘合）。设 \(\mathcal O\) 是 Dedekind 整环，分式域为 \(k\)，\(V\) 是有限维 \(k\) 向量空间，\(L_0\subset V\) 是一个格。对 \(\mathcal O\) 的每个极大理想 \(\mathfrak p\) 给定 \(V\) 中的一个 \(\mathcal O_{\mathfrak p}\) 格 \(L_{\mathfrak p}\)，除有限个 \(\mathfrak p\) 外 \(L_{\mathfrak p}=(L_0)_{\mathfrak p}\)。则
\[
L=\{v\in V:\ v\in L_{\mathfrak p}\ \text{对一切}\ \mathfrak p\}
\]
是 \(V\) 中的格，并且对每个 \(\mathfrak p\)，\(L_{\mathfrak p}\) 恰是 \(L\) 在 \(\mathfrak p\) 处的局部化。

## 证明

定理 1。\(R\) 是只有有限个极大理想的 Dedekind 整环，所以是主理想整环；\(R_K\) 是有限生成的无挠 \(R\) 模，因此是秩为 \(d\) 的自由模。取它的一组基 \(x_1,\dots,x_d\)；它也是 \(K\) 的一组 \(k\) 基。对每个 \(x\in X\)，把 \(\varphi(x)\in R_K\) 唯一地写成 \(\sum_a\psi_a(x)x_a\)，\(\psi_a(x)\in R\)。由唯一性与 \(\varphi(\gamma x)=\varphi(x)\) 得 \(\psi_a(\gamma x)=\psi_a(x)\)。剩下要说明 \(\psi_a\in V\)：写 \(\varphi=\sum_bv_b\otimes y_b\)（\(v_b\in V\)，\(y_b\in K\)），再写 \(y_b=\sum_ac_{ba}x_a\)（\(c_{ba}\in k\)），则 \(\varphi=\sum_a\bigl(\sum_bc_{ba}v_b\bigr)x_a\)；由系数的唯一性，\(\psi_a=\sum_bc_{ba}v_b\in V\)。∎

推论。\(\sigma\in\operatorname{Gal}(K/k)\) 作用于值，\(\varphi^\sigma=\varphi\) 意味着每个值 \(\varphi(x)\) 在 \(K\) 的 Galois 不动域中，即在 \(k\) 中；它又在 \(R_K\) 中，而 \(R_K\cap k=R\)（\(R\) 整闭），所以 \(\varphi(X)\subset R\)。再取 \(K\) 的一组含 \(1\) 的 \(k\) 基 \(x_1=1,x_2,\dots,x_d\)。定理 1 证明的最后一步只用到 \(k\) 基，它给出 \(\varphi=\sum_a\psi_ax_a\)，\(\psi_a\in V\)；由于 \(\varphi\) 的值都在 \(k\) 中，坐标的唯一性给出 \(\psi_a=0\)（\(a\ge2\)），于是 \(\varphi=\psi_1\in V\)。∎

引理 2。取非零的 \(d\in\mathcal O\)，使对一切 \(\mathfrak p\) 有 \(dL_0\subset L_{\mathfrak p}\subset d^{-1}L_0\)（只有有限个 \(\mathfrak p\) 需要照顾，取各处所需分母之积）。于是 \(dL_0\subset L\subset d^{-1}L_0\)，\(L\) 是格。在 \(d\) 不整除的 \(\mathfrak p\) 处，二者的局部化都等于 \((L_0)_{\mathfrak p}\)，于是 \(L_{\mathfrak p}=(L_0)_{\mathfrak p}\)。由中国剩余定理，
\[
d^{-1}L_0/dL_0\cong\bigoplus_{\mathfrak p\mid d}\bigl(d^{-1}L_0/dL_0\bigr)_{\mathfrak p},
\]
而 \(L/dL_0\) 是由各分量 \(L_{\mathfrak p}/(dL_0)_{\mathfrak p}\) 组成的子模，所以在每个 \(\mathfrak p\mid d\) 处 \(L\) 的局部化恰是 \(L_{\mathfrak p}\)。∎

## 例子

基的选择要紧。取 \(k=\mathbb Q\)，\(K=\mathbb Q(\sqrt5)\)，\(\ell=2\)（\(2\) 在 \(K\) 中惰性，不分歧）。\(R_K\) 的一组 \(R\) 基是 \(\{1,\omega\}\)，\(\omega=\tfrac{1+\sqrt5}2\)。函数 \(\varphi\) 在一点取值 \(\omega\)：在基 \(\{1,\omega\}\) 下坐标是 \((0,1)\)，都是整的。若改用 \(K\) 的另一组 \(\mathbb Q\) 基 \(\{1,\sqrt5\}\)，坐标是 \((\tfrac12,\tfrac12)\)，在 \(2\) 处不整。所以定理 1 的 \(x_a\) 必须是整闭包的基，而不只是域的基；\(\mathbb Z[\sqrt5]\) 在 \(\mathcal O_K\) 中的指标恰是 \(2\)。

局部格的粘合。在 \(\mathbb Q^2\) 中取 \(L_2=\tfrac12\mathbb Z_2\oplus\mathbb Z_2\)，\(L_3=\mathbb Z_3\oplus\tfrac13\mathbb Z_3\)，其余 \(L_p=\mathbb Z_p^2\)。引理 2 给出 \(L=\tfrac12\mathbb Z\oplus\tfrac13\mathbb Z\)，协体积 \(\tfrac16\)：两个素数处的选择互不干扰，各自贡献 \(\log2\) 与 \(\log3\) 的 Arakelov 次数（[[arakelov-degree]]）。

## 在本问题中的作用

记录中的格与配对都要定义在 \(\mathbb L\) 上，斜率才有意义；定理 1 把在大的覆叠上证明的整性（[[cm-point-theta-kernels]]）下降到 \(\mathbb L\)，而且下降不改变整性。引理 2 是记账中“各个位独立”的原因：可除性在不同的位处在不同的基下成立，格可以在每个位处分别放大再粘起来，斜率的增量按位相加（[[seven-inequalities]] 的引理 1）。目标格 \(R\) 正是这样由局部的像粘合而成的。

### 跨 Hecke 特征粘合整结构

跨 Hecke 特征粘合整结构，以得到一种“最大公约数”式的额外平均，这一想法（出处见文末）在形式陈述中对应的是：链在不同的中间扭特征下的格先验地落在不同的空间里，Bessel 周期在改变中间扭特征时的相容性把它们放进同一个有理空间，然后用引理 2 粘合。有两条条件管格的元素怎样进入公共空间：一条要求在位 \(w\) 处的扭就是矩阵形式的扭、格的元素是一个格 \(\widetilde M\) 的生成元的整组合、矩阵配对以周期为嵌入值；另一条要求公共空间中 \(\widetilde M\) 生成元的整组合落在 \(\widetilde M\) 与公共空间之交的整生成中。这两条条件在最终路径上是否被满足，尚未确定 {{status:unverified}}；与它们相关的一条联系（可除性一侧的周期等于列配对）已经追到由构造证明（[[bessel-identity]]）。把这种粘合与列空间的近似正交（[[near-orthogonality-theorem-s]]）联系起来，是一种解读。

## 出处

- paper-adriazola-route §4.7（整形式沿覆叠下降到基础，用系数的 Galois 下降与不分歧扩张的正交整基）。
- paper-rubinstein-zeta Part II §6.8（\(\mathbb Q\) 上的粘合，例子 \(\tfrac12\mathbb Z\oplus\tfrac13\mathbb Z\)），§III.6（数域上的粘合，引理 L2(i)；两条条件 Tied、CutUp 与字段 l1b 是否在最终路线上被满足，未判定），§III.7（整形式的下降引理）。
- alpoge-remark 第 4 页时间线第 15、16 条（跨 Hecke 特征粘合整结构；整结构各列的近似正交）。
- O'Meara 1963（Dedekind 整环上格的局部–整体对应）；Neukirch 1999（Dedekind 整环的局部化与整闭包）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/IntegralSeries.lean`（`DescIntAt`、`SerInt`）；`Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/TwistSeries.lean`（`DescIntAt` 的塔覆叠形式）；`Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/UnramifiedDescentIntegralFormsTowerCover.lean`（`descIntAt_of_laws`）；`Formalism/QuotientMetricDivisors/LatticeGlueUnique.lean`（`glueLat`）与 `Formalism/QuotientMetricDivisors/FinalW.lean`（`latticeGlue`）；`Formalism/LocalToGlobal/GroupLattices/ServJointF.lean`（`ColBrF`、`ColBrF.Tied`、`val2AllAtRF`）；`Formalism/LocalToGlobal/GroupLattices/JointServices.lean`（`CutUp`）。
- 数值：例子直接计算。
