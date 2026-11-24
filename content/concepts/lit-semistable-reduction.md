## 陈述

这一束是阿贝尔概形的退化与对偶：半阿贝尔概形同态的延拓、Lie 代数的半负性、半稳定约化、对偶阿贝尔概形与 Zarhin 技巧（[[abelian-varieties]]）。**半阿贝尔概形**是光滑、纤维连通的交换群概形，每个几何纤维是阿贝尔簇被环面的扩张。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L33 半阿贝尔同态的延拓 | \(S\) 是 Noether 正规概形，\(U\subset S\) 稠密开集，\(G,H\) 是 \(S\) 上的半阿贝尔概形：\(G_U\to H_U\) 的每个群同态唯一地延拓为 \(G\to H\) | B9 | 忠实 | {{status:classical}} |
| L34 Lie 代数的半负性 | \(k\) 特征零，\(C/k\) 是光滑射影几何连通曲线，\(G/C\) 是半阿贝尔概形：\(\operatorname{Lie}G\) 的每个子向量丛 \(W\) 满足 \(\deg\det W\le0\) | 协体积界 | 忠实 | {{status:classical}} |
| L35 半稳定约化 | \(K/\mathbb Q_p\) 有限，\(A/K\) 是主极化阿贝尔簇：存在有限扩张 \(K'/K\) 与 \(\mathcal O_{K'}\) 上的半阿贝尔概形，其一般纤维是 \(A_{K'}\) | B9 | 特殊情形 | {{status:classical}} |
| L36 对偶阿贝尔概形 | 对任意概形 \(S\) 上的阿贝尔概形 \(A\)，存在阿贝尔概形 \(B\)（\(A\) 有常相对维数 \(g\) 时 \(B\) 也是）与 \(A\times B\) 上的线丛 \(P\)，使 \(B\) 是 \(A\) 的对偶、\(A\) 是 \(B\) 的对偶（\(P\) 与其转置） | 经 L37 | 忠实 | {{status:classical}} |
| L37 Zarhin 技巧 | \(C\) 是带赋值的代数闭域，\(R\) 是其赋值环，\(A/R\) 是带相对丰富线丛的阿贝尔概形：存在主极化阿贝尔概形 \(P/R\) 与同态 \(i\colon A\to P\)、\(r\colon P\to A\)，\(r\circ i=\mathrm{id}_A\) | 协体积界 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

L33 是正规基上半阿贝尔概形同态的延拓定理。L34 等价于 \(\omega_G=(\operatorname{Lie}G)^\vee\) 是 nef 的，即特征零中半阿贝尔概形的 Hodge 丛半正。

L35 只对 \(p\) 进域上的主极化阿贝尔簇陈述；半稳定约化定理对任意离散赋值环的分式域上的任意阿贝尔簇成立，所以是特殊情形。L37 只对代数闭赋值域的赋值环陈述；Zarhin 技巧（\((A\times A^\vee)^4\) 带主极化，\(A\) 是它的直和项）对任意带极化的阿贝尔概形成立，所以也是特殊情形。

L36 断言对任意基概形，对偶都是阿贝尔概形，并且双对偶成立。经典理论中对偶先作为代数空间得到，再由“阿贝尔代数空间是概形”这条定理成为阿贝尔概形，这对任意基概形都成立；只在射影情形或正规基上才有的是对偶的射影性，L36 不涉及射影性。下一小节说明代码的“对偶”就是经典的对偶，所以 L36 是经典定理本身。

### L36：代码的对偶与经典的对偶

设 \(A/S\) 是阿贝尔概形，即光滑、真、纤维几何连通的交换群概形，\(m\) 是群律。对 \(S\)-概形 \(T\)，称 \(A\times_ST\) 上的线丛 \(M\) 是**本原的**，如果在 \(A\times_SA\times_ST\) 上
\[
(m\times1)^*M\cong p_{13}^*M\otimes p_{23}^*M ;
\]
等价地，对每个 \(S\)-概形 \(Y\) 与 \(a,a'\in A(Y)\)、\(t\in T(Y)\)，\((a+a',t)^*M\cong(a,t)^*M\otimes(a',t)^*M\)（取 \(Y=A\times_SA\times_ST\) 与投影即回到前一种说法）。代码中的线丛由 Zariski 开覆盖上的转移函数给出，同构是相差一个上边缘，所以 \(\operatorname{Pic}\) 就是通常的 Picard 群。代码说 \((B,P)\) 是 \(A\) 的对偶，指 \(P\) 是 \(A\times_SB\) 上的本原线丛，在 \(A\times_S\{0\}\) 上平凡，并且对每个 \(S\)-概形 \(T\) 与 \(A\times_ST\) 上的每个本原线丛 \(M\)，恰有一个 \(x\colon T\to B\) 使 \(M\cong(1\times x)^*P\)。换言之，\((B,P)\) 表示函子
\[
\mathcal F_A(T)=\{M\in\operatorname{Pic}(A\times_ST):M\ \text{本原}\},
\]
\(P\) 是泛元。L36 断言：对任意概形 \(S\) 与 \(S\) 上的任意阿贝尔概形 \(A\)，这样的 \((B,P)\) 存在，\(B\) 是阿贝尔概形，\(A\) 有常相对维数 \(g\) 时 \(B\) 也是，并且 \((A,P^{\mathrm t})\) 是 \(B\) 的对偶，\(P^{\mathrm t}\) 是 \(P\) 沿 \(B\times_SA\cong A\times_SB\) 的拉回。

经典的对偶 \(A^\vee\) 表示刚化的 \(\operatorname{Pic}^0\) 函子：\(A^\vee(T)\) 是 \(A\times_ST\) 上沿零截面 \(0\times T\) 刚化、在 \(T\) 的每一点 \(t\) 的纤维上属于 \(\operatorname{Pic}^0(A_t)\) 的线丛的同构类，泛元是 Poincaré 丛 \(\mathcal P\)。\(\operatorname{Pic}^0_{A/S}\) 由 Artin 的表示定理是代数空间，而且是阿贝尔代数空间；任意基概形上的阿贝尔代数空间都是概形，所以 \(A^\vee\) 是阿贝尔概形，相对维数与 \(A\) 相同，典范映射 \(A\to A^{\vee\vee}\) 是同构。射影性不总成立：非正规的基上有不射影的阿贝尔概形。

命题　\(\mathcal F_A=A^\vee\)。确切地说，\(A\times_ST\) 上的线丛 \(M\) 本原，当且仅当它沿 \(0\times T\) 平凡且每个纤维 \(M_t\) 属于 \(\operatorname{Pic}^0(A_t)\)；并且 \(\operatorname{Pic}(A\times_ST)\) 中沿 \(0\times T\) 平凡的类与刚化线丛的同构类一一对应。

证明。设 \(M\) 本原。沿 \((0,0,1)\) 拉回得 \(M_0\cong M_0\otimes M_0\)，所以 \(M_0=(0\times1)^*M\) 平凡。在几何点 \(t\) 处把同构限制到 \(A\times\{x\}\times\{t\}\)，得 \(t_x^*M_t\cong M_t\)，对所有 \(x\) 成立，这正是 \(M_t\in\operatorname{Pic}^0(A_t)\) 的刻画。反过来，设 \(M\) 刚化且纤维都在 \(\operatorname{Pic}^0\) 中，则 \(M\cong(1\times f)^*\mathcal P\)，\(f\colon T\to A^\vee\)；本原性在拉回下保持，所以只需证明 \(\mathcal P\) 本原。在 \(A\times_SA\times_SA^\vee\) 上令
\[
D=(m\times1)^*\mathcal P\otimes p_{13}^*\mathcal P^{-1}\otimes p_{23}^*\mathcal P^{-1},
\]
看成第一个因子上的线丛、以 \((a',\xi)\in A\times_SA^\vee\) 为参数的族。\(\mathcal P\) 沿 \(0\times A^\vee\) 刚化，所以 \(D\) 沿第一个因子的零截面刚化；对几何点 \((a',\xi)\)，\(D\) 的纤维是 \(t_{a'}^*\mathcal P_\xi\otimes\mathcal P_\xi^{-1}\)，由于 \(\mathcal P_\xi\in\operatorname{Pic}^0\) 它是平凡的。于是 \(D\) 由一个态射 \(\varphi\colon A\times_SA^\vee\to A^\vee\) 拉回 \(\mathcal P\) 得到，\(\varphi\) 把每个几何点送到 \(0\)，而且 \(D\) 在 \(a'=0\) 处平凡，即 \(\varphi(0,\xi)=0\)。投影 \(A\times_SA^\vee\to A^\vee\) 是真、平坦、纤维几何连通的，\(\varphi\) 把每条纤维压成一点，由刚性引理 \(\varphi(a',\xi)=\varphi(0,\xi)=0\)，所以 \(D\) 平凡，\(\mathcal P\) 本原。最后，\(\pi_*\mathcal O_{A_T}=\mathcal O_T\) 在任意基变换下成立，所以刚化线丛没有非平凡的保刚化自同构，而沿 \(0\times T\) 平凡的线丛的两个刚化只差 \(\Gamma(T,\mathcal O_T)^\times\) 中的元素，可以由 \(\Gamma(A_T,\mathcal O)^\times=\Gamma(T,\mathcal O_T)^\times\) 中的自同构消去。∎

由 Yoneda 引理，表示同一函子的 \((B,P)\) 与 \((A^\vee,\mathcal P)\) 之间有唯一的同构，它把 \(P\) 变成 \(\mathcal P\)。所以代码的对偶在同构意义下唯一地确定经典的对偶，不比经典的概念弱；L36 的三部分，即对偶是阿贝尔概形、相对维数的保持、双对偶，正是经典定理在任意基概形上的陈述。判定：忠实。例如 \(S\) 上的椭圆曲线 \(E\) 是自己的对偶。记 \(\pi\colon E\times_SE\to S\)，\(\omega=0^*\Omega^1_{E/S}\)；\(\mathcal O(\Delta-0\times E-E\times0)\) 在两条零截面上的限制都是 \(\pi^*\omega\)，所以刚化的 Poincaré 丛是 \(P=\mathcal O(\Delta-0\times E-E\times0)\otimes\pi^*\omega^{-1}\)，\(B=E\)，\(x\in E(T)\) 对应 \(\mathcal O([x]-[0])\otimes\pi_T^*0_T^*\mathcal O([0]-[x])\)。

代码中的推导直接把 \(B\) 构造为概形，不经过代数空间：在仿射基 \(\operatorname{Spec}R\) 上，先把 \(A\) 下降到 \(R\) 的某个有限生成 \(\mathbb Z\) 子代数上；在有限型 \(\mathbb Z\) 代数上对闭子概形作 Noether 归纳，假定每个真闭子概形上的表示对象已经存在，构造整体的表示对象。归纳的一步是：基约化时，先局部化到有一个仿射开集与所有纤维相交，再把基正规化为有限个正规整环之积，导子非零；在每个正规整环上这个仿射开集给出相对丰富的线丛，从而有对偶（射影情形）；然后沿导子定义的闭子概形把它们粘合起来，那里的对偶由归纳假设给出；基不约化时，沿一个平方为零的理想提升。这正是经典的策略。接着基变换回 \(R\)，在 \(S\) 的仿射开覆盖上粘合；最后由表示性质得到 \(B\) 上的交换群结构，并由相对维数相等推出双对偶。书中读到归纳一步的结构，没有逐行阅读其中的引理（正规基上相对丰富线丛的存在、沿导子的粘合、平方为零的提升）；判定依据的是陈述与定义的比较，L36 本身是经典定理，由经典文献给出证明。

## 例子

L35：设 \(p\ge5\)，\(E\colon y^2=x^3+p\) 定义在 \(\mathbb Q_p\) 上。它在 \(p\) 处的约化 \(y^2=x^3\) 是尖点，加性约化。在 \(K'=\mathbb Q_p(p^{1/6})\) 上作代换 \(x=p^{1/3}x'\)、\(y=p^{1/2}y'\)，方程变为 \(y'^2=x'^3+1\)，判别式是单位，所以 \(E_{K'}\) 有好约化：阿贝尔簇（这里是椭圆曲线）在有限扩张后获得半阿贝尔（此处是阿贝尔）约化。

L34：设 \(S\to\mathbb P^1\) 是有截面的有理椭圆曲面，奇异纤维都是结点三次曲线（一般的有理椭圆曲面恰有 \(12\) 条这样的纤维），\(G\) 是光滑部分的单位分支，它是 \(\mathbb P^1\) 上的半阿贝尔概形。这时 \(\operatorname{Lie}G=\omega^{-1}\)，\(\deg\omega=\chi(\mathcal O_S)=1\)，所以 \(\deg\operatorname{Lie}G=-1\le0\)。

## 在本问题中的作用

这五条都服务于酉 Shimura 簇上尖形式格的协体积界（[[cusp-form-covolume-bound]]）：在环面紧化的边界上，泛阿贝尔概形退化为半阿贝尔概形，Hodge 丛的度量与次数的控制要用到同态的延拓与 Lie 代数的半负性；Zarhin 技巧把问题归到主极化情形（[[shimura-varieties]]）。L34 与 L37 是协体积界的十五个输入中的两个，直接进入最终蕴含（[[open-literature-statements]]）；L33 与 L35 是算术几何束 B9 的字段；在这一束里 L36 只用来证明 L37；同一条定理还与晶体的光滑提升一起，给出窗口界 (V) 一侧 CM 组的对偶晶体输入。五条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Grothendieck 1972（SGA 7，半稳定约化）；Faltings–Chai 1990（半阿贝尔概形、同态的延拓、对偶）；Faltings 1983、Moret-Bailly 1985（Hodge 丛的半正性）；Zarhin 1974；Mumford 1970（对偶与 Poincaré 丛，用平移刻画 \(\operatorname{Pic}^0\)，域上的双对偶）；Mumford 1965（几何不变量理论第 6 章，刚性引理）；Artin 1969（Picard 函子是代数空间）；Faltings–Chai 1990 第一章定理 1.9（Raynaud 的定理：任意基概形上的阿贝尔代数空间是概形）；本书没有直接查阅 Faltings–Chai，这条引用依 Robert（阿贝尔簇讲义，定理 2.3.2）所述，Oh 的阿贝尔概形讲义也引述这条定理；Robert（定理 2.3.2、2.3.7，由此得到对偶阿贝尔概形）；Raynaud 1970（LNM 119：非射影阿贝尔概形的例子，正规基上的射影性，定理 XI 1.4）；Silverman 2009（例子中的潜在好约化）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L33 `semi_abelian_hom_extension_of_literature`；`GlobalTheory.Published.SemiAbelianHomExtension`（`src/Development/AbelianVarietyTheory/PublishedTheorems/SemiabelianTori/GeometricallyConnectedSplitTorusAff.lean`）。
  - L34 `semi_abelian_lie_seminegative_of_literature`；`GlobalTheory.Published.SemiAbelianLieSeminegative`（`…/PublishedTheorems/Divisors₂/InterNumDetNonposSplitTorus.lean`）。
  - L35 `semistable_reduction_st_of_literature`；`GlobalTheory.Published.SemistableReductionSt`（`…/PublishedTheorems/SemistableReduction₂/SemistableReductionSt.lean`）。
  - L36 `dual_abelian_scheme_of_literature`；`GlobalTheory.Published.DualAbelianScheme`（`…/Divisors₂/ExistsCrystalPairing.lean`）。对偶的定义 `GlobalTheory.AbDual.IsDual`、本原性 `IsAdditive`（`…/PublishedTheorems/Divisors₂/IsAdditiveOfUniversal.lean`）；线丛 `ReciprocityTheory.ChartRestriction.G.Semi.LB`、`LB.IsLB`（Čech 上闭链）与 `GlobalTheory.CechPic.Pic`；阿贝尔概形 `ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme`。证明 `GlobalTheory.dualAbelianScheme`（`…/Proofs/DivisorProofs/DualAbelianSchemeExistsBiduality.lean`）：`GlobalTheory.DualExist.exists_dual`（Zariski 粘合 `GlobalTheory.T.exists_additiveFamily_representative_zariski_glue`），仿射基 `GlobalTheory.DualCon.hasRep_affine`（下降 `GlobalTheory.AbelianLimit.abelianScheme_descends_to_fg_subring`），有限型基 `GlobalTheory.DualConFT.hasRep_of_finiteType`（Noether 归纳 `GlobalTheory.T.hasProperSmoothDualRepresentative_noetherian_induction`），群结构 `GlobalTheory.T.representing_additiveFamilies_isDual_comm`，双对偶 `GlobalTheory.T.isDualAbelianSchemePoincare_swap`。归纳一步 `GlobalTheory.DualCon.Step.step`、`local_rep`（`…/HasProperSmoothDualRepresentativeNoetherianInducBis.lean`）与 `GlobalTheory.DualConStep.step`（`…/HasProperSmoothDualRepresentativeNoetherianInduc.lean`）：`GlobalTheory.T.reduced_finiteType_int_exists_finite_prod_normalDomains_nonzero_conductor`、`hasRepAF_factor`（`GlobalTheory.T.exists_relAmple_of_affineOpen_meets_fibres`、`hasDualRepresentative_of_relAmple_noetherian`）、`GlobalTheory.T.hasRepresentingScheme_pinchedBase`、`GlobalTheory.T.hasProperSmoothDualRepresentative_of_sqZero`。CM 组：`UpperTheory.One.Join.cm_abelian_inputs_from_literature`（`…/DenseThresholdCases/TopMainZj.lean`）的字段 `dual` 用 `UpperTheory.LiteratureTheorems.dual_abelian_scheme_of_open`（同一个 `GlobalTheory.dualAbelianScheme`）与 `GlobalTheory.abelianDualCrystal_of_dual_of_smoothLift`。
  - L37 `zarhin_statement`，由 L36 经 `PositivityTheory.HtPt.Narrow.zarhin` 推出；`GlobalTheory.CompanionTheory.Ar.GR.ZarhinStatement`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Algebra₂/ZarhinStatement.lean`）。
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V12（Zarhin 技巧是协体积分支的叶子之一）。
