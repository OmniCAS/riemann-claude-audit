## 陈述

这一束是实约化群表示论中把 Hilbert 空间表示、光滑表示与 Harish-Chandra 模连起来的七条：Casselman–Wallach 定理、Dixmier–Malliavin 分解、整体化、Harish-Chandra 的解析性与 Harish-Chandra 模、\(K\) 有限向量，以及 Schur 正交关系（[[discrete-series]]）。记号同 [[lit-discrete-series-classification]]；\(\mathfrak g\) 为 Lie 代数，\(V_K\) 为 \(K\) 有限向量。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L106 Casselman–Wallach | \(\sigma\) 为 \(\mathrm U_\varepsilon\) 的不可约酉表示，\(E\) 为中等增长的光滑 Fréchet 表示，\(T_0\colon\sigma_K\to E\) 为 \((\mathfrak g,K)\) 映射：\(T_0\) 唯一地延拓为光滑向量上的连续 \(G\) 映射，像闭，并有 Sobolev 范数的控制 | B7、B8 | 特殊情形 | {{status:classical}} |
| L114 Dixmier–Malliavin | \(G\) 是 \(\mathrm{GL}_n(\mathbb C)\) 的闭子群：每个 \(f\in C_c^\infty(G)\) 是有限个卷积 \(g_i*h_i\) 之和，\(g_i\) 的支集在给定的单位邻域内 | B5、B7、B8 | 特殊情形 | {{status:classical}} |
| L116 整体化 | \(\mathrm U(p,q)\) 的容许表示：闭子表示与 \((\mathfrak g,K)\) 子模对应；无穷小等价的刻画 | B8 | 特殊情形 | {{status:classical}} |
| L117 Harish-Chandra 解析性 | \(\mathrm U(p,q)\) 的容许表示： \(K\) 有限矩阵系数是解析的；相应的子模稠密 | B5、B7 | 特殊情形 | {{status:classical}} |
| L118 Harish-Chandra 模 | 对 \(\mathrm U(p,q)\) 的群数据：不可约酉表示的 \(K\) 有限向量构成 Harish-Chandra 模，\(K\) 有限向量的轨道映射解析 | B7、B8 | 特殊情形 | {{status:classical}} |
| L120 \(K\) 有限向量 | \(\mathrm U_\varepsilon\) 的不可约酉表示：容许；\(K\) 有限向量的轨道映射解析，\(V_K\) 稠密、\(\mathfrak g\) 稳定，作为 \((\mathfrak g,K)\) 模代数不可约 | B8 | 特殊情形 | {{status:classical}} |
| L121 Schur 正交 | \(G\) 局部紧、单模，\(\pi\) 不可约酉，且有一个非零的平方可积矩阵系数：则全部矩阵系数平方可积，存在 \(d>0\) 使 \(\int_G\langle w,\pi(g)v\rangle\overline{\langle w',\pi(g)v'\rangle}\,dg=\langle v',v\rangle\langle w,w'\rangle/d\) | B7、B8 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L106 只对酉的源表示陈述，Casselman–Wallach 定理对任意 Harish-Chandra 模成立；L114 只对线性群陈述，Dixmier–Malliavin 对任意 Lie 群成立；L118、L120 只对 \(\mathrm U(p,q)\) 陈述，相应的结论对一般的实约化群成立。L116、L117 是 Harish-Chandra 关于容许表示的一般结论，也只对 \(\mathrm U(p,q)\) 陈述，写在代码自己的“容许”与“\(K\) 有限”的定义上。这六条都是特殊情形，路线只用它们的这些情形。L121 是平方可积表示的正交关系，常数 \(d\) 就是形式维数（[[lit-discrete-series-classification]] 的 L115）。

## 例子

L121 对紧群：\(G=\mathrm U(1)\)，Haar 测度取 \(d\theta/2\pi\)，\(\pi(e^{i\theta})=e^{ik\theta}\) 作用在 \(\mathbb C\) 上。矩阵系数 \(\langle1,\pi(g)1\rangle=e^{ik\theta}\)，\(\int\lvert e^{ik\theta}\rvert^2\,d\theta/2\pi=1\)，所以 \(d=1=\dim\pi\)：紧群在概率测度下的形式维数就是维数。对 \(\mathrm{SL}_2(\mathbb R)\) 的权 \(k\) 离散序列，\(d=\tfrac{k-1}{4\pi}\)（测度 \(dx\,dy/y^2\)），见 [[lit-discrete-series-classification]] 的例子。

L120 对 \(\mathrm{SL}_2(\mathbb R)\) 的权 \(k\) 全纯离散序列：\(K=\mathrm{SO}(2)\) 有限向量是有限个权 \(k,k+2,k+4,\dots\) 的向量之和，它们在 Hilbert 空间中稠密；\(\mathfrak g\) 中的升算子与降算子在这些权之间移动，降算子在权 \(k\) 上为零，所以 \((\mathfrak g,K)\) 模不可约。

## 在本问题中的作用

路线在酉 Shimura 簇上构造尖形式与 Poincaré 级数，并在主假设表的行函数中求值：这些都要求在 Hilbert 空间表示、光滑向量与 \(K\) 有限向量之间来回，并估计矩阵系数（[[near-orthogonality-theorem-s]]、[[master-hypothesis-list]]）。最终蕴含的消费引理直接读取 \(P\) 中的 Casselman–Wallach 与 Harish-Chandra 模两个字段。七条分布在解析束 B5、酉群假设束 B7 与 theta 局部输入束 B8 中，都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Casselman 1989、Wallach 1992（光滑整体化）；Dixmier–Malliavin 1978；Harish-Chandra 1953（容许表示、解析性、\(K\) 有限向量）；Godement 1952（平方可积表示的正交关系）；Knapp 1986（\(\mathrm{SL}_2(\mathbb R)\) 的例子）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L106 `casselman_wallach_of_literature`；`GlobalTheory.Published.CasselmanWallach`（`AutomorphicForms₂/HasDRepIffHasDerivAt.lean`）。
  - L114 `dixmier_malliavin_factorisation_of_literature`；`Published.DixmierMalliavinFactorisation`（`TwistedTraceFormula/IsClosedEmbeddingOfLocallyCompact.lean`）。
  - L116 `gk_globalisation_of_literature`；`GlobalTheory.Published.GKGlobalisation := AdmissibleClosure ∧ InfinitesimalEquivalence`（`TwistedTraceFormula/IsAdmissibleSubOfFiniteDimensional.lean`）。
  - L117 `harish_chandra_analyticity_of_literature`；`GlobalTheory.Published.HarishChandraAnalyticity := AdmissibleCoefficientsAnalytic ∧ LeviSubmoduleDense`（`TwistedTraceFormula/AdmissibleCoefficientsAnalytic.lean`）。
  - L118 `harish_chandra_modules_of_literature`；`GlobalTheory.Published.HarishChandraModules`（`TwistedTraceFormula/HarishChandraModulesOn.lean`）。
  - L120 `k_finite_vectors_unitary_of_literature`；`GlobalTheory.Published.KFiniteVectorsUnitary`（`TwistedTraceFormula/IsIrrKSubOfIsKTypeOf.lean`）。
  - L121 `schur_orthogonality_square_integrable_of_literature`；`Published.SchurOrthogonalitySquareIntegrable`（`TwistedTraceFormula/SchurOrthogonalitySquareIntegrable.lean`）。
  - 消费引理中的读取：`GlobalTheory.Fc.StageOne.rowFun_at_gridA_alt P.discreteSeriesCover P.harishChandraModules P.cuspRapidDecay P.casselmanWallach …`（`ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`）。
