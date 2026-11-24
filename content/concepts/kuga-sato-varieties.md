## 定义

这一页讲 Galois 表示怎样出现在代数簇的上同调里：Kuga–Sato 簇提供载体，Hecke 对应切出本征块，Eichler–Shimura 同余关系把 Frobenius 与 Hecke 特征值联系起来。另附全纯 Lefschetz 公式，它在路线的几何陈述中用来计算对应的迹。

### Kuga–Sato 簇

设 \(N\ge5\)，\(Y=Y_1(N)\) 是模曲线，\(\pi\colon\mathcal E\to Y\) 是泛椭圆曲线。对 \(k\ge2\)，\((k-2)\) 重纤维积 \(\mathcal E^{k-2}\) 在模曲线的紧化 \(X\) 上有典范的光滑紧化 \(W_k\)，称为 **Kuga–Sato 簇**，它是 \(k-1\) 维光滑射影簇。群 \(\mu_2^{k-2}\rtimes S_{k-2}\) 作用在 \(W_k\) 上；取 \(\epsilon\) 为在 \(\mu_2\) 上恒等、在 \(S_{k-2}\) 上为符号的特征，则
\[
\epsilon\,H^{k-1}_{\mathrm{et}}(W_{k,\bar{\mathbb Q}},\mathbb Q_\ell)\cong H^1_{\mathrm{par}}\bigl(X_{\bar{\mathbb Q}},\operatorname{Sym}^{k-2}R^1\pi_*\mathbb Q_\ell\bigr),
\]
右边是抛物上同调，Hecke 算子作用其上。这样，非平凡权的局部系统的上同调成为一个光滑射影簇的常系数上同调的一块，可以用 Weil 猜想。更一般地，PEL 型 Shimura 簇（例如酉 Shimura 簇，[[shimura-varieties]]）上的泛阿贝尔概形 \(A\to S\) 的纤维幂，配合适当的投影子，实现了任意代数权的局部系统（[[abelian-varieties]]）。

### Hecke 对应与本征块

**Hecke 对应**是一对有限平展映射 \(S\xleftarrow{\,s\,}S_g\xrightarrow{\,t\,}S\)，它在上同调上给出算子 \(T_g=s_*t^*\)。对应定义在底域上，所以 \(T_g\) 与 Galois 作用交换。对一组 Hecke 特征值 \(\theta\)，**本征块**是广义特征子空间的交
\[
H[\theta]=\bigcap_g\bigcup_{m\ge1}\ker\bigl(T_g-\theta(g)\bigr)^m
\]
是 Galois 稳定的子空间，它的半单化就是这组特征值的 Galois 表示的载体（若干份）。

### Eichler–Shimura 同余关系

定理（Eichler–Shimura）。设 \(p\nmid N\)。在 \(X_0(N)\) 模 \(p\) 的约化上，作为对应有 \(T_p=F+F^{\mathrm t}\)，\(F\) 是 Frobenius，\(F^{\mathrm t}\) 是它的转置（Verschiebung）；对 \(X_1(N)\) 要在 \(F^{\mathrm t}\) 上乘以菱形算子 \(\langle p\rangle\)。因此在权 \(2\) 新形式 \(f\) 的本征块上，几何 Frobenius \(\operatorname{Frob}_p\) 满足 \(X^2-a_pX+\psi(p)p=0\)。高维 Shimura 簇上的推广是同余关系：好约化的素数处，Frobenius 被 Hecke 多项式零化；这在 Siegel 情形由 Faltings–Chai 证明，在一些酉的情形由 Bültel–Wedhorn 与 Koskivirta 证明。

### 全纯 Lefschetz 公式

定理（Atiyah–Bott）。设 \(X\) 是紧复流形，\(f\colon X\to X\) 全纯，所有不动点 \(x\) 都非退化（\(\det(1-df_x)\ne0\)，\(df_x\) 作用在全纯切空间上）。则
\[
\sum_q(-1)^q\operatorname{tr}\bigl(f^*\mid H^q(X,\mathcal O_X)\bigr)=\sum_{f(x)=x}\frac1{\det(1-df_x)} .
\]
系数换成全纯向量丛 \(E\) 与提升 \(\varphi\colon f^*E\to E\) 时，右边每项乘以 \(\operatorname{tr}\varphi_x\)。

## 例子

全纯 Lefschetz 公式。\(X=\mathbb P^1\)，\(f(z)=\lambda z\)，\(\lambda\ne0,1\)。不动点是 \(0\) 与 \(\infty\)；在 \(0\) 处 \(df=\lambda\)，在 \(\infty\) 处用坐标 \(w=1/z\)，\(df=\lambda^{-1}\)。右边是
\[
\frac1{1-\lambda}+\frac1{1-\lambda^{-1}}=\frac1{1-\lambda}-\frac{\lambda}{1-\lambda}=1,
\]
左边是 \(\operatorname{tr}(f^*\mid H^0(\mathcal O))=1\)，而 \(H^1(\mathbb P^1,\mathcal O)=0\)。

权 \(4\) 的例子。\(S_4(\Gamma_0(5))\) 是一维的，由 \(f=\eta(\tau)^4\eta(5\tau)^4=q-4q^2+2q^3+8q^4-5q^5-8q^6+6q^7+\cdots\) 张成。\(\rho_f\) 出现在 \(X_1(5)\) 上三维 Kuga–Sato 簇的 \(H^3\) 的 \(\epsilon\) 部分中；在 \(p=2\) 处几何 Frobenius \(\operatorname{Frob}_2\) 在这一块上的特征多项式是 \(X^2+4X+8\)，行列式 \(8=2^3\) 是权 \(4\) 的 \(p^{k-1}\)，并且 \(|a_2|=4\le2\cdot2^{3/2}\approx5.66\)。权 \(2\) 的例子（导子 \(11\) 的椭圆曲线）见 [[galois-reps-automorphic]]。

## 在本问题中的作用

几何陈述 (Geo) 是构造弱局部–整体陈述 (LG) 的第一步（[[geometric-statement-geo]]）。它的语言就是这一页的：一个光滑射影概形连同一族有限平展的 Hecke 对应（代码称之为 Hecke 塔），对应在 \(\ell\) 进上同调上实现的算子 \(T_g\)，本征块 \(H[\theta]\)，以及在其上实现的表示；结论包括分裂位处的 Eichler–Shimura 关系（Frobenius 被 Satake 多项式零化）、\(\ell\) 上方的晶体性与 Hodge–Tate 跳跃。代码对“对应不存在”的情形约定 \(T_g=0\)，本征块取广义特征子空间；这类约定值可能让陈述变空，所以 (Geo) 的结论里另有一个 Hodge–Tate 丰富性条件来排除平凡的表示 {{status:code-review}}。代码对 (Geo) 的证明以全纯 Lefschetz 公式为输入，并证明了这一公式；我们没有在 (Geo) 的陈述中找到“Kuga–Sato”这个名字，所用的概形是不是 Kuga–Sato 型的簇，要读证明才能确定。

## 出处

- Kuga–Sato 簇与高权模形式的 Galois 表示：Deligne 1969（Bourbaki 报告）；Scholl 1990（Invent. Math.，Kuga–Sato 簇的动机）。
- Eichler–Shimura 关系：Shimura 1971；Diamond–Shurman 2005。同余关系的推广：Faltings–Chai 1990；Bültel–Wedhorn 2006；Koskivirta 2014。
- 全纯 Lefschetz 公式：Atiyah–Bott 1967，1968（Ann. of Math.）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/IsGrRefl.lean`（`Nice`：塔光滑、射影、对应有限平展）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/HodgeTrAt.lean`（`IsPiece`、`RepEx`）；`src/Development/AbelianVarietyTheory/Definitions/Divisors/IdTower.lean`（`HTower`、`hop`：对应给出的算子，不存在时取 \(0\)）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/GeometricRealizationOfWeightOne.lean`（`geometric_realization_of_weight_one`：以全纯 Lefschetz 公式为输入）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/WeightOneGeometricRealization.lean`（`weight_one_geometric_realization`：全纯 Lefschetz 公式）。
