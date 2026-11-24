## 陈述

这一束是阿贝尔簇与阿贝尔概形的六条基本事实：挠点的个数、de Rham 上同调、主极化的截面，以及沿除幂加厚的形变理论（[[abelian-varieties]]）。设 \(R\to R_0\) 是满射，核 \(I\) 带幂零的除幂结构，\(A_0\) 是 \(R_0\) 上相对维数 \(g\) 的阿贝尔概形，\(H^1_{\mathrm{dR}}\) 是第一 de Rham 上同调，\(\operatorname{Fil}\) 是 Hodge 滤过。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L27 阿贝尔簇的挠点 | \(k\) 代数闭，\(A/k\) 是 \(g\) 维阿贝尔簇，\(n\) 在 \(k\) 中可逆：\(\#A[n](k)=n^{2g}\) | B9 | 忠实 | {{status:classical}} |
| L28 阿贝尔概形的 de Rham 上同调 | 五部分：\(H^1_{\mathrm{dR}}(A/R)\) 局部自由、秩 \(2g\)；\(\operatorname{Fil}\) 是秩 \(g\) 的直和项，Lie 代数的序列正合；与基变换相容；沿幂零除幂加厚的晶体刚性；极化给出的配对使 \(\operatorname{Fil}\) 迷向 | B9；经 L30 | 忠实；概念未展开 | {{status:classical}} |
| L29 阿贝尔概形的提升 | 对 \(A_0\) 的任一提升 \(A'\) 与 \(H^1_{\mathrm{dR}}(A'/R)\) 中提升 \(\operatorname{Fil}(A_0)\) 的直和项 \(F\)，存在提升 \(A\) 使其 Hodge 滤过经晶体同构对应 \(F\)；同态 \(f_0\colon A_0\to B_0\) 若保持提升的滤过，则唯一地提升 | 经 L30 | 忠实 | {{status:classical}} |
| L30 Grothendieck 形变理论 | 上一条，再加上：晶体同构 \(H^1_{\mathrm{dR}}(A/R)\cong H^1_{\mathrm{cris}}(A_0/R)\) 是双射，且 \(\operatorname{Fil}(A)\) 是 \(\operatorname{Fil}(A_0)\) 的容许提升 | 协体积界；经 L31 | 忠实 | {{status:classical}} |
| L31 Grothendieck–Messing | L30 在 \(p\) 于 \(R\) 中幂零时的情形 | B9 | 忠实 | {{status:classical}} |
| L32 主极化的截面 | \(k\) 代数闭，\((A,L)\) 是主极化阿贝尔簇：\(\dim H^0(A,L)=1\) | B9 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L29–L31 是 Grothendieck–Messing 理论的三个层次：提升与 Hodge 滤过的提升一一对应，同态的提升由滤过决定，晶体同构本身。L30 不要求 \(p\) 在 \(R\) 中幂零，只要求除幂幂零。\(p\) 可除群的 Grothendieck–Messing 定理要求 \(p\) 幂零，L31 正是加上这一假设的同一陈述；对阿贝尔概形，经由泛向量扩张，形变理论对一般的幂零除幂加厚成立，L30 应与这一形式比较。本书按这一比较判为忠实，没有逐条核对这一形式的全部假设。

L28 的五部分是阿贝尔概形 de Rham 上同调的基本性质。它们写在代码自己定义的 \(H^1_{\mathrm{dR}}\)、Hodge 滤过与晶体同构上，这些定义没有在本页展开，判定栏标“概念未展开”（[[bespoke-notions-caveat]]）。

## 例子

\(g=1\)，\(E\colon y^2=x^3-x\) 定义在 \(\mathbb C\) 上，\(n=2\)。\(2\) 阶点是 \(y=0\) 的点 \((0,0),(1,0),(-1,0)\)，加上原点 \(O\)，共 \(4=2^{2\cdot1}\) 个，这是 L27。

\(E\) 的主极化对应线丛 \(L=\mathcal O(O)\)。\(H^0(E,\mathcal O(O))\) 是只在 \(O\) 处至多有一阶极点的函数，只有常数（椭圆曲线上没有只有一个单极点的函数），所以维数是 \(1\)，这是 L32。对比 \(\mathcal O(2O)\)：\(H^0\) 由 \(1,x\) 张成，维数 \(2=\deg\)，与 Riemann–Roch 一致。

## 在本问题中的作用

这一束服务于 Shimura 簇上尖形式格的协体积界（[[cusp-form-covolume-bound]]）：酉 Shimura 簇参数化带附加结构的阿贝尔概形，它们的 de Rham 上同调与 Hodge 滤过给出 Hodge 丛，形变理论描述这些对象在除幂加厚上的提升（[[shimura-varieties]]）。L30 是协体积界的十五个输入之一，直接进入最终蕴含（[[open-literature-statements]]）；L27、L28、L31、L32 是算术几何束 B9 的字段。六条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Mumford 1970（挠点、主极化的截面）；Berthelot–Breen–Messing 1982（阿贝尔概形的 de Rham 上同调与晶体）；Grothendieck 1970；Messing 1972；Mazur–Messing 1974（泛向量扩张与形变）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L27 `ab_mul_n_st_of_literature`；`GlobalTheory.Published.AbMulNSt`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Landherr₂/DimEqZero.lean`）。
  - L28 `abelian_de_rham_of_literature`；`AbelianDeRham.AbelianDeRham := Free ∧ Hodge ∧ BaseChange ∧ Rigid ∧ Duality`（`…/PublishedTheorems/Divisors₂/CrysToDRBijective.lean`）。
  - L29 `abelian_lifting_of_literature`；`GlobalTheory.Published.AbelianLifting`（`…/Divisors₂/AbelianLifting.lean`）。
  - L30 `grothendieck_deformation_of_literature`，由 L28 与 L29 推出；`GlobalTheory.Published.GrothendieckDeformation`（`…/Divisors₂/GrothendieckDeformation.lean`），`GrothendieckMessing.At := Canonical ∧ LiftObj ∧ LiftHom`（`…/Divisors₂/CanonicalOfAbelianDeRham.lean`）。
  - L31 `grothendieck_messing_of_literature`，由 L30 推出；`GrothendieckMessing`（同一文件，多一个假设 `IsNilpotent (p : R)`）。
  - L32 `principal_polarisation_one_section_of_literature`；`GlobalTheory.Published.principalPolarisationOneSection`（`…/PublishedTheorems/AbelianLaws/PrincipalPolarisationOneSection.lean`）。
