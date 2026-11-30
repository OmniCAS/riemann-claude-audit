## 定义

一切嵌入都是实嵌入的数域称为**全实域**（totally real field）。数域 \(E\) 称为 **CM 域**（CM field），如果它是某个全实域 \(F\) 的二次扩张，并且是全复域（[[number-field]]）。这时 \(F\) 是 \(E\) 的最大全实子域，记作 \(E^+\)。等价地，\(E=F(\sqrt{-\delta})\)，其中 \(\delta\in F\) **全正**：对 \(F\) 的每个嵌入 \(\tau\)，\(\tau(\delta)>0\)。\(E\) 的一个 **CM 型**是一半嵌入的集合 \(\Phi\)，使 \(\Phi\) 与它的复共轭 \(\bar\Phi\) 恰好分拆全部嵌入。

命题 1（复共轭居中）。设 \(E\) 是 CM 域，\(c\) 是 \(E/E^+\) 的非平凡自同构。则对 \(E\) 的每个嵌入 \(\sigma\colon E\to\mathbb C\) 与每个 \(x\in E\)，
\[
\sigma(c(x))=\overline{\sigma(x)} .
\]
因此 \(c\) 与 \(E\) 的每个自同构交换；CM 域的合成与 Galois 闭包仍是 CM 域。

命题 2。全复的数域 \(E\) 若是 \(\mathbb Q\) 的交换扩张，则 \(E\) 是 CM 域。

CM 域上可以谈 Hermite 型。设 \(a_1,\dots,a_n\in F\)，令 \(h(x,y)=\sum_ia_ix_i\,c(y_i)\)（\(x,y\in E^n\)）。由命题 1，对每个嵌入 \(\sigma\)，\(\sigma(h(x,x))=\sum_i\sigma(a_i)|\sigma(x_i)|^2\)。所以 \(a_i\) 都全正时，\(h\) 在每个嵌入下都是正定 Hermite 型，称为**全正定**的；它的酉群在 \(F\) 的每个实位上都是紧群（[[definite-unitary-groups]]）。

## 证明

命题 1：写 \(E=F(\sqrt{-\delta})\)，\(x=a+b\sqrt{-\delta}\)，\(a,b\in F\)。\(F\) 全实，所以 \(\sigma(a),\sigma(b)\) 是实数；\(\sigma(\sqrt{-\delta})^2=-\sigma(\delta)<0\)，所以 \(\sigma(\sqrt{-\delta})\) 是纯虚数。于是
\[
\sigma(c(x))=\sigma(a)-\sigma(b)\sigma(\sqrt{-\delta})=\overline{\sigma(a)+\sigma(b)\sigma(\sqrt{-\delta})}=\overline{\sigma(x)}.
\]
若 \(g\) 是 \(E\) 的自同构，对 \(\sigma\circ g\) 用同一等式得 \(\sigma gc=\overline{\sigma g}=\sigma cg\)，所以 \(gc=cg\)。合成与 Galois 闭包的结论由同一等式得到，细节见出处所列的教材。

命题 2：对每个嵌入 \(\sigma\)，\(c_\sigma(x)=\sigma^{-1}\bigl(\overline{\sigma(x)}\bigr)\) 定义了 \(E\) 的自同构（\(E/\mathbb Q\) 是 Galois 扩张，\(\sigma(E)\) 在复共轭下不变）。对另一个嵌入 \(\sigma g\)，\(c_{\sigma g}=g^{-1}c_\sigma g=c_\sigma\)，因为 Galois 群交换。所以 \(c=c_\sigma\) 不依赖于 \(\sigma\)。\(E\) 全复，所以 \(c\neq1\)。\(c\) 的固定域 \(F\) 满足：对 \(x\in F\)，\(\overline{\sigma(x)}=\sigma(c(x))=\sigma(x)\)，即每个嵌入把 \(F\) 送进 \(\mathbb R\)，\(F\) 全实，且 \([E:F]=2\)。∎

## 例子

\(E=\mathbb Q(\zeta_5)\)。\(E^+=\mathbb Q(\zeta_5+\zeta_5^{-1})=\mathbb Q(\sqrt5)\)，因为 \(\zeta_5+\zeta_5^{-1}=\tfrac{-1+\sqrt5}2\)。令 \(t=\zeta_5+\zeta_5^{-1}\)，则 \(t^2+t-1=0\)，\((\zeta_5-\zeta_5^{-1})^2=t^2-4=-3-t=-\tfrac{5+\sqrt5}2\)，所以 \(E=F(\sqrt{-\delta})\)，\(\delta=\tfrac{5+\sqrt5}2\)。\(\delta\) 的两个共轭 \(\tfrac{5\pm\sqrt5}2\approx3.618,\ 1.382\) 都是正数，\(\delta\) 全正。数值核对：嵌入 \(\zeta_5\mapsto e^{2\pi i/5}\) 给出 \((2i\sin72^\circ)^2\approx-3.618034\)，嵌入 \(\zeta_5\mapsto e^{4\pi i/5}\) 给出 \((2i\sin144^\circ)^2\approx-1.381966\)。复共轭是 \(\zeta_5\mapsto\zeta_5^{-1}\)。

\(E=\mathbb Q(\sqrt{-3},\sqrt{-7})\)。它是 \(\mathbb Q\) 的交换扩张，Galois 群为 \((\mathbb Z/2)^2\)，全复，由命题 2 是 CM 域。复共轭同时改变 \(\sqrt{-3}\) 与 \(\sqrt{-7}\) 的符号，固定 \(\sqrt{-3}\sqrt{-7}=-\sqrt{21}\)，所以 \(E^+=\mathbb Q(\sqrt{21})\)。四个嵌入中 \(\sqrt{-7}\mapsto i\sqrt7\) 的两个组成一个 CM 型。

反例：\(\mathbb Q(\sqrt[3]2,\sqrt{-3})\) 是全复的 Galois 扩张，Galois 群为 \(S_3\)。复共轭是一个对换，不在中心里；它的三次子域 \(\mathbb Q(\sqrt[3]2\,\zeta_3^k)\) 都不是全实的，所以它没有指数为 \(2\) 的全实子域，不是 CM 域。

## 在本问题中的作用

主线的域 \(E=K(\zeta)\) 嵌入 \(\mathbb Q(\zeta_{q_1d})\)，是全复的交换域，由命题 2 是 CM 域；它的复共轭把 \(\zeta\) 变成 \(\zeta^{-1}\)，把 \(\sqrt{-d}\) 变成 \(-\sqrt{-d}\)（[[cyclotomic-fields]]）。命题 1 在三处用到。其一，Gram 行列式的共轭：对坐标在 \(E\) 中的向量与有理的 Gram 矩阵，\(\sigma(\langle v_i,v_k\rangle)=\langle\sigma v_i,\sigma v_k\rangle\)，因为嵌入 \(\sigma\) 与复共轭交换（[[gram-determinant-squeeze]] 的引理 5）。其二，\(\mathrm U(1)\) 的特征：\(\mathrm U(1)(\mathbb A)\) 是 \(E\) 的阿代尔中满足 \(u\bar u=1\) 的元素，路线中的扭都是它的特征（[[sizes-of-data]]）。其三，Hermite 空间：\(X_j\)、\(Y_j\)、\(W_j\)、\(V_j\) 是 \(E/E^+\) 上的 Hermite 空间，其中 \(X_j\) 与 \(V_j\) 全正定，它们的酉群在 \(E^+\) 的每个实位上紧（[[spaces-x-y-w-v]]、[[definite-unitary-groups]]）。此外 \(E\) 含 \(5040\) 次本原单位根，所以 \(E/E^+\) 在一切有限位不分歧，\(|d_E|=d_{E^+}^2\)（[[local-fields]]）。

## 出处

- Washington 1997（CM 域、复共轭居中、单位指数）；Shimura 1998（CM 域与 CM 型）。
- Mathlib：`NumberField.IsCMField`、`NumberField.IsCMField.of_isAbelianGalois`（全复的交换域是 CM 域）。
- Lean，在提交 `72fead10` 处对照：`New.Parameters.toCycloField` 与 \(E\) 在 \(\mathbb Q\) 上的 `IsAbelianGalois` 实例（在 `New/Reduction/Data/FieldsAndPlaces.lean`），由此 `New.Data.E` 带有 Mathlib 的 `IsCMField`（在 `New/Reduction/Data/AdmissibleData.lean`）；CM 型 `New.CMType`；`New.HasPrimitiveRoot5040`（在 `Lib/Adelic/Adeles/Basic.lean`，\(E\) 的实例在 `New/Derivatives/Field/PrimeDecomposition.lean`）；`New.differentIdeal_eq_top` 与 `New.abs_discr_eq_discr_maximalRealSubfield_sq`（在 `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`）；`New.isCMField_of_forall_exists_conj` 与 `New.isCMField_adjoinRoot_of_forall_root_mul_star_eq`（CM 域的两个判别法，在 `Lib/General/NumberTheory/CMFields.lean`，用于 Galois 表示的基变换与迹公式中的辅助域）。
- Liu，*The Rhythm of Primes*，§8.2，命题 8.3 (a)(b)，第 29 页。
