## 陈述

这一束是尖形式的分析：尖函数的有界性与速降及其一致形式、尖谱的迹类性、Harish-Chandra 有限性，以及酉群的约化理论（[[automorphic-forms-adelic]]、[[automorphic-forms-definite-unitary]]）。

记 \(E/F\) 为 CM 扩张，\(V\) 为 \(E\) 上的 Hermite 空间，\(G=\mathrm U(V)\)，在 \(F\) 的每个无穷位取定一个复嵌入。\(G(\mathbb A_F)\) 上的**高度** \(\|g\|\) 是各位处 \(\max(\|g_v\|,\|g_v^{-1}\|)\) 的乘积，**商高度**是 \(\|g\|_{G(F)}=\inf_{\gamma\in G(F)}\|\gamma g\|\)。\(G(\mathbb A_F)\) 上的**自守函数**是连续函数，在 \(G(F)\) 的左平移下不变，在 \(G(\mathbb A_{F,f})\) 的某个开子群的右平移下不变。若它在无穷处光滑，并且有 \(N\) 使对每个 \(X\in U(\mathfrak g_\infty)\) 有 \(|X\varphi(g)|\le C_X\|g\|^N\)，称它**一致中等增长**。若对每个非零的迷向子空间，\(\varphi\) 沿其稳定子群的幺幂根 \(N_P\) 的积分 \(\int_{N_P(F)\backslash N_P(\mathbb A_F)}\varphi(ng)\,dn\) 恒为零，称它是**尖**的。若对每个 \(N\)，\(|\varphi(g)|\,\|g\|_{G(F)}^N\) 有界，称它**速降**。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L152 尖形式的速降 | 一致中等增长的尖自守函数速降 | B2、B7、B8；经 L123 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L149 尖函数有界 | 一致中等增长的尖自守函数的每个导数 \(X\varphi\)（\(X\in U(\mathfrak g_\infty)\)）有界 | B8 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L150 一致衰减 | 对开子群 \(U\) 与整数 \(A,N\)，存在有限个 \(X_1,\dots,X_k\in U(\mathfrak g_\infty)\) 与常数 \(C\)：每个在 \(U\) 下不变、光滑、导数的增长指数不超过 \(A\) 的尖自守函数 \(\varphi\)，若 \(|X_l\varphi(g)|\le c_l\|g\|^A\)，则 \(|\varphi(g)|\,\|g\|_{G(F)}^N\le C\sum_lc_l\) | B8 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L151 Sobolev 形式的衰减 | 对 \(U\) 与整数 \(N,M\)，存在 \(d\) 与 \(C\)：对上述 \(\varphi\)，\(\sup_g|\varphi(g)|\,\|g\|_{G(F)}^M\le C\sum_{\deg X\le d}\sup_g|X\varphi(g)|\,\|g\|^{-N}\) | B8 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L146 \(\mathrm{GL}_a\) 尖形式的有界性 | \(E\) 全复：\(\mathrm{GL}_a(\mathbb A_E)\) 上的尖形式 \(\varphi\)，若 \(|\varphi|\) 在无穷处正实标量的平移下不变，则有界 | 经 L148 | 特殊情形（全复域） | {{status:classical}} |
| L153 尖谱的迹类性 | 对 \(G(\mathbb A_F)\) 上每个光滑紧支函数 \(f\)，\(R_{\mathrm{cusp}}(f)\) 是 \(L^2_{\mathrm{cusp}}(G(F)\backslash G(\mathbb A_F))\) 上的迹类算子 | B5、B7、B8 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L158 \(\mathrm U(V)\) 上的 Harish-Chandra 有限性 | 给定开子群 \(U\)、每个无穷位处极大紧子群 \(K_v\cong\mathrm U(p_v)\times\mathrm U(q_v)\) 的有限维连续表示 \(\rho_v\)，以及中心元的特征值 \(c\)：在 \(U\) 下不变、\(K_v\) 型含于 \(\rho_v\)、中心以 \(c\) 作用的光滑自守形式张成有限维空间 | B2、B7、B8 | 特殊情形（\(\mathrm U(V)\)） | {{status:classical}} |
| L161 \(\mathrm U(J)\) 的约化理论 | \(J\) 是 \(E^n\) 上的非退化 Hermite 矩阵，取秩为 \(r\) 的 Witt 标架，\(P\) 是相应的极小抛物子群，\(A\) 是其分裂环面。存在紧子群 \(K\)、\(P(\mathbb A_F)^1\) 中的紧集 \(\Omega\) 与 \(c>0\)，使 Siegel 集 \(\mathfrak S=\Omega A_cK\) 满足：\(G(\mathbb A_F)=P(\mathbb A_F)^1A^{+}K\)；\(\mathfrak S\) 闭且 \(G(\mathbb A_F)=G(F)\mathfrak S\)；\(a^{-1}\Omega a\) 对 \(a\in A_c\) 含于一个固定的紧集；\(\mathfrak S\) 的 Haar 测度有限，\(\mathfrak S\) 上的积分由 \(A_c\) 上带模函数权的积分控制；对 \(g\in\mathfrak S\)、\(\gamma\in G(F)\) 有 \(\|g\|\le C\|\gamma g\|^{A}\)；光滑、中等增长的尖函数在 \(\mathfrak S\) 上速降 | B8 | 特殊情形（\(\mathrm U(J)\)） | {{status:classical}} |

### 与原陈述的差别

除 L146 外，各条都对 CM 扩张上 Hermite 空间的酉群陈述，经典定理对一般的约化群成立，所以都是特殊情形；L146 是 L154 的第三部分，只对全复域上的 \(\mathrm{GL}_a\) 陈述（[[lit-cuspidal-spectrum-gl]]）。代码的自守函数只要求连续、左不变与有水平，不要求 \(K\) 有限或 \(\mathfrak Z\) 有限；L149–L152 只假设光滑与一致中等增长，这正是尖函数速降定理的标准假设。

L152 是经典的速降定理。L150 与 L151 是它的证明给出的一致形式：常数只依赖于水平、指数与有限个导数，可以对一族尖函数同时使用。L149 是速降的推论：导数仍是一致中等增长的尖函数，于是速降，特别地有界。

L153 是经典的结论：光滑紧支函数在尖谱上作用为迹类算子。代码的证明用 Dixmier–Malliavin 分解（[[lit-casselman-wallach]]）把 \(f\) 写成卷积之和，再用 Hilbert–Schmidt 算子之积是迹类算子。L158 是 Harish-Chandra 有限性在酉群上的形式，中心元用 Gelfand 的不变量 \(\operatorname{tr}(E^k)\) 写出。

L161 是约化理论对 \(\mathrm U(J)\) 的情形，和三条相关的事实写成一条：Siegel 集上的高度与商高度可比（Siegel 性质），Siegel 集上的积分公式，以及尖函数在 Siegel 集上速降。

## 例子

\(\mathrm{SL}_2\) 上的速降。对 \(E=\mathbb Q(i)\)、\(F=\mathbb Q\) 与 \(J=\begin{pmatrix}0&1\\1&0\end{pmatrix}\)，\(\mathrm{SU}(J)\cong\mathrm{SL}_2\)，所以经典的模形式是这一束的特殊情形。约化理论在这里就是：上半平面的每一点都与 Siegel 集 \(\{x+iy:|x|\le\tfrac12,\ y\ge\tfrac{\sqrt3}2\}\) 中的一点 \(\mathrm{SL}_2(\mathbb Z)\) 等价，在 Siegel 集上高度与 \(y\) 可比。

权 \(12\) 的尖形式 \(\Delta(z)=e^{2\pi iz}\prod_n(1-e^{2\pi inz})^{24}\) 给出 \(\mathrm{SL}_2(\mathbb R)\) 上的函数，其绝对值为 \(y^6|\Delta(z)|\)。它在 Siegel 集上速降：
\[
y^{12}|\Delta(iy)|\approx1.79\times10^{-3},\ 1.43\times10^{-2},\ 2.04\times10^{-4},\ 1.02\times10^{-11}\qquad(y=1,2,4,8),
\]
先增后减，因为 \(|\Delta(iy)|=e^{-2\pi y}(1+O(e^{-2\pi y}))\)，对每个 \(N\)，\(y^N|\Delta(iy)|\to0\)。Eisenstein 级数 \(E_4(iy)\to1\) 不是尖的：\(y^2|E_4(iy)|\) 像 \(y^2\) 一样增长，它只是中等增长，不速降。

## 在本问题中的作用

尖形式速降，theta 函数只是中等增长，所以尖形式与 theta 函数之积的积分收敛；路线中的 theta 积分、倍化方法与 Rallis 内积公式都要用到这一点（[[lit-siegel-weil-convergent]]、[[rallis-inner-product-formula]]）。迹类性使迹公式的谱一侧有意义（[[pretrace-formula]]）。L149、L150、L151、L161 只在 theta 局部输入束 B8 中；L152 在 B2、B7、B8 中，并用于证明倍化方法 L123；L153 在解析束 B5、B7 与 B8 中；L158 在 B2、B7、B8 中；L146 只用于证明 Gelfand–Kazhdan 定理 L148。八条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Harish-Chandra 1968（自守形式的有限性，尖形式的速降）；Mœglin–Waldspurger 1995（谱分解与 Eisenstein 级数，第一章：一致中等增长与尖函数的速降）；Gelfand–Graev–Piatetski-Shapiro 1969（尖谱的离散性与卷积算子的紧性）；Dixmier–Malliavin 1978（光滑向量的分解，由此得到迹类性）；Borel–Harish-Chandra 1962、Borel 1969、Godement 1964、Springer 1994（约化理论与 Siegel 集）。
- \(\Delta(iy)\) 的数值：直接由乘积展开计算。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；下列路径都在 `src/Development/AbelianVarietyTheory/` 下：
  - L152 `cusp_rapid_decay_of_literature`；`GlobalTheory.Published.CuspRapidDecay`（`PublishedTheorems/AutomorphicForms₂/ExistsNormLeHeightPow.lean`，速降与商高度 `IsRapidDecay`、`quotHeight` 在同一文件；一致中等增长 `IsUnifModerate` 与高度 `height` 在 `BlockTheory/HeightDefect/WordDerivatives.lean`）。
  - L149 `cusp_bounded_of_literature`；`GlobalTheory.Published.CuspBounded`（`PublishedTheorems/TwistedTraceFormula/ExistsQuotHeightMulExpInfLe.lean`）。
  - L150 `cusp_decay_bound_of_literature`；`GlobalTheory.Published.CuspDecayBound`（`PublishedTheorems/TwistedTraceFormula/UnifModGrowthOfIsUnifModerate.lean`）。
  - L151 `cusp_decay_sobolev_of_literature`；`GlobalTheory.Published.CuspDecaySobolev`（`PublishedTheorems/TwistedTraceFormula/ExistsGrowthSobNeTopOfIsAutFunSm.lean`）。
  - L146 `cusp_forms_bounded_gl_of_literature`；`GlobalTheory.Published.CuspFormsBoundedGL`（`PublishedTheorems/AutomorphicForms₂/CuspDiscreteDecompositionGL.lean`）。
  - L153 `cusp_trace_class_of_literature`，证明经 `PositivityTheory.Prw.cuspTraceClass_of PositivityTheory.Prw.dixmierMalliavinFactorisation_holds`；`Published.CuspTraceClass`（`PublishedTheorems/TwistedTraceFormula/CuspDiscreteDecompositionOfTraceClass.lean`）。
  - L158 `harish_chandra_finite_of_literature`；`HarishChandraFinite`（`PublishedTheorems/AutomorphicForms₂/HarishChandraFinite.lean`）。
  - L161 `siegel_set_unitary_of_literature`；`GlobalTheory.Published.SiegelSetUnitary`（`PublishedTheorems/Divisors₂/IsSmoothModerateOfIsAutFunSm.lean`）。
  - 自守函数与尖函数：`Formalism.L2.Theta.IsAutFun`、`IsCuspFun`（`src/Formalism/LocalToGlobal/BesselHermitianTheta/IsAutFunDef.lean`）；群 \(\mathrm U(V)\) 由路线数据的宿主 CM 扩张给出。
