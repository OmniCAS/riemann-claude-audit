## 陈述

这一页讲构造弱局部–整体陈述 (LG) 时的 \(\ell\) 进插值：缺项权同余 (Lac)、同余陈述 (Cong)、极限陈述 (Lim) 与闭性 (Cl)。在七个阶段中它们的位置是 \((\mathrm{Lac})\Rightarrow(\mathrm{Cong})\)，\((\mathrm{Init})\wedge(\mathrm{Cong})\Rightarrow(\mathrm{Lim})\)，而 (Cl) 与 (Lim) 一起进入 (Core)（[[lg-construction-architecture]]）。记号同 [[geometric-statement-geo]]：\(U\) 是定号酉群 \(U_a\) 的自守表示，\(w_0,v'\) 是 \(\ell\) 上方两个相隔的分裂位。

### (Lac)：缺项权同余

**(Lac)**：设 \(K\) 是在 \(w_0\) 之外的水平，在 \(v'\) 处含极大紧子群，\(K_v\) 是 \(v'\) 处的开子群，\(\lambda\) 是权，\((t_j)\) 是一族支集避开 \(w_0,v'\) 的整 Hecke 算子。则对水平 \(K\cap K_v\)、权 \(\lambda\) 的每个自守表示 \(U\)，\(U\) 的 Hecke 特征值向量是水平 \(K\) 的自守表示 \(U'\) 的特征值向量的 \(\ell\) 进（多项式逼近意义下的）极限，其中 \(U'\) 的权只在 \(v'\) 上方的嵌入处与 \(\lambda\) 不同，并且在 \(v'\) 上方的某个嵌入 \(\tau_0\) 处是缺项的。简言之：每个特征系都是同水平、缺项权特征系的 \(\ell\) 进极限，权只在 \(v'\) 处改变。

### (Cong)：同余陈述

**(Cong)**：设 \(a\) 是奇数，\(U\) 在不分裂位的有限集 \(T\) 之外是自守的。则 \(U\) 有一组水平（在与 \(w_0,v'\) 相隔、\(U\) 为球表示的分裂位处取极大紧子群），并且对辅助分裂位的有限集 \(Z\) 与 \(\ell\) 上方分裂位的有限集 \(W\)，有非零常数 \(c(w,n)\)，使对这一水平的每组局部 Hecke 算子，向量
\[
\Bigl(U\text{ 的 Hecke 特征值},\ \ c(w,n)\sum_i\beta_{w,i}^{\,n}\ (w\in W,\ n\in\mathbb Z)\Bigr)
\]
是同一水平、在 \(T\) 外自守、在 \(v'\) 处为球表示、权在 \(w_0,v'\) 之外与 \(U\) 相同、权缺项、在 \(w_0\) 处椭圆型、在 \(Z\) 与 \(W\) 处 Satake 参数一般的 \(U'\) 的相应向量的 \(\ell\) 进极限；当算子的系数是有理数时，这些值落在 \(\mathbb Q_\ell\) 的一个有限扩张中。这里 \(\beta_{w,i}\) 是 \(U\) 在 \(w\) 处的 Satake 参数，所以 (Cong) 同时插值了 \(\ell\) 上方位处 Satake 参数的幂和，它们将成为晶体 Frobenius 的迹。

### (Lim)：极限陈述

**(Lim)**：设 \(a\) 是奇数，\(U\) 在 \(T\) 外自守。则有 \(a\) 维连续半单表示 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\)，使得：在 \(\ell\) 之外的好分裂位，Frobenius 特征值是算术 Satake 参数；在 \(\ell\) 上方与 \(w_0,v'\) 相隔、\(U\) 为球表示的位，\(r\) 是晶体的与 de Rham 的；并且在这样的位，对每个周期环模型与每个 Weil 群元素 \(\sigma\)，有一族在 \(w\) 处晶体、Hodge–Tate 跳跃固定的表示 \(\rho\)，使 \(\operatorname{tr}r\) 与 \(U\) 在 \(w\) 处 Satake 参数的各次幂和，用同一组系数 \(c_\rho\)，分别被 \(\sum c_\rho\operatorname{tr}\rho\) 与 \(\sum c_\rho\cdot(\rho\text{ 在 }\sigma\text{ 处的晶体 Frobenius 幂和})\) 逼近。

### (Cl)：闭性

**(Cl)**：设 \(r\) 连续半单，\(C\) 是一族在 \(w\) 处晶体、Hodge–Tate 跳跃为同一个多重集 \(J\) 的表示。若有一列数 \(S(n)\)，使对每个 \(n\) 与 \(\epsilon>0\)，都有 \(C\) 中有限个 \(\rho\) 与系数 \(c_\rho\)，同时使 \(\operatorname{tr}r\) 与 \(\sum c_\rho\operatorname{tr}\rho\) 在 \(G_E\) 上处处相差不超过 \(\epsilon\)，并使 \(S(j)\) 与诸 \(\rho\) 在 Weil 群元素 \(\sigma\) 处的第 \(j\) 个晶体 Frobenius 幂和的同样组合相差不超过 \(\epsilon\)（\(j\le n\)），则 \(r\) 在 \(\sigma\) 处的晶体 Frobenius 幂和就是 \(S(n)\)。也就是说，权固定时，晶体 Frobenius 在 \(\ell\) 进极限下连续。

## 证明

这四条都是代码中的定理，我们只读了陈述；下面是从陈述读出的机制。

(Lac) 的经典来源是：定号酉群上权 \(\lambda\) 的形式是有限集上取值于代数表示 \(V_\lambda\) 的函数；在 \(\ell\) 上方的分裂位，所有权的代数表示都 \(\ell\) 进地嵌入同一个连续函数空间，于是不同权的特征系在深的水平上模 \(\ell\) 的高次幂同余。(Lac) 推出 (Cong) 是代码中的定理。

(Lim) 的论证：(Seed) 给出逼近者 \(U'\) 的 \(a\) 维表示 \(r_{U'}\)（[[geometric-statement-geo]]）；由 (Cong)，它们的迹 \(\ell\) 进收敛；极限是伪特征，由一个半单表示 \(r\) 实现（[[l-adic-galois-representations]]）；好分裂位处的 Frobenius 特征多项式由连续性传到极限。在 \(\ell\) 上方的位 \(w\)，关键在于逼近者的权只在 \(w_0,v'\) 上方的嵌入处改变：在与它们相隔的 \(w\) 处，\(r_{U'}\) 的 Hodge–Tate 跳跃与 \(U\) 的相同，是固定的，于是 (Cl) 可以用：它把 (Lim) 中的联合逼近变成“\(r\) 在 \(w\) 处的晶体 Frobenius 幂和等于 \(U\) 的 Satake 参数的幂和”，即 \(r\) 的晶体 Frobenius 由 Satake 参数给出。这就是为什么要两个辅助位，而权只在 \(v'\) 处改变。

(Cl) 的经典对应是 Berger 的定理：Hodge–Tate 权在固定有界区间内的晶体表示，其 \(p\) 进极限仍是晶体的（[[wach-modules]]、[[de-rham-crystalline-semistable]]）。没有权的界，晶体性在极限下一般不保持，见下面的例子。

## 例子

不同权的特征系的同余。权 \(k\) 的 Eisenstein 级数在素数 \(q\) 处的 Hecke 特征值是 \(1+q^{k-1}\)。取 \(p=5\)，\(k=4\)，\(k'=24\)，\(k'-k=20=(p-1)p\)：\(q=2\) 时 \(1+2^3=9\)，\(1+2^{23}=8388609\)；因为 \(2^{10}\equiv-1\pmod{25}\)，\(2^{23}\equiv2^3\pmod{25}\)，两者模 \(25\) 同余。一般地 \(k\equiv k'\pmod{(p-1)p^N}\) 时它们模 \(p^{N+1}\) 同余：特征值是权的 \(p\) 进连续函数。

为什么 (Cl) 要固定权。设 \(p\) 是奇素数，\(\chi\) 是分圆特征，\(\langle\chi\rangle\) 是它在 \(1+p\mathbb Z_p\) 中的分量。取 \(p\) 进整数 \(s\notin\mathbb Q\)，\(a_n\) 是 \(s\) 的 \(p\) 进截断，\(k_n=(p-1)a_n\)。每个 \(\chi^{k_n}=\langle\chi\rangle^{(p-1)a_n}\) 是晶体的，Hodge–Tate 权是 \(-k_n\)；它们收敛到 \(\langle\chi\rangle^{(p-1)s}\)，后者的 Sen 权 \(-(p-1)s\) 不是整数，所以极限甚至不是 Hodge–Tate 的。权 \(k_n\) 无界，极限就失去了晶体性。

## 在本问题中的作用

(Lim) 是 (LG) 全部奇秩情形的来源，偶秩再经减法原理得到（[[lg-construction-architecture]]）。这一套 \(\ell\) 进插值替代了经典路线中的特征簇与 \(p\) 进族。它是承重点 (E) 中只读到陈述的阶段之一（[[load-bearing-e-galois-bc]]）。

## 出处

- 不同权的同余与 \(p\) 进族：Serre 1973（\(p\) 进模形式）；Hida 1986；Emerton 2006（完备上同调）。晶体表示的极限：Berger 2004。Sen 理论：Sen 1980。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CongruenceOddLevel/WtDefs.lean`（`WtTo`、`GapWt`、`WtLacEx`：(Lac)）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/WeightCharacters/LadicWeightEmbeddingOverPlace.lean`（`wtLacEx_holds`）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWU4OfLimWU3.lean`（`CongUW4`、`CongFinOdd`、`LimWU4`、`LimFinOdd`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CongruenceOddLevel/CongFinOddOfLvLac.lean`（`congFinOdd_of_ex`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TraceLimits/LimFinOddOf.lean`（`limFinOdd_of`）；`src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/JointApproxOfMem.lean`（`GlobalTheory.CongPhi.ClosedPhi`、`JointApprox`：路线所用的 (Cl)）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ClosedPhiFunctoriality/ClosedPhiHolds.lean`（`congPhi_holds`：由关于迹的闭性推出）。
