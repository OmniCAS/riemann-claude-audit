## 陈述

这一束是一般线性群的整体尖表示的八条：Harish-Chandra 有限性、尖谱的离散分解、重数一、Jacquet–Shalika 的强重数一与 Satake 参数的界、Gelfand–Kazhdan 定理，以及定号酉群到 \(\mathrm{GL}_n\) 的基变换的两种形式（[[automorphic-forms-adelic]]、[[isobaric-base-change-bc]]）。

记 \(E\) 为全复数域，\(\mathbb A_E\) 为它的 adele 环，\(K_\infty=\prod_{v\mid\infty}\mathrm U(a)\)。\(\mathrm{GL}_a(\mathbb A_E)\) 上的**自守形式**是光滑函数，在 \(\mathrm{GL}_a(E)\) 的左平移下不变，在某个开子群 \(L\subset\mathrm{GL}_a(\mathbb A_{E,f})\) 的右平移下不变，\(K_\infty\) 有限、包络代数的中心 \(\mathfrak Z\) 有限，并且中等增长；若沿每个标准极大抛物子群的常数项为零，称为**尖形式**。**尖表示**是尖形式空间中一个不可约的 \((\mathfrak g,K_\infty)\times\mathrm{GL}_a(\mathbb A_{E,f})\) 子模；这里不固定中心特征。若尖表示 \(\pi\) 在有限位 \(w\) 处不分歧，记 \(B_w(\pi)\) 为它的 Satake 参数（\(a\) 个非零复数的多重集）。\(\theta(g)={}^tg^{-1}\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L143 \(\mathrm{GL}_a\) 上自守形式的有限性 | 给定开子群 \(L\)、\(K_\infty\) 的有限维连续表示 \(\rho\) 与每个复嵌入 \(\tau\) 处的无穷小特征 \(c\)：在 \(L\) 下不变、\(K_\infty\) 型含于 \(\rho\)、在 \(\tau\) 处的 Capelli 元以 \(c\) 为特征值的自守形式张成有限维空间 | B2、B7；经 L68 | 特殊情形（全复域） | {{status:classical}} |
| L154 \(\mathrm{GL}_a\) 的尖谱 | 令 \(\Gamma\) 由 \(\mathrm{GL}_a(E)\) 与无穷处的标量 \(e\) 生成。(i) \(L^2_{\mathrm{cusp}}(\Gamma\backslash\mathrm{GL}_a(\mathbb A_E))\) 是不可约子表示的 Hilbert 直和，每个不可约酉表示出现有限次；(ii) 每个不可约子表示 \(H\) 的 \(K\) 有限向量恰好是一个尖表示，它在 \(H\) 中稠密；(iii) 若 \(|\varphi|\) 在无穷处正实标量的平移下不变，尖形式 \(\varphi\) 有界 | B2 | 特殊情形（全复域） | {{status:classical}} |
| L160 重数一 | 两个尖表示若作为 \((\mathfrak g,K_\infty)\times\mathrm{GL}_a(\mathbb A_{E,f})\) 模同构，就是尖形式空间中的同一个子空间 | 经 L67 | 特殊情形（全复域） | {{status:classical}} |
| L147 Jacquet–Shalika 刚性 | 设 \(\pi_1,\dots,\pi_r\) 与 \(\pi'_1,\dots,\pi'_s\) 是 \(\mathrm{GL}_{m_i}\)、\(\mathrm{GL}_{m'_j}\)（\(m_i,m'_j\ge1\)）的尖表示的同构类。若对几乎所有有限位 \(w\) 有多重集的等式 \(\sum_iB_w(\pi_i)=\sum_jB_w(\pi'_j)\)，则 \(r=s\)，且两族在相差一个排列的意义下相同 | 经 L67、L148 | 特殊情形（全复域） | {{status:classical}} |
| L159 Jacquet–Shalika | L147，并且：若 \(\pi\) 是酉的，则在每个不分歧有限位 \(w\) 上，\(B_w(\pi)\) 的每个元素满足 \(\mathrm Nw^{-1/2}<|\alpha|<\mathrm Nw^{1/2}\) | B2、B7 | 特殊情形（全复域） | {{status:classical}} |
| L148 Gelfand–Kazhdan | 对每个尖表示 \(\pi\)，存在 \(\pi\times\pi\) 上的非退化双线性型 \(B\)，满足 \(B(\pi(g)\varphi,\pi(\theta g)\psi)=B(\varphi,\psi)\)（在 \(K_\infty\) 与 Lie 代数上取 \(\theta\) 诱导的自同构），即 \(\pi^\vee\cong\pi\circ\theta\) | B2；经 L62 | 特殊情形（全复域） | {{status:classical}} |
| L144 同构基变换 (BC) | \(E\) 是 CM 域，\(E/E^+\) 在一切有限位不分歧：定号酉群 \(U_n\) 的每个自守表示 \(\pi\) 有同构基变换数据，即离散自守表示 \(V_i\)（\(\sum_iN_i=n\)）、它们的局部分量 \(\sigma_{i,w}\)，以及每个有限位上 \(\sigma_{1,w}\times\cdots\times\sigma_{c,w}\) 的一个不可约子商 \(P_w\)，在不分歧位、惰性位、分裂位与无穷处与 \(\pi\) 相容 | B2；经 L145 | 较弱 | {{status:classical}} |
| L145 定号酉群的基变换 | 同 L144 的假设：存在 \(V_i\) 与 \(\sigma_{i,w}\)，\(V_i\) 是共轭自对偶尖表示的 Speh 上升；在 \(\pi\) 不分歧的位上乘积 \(\sigma_{1,w}\times\cdots\times\sigma_{c,w}\) 是球表示，在不分歧惰性位上它的 Satake 参数是 \(\pi\) 的参数的基变换，在分裂位上 \(\pi\) 的局部分量是这个乘积；各 \(V_i\) 的无穷小特征之和由 \(\pi\) 的权决定 | B7 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

前六条只对全复域 \(E\) 陈述，经典定理对一切数域成立，所以都是特殊情形。代码的自守形式与尖形式就是通常的定义，只是不固定中心特征；\(L^2\) 空间取在 \(\Gamma\backslash\mathrm{GL}_a(\mathbb A_E)\) 上，\(\Gamma\) 含无穷处标量的一个格，这是使商的体积有限的通常做法。

L143 是 Harish-Chandra 的有限性定理在 \(\mathrm{GL}_a\) 上的形式。无穷小特征用 Capelli 元来写：在每个复嵌入处，Capelli 行列式的系数生成 \(\mathfrak{gl}_a\) 的包络代数的中心。

L154 有三部分：(i) 是尖谱的离散性，(ii) 说每个不可约成分的 \(K\) 有限向量都是尖形式，(iii) 是尖形式的有界性，与 L146 是同一个陈述（[[lit-rapid-decay-cusp-forms]]）。

L160 是重数一定理：尖形式空间中每个尖表示只出现一次。L147 是 Jacquet–Shalika 对同构和的强重数一，即同构表示的分类；只比较几乎所有位的 Satake 参数之和就能决定各个尖的因子。L159 再加上酉尖表示的 Satake 参数的 Jacquet–Shalika 界。

Gelfand–Kazhdan 定理的原始形式是局部的：局部域上 \(\mathrm{GL}_n\) 的不可约容许表示满足 \(\pi^\vee\cong\pi\circ\theta\)。L148 是它的整体形式，可以由每个位上的局部定理得到；代码则由 L147 与 L146 推出它。

L144 与 L145 是定号酉群到 \(\mathrm{GL}_n\) 的弱基变换的两个形式（[[base-change-unitary-gl]]）。L144 比文献弱：在 \(\pi\) 分歧的惰性位上它只给出诱导表示的任意不可约子商，也不断言这些 \(P_w\) 是某个整体同构和的局部分量（[[isobaric-base-change-bc]]）{{status:code-review}}。L145 取整个乘积 \(\sigma_{1,w}\times\cdots\times\sigma_{c,w}\)，它就是同构和 \(V_1\boxplus\cdots\boxplus V_c\) 在 \(w\) 处的分量，结论与已发表的定号酉群弱基变换相同，但只对 \(E/E^+\) 在一切有限位不分歧的定号酉群陈述，所以是特殊情形。代码由 L144 推出 L145：证明表明这个乘积不可约，于是它就是 L144 中的子商。

## 例子

Jacquet–Shalika 的界（L159）在 \(\mathrm{GL}_2\) 上。设 \(\Delta\) 是权 \(12\) 的判别式模形式，\(\tau(5)=4830\)。规范化的 Hecke 特征值是 \(a_5=\tau(5)/5^{11/2}\approx0.6912\)，Satake 参数 \(\alpha,\beta\) 是 \(x^2-a_5x+1\) 的根；因为 \(|a_5|<2\)，它们是一对共轭的单位复数，\(|\alpha|=|\beta|=1\)。代码在全复域上陈述，取 \(E=\mathbb Q(i)\)：\(5=(2+i)(2-i)\) 分裂，\(\Delta\) 的基变换在 \(w=(2+i)\) 处的 Satake 参数与 \(\Delta\) 在 \(5\) 处的相同，\(\mathrm Nw=5\)。L159 要求它们落在 \(5^{-1/2}\approx0.4472\) 与 \(5^{1/2}\approx2.2361\) 之间，确实如此。

这个界是严格的不等式，边界由非尖的表示达到。\(\mathrm{GL}_2(\mathbb A)\) 的平凡表示是酉的自守表示，但不是尖的，它是同构和 \(|\cdot|^{1/2}\boxplus|\cdot|^{-1/2}\)；它在 \(w\) 处的 Satake 参数是 \(\{\mathrm Nw^{1/2},\mathrm Nw^{-1/2}\}=\{2.2361,0.4472\}\)，恰在边界上。L147 说的正是：这个同构和由它在几乎所有位的参数之和唯一决定，它的参数不会在几乎所有位上与一个尖表示的参数相同。

## 在本问题中的作用

这些条目是自守一侧的基本工具：用 Satake 参数识别自守表示（重数一与强重数一），控制自守形式的空间，以及在定号酉群与 \(\mathrm{GL}_n\) 之间转移（[[isobaric-base-change-bc]]、[[lg-construction-architecture]]）。L143、L144、L148、L154、L159 是自守性与 Galois 束 B2 的字段，B2 经非内窥束进入酉群假设束 B7；L143、L145、L159 也是 B7 自己的字段。L147 只用于证明 L67（\(\ell\) 处的局部–整体相容）与 L148，L160 只用于证明 L67；L148 又用于 L62，L143 还用于 L68（[[lit-galois-reps-polarised-pairs]]）；L144 只用于证明 L145。八条都在代码中无条件地证明，不用开放文献陈述 \(O\) {{status:code-review}}；L62 与 L67 依赖 \(O\)，但这是它们自己的证明用到 \(O\)，与这里的条目无关（[[literature-module]]）。

## 出处

- Harish-Chandra 1968（自守形式的有限性）；Borel–Jacquet 1979（自守形式与自守表示的定义）；Gelfand–Piatetski-Shapiro 1963（尖谱的离散性）；Shalika 1974、Piatetski-Shapiro 1979（重数一）；Jacquet–Shalika 1981（Euler 乘积与自守形式的分类，第一篇中 Satake 参数的界，第二篇中同构和的强重数一）；Gelfand–Kazhdan 1975（\(\pi^\vee\cong\pi\circ\theta\)）；Labesse 2011（定号酉群的弱基变换）。
- \(\tau(5)=4830\)：直接由 \(\Delta=q\prod_n(1-q^n)^{24}\) 展开。
- paper-jaswal-zenodo §6（Jacquet–Shalika 的两个定理在全复域上使用；L145 是 CM 域在实子域上不分歧时定号酉群到 \(\mathrm{GL}_n\) 的弱基变换）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；下列路径除注明者外都在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L143 `automorphic_forms_finite_gl_of_literature`；`GlobalTheory.Published.AutomorphicFormsFiniteGL`（`AutomorphicForms₂/ExistsSpanFormsNeBot.lean`）。
  - L154 `cuspidal_spectrum_gl_of_literature`；`GlobalTheory.Published.CuspidalSpectrumGL := CuspDiscreteDecompositionGL ∧ CuspFiniteVectorsGL ∧ CuspFormsBoundedGL`（`AutomorphicForms₂/CuspDiscreteDecompositionGL.lean`；\(\Gamma\) 是 `latticeGL`，无穷处的标量是 `splitCentre`，见 `GaloisCohomology₂/BaseChangeDefiniteUnitary.lean`）。
  - L160 `cuspidal_multiplicity_one_of_literature`；`GlobalTheory.Published.CuspidalMultiplicityOne`（`GaloisCohomology₂/CuspidalMultiplicityOne.lean`）。
  - L147 `jacquet_shalika_rigidity_of_literature`；`GlobalTheory.Published.JacquetShalikaRigidity`（`GaloisCohomology₂/StrongMultiplicityOne.lean`）。
  - L159 `jacquet_shalika_of_literature`；`GlobalTheory.Published.JacquetShalika := JacquetShalikaRigidity ∧ JacquetShalikaBound`（同一文件）。
  - L148 `gelfand_kazhdan_dual_of_literature`，由 L147、L146 经 `PositivityTheory.JMult1.gelfandKazhdanDual_of_rigidity` 推出；`GlobalTheory.Published.GelfandKazhdanDual`（`GaloisGeometry₂/GelfandKazhdanDual.lean`；`Paired`、`invTOp` 在 `src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/DualIsConjByOne.lean`）。
  - L144 `base_change_isobaric`，证明是 `UpperTheory.BaseChangeIdentities.baseChangeN`；`GlobalTheory.Published.BaseChangeIsobaricTransfer := PositivityTheory.Rg.BcN.BaseChangeIsobaricN`（缩写在 `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`）。
  - L145 `base_change_definite_unitary_group_of_literature`，由 L144 经 `UpperTheory.BaseChangeIdentities.definiteN_of` 推出；`GlobalTheory.Published.BaseChangeDefiniteUnitaryGroup := UpperTheory.BaseChangeIdentities.DefiniteN`（`src/Development/AutomorphicArithmetic/Foundations/BaseChangeIdentities/Narrow.lean`，结构 `IsBaseChangeU`）。
  - 尖形式的定义：`GlobalTheory.CuspRep.IsAutForm`、`IsCuspidal`、`CuspSub`、`CG`（`src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/ExpoConjOfIsCsd.lean`），Capelli 元 `cap`（同目录 `ContinuousConjFin.lean`）。
