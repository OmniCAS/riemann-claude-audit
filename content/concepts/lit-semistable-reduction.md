## 陈述

这一束是阿贝尔概形的退化与对偶：半阿贝尔概形同态的延拓、Lie 代数的半负性、半稳定约化、对偶阿贝尔概形与 Zarhin 技巧（[[abelian-varieties]]）。**半阿贝尔概形**是光滑、纤维连通的交换群概形，每个几何纤维是阿贝尔簇被环面的扩张。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L33 半阿贝尔同态的延拓 | \(S\) 是 Noether 正规概形，\(U\subset S\) 稠密开集，\(G,H\) 是 \(S\) 上的半阿贝尔概形：\(G_U\to H_U\) 的每个群同态唯一地延拓为 \(G\to H\) | B9 | 忠实 | {{status:classical}} |
| L34 Lie 代数的半负性 | \(k\) 特征零，\(C/k\) 是光滑射影几何连通曲线，\(G/C\) 是半阿贝尔概形：\(\operatorname{Lie}G\) 的每个子向量丛 \(W\) 满足 \(\deg\det W\le0\) | 协体积界 | 忠实 | {{status:classical}} |
| L35 半稳定约化 | \(K/\mathbb Q_p\) 有限，\(A/K\) 是主极化阿贝尔簇：存在有限扩张 \(K'/K\) 与 \(\mathcal O_{K'}\) 上的半阿贝尔概形，其一般纤维是 \(A_{K'}\) | B9 | 特殊情形 | {{status:classical}} |
| L36 对偶阿贝尔概形 | 对任意概形 \(S\) 上的阿贝尔概形 \(A\)，存在同维数的阿贝尔概形 \(B\) 与 \(A\times B\) 上的线丛 \(P\)，使 \(B\) 是 \(A\) 的对偶、\(A\) 是 \(B\) 的对偶（\(P\) 与其转置） | 经 L37 | 未判定（代码的对偶概念未与经典的比较） | {{status:unverified}} |
| L37 Zarhin 技巧 | \(C\) 是带赋值的代数闭域，\(R\) 是其赋值环，\(A/R\) 是带相对丰富线丛的阿贝尔概形：存在主极化阿贝尔概形 \(P/R\) 与同态 \(i\colon A\to P\)、\(r\colon P\to A\)，\(r\circ i=\mathrm{id}_A\) | 协体积界 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

L33 是正规基上半阿贝尔概形同态的延拓定理。L34 等价于 \(\omega_G=(\operatorname{Lie}G)^\vee\) 是 nef 的，即特征零中半阿贝尔概形的 Hodge 丛半正。

L35 只对 \(p\) 进域上的主极化阿贝尔簇陈述；半稳定约化定理对任意离散赋值环的分式域上的任意阿贝尔簇成立，所以是特殊情形。L37 只对代数闭赋值域的赋值环陈述；Zarhin 技巧（\((A\times A^\vee)^4\) 带主极化，\(A\) 是它的直和项）对任意带极化的阿贝尔概形成立，所以也是特殊情形。

L36 对任意基概形断言对偶是阿贝尔概形。代码的阿贝尔概形是光滑、真、几何连通的群概形，不要求射影；对偶由一个泛性质给出：\(A\times B\) 上的线丛 \(P\) 是加性的、沿零截面平凡，并且对每个 \(T\)，\(A\times T\) 上每个加性线丛都唯一地是 \(P\) 沿某个 \(T\to B\) 的拉回。文献中对偶一般先作为代数空间存在，在 \(A\) 射影时是概形。代码的陈述比这更一般，而它的“加性”与对偶的定义没有与经典的 Picard 函子比较，所以本页对 L36 不作判定。

## 例子

L35：设 \(p\ge5\)，\(E\colon y^2=x^3+p\) 定义在 \(\mathbb Q_p\) 上。它在 \(p\) 处的约化 \(y^2=x^3\) 是尖点，加性约化。在 \(K'=\mathbb Q_p(p^{1/6})\) 上作代换 \(x=p^{1/3}x'\)、\(y=p^{1/2}y'\)，方程变为 \(y'^2=x'^3+1\)，判别式是单位，所以 \(E_{K'}\) 有好约化：阿贝尔簇（这里是椭圆曲线）在有限扩张后获得半阿贝尔（此处是阿贝尔）约化。

L34：设 \(S\to\mathbb P^1\) 是有截面的有理椭圆曲面，奇异纤维都是结点三次曲线（一般的有理椭圆曲面恰有 \(12\) 条这样的纤维），\(G\) 是光滑部分的单位分支，它是 \(\mathbb P^1\) 上的半阿贝尔概形。这时 \(\operatorname{Lie}G=\omega^{-1}\)，\(\deg\omega=\chi(\mathcal O_S)=1\)，所以 \(\deg\operatorname{Lie}G=-1\le0\)。

## 在本问题中的作用

这五条都服务于酉 Shimura 簇上尖形式格的协体积界（[[cusp-form-covolume-bound]]）：在环面紧化的边界上，泛阿贝尔概形退化为半阿贝尔概形，Hodge 丛的度量与次数的控制要用到同态的延拓与 Lie 代数的半负性；Zarhin 技巧把问题归到主极化情形（[[shimura-varieties]]）。L34 与 L37 是协体积界的十五个输入中的两个，直接进入最终蕴含（[[open-literature-statements]]）；L33 与 L35 是算术几何束 B9 的字段；L36 只用来证明 L37。五条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Grothendieck 1972（SGA 7，半稳定约化）；Faltings–Chai 1990（半阿贝尔概形、同态的延拓、对偶）；Faltings 1983、Moret-Bailly 1985（Hodge 丛的半正性）；Zarhin 1974；Mumford 1970（对偶与 Poincaré 丛）；Silverman 2009（例子中的潜在好约化）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L33 `semi_abelian_hom_extension_of_literature`；`GlobalTheory.Published.SemiAbelianHomExtension`（`src/Development/AbelianVarietyTheory/PublishedTheorems/SemiabelianTori/GeometricallyConnectedSplitTorusAff.lean`）。
  - L34 `semi_abelian_lie_seminegative_of_literature`；`GlobalTheory.Published.SemiAbelianLieSeminegative`（`…/PublishedTheorems/Divisors₂/InterNumDetNonposSplitTorus.lean`）。
  - L35 `semistable_reduction_st_of_literature`；`GlobalTheory.Published.SemistableReductionSt`（`…/PublishedTheorems/SemistableReduction₂/SemistableReductionSt.lean`）。
  - L36 `dual_abelian_scheme_of_literature`；`GlobalTheory.Published.DualAbelianScheme`（`…/Divisors₂/ExistsCrystalPairing.lean`）。
  - L37 `zarhin_statement`，由 L36 经 `PositivityTheory.HtPt.Narrow.zarhin` 推出；`GlobalTheory.CompanionTheory.Ar.GR.ZarhinStatement`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Algebra₂/ZarhinStatement.lean`）。
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V12（Zarhin 技巧是协体积分支的叶子之一）。
