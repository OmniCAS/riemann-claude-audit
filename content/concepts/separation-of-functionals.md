## 陈述

主假设表有元素，是整个路线中最大的一步构造（[[master-hypothesis-list]]）。它分五步：泛函的分离；行的有理性；Fourier 系数的拟合与求值网格；开放参数与第三层的链接束；类的选择（[[kits-and-family-assembly]]）。这一页讲前三步，它们都在记录一侧，用的是公理化的 Weil 表示；最后一节列出 theta 对应在整个构造中出现的位置。

### 记录的行

一个记录有一个有限维复的**行空间** \(\mathcal E\)。对每个特征组 \(t\)（参考组 \(\mu_0\) 与各扭位处的组 \(\mu_w\)），有一个**行映射** \(\Theta_t\)，把定义在 \(\mathbb L\) 上的一个向量空间 \(A_t\) 的元素送到 \(\mathcal E\) 中；它由 Weil 表示的 theta 积分给出。另一方面，记录的列 \(\Psi\) 与 theta 数据 \(\Phi\) 给出一族积分 \(f_{\Psi,\Phi}\)：把一个行形式对列 \(\Psi\) 作 theta 积分，再用一个实向量 \(\rho\) 与 theta 系数空间上的一个泛函 \(\xi\) 读出一个数。对第一层的光滑向量 \(w\) 与平凡特征的本征空间中的 \(t\)，记 \(\operatorname{row}(w,t)\) 为相应的行形式。

### 三个陈述

陈述 1（泛函的分离 (SEP)）。对每个 \(\varepsilon>0\) 与每个 \(C_F\ge6510\)，有 \(x_0\)，使对每个尺度 \(x\ge x_0\)、参数为 \(\varepsilon\) 的记录（满足大小条件与 Eisenstein 级数的联系），每个实现、每组常数为 \((1,C_F,b)\) 的网格数据、其上的每个 Weil 表示、每个行体积，以及每个非零的光滑向量 \(w\)，存在实向量 \(\rho\) 与泛函 \(\xi\)，使对平凡特征本征空间中每个非零的 \(t\)，有列 \(\Psi\) 与 theta 数据 \(\Phi\)，积分 \(f_{\Psi,\Phi}\bigl(\rho,\xi;\operatorname{row}(w,t)\bigr)\) 收敛且不为零。

陈述 2（行的有理性）。在构造的每个阶段，有有限个泛函 \(\psi_1,\dots,\psi_N\in\mathcal E^*\)，它们的公共核为零，并且对每个特征组 \(t\) 与每个有理向量 \(x\in A_t\)，\(\psi_i\bigl(\Theta_t(x)\bigr)\in\mathbb L\)（经固定的复嵌入）。

陈述 3（Fourier 系数的拟合与求值网格）。有常数 \(C_{F,0}\) 与 \(C_{F,1}\)：当 \(C_F\ge C_{F,1}\) 时，求值网格的条件在大尺度上成立；当 \(C_F\ge C_{F,0}\) 时，在带网格的点上，目标格 \(R\) 满足斜率界
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname*{mean}_v\log\kappa_v .
\]
构造取 \(C_F=\max(C_{F,0},C_{F,1})\)。

三者在形式陈述中都是定理 {{status:code-review}}。陈述 1 由局部的 theta 输入、不分歧位处的 Howe 对偶与酉群 Siegel–Weil 积分的收敛推出；陈述 2 由测试向量的组装推出，用到 Siegel 集、实 Howe 对偶、Green 的尖特征、文献中的函数方程、theta 积分的比例关系与局部匹配（[[theta-integral-agreement]]）以及陈述 1；陈述 3 用到同样的输入，以及迭代提升的尖形式性与沿链的 seesaw 恒等式（[[seesaw-along-chain]]）。这些证明只读到陈述与调用的结构。陈述 3 中目标格的斜率界属于记录构造的内部包 PC-6（[[package-pc6-record-construction]]），这个包尚未读完。

## 证明

分离与有理性之间的联系是纯线性代数。

引理。设 \(\mathcal E\) 是有限维复向量空间，\(\psi_1,\dots,\psi_N\in\mathcal E^*\) 的公共核为零，\(\mathbb L\subset\mathbb C\) 是子域。令 \(\mathcal E_{\mathbb L}=\{e\in\mathcal E:\psi_i(e)\in\mathbb L\ \text{对一切}\ i\}\)。则 \(\mathcal E_{\mathbb L}\) 是 \(\mathbb L\) 子空间，并且 \(\mathcal E_{\mathbb L}\otimes_{\mathbb L}\mathbb C\to\mathcal E\) 是单射；特别地 \(\dim_{\mathbb L}\mathcal E_{\mathbb L}\le\dim_{\mathbb C}\mathcal E\)。

证明。映射 \(J=(\psi_1,\dots,\psi_N)\colon\mathcal E\to\mathbb C^N\) 是单射，\(\mathcal E_{\mathbb L}=J^{-1}(\mathbb L^N)\cong J(\mathcal E)\cap\mathbb L^N\)。\(\mathbb L^N\) 中 \(\mathbb L\) 线性无关的向量在 \(\mathbb C^N\) 中仍然 \(\mathbb C\) 线性无关（把它们排成矩阵，某个子式非零，这个子式在 \(\mathbb L\) 中计算），所以 \(\bigl(J(\mathcal E)\cap\mathbb L^N\bigr)\otimes\mathbb C\to J(\mathcal E)\) 是单射。∎

所以陈述 2 说的是：有理向量的行像都落在 \(\mathbb L\) 子空间 \(\mathcal E_{\mathbb L}\) 里，而 \(\mathcal E_{\mathbb L}\) 是它所张成的复子空间的一个 \(\mathbb L\) 结构（未必张成整个 \(\mathcal E\)）。这正是定义格 \(R\) 与在其上取有理值的配对所需要的。陈述 1 提供足够多的泛函：它对每个非零的 \(w\) 给出一个泛函，在全部非零的 \(t\) 上不为零；有了足够多这样的泛函，公共核就是零。难处在于证明这些泛函在有理向量上取有理值，那是测试向量的组装。

## 例子

分离不是自动的。秩 \(16\) 的偶幺模正定格有两个类，\(E_8\oplus E_8\) 与 \(D_{16}^+\)。它们的 theta 级数都是权 \(8\) 的 \(\mathrm{SL}_2(\mathbb Z)\) 模形式，常数项为 \(1\)；权 \(8\) 的模形式空间是一维的，所以两者都等于 Eisenstein 级数
\[
E_8(\tau)=1+480\sum_{n\ge1}\sigma_7(n)q^n=1+480q+61920q^2+\cdots .
\]
核对：\(E_8\oplus E_8\) 的范数 \(2\) 的向量有 \(240+240=480\) 个，\(D_{16}^+\) 的有 \(2\cdot16\cdot15=480\) 个。在这个亏格的两个类上的函数空间上，取 \(f(L_1)=|\operatorname{Aut}L_1|\)，\(f(L_2)=-|\operatorname{Aut}L_2|\)，它到 \(\mathrm{SL}_2\) 的 theta 提升是 \(\theta_{L_1}-\theta_{L_2}=0\)：一次的 theta 泛函分不开这两个类。换成 Siegel 模群上更高次数的 theta 级数，它们在次数 \(1,2,3\) 时仍然相同，在次数 \(4\) 时不同。陈述 1 断言的是：在大尺度上，记录一侧的 theta 积分足以把每个非零的行形式分出来。

## 在本问题中的作用

这三步是主假设表元素的构造的前半（[[master-hypothesis-list]]），后半是开放参数、链接束与类的选择（[[kits-and-family-assembly]]）。行的有理性使目标格 \(R\) 与周期配对 \(B_u\) 定义在 \(\mathbb L\) 上（[[bessel-identity]] 的有理性一款）；陈述 3 的斜率界进入可除性链接条件中目标格的大小条件与协体积界（[[divisibility-link-condition]]、[[cusp-form-covolume-bound]]）。

### theta 对应在构造中出现的位置

这条路线常被描述为迭代的 theta 提升（出处见文末）。在形式陈述中，theta 对应出现在四处，性质各不相同。

1. 可除性一侧的列链（[[column-chain]]）：提升的核是由 CM 曲线的 sigma 函数构造的格对 theta 函数，提升是它在原点的导数。把这个核等同于 Weil 表示的 theta 核是假设 (W)，路线没有写出。
2. 记录一侧的 Weil 表示：用公理刻画，存在性有证明。它出现在 CM 点上 theta 核的整性（[[cm-point-theta-kernels]]）、泛函的分离与行映射（本页）、以及沿 theta 链的 seesaw 恒等式（[[seesaw-along-chain]]）中。
3. Rallis 型的步进关系：两个 theta 积分的比例常数在去掉双曲平面时乘上部分 \(L\) 值（[[theta-integral-agreement]]）。
4. Bessel 周期：周期配对等于与 Poincaré 级数内积的非零常数倍，证明经过记录一侧的 Bessel 周期（[[bessel-identity]]）。

第 1 处与其余三处之间的桥只是数的相等（可除性一侧的周期等于记录一侧的列配对），不是映射的等同。

## 出处

- paper-adriazola-route §4.7（记录的构造：四个中间陈述与八步组装；内部包 PC-6 尚未读完），§9（存在性陈述的输入）。
- paper-jaswal-zenodo §4.5（主假设表的主要条件与类的选择）。
- alpoge-remark 第 4 页时间线第 8 条（全定号酉群之间的迭代 theta 提升）。
- Serre 1973（权 \(8\) 的模形式空间、\(E_8\) 格与偶幺模格的 theta 级数）；Conway–Sloane 1999（\(E_8\oplus E_8\) 与 \(D_{16}^+\)）；Igusa 1981（两者的 Siegel theta 级数在次数 \(4\) 时之差是 Schottky 形式）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/BlockTheory/DivisorBase/LevelPlusSubgroup.lean`（`Separates`、`FunctionalsSeparate`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/FunctionalsSeparateOfHoweUnramOfSiegelWeil.lean`（`functionalsSeparate_of_howeUnram_of_siegelWeil`）；`Formalism/LocalToGlobal/IndefiniteReal/RationalAdjoints/RatZOfTests.lean`（`RowTest`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/GeometricWeakTiesOfStrong.lean`（`RowRat`）；`Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/RowRatWOfRowTest.lean`（`rowRatW_of_rowTest`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TestVectorAtDatumOfJoin.lean`（`test_vector_assembly_holds`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FourierCoefficientFitOfJoin.lean`（`fourier_coefficient_fit_of_join_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LeafInfinitePlaceBound.lean`（`ConstantFunctionFits`）；`Formalism/LocalToGlobal/IndefiniteForms/IndefSide.lean`（`FUN`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/EvaluationGridOfJoin.lean`（`evaluation_grid_of_join`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/RowFunAtGridA.lean`（`rowFun_at_gridA_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`（`nonempty_hyps_definite_side_of_closed_bound`，五步的组装）；`Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean`（`IsWeilDatumO`、`thetaKO`）。
