## 陈述

阿贝尔簇与阿贝尔概形有下面这些基本事实：挠点的个数、de Rham 上同调、沿除幂加厚的形变理论，以及主极化的截面（[[abelian-varieties]]）。设 \(R\to R_0\) 是满射，核 \(I\) 带幂零的除幂结构，\(A_0\) 是 \(R_0\) 上相对维数 \(g\) 的阿贝尔概形，\(H^1_{\mathrm{dR}}\) 是第一 de Rham 上同调，\(\operatorname{Fil}\) 是 Hodge 滤过。

**定理 1**。设 \(k\) 代数闭，\(A/k\) 是 \(g\) 维阿贝尔簇，\(n\) 在 \(k\) 中可逆。则 \(\#A[n](k)=n^{2g}\)。

**定理 2**（阿贝尔概形的 de Rham 上同调）。\(H^1_{\mathrm{dR}}(A/R)\) 是秩 \(2g\) 的局部自由模，与基变换相容；\(\operatorname{Fil}\) 是秩 \(g\) 的直和项，Lie 代数的序列 \(0\to\omega_{A/R}\to H^1_{\mathrm{dR}}(A/R)\to\operatorname{Lie}(A^\vee/R)\to0\) 正合；沿幂零除幂加厚有晶体刚性；极化给出的配对使 \(\operatorname{Fil}\) 迷向。

**定理 3**（Grothendieck、Messing）。对 \(A_0\) 的任一提升 \(A'\)，晶体同构 \(H^1_{\mathrm{dR}}(A'/R)\cong H^1_{\mathrm{cris}}(A_0/R)\) 是双射。对其中提升 \(\operatorname{Fil}(A_0)\) 的任一直和项 \(F\)，存在 \(A_0\) 的提升 \(A\)，其 Hodge 滤过经晶体同构对应 \(F\)；这给出提升与 Hodge 滤过的容许提升之间的一一对应。同态 \(f_0\colon A_0\to B_0\) 若保持所选的滤过，则唯一地提升。\(p\) 可除群的 Grothendieck–Messing 定理还要求 \(p\) 在 \(R\) 中幂零；对阿贝尔概形，经由泛向量扩张，只要除幂幂零就够了。

**定理 4**。设 \(k\) 代数闭，\((A,L)\) 是主极化阿贝尔簇。则 \(\dim H^0(A,L)=1\)。在 \(\mathbb C\) 上更一般地，\(A=V/\Lambda\)，\(L\) 的 Riemann 型为 \(E\) 时，\((\dim H^0(A,L))^2=[\Lambda^\vee:\Lambda]\)（Frobenius），\(\Lambda^\vee\) 是 \(\Lambda\) 关于 \(E\) 的对偶格。

### 主线所用的形式

主线不用定理 2 与定理 3。定理 1 以复一致化的形式出现：若 \(V/L\cong A(O)\) 是 \(\mathbb C\) 的一个赋值环 \(O\) 上交换群概形的一致化，则 \(A(O)\) 中被 \(m\ne0\) 零化的点恰有 \(m^{2\dim V}\) 个。定理 4 以 Frobenius 维数公式的形式出现，不用辛基：对正 Riemann 型的 Appell–Humbert 数据，theta 函数空间的维数的平方等于格在其对偶中的指标，对偶格的扭平移不可约地作用。形变只用一个切空间的界：带 \(\mathcal O_E\) 作用的 PEL 对象的一阶形变至多有 \(n-1\) 个参数，由 Drinfeld 的提升引理与 \(w\) 挠点的计数证明。

## 例子

\(g=1\)，\(E\colon y^2=x^3-x\) 定义在 \(\mathbb C\) 上，\(n=2\)。\(2\) 阶点是 \(y=0\) 的点 \((0,0),(1,0),(-1,0)\)，加上原点 \(O\)，共 \(4=2^{2\cdot1}\) 个，这是定理 1。

\(E\) 的主极化对应线丛 \(L=\mathcal O(O)\)。\(H^0(E,\mathcal O(O))\) 是只在 \(O\) 处至多有一阶极点的函数，只有常数（椭圆曲线上没有只有一个单极点的函数），所以维数是 \(1\)，这是定理 4。对比 \(\mathcal O(2O)\)：\(H^0\) 由 \(1,x\) 张成，维数 \(2=\deg\)，与 Riemann–Roch 一致。

## 在本问题中的作用

这些形式用在定酉群特征形式的 Galois 表示的几何构造中（[[shimura-in-lib]]、[[galois-reps-definite-unitary]]）：Frobenius 维数公式与挠点的计数用于 theta 函数与 theta-null 嵌入，切空间的界说明 theta-null 点的闭包是光滑的，Kuga–Sato 型的整模型就建在它上面（[[kuga-sato-varieties]]）。阿贝尔概形的 de Rham 上同调与 Grothendieck–Messing 理论不用。

## 出处

- Grothendieck 1970（Actes ICM，形变理论）；Messing 1972（LNM 264）；Mazur–Messing 1974（LNM 370，泛向量扩张）；Mumford 1970（阿贝尔簇）；Katz 1981（LNM 868，Serre–Tate 局部模与 Drinfeld 引理）；Frobenius 1884（theta 函数的维数）；Birkenhake–Lange 2004（3.2.7、4.1.5、6.4）。
- Lean（提交 `72fead10`）：`Lib/Shimura/Uniformisation/HolomorphicFamilies.lean`（`New.Uniformisation.card_torsion`：挠点的个数）；`Lib/Shimura/ComplexTheta/DimensionFormula.lean`（`New.IsAppellHumbert.finrank_sq_eq_relIndex`：Frobenius 维数公式）；`Lib/Shimura/Deformation/TangentBound.lean`（`New.Variety.finrank_tangent_le_card_index_sub_one`：切空间的界）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 及其出处说明，第 480 页。
