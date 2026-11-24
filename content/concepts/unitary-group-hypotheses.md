## 定义

主假设表元素的构造（[[master-hypothesis-list]]）以一束文献输入为前提。它们关于酉群与一般线性群，涉及 \(p\) 进群与实群的表示论、自守形式的分析、theta 对应、Galois 表示与类域论。这一束称为**酉群假设束**，记作 \(P\)。

定义。**酉群假设束** \(P\) 是六十个命题的合取，每个命题是一条已发表定理的形式陈述，或一小束这样的陈述。按内容分组如下。

| 组 | 个数 | 内容 |
|---|---|---|
| \(p\) 进群的表示论 | \(9\) | 不可约表示的有限性，酉表示之积的不可约，几何引理给出的滤过，不相连的段之积的不可约，深度零表示的 Jacquet 模，Zelevinsky 多项式环，一般线性群的一般酉对偶与标准模的余基座，深度零表示的尖支撑 |
| 实群的表示论 | \(11\) | 离散序列的存在、分类与覆盖，Harish-Chandra 模与有限性，Casselman–Wallach 整体化，Harish-Chandra 的解析性，Dixmier–Malliavin 分解，平方可积表示的 Schur 正交，紧对偶上的形式维数与 Haar 测度 |
| 有限 Lie 型群 | \(2\) | 尖特征与正则特征（Green 的参数化） |
| 自守形式 | \(7\) | 尖形式的速降，一般线性群上自守形式的有限性，迹类性质，限制张量积分解，强重数一，特殊酉群的强逼近，定号酉群的基变换 |
| theta 对应与倍化方法 | \(9\) | 酉对偶对的 Weil 表示，Siegel–Weil 公式（含 Schrödinger 模型的形式），收敛范围内的 Siegel–Weil 积分（两个分量），Siegel Eisenstein 级数的延拓与“单极点”，倍化方法的局部 zeta 积分与一般线性群的不分歧倍化 |
| Galois 表示与 \(p\) 进 Hodge 理论 | \(8\) | 正则代数尖表示是上同调型的，极化尖表示的 Galois 表示，晶体表示的格，\(\ell\) 之上的局部–整体相容，正则代数表示的纯性，de Rham 表示的潜半稳定性，Hecke 特征的 \(\ell\) 进参数，几何 Galois 表示的相容 |
| 类域论与复乘 | \(9\) | 整体 Artin 互反律，射线类域与射线特征，代数 Hecke 特征的 \(\ell\) 进特征（两种），一次素理想的 Chebotarev 定理及其变体，Weber 射线类域，CM 曲线在给定素数之外的好约化 |
| 局部 Galois 上同调 | \(3\) | 有限性，局部 Tate 对偶，局部 Euler 示性数 |
| 子束 | \(2\) | 非内窥情形的一束文献输入（局部、整体、上同调、联合条件与 Hecke 特征的函数方程），以及链接所需的一束局部输入 |

其中名为“Siegel Eisenstein 级数单极点”的分量，形式陈述是平凡命题（真）。两个“Siegel–Weil 积分收敛”的分量是来自不同记号体系的两个命题。名单中的名字不能当作内容的描述：每个分量是什么，要看它的形式陈述。

## 例子

读一个分量的全文。特殊酉群的强逼近那一项说：设 \(E/F\) 是 CM 扩张，\(J\) 是 \(E\) 上秩 \(M\ge2\) 的非退化 Hermite 矩阵，\(S=S_\infty\cup S_f\) 是一组位，若 \(\mathrm{SU}(J)\) 在 \(S\) 上的分量不是紧的，则 \(\mathrm{SU}(J)(F)\cdot\mathrm{SU}(J)(F_S)\) 在 \(\mathrm{SU}(J)(\mathbb A_F)\) 中稠密。这是经典的强逼近定理在这个群上的形式。非紧的假设不能去掉：若 \(J\) 是全定号的，\(S\) 只含无穷位，则 \(\mathrm{SU}(J)(F_S)\) 紧，\(\mathrm{SU}(J)(F)\) 在有限 adèle 中离散，乘积不可能稠密；这也是定号情形下一个亏格可以含多个类的原因（[[genus-and-class]]）。

再看平凡的分量。“Siegel Eisenstein 级数单极点”一项在两处被作为假设传下去：一处是由 Eisenstein 级数的事实推出倍化方法的局部 zeta 积分，一处是扭过的 Siegel–Weil 恒等式。因为它是平凡命题，这两处实际上不依赖于任何关于极点的结论；需要的内容，若有，必定来自同一处的其他假设。

六十个分量的个数：\(9+11+2+7+9+8+9+3+2=60\)。

## 在本问题中的作用

\(P\) 是主假设表元素的构造的第一个输入：泛函的分离用其中收敛范围内的酉群 Siegel–Weil 积分，测试向量的组装用 Green 的尖特征与 Hecke 特征的函数方程，行函数在求值网格上的取值用离散序列的覆盖、Harish-Chandra 模、尖形式的速降与 Casselman–Wallach 整体化，开放参数的陈述用它与部分局部 Langlands 陈述（[[separation-of-functionals]]、[[partial-llc]]）。其中的 Green 正则特征一项还推出 Green 参数化 (G)（[[statement-g-green]]）。在最终的路径上，\(P\) 的每个分量都由形式陈述中的一条定理填满，其中多数是形式化的文献定理；每一条是否忠实于文献，在[形式化的经典定理](#/book/part-literature)中逐条判定。

## 常见误区

- 把分量的名字当作它的内容。单极点那一项就是反例。
- 以为 \(P\) 是这条路线的假设。它是构造的前提，但在最终的路径上已被定理填满；问题只在于这些定理是否就是文献中的定理（[[trivial-literature-slots]]）。

## 出处

- paper-adriazola-route §4.7（记录的构造由四个中间陈述与已发表定理组装），§9（存在性陈述的输入）。
- paper-jaswal-zenodo §4.5（主假设表的输入）。
- Platonov–Rapinchuk 1994（强逼近）；Shimura 1964（酉群的算术：Hermite 格的亏格与类）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/BernsteinUnitaryProductIrreducible.lean`（`GlobalTheory.Fc.S0.UnitaryGroupThirdPlaceHypotheses` 的六十个字段，`GlobalTheory.Mem.LiteralAutomorphy.NonEndoscopicHypothesesAlt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`（`GlobalTheory.Published.UnusedSlot72 := True`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DoublingMethodOfEisensteinFacts.lean`（`doubling_zeta_of_eisenstein_facts`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedSiegelWeilIdentityOfFormula.lean`（`twisted_siegel_weil_identity`）；`Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/NotIsCompactUnivFv.lean`（`StrongApproxSU`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（`published_results_eigen`，最终路径上填满 \(P\) 的项）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`（`nonempty_hyps_definite_side_of_closed_bound`）。
