## 陈述

几何陈述 (Geo) 与种子形式陈述 (Seed) 是构造弱局部–整体陈述 (LG) 的前两个阶段（[[lg-construction-architecture]]）：(Geo) 在一个代数簇的上同调中找到与定号酉群的自守表示相伴的 Galois 表示，维数不加控制；(Seed) 从中切出维数恰为 \(a\) 的那一个，代价是只对“缺项权”的形式成立。记号同 [[kuga-sato-varieties]] 与 [[lg-construction-architecture]]：\(E\) 是 CM 域，\(U_a\) 是定号酉群，\(U\) 是它的自守表示。

### Hecke 塔

域 \(k\) 上的 **Hecke 塔**是一个 \(k\) 概形 \(Z\)，连同一族对应 \(Z\xleftarrow{s_g}Y_g\xrightarrow{t_g}Z\)（\(g\in\Gamma\)）。塔称为**好的**，如果 \(Z\) 光滑射影，每个 \(s_g\) 有限平展。\(T_g\) 是对应在 \(Z_{\bar k}\) 的全 \(\ell\) 进上同调上实现的算子；不存在这样的算子时，代码约定 \(T_g=0\)。对特征值的赋值 \(\theta\colon\Gamma\to\bar{\mathbb Q}_\ell\)，本征块 \(H[\theta]\) 是诸 \(T_g\) 关于 \(\theta(g)\) 的广义特征子空间的交。表示 \(\rho\) 称为 \((H,\theta)\) 的一块，如果它是 Galois 群在 \(H[\theta]\) 上某个作用的分级块。约定值 \(T_g=0\) 与空的本征块可能让陈述变空，所以下面的“以 \(U\) 为基”还要求一个 Hodge–Tate 丰富性条件。

### (Geo)

设 \(a\) 是奇数，\(d>0\) 是使 \(\sqrt{-d}\in E\) 的整数，且 \((E,\ell,d)\) 满足代码中的域条件；\(T\) 是不分裂位的有限集；\(w_0,v'\) 是 \(\ell\) 上方两个“相隔”的位，在 \(\mathbb Q(\sqrt{-d})\) 上的限制相同；\(S\) 是有限位集。设 \(U\) 在 \(T\) 之外是自守的，在 \(w_0\) 处是**椭圆型**的（含一个紧开无挠子群的某个特征，而含这个特征的不可约表示都是尖表示），在 \(w_0\) 与 \(S\) 之外是球表示，在 \(v'\) 处有 Satake 参数与缺项权。**(Geo)** 断言：

1. 有某个维数的连续表示 \(\rho\) **以 \(U\) 为基**：它是一个好 Hecke 塔的本征块的一块，并且 Hodge–Tate 丰富；
2. 在每个适当的分裂位 \(w\nmid\ell\)（\(U\) 在那里有 Satake 参数 \(B\)），有以 \(U\) 为基的 \(\rho\) 满足 Eichler–Shimura 关系：\(\rho\) 在 \(w\) 处不分歧，\(\rho(\operatorname{Frob}_w^{-1})\) 被根为算术 Satake 参数的多项式零化；
3. 在 \(\ell\) 上方与 \(w_0,v'\) 相隔、且在 \(\mathbb Q(\sqrt{-d})\) 上与 \(v'\) 同限制的每个有 Satake 参数的位 \(w\)，有以 \(U\) 为基的 \(\rho\) 在 \(w\) 处晶体，\(U\) 的 Hodge–Tate 跳跃都出现在它的跳跃中；也有这样的 \(\rho\)，其晶体 Frobenius 被 Satake 多项式零化。

### (Seed)

**缺项权**：在 \(v'\) 上方的某个嵌入 \(\tau_0\) 处，Hodge–Tate 跳跃 \(j_0<j_1<\dots<j_{a-1}\) 满足 \(j_{i+1}-j_0>a\,(j_i-j_0)\)；在不在 \(w_0,v'\) 上方的嵌入处，权与参考形式 \(U\) 相同。**(Seed)** 断言：对奇数 \(a\) 与上面的数据，有 \(\ell\) 之外的辅助分裂位的有限集 \(Z_0\)，使每个在 \(T\) 外自守、在 \(w_0\) 处椭圆型、权相对 \(U\) 缺项、在 \(w_0\) 与 \(S\) 外是球表示、在 \(v'\) 处有 Satake 参数、并在 \(Z_0\) 处 Satake 参数一般（一个固定的判别式型多项式不为零）的 \(U'\)，都有 \(a\) 维连续半单表示 \(r\)：在几乎所有适当的分裂位，Frobenius 的特征多项式（在 Frobenius 的一个稠密开集上）由 Satake 参数给出；在给定有限集中参数一般的位，Frobenius 特征值由 Satake 参数给出；在 \(\ell\) 上方与 \(w_0,v'\) 相隔的位，\(r\) 晶体且 de Rham，晶体 Frobenius 由 Satake 参数给出。

### 机制

(Geo) 给出的 \(\rho\) 维数可能大于 \(a\)，只知道 Frobenius 被 Satake 多项式零化。(Seed) 的经典思路是：\(Z_0\) 处一般的 Satake 参数把 Frobenius 的特征值分开；缺项的 Hodge–Tate 跳跃与行列式特征决定 \(\rho\) 中哪一个成分是 \(a\) 维的那一个。(Geo) 的证明以全纯 Lefschetz 公式为输入（代码中证明了这一公式，对象是光滑射影复流形），另有 Kodaira–Spencer 型的一步，以及在 \(\ell\) 上方的晶体性、Hodge–Tate 跳跃与晶体 Frobenius 三步比较。全纯 Lefschetz 公式在这里用来把定号酉群的 Hecke 特征值与塔的上同调中的对应的迹联系起来。

### 在路线中的位置

(Seed) 与同余陈述一起推出奇秩的极限陈述 (Lim)（[[limit-statement-lim]]），这是 (LG) 的全部奇秩情形的来源。两个辅助位 \(w_0,v'\) 处不断言任何东西；它们可以变动，所以只要 \(\ell\) 上方有足够多的分裂位，每个给定的位 \(w\) 都能被一对与它相隔的辅助位覆盖。

### 追踪到哪里

(Geo) 与 (Seed) 的陈述已读，上面是它们的内容；两者都是代码中的定理，(Geo) 的证明由全纯 Lefschetz 公式与上面的几步组成，这些步骤的证明没有读。所用的好 Hecke 塔是哪一个簇，陈述中没有说；它是否是酉 Shimura 簇上的 Kuga–Sato 型簇，要读证明才知道。没有一份重构写出这一阶段的证明。

## 例子

缺项权。\(a=3\)。跳跃 \((0,4,13)\) 是缺项的：\(j_1-j_0=4>3\cdot0\)，\(j_2-j_0=13>3\cdot4=12\)。\((0,4,12)\) 不是：\(12\not>12\)。缺项的跳跃按几何级数增长，相邻的跳跃之间留出越来越大的空隙。

Eichler–Shimura 关系的形状。若 \(U\) 在分裂位 \(w\) 处的算术 Satake 参数是 \(\alpha_1,\alpha_2,\alpha_3\)，条件 2 说 \(\rho(\operatorname{Frob}_w^{-1})\) 满足 \(\prod_i(X-\alpha_i)\)。\(\rho\) 可以比三维大，例如几份 \(r\) 的直和，或 \(r\) 与其他满足同一多项式的表示的和；(Seed) 的工作正是从中取出恰好三维、Frobenius 特征多项式等于 \(\prod_i(X-\alpha_i)\) 的 \(r\)。

## 在本问题中的作用

这是这条路线获得 Galois 表示的几何来源：没有 Igusa 簇与内窥分类，表示直接从一个带 Hecke 对应的光滑射影概形的上同调中切出。它是承重点 (E) 中尚未读证明的阶段之一（[[load-bearing-e-galois-bc]]）。

## 出处

- paper-jaswal-zenodo §5.3（几何陈述：对奇秩的受限数据给出连续半单的辅助表示，在几乎所有分裂位上 Frobenius 被归一化的 Satake 多项式零化；它们是有限平展对应在 \(\ell\) 进上同调上共同本征空间中 Galois 作用的分级块的扭）。
- 全纯 Lefschetz 公式：Atiyah–Bott 1967，1968。Eichler–Shimura 关系：Shimura 1971。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/HodgeTrAt.lean`（`GeoOne`、`IsPiece`、`PhiK`、`RepEx`、`ESStep`、`CrysStep`、`JumpStep`）；`src/Development/AbelianVarietyTheory/Definitions/Divisors/IdTower.lean`（`HTower`、`hop`、`V`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/IsGrRefl.lean`（`Nice`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/ZetaCharacterDivisibility/InsideRefl.lean`（`VBase`、`HTRichEx`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/GeometricRealizationOfWeightOne.lean`（`geometric_realization_of_weight_one`、`steps_holds`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/WeightOneGeometricRealization.lean`（`geoOne_holds`、`weight_one_geometric_realization`）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWU4OfLimWU3.lean`（`SeedWU4`、`SeedFinOdd`：(Seed) 的陈述）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWPhi.lean`（`GapJ`、`WtLac`：缺项权）；`src/Development/AbelianVarietyTheory/Definitions/Divisors/GenOf.lean`（`TyEll`：椭圆型；`GenOf`：一般的 Satake 参数）。
