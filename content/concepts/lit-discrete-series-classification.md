## 陈述

这一束是实酉群 \(\mathrm U(p,q)\) 的离散序列的九条：存在、分类与参数化、最低 \(K\) 型、对 Hermite 型的无关性、形式维数与全纯离散序列（[[discrete-series]]、[[unitary-groups-upq]]）。设 \(n=p+q\)，\(\varepsilon\in\{\pm\}^n\) 是符号差，\(\mathrm U_\varepsilon=\{g:g^{*}J_\varepsilon g=J_\varepsilon\}\)，\(K=\mathrm U(p)\times\mathrm U(q)\)。**Harish-Chandra 参数**是严格递减的 \(\lambda\in\mathbb R^n\)，各分量属于 \(\mathbb Z+\tfrac{n-1}2\)；\(\rho_n,\rho_c\) 是非紧与紧正根的半和。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L113 \(\mathrm U(p,q)\) 的离散序列存在 | 对每个 \(\varepsilon\) 与参数 \(\lambda\)，存在 \(\mathrm U_\varepsilon\) 的不可约酉表示，矩阵系数平方可积，含 \(K\) 型 \(\lambda+\rho_n-\rho_c\)，且每个 \(K\) 型 \(\mu\) 满足 \(\lVert\mu+2\rho_c\rVert\ge\lVert\lambda+\rho_n-\rho_c+2\rho_c\rVert\) | B8 | 特殊情形 | {{status:classical}} |
| L110 离散序列存在 | 与 L113 同一陈述 | B5、B7、B8 | 特殊情形 | {{status:classical}} |
| L107 离散序列的分类 | 对每个 \(\varepsilon,\lambda\) 有平方可积的不可约酉表示 \(\pi_{\varepsilon,\lambda}\)，无穷小特征为 \(\lambda\)，最低 \(K\) 型 \(\lambda+\rho_n-\rho_c\) 唯一，其余 \(K\) 型是它加正根的非负整组合；每个平方可积不可约酉表示都酉等价于某个 \(\pi_{\varepsilon\circ s,\mu}\) | B5、B7 | 特殊情形；较弱（其余 \(K\) 型的界） | {{status:classical}} |
| L108 离散序列的参数化 | 对 \(\mathrm U(p,q)\) 的群数据，参数到离散序列有一个映射，每个离散序列酉等价于其中之一 | B7、B8 | 特殊情形 | {{status:classical}} |
| L109 参数化（存在部分） | 每个参数都由某个离散序列实现 | B7、B8 | 特殊情形 | {{status:classical}} |
| L111 Hermite 唯一性 | 若两个 Hermite 型都等价于 \(J_\varepsilon\)，同一参数的离散序列经共轭后酉等价 | B8 | 特殊情形 | {{status:classical}} |
| L112 最低 \(K\) 型 | 参数为 \(\lambda\) 的离散序列含最低 \(K\) 型；参数相同的两个离散序列酉等价 | B8 | 特殊情形 | {{status:classical}} |
| L115 形式维数 | 以紧对偶 \(\mathrm U(n)\) 规范化 Haar 测度后，\(\pi_{\varepsilon,\lambda}\) 的形式维数是 \(\prod_{a<b}\lvert\lambda_a-\lambda_b\rvert\big/\prod_{a<b}(b-a)\) | B7、B8 | 特殊情形 | {{status:classical}} |
| L119 全纯离散序列 | 参数在全纯 Weyl 室中时，离散序列是最低权表示 | B8 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

Harish-Chandra 的离散序列理论与 Schmid 的最低 \(K\) 型定理对一切有紧 Cartan 子群的实约化群成立；这里只对 \(\mathrm U(p,q)\) 陈述，所以都是特殊情形，而路线只用到 \(\mathrm U(p,q)\)。L107 对其余 \(K\) 型的界允许全部正根，而 Schmid 的定理只用非紧正根；所以在这一点上它比原定理弱，判定为特殊情形且较弱。L113 用 Vogan 的范数刻画表述最低 \(K\) 型。L110 与 L113 是同一陈述，代码以两个名字各证明一次。

## 例子

\(n=2\)，\(\varepsilon=(+,-)\)，\(\mathrm U(1,1)\)。参数 \(\lambda=\bigl(\tfrac{k-1}2,-\tfrac{k-1}2\bigr)\)，\(k\ge2\) 为偶数（使分量属于 \(\mathbb Z+\tfrac12\)），对应（限制到 \(\mathrm{SU}(1,1)\cong\mathrm{SL}_2(\mathbb R)\) 上）权为 \(k\) 的全纯离散序列；这时 \(\rho_c=0\)，\(\rho_n=\bigl(\tfrac12,-\tfrac12\bigr)\)，最低 \(K\) 型 \(\lambda+\rho_n=\bigl(\tfrac k2,-\tfrac k2\bigr)\) 在 \(\mathrm{SO}(2)\) 上的权是 \(k\)。L115 给出形式维数 \(\lvert\lambda_1-\lambda_2\rvert/(2-1)=k-1\)；经典公式中权 \(k\) 的离散序列对测度 \(dx\,dy/y^2\) 的形式维数是 \(\tfrac{k-1}{4\pi}\)，与 \(k-1\) 只差测度的规范化常数。

## 在本问题中的作用

酉 Shimura 簇上的尖形式在阿基米德位处的分量是 \(\mathrm U(p,q)\) 的离散序列；路线在主假设表的行函数与 Poincaré 级数的近正交中用到它们的 \(K\) 型、矩阵系数与形式维数（[[discrete-series]]、[[near-orthogonality-theorem-s]]）。九条分布在解析束 B5、酉群假设束 B7 与 theta 局部输入束 B8 中。都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Harish-Chandra 1965、1966（离散序列，形式维数）；Schmid 1975（最低 \(K\) 型与 Blattner 公式）；Vogan 1981（最低 \(K\) 型的范数刻画）；Knapp 1986（\(\mathrm{SL}_2(\mathbb R)\) 的离散序列与形式维数）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L107 `discrete_series_classification_of_literature`；`GlobalTheory.Published.DiscreteSeriesClassification`（`DiscreteSeriesUnitary₂/DiscreteSeriesClassificationIff.lean`）。
  - L108 `discrete_series_cover_of_literature`；`GlobalTheory.Published.DiscreteSeriesCover`（`TwistedTraceFormula/AdmissibleDiscreteSeriesOfHasParam.lean`）。L109 `discrete_series_cover_exists_of_literature`；`GlobalTheory.Published.DiscreteSeriesCoverExists`（`AutomorphicForms₂/DiscreteSeriesCoverExistsIff.lean`）。
  - L110 `discrete_series_exists_of_literature`；`GlobalTheory.Published.DiscreteSeriesExists := DiscreteSeriesUpqExists`（`AutomorphicForms₂/DsExistsOfDiscreteSeriesExists.lean`）。L113 `discrete_series_upq_exists_of_literature`；`GlobalTheory.Published.DiscreteSeriesUpqExists`（`AutomorphicForms₂/DiscreteSeriesUpqExistsIffDsExists.lean`）。
  - L111 `discrete_series_hermitian_unique_of_literature`；`GlobalTheory.Published.DiscreteSeriesHermitianUnique`（`TwistedTraceFormula/DiscreteSeriesHermitianUniqueOfClassification.lean`）。L112 `discrete_series_lowest_k_type_of_literature`；`GlobalTheory.Published.DiscreteSeriesLowestKType`（`TwistedTraceFormula/DiscreteSeriesLowestKTypeOfClassification.lean`）。
  - L115 `formal_degree_compact_dual_of_literature`；`GlobalTheory.Published.FormalDegreeCompactDual`（`AutomorphicForms₂/FormalDegreeCompactDualIff.lean`）。
  - L119 `holomorphic_discrete_series_of_literature`；`GlobalTheory.Published.HolomorphicDiscreteSeries`（`TwistedTraceFormula/HolomorphicDiscreteSeries.lean`）。
- paper-jaswal-zenodo §6 表 2（离散序列与最低 \(K\) 型：Special，只对 \(\mathrm U(p,q)\)；其余 \(K\) 型的界允许全部正根）。
