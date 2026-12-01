## 陈述

设 \(F\) 是 \(p\) 进域，剩余域有 \(q\) 个元素，\(W_F\) 是 Weil 群（[[weil-deligne-representations]]）。记 \(\operatorname{Irr}_n(F)\) 为 \(\mathrm{GL}_n(F)\) 的不可约光滑复表示的同构类（[[smooth-representations]]），\(\mathrm{WD}_n(F)\) 为 \(n\) 维 Frobenius 半单 Weil–Deligne 表示的同构类。

定理（\(\mathrm{GL}_n\) 的局部 Langlands 对应）。存在唯一的一族双射 \(\operatorname{rec}_F\colon\operatorname{Irr}_n(F)\to\mathrm{WD}_n(F)\)（\(n\ge1\)），满足：

1. \(n=1\) 时 \(\operatorname{rec}_F(\chi)=\chi\circ\operatorname{Art}_F^{-1}\)；
2. 对 \(\pi\in\operatorname{Irr}_n(F)\)、\(\pi'\in\operatorname{Irr}_{n'}(F)\)，成对的 \(L\) 因子与 \(\varepsilon\) 因子相等：\(L(s,\pi\times\pi')=L(s,\operatorname{rec}\pi\otimes\operatorname{rec}\pi')\)，\(\varepsilon(s,\pi\times\pi',\psi)=\varepsilon(s,\operatorname{rec}\pi\otimes\operatorname{rec}\pi',\psi)\)；
3. \(\det\operatorname{rec}_F(\pi)=\omega_\pi\circ\operatorname{Art}_F^{-1}\)，\(\omega_\pi\) 是中心特征；
4. \(\operatorname{rec}_F(\pi^\vee)=\operatorname{rec}_F(\pi)^\vee\)；
5. \(\operatorname{rec}_F(\pi\otimes\chi\circ\det)=\operatorname{rec}_F(\pi)\otimes\operatorname{rec}_F(\chi)\)。

此外，\(\pi\) 是尖表示当且仅当 \(\operatorname{rec}_F(\pi)\) 不可约（于是 \(N=0\)）。唯一性来自局部逆定理：尖表示由它与低秩表示的成对 \(\varepsilon\) 因子决定。

### 片段与 Weil–Deligne 一侧的字典

记 \(\nu=|\det|\)。对 \(\mathrm{GL}_m(F)\) 的尖表示 \(\rho\) 与 \(k\ge1\)，**片段** \(\Delta=[\rho,\rho\nu,\dots,\rho\nu^{k-1}]\) 给出抛物诱导 \(\rho\times\rho\nu\times\dots\times\rho\nu^{k-1}\)，它有唯一的不可约商 \(Q(\Delta)\)，这是本质平方可积的；每个本质平方可积表示恰为一个 \(Q(\Delta)\)。Langlands 分类说：每个 \(\pi\in\operatorname{Irr}_n(F)\) 是 \(Q(\Delta_1)\times\dots\times Q(\Delta_r)\) 的唯一不可约商 \(Q(\Delta_1,\dots,\Delta_r)\)，其中片段按标准顺序排列，片段的多重集由 \(\pi\) 唯一决定。对应在这一层的样子是
\[
\operatorname{rec}_F\bigl(Q(\Delta)\bigr)=\operatorname{rec}_F(\rho)\otimes\mathrm{Sp}(k),\qquad\operatorname{rec}_F\bigl(Q(\Delta_1,\dots,\Delta_r)\bigr)=\bigoplus_i\operatorname{rec}_F\bigl(Q(\Delta_i)\bigr),
\]
\(\mathrm{Sp}(k)\) 按 [[weil-deligne-representations]] 归一化。两边 \(L\) 因子一致：\(L(s,Q(\Delta))=L(s,\rho\nu^{k-1})\)，而 \(\mathrm{Sp}(k)\) 的 \(\ker N\) 由 \(e_{k-1}\) 张成，其上 \(r\) 作用为 \(|\cdot|^{k-1}\)。不分歧主序列 \(\chi_1\times\dots\times\chi_n\) 对应 \(\chi_1\oplus\dots\oplus\chi_n\)，\(N=0\)，Frobenius 特征值就是 Satake 参数。\(\pi\) 是一般的（generic）当且仅当诸 \(\Delta_i\) 两两不相连，此时 \(\pi=Q(\Delta_1)\times\dots\times Q(\Delta_r)\) 本身不可约。

### 惯性型与深度零

\(\operatorname{rec}_F(\pi)\) 在惯性群上的限制（同构类）称为 \(\pi\) 的**惯性型**；在 \(\mathrm{GL}_n(F)\) 一侧与之对应的是 Bushnell–Kutzko 意义下的型，即紧开子群上的一个不可约表示，含有它的表示恰为一个 Bernstein 分量。尖表示 \(\pi\) 在主同余子群 \(K(1)=\ker\bigl(\mathrm{GL}_n(\mathcal O_F)\to\mathrm{GL}_n(k)\bigr)\) 下有非零不动向量时称为**深度零**的（[[depth-zero-supercuspidals]]）。这时 \(\pi\cong\operatorname{c-Ind}_{F^\times\mathrm{GL}_n(\mathcal O_F)}^{\mathrm{GL}_n(F)}\tilde\lambda\)，\(\lambda\) 是 \(\mathrm{GL}_n(k)\) 的尖表示的膨胀。由 Green 的理论，\(\mathrm{GL}_n(k)\) 的尖表示对应 \(k_n^\times\)（\(k_n/k\) 是 \(n\) 次扩张）的**正则特征** \(\theta\)（\(0<j<n\) 时 \(\theta^{q^j}\ne\theta\)）的 Frobenius 轨道，表示在一个特征值为 \(z,z^q,\dots,z^{q^{n-1}}\)（\(z\) 生成 \(k_n\)）的椭圆正则元上的特征标是 \((-1)^{n-1}\sum_{j=0}^{n-1}\theta(z^{q^j})\)（[[depth-zero-supercuspidals]]）。

定理（深度零的本质驯对应）。设 \(\pi\) 是由正则特征 \(\theta\) 给出的深度零尖表示，\(F_n/F\) 是 \(n\) 次不分歧扩张。则 \(\operatorname{rec}_F(\pi)\cong\operatorname{Ind}_{W_{F_n}}^{W_F}\xi\)，其中 \(\xi\) 是 \(W_{F_n}\) 的驯特征，它在 \(I_F=I_{F_n}\) 上是 \(\theta\) 与驯惯性商 \(I_F\to k_n^\times\) 的复合；\(\xi\) 在 Frobenius 上的值由中心特征决定，差一个显式的不分歧修正。特别地 \(N=0\)，惯性群上 \(\operatorname{rec}_F(\pi)\cong\bigoplus_{j=0}^{n-1}\theta^{q^j}\)。

## 例子

\(\mathrm{GL}_2\) 中只有 \(N\) 能区分的两个表示。Steinberg 表示 \(\mathrm{St}=Q([\nu^{-1/2},\nu^{1/2}])\) 对应 \(|\cdot|^{-1/2}\otimes\mathrm{Sp}(2)\)；平凡表示是两个长为 \(1\) 的片段 \([\nu^{1/2}]\)、\([\nu^{-1/2}]\) 的 Langlands 商，对应 \(|\cdot|^{1/2}\oplus|\cdot|^{-1/2}\)，\(N=0\)。两者的 Frobenius 特征值都是 \(q^{1/2},q^{-1/2}\)，只有单值算子不同。平凡表示不是一般的，不会作为尖自守表示的局部分量出现；Steinberg 表示会。

深度零的例子。\(F=\mathbb Q_3\)，\(n=2\)，\(k_2=\mathbb F_9\)。取 \(\theta\) 为 \(\mathbb F_9^\times\) 的 \(8\) 阶特征，\(\theta^3\ne\theta\)，所以是正则的。对应的深度零尖表示的参数在惯性群上是 \(\theta\oplus\theta^3\)。若驯惯性元 \(\sigma\) 在 \(\mathbb F_9^\times\) 中的像是生成元，\(\zeta=\theta(\sigma)=e^{2\pi i/8}\)，惯性特征多项式是
\[
(X-\zeta)(X-\zeta^3)=X^2-(\zeta+\zeta^3)X+\zeta^4=X^2-i\sqrt2\,X-1 .
\]

## 在本问题中的作用

主线不用局部 Langlands 对应：局部–整体相容写成“多项式零化”的形式，不经过 \(\operatorname{rec}_F\)。它保留的是深度零一节的惯性部分，并且只在分裂位处。主线的**标签**是剩余域上次数为 \(r\)、在 \(0\) 处不为零的首一无平方因子多项式，它命名 \(\mathrm{GL}_r\) 的一个 Green 特征及其幂等元；本原的标签（不可约，并且有一个根生成 \(r\) 次扩张的乘法群）给出尖表示。对在一个分裂位处带乘积标签的特征形式，附于它的 Galois 表示在惯性上经由标签的根所给出的驯特征作用：由这些驯特征作成的多项式零化惯性中的每个元素。这正是上面深度零定理中“在惯性群上 \(\operatorname{rec}_F(\pi)\cong\bigoplus_j\theta^{q^j}\)”在 Galois 一侧的影子；证明经过使该位惰性的素数次基变换，化到标签分解为一次因子的情形（[[lift-settings]]、[[conjugate-self-dual]]）。不分歧主序列一行的字典以同样的方式出现：对 pro-\(p\) Iwahori 特征向量，由特征 \(\xi_i\) 的值作成的多项式零化 Frobenius 型的元素（[[galois-reps-definite-unitary]]）。

## 出处

- 局部 Langlands 对应：Harris–Taylor 2001；Henniart 2000；局部逆定理：Henniart 1993。概述与归一化：Kudla 1994（Motives 文集）。
- 片段与分类：Bernstein–Zelevinsky 1977；Zelevinsky 1980。型：Bushnell–Kutzko 1993。
- 有限一般线性群的特征标：Green 1955。本质驯对应：Bushnell–Henniart 2005（J. Amer. Math. Soc.）。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean`（`New.GaloisRep.IsTameExponent`、`New.GaloisRep.Attached.isLabelledAt`：带标签的形式在惯性上的作用）；`Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean`（`New.GaloisRep.Attached.local_global_of_eigencharacter`）；`New/Congruences/GaloisRepresentations/SelmerHypotheses.lean`（`New.Selmer.IsLiftSetting`）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 (b)(c)，第 480 页；附录 B.13，定理 B.25，第 469 页；§15.4，第 85 页。
