## 陈述

这一束是 theta 对应的整体工具：Siegel Eisenstein 级数的延拓、倍化方法、Siegel–Weil 公式的几种形式、theta 积分的收敛、Rallis 内积公式，以及代码中唯一的平凡槽位和最终蕴含直接读取的定制陈述 L141（[[siegel-weil-formula]]、[[siegel-eisenstein-series]]、[[rallis-inner-product-formula]]）。设 \(E/F\) 为 CM 扩张，\(V\) 为 \(E\) 上秩 \(m\) 的 Hermite 空间，\(W\) 为秩 \(n\) 的斜 Hermite 空间，\(r\) 为 \(V\) 的 Witt 指标；\(E(g,s,\Phi)\) 为由 Weil 表示的截面 \(\Phi\) 作成的 \(\mathrm U(n,n)\) 上的 Siegel Eisenstein 级数，\(I(g,\Phi)\) 为 theta 积分，\(s_0=\tfrac{m-n}2\)。Weil 的收敛条件是 \(r=0\) 或 \(m-r>n\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L122 Siegel Eisenstein 级数的延拓 | 对倍化空间上退化主序列的截面，\(E(g,s)\) 亚纯延拓，在每一点乘以 \((s-s_0)^k\) 后正则 | B7；经 L123 | 较弱 | {{status:classical}} |
| L139 Siegel Eisenstein 级数（半平面） | \(E(g,s)\) 在某个右半平面收敛且全纯；在每一点，乘以 \((s-s_0)^k\) 后对给定的增长泛函全纯 | 经 L141 | 较弱 | {{status:classical}} |
| L123 倍化方法 | 三个合取项：L122 的结论；平凡命题；倍化积分的展开恒等式（\(\operatorname{Re}s\) 大时）与局部 zeta 积分的延拓 | B5、B7、B8；经 L130 | 较弱（含平凡合取项） | {{status:classical}} |
| L98 不分歧倍化积分 | 特征零，\(\pi\) 为 \(\mathrm{GL}_n\) 的不分歧表示，Satake 参数 \(\alpha\)：\(\int f_s(\iota(g,1))\omega_\pi(g)\,dg=L(s+\tfrac12,\pi)L(s+\tfrac12,\pi^\vee)/d_n(s)\) | B5、B7、B8 | 忠实 | {{status:classical}} |
| L129 theta 积分的收敛 | 在 Weil 的收敛条件下，theta 积分绝对收敛 | 经 L130 | 特殊情形 | {{status:classical}} |
| L128 收敛范围的 Siegel–Weil | \(m<\dim\le2m\) 且满足收敛条件时，theta 积分可积，\(E(g,s_0,\Phi)=I(g,\Phi)\) | B7；经 L130 | 特殊情形 | {{status:classical}} |
| L142 收敛范围的 Siegel–Weil（第二形式） | 同一结论，写在另一套记号中 | B7 | 特殊情形 | {{status:classical}} |
| L133 Schrödinger 模型中的 Siegel–Weil | 收敛范围内，Fock 向量的 Eisenstein 级数在 \(s_0\) 处的全纯值等于 theta 积分 | B7 | 特殊情形 | {{status:classical}} |
| L138 Weil 范围的 Siegel–Weil | theta 积分由一个连续半范数控制；当 \(2\dim V_A<\dim V_B\) 时 Eisenstein 级数绝对收敛且等于 theta 均值 | B5、B7、B8 | 特殊情形 | {{status:classical}} |
| L140 定号的 Siegel–Weil | 一侧定号（\(\min(r,s)=0\)）、截面 \(K\) 有限时：\(E(g,s_0,\Phi)=c\cdot I(g,\Phi)\)，\(c=1\)（\(n<m\)）或 \(2\) | 经 L141 | 特殊情形 | {{status:classical}} |
| L130 Rallis 内积公式 | 收敛范围内，theta 提升的 Petersson 内积等于倍化 zeta 积分在 \(s_0\) 处的值（除以 \(\mathrm U(W)\) 商的体积） | B8 | 特殊情形 | {{status:classical}} |
| L132 第一个平凡槽位 | 名为 Siegel Eisenstein 级数的单极点；陈述是“真” | B7 | 平凡槽位 |  |
| L141 theta 积分一致与局部匹配 | 去掉一个双曲平面后，两对酉对偶对上匹配的 theta 积分相差一个非零常数，且局部数据可以匹配 | 最终蕴含 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L122 与 L139 只有延拓与极点阶的有限性，没有函数方程，比 Siegel Eisenstein 级数延拓的经典结果弱。L123 是倍化方法中路线需要的部分：展开恒等式与局部积分的延拓；中间的合取项是“真”，站在单极点陈述原来的位置上（[[trivial-literature-slots]]）。L132 就是那个平凡槽位：较早的假设束在这里放的是单极点陈述，路线上换成了“真”。

L128、L129、L130、L133、L138、L140、L142 都写在路线的数据上（宿主域上的 Hermite 空间、标准格与 Weil 数据），所以是特殊情形；Siegel–Weil 公式本身与 Rallis 内积公式对一般的酉对偶对成立。L140 只对一侧定号、截面 \(K\) 有限的情形，即经典的定号情形的酉版本。L98 是倍化方法的不分歧计算。

L141 是最终蕴含的第三与第四个参数，没有对应的已发表定理；它的内容与在路线中的作用见 [[theta-integral-agreement]]。代码由 L139 与 L140 推出它，书中没有完整的书面证明 {{status:unverified}}。

## 例子

最古老的情形。\(E=\mathbb Q(i)\)，\(L=\mathbb Z[i]^2\)，Hermite 型 \(\lvert z_1\rvert^2+\lvert z_2\rvert^2\)；作为 \(\mathbb Z^4\) 上的二次型它就是四平方和。它所在亏格中的每个格作为 \(\mathbb Z\) 格都同构于 \(\mathbb Z^4\)（秩不超过 \(8\) 的正定奇幺模格只有 \(\mathbb Z^n\)），所以亏格的 theta 平均就是它自己的 theta 级数，Siegel–Weil 公式说它等于 Eisenstein 级数：
\[
\sum_{z\in L}q^{\lvert z_1\rvert^2+\lvert z_2\rvert^2}=1+\sum_{n\ge1}r_4(n)q^n,\qquad r_4(n)=8\sigma(n)-32\sigma(n/4),
\]
\(\sigma(n/4)=0\) 当 \(4\nmid n\)。验证：\(r_4(1)=8\)（\(\pm1\) 放在四个位置之一），\(r_4(2)=24\)，\(r_4(3)=32\)，\(r_4(4)=8\cdot7-32=24\)（\((\pm2,0,0,0)\) 的 \(8\) 个与 \((\pm1,\pm1,\pm1,\pm1)\) 的 \(16\) 个）。

## 在本问题中的作用

这一束是 theta 提升链与 seesaw 恒等式的分析基础：Siegel–Weil 公式把 theta 积分换成 Eisenstein 级数的值，Rallis 内积公式控制提升的非零性与范数（[[siegel-weil-formula]]、[[rallis-inner-product-formula]]、[[theta-lift-nonvanishing]]）。L141 直接进入最终蕴含；L123、L98、L138 在解析束 B5、酉群假设束 B7 与 theta 局部输入束 B8 中都出现，L122、L128、L132、L133、L142 在 B7 中，L130 在 B8 中；L129 只用于 L130，L139、L140 只用于 L141。都在代码中证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Siegel 1935、Weil 1965（Siegel–Weil 公式与收敛条件）；Kudla–Rallis 1988、1994，Ichino 2004（酉群的 Siegel–Weil 公式）；Langlands 1976、Tan 1999（Eisenstein 级数的延拓与极点）；Piatetski-Shapiro–Rallis 1987（倍化方法）；Rallis 1984、Gan–Qiu–Takeda 2014（Rallis 内积公式）；Grosswald 1985（四平方和）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L122 `siegel_eisenstein_continuation_of_literature`；`GlobalTheory.Published.SiegelEisensteinContinuation`（`src/Development/AbelianVarietyTheory/PublishedTheorems/SiegelWeil₂/SiegelEisensteinContinuationOfDoublingMethod.lean`）。L139 `eis_bl_of_literature`；`GlobalTheory.ThK.Dbl.EisBL`（`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesE.lean`）。
  - L123 `doubling_method`；`GlobalTheory.Published.DoublingMethodLocalZetaIntegrals := ResidueKilled.DM`。L132 `siegel_eisenstein_simple_pole`；`GlobalTheory.Published.UnusedSlot72 := True`（两者都在 `…/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`）。
  - L98 `unramified_doubling_gl_of_literature`；`GlobalTheory.Published.UnramifiedDoublingGL`（`…/PublishedTheorems/TwistedTraceFormula/PairwiseDisjointCell.lean`）。
  - L129 `weil_theta_convergence_of_literature`；`GlobalTheory.Published.WeilThetaConvergence`（`…/Divisors₂/WeilThetaConvergence.lean`）。L128 `siegel_weil_unitary_convergent_of_literature`；`GlobalTheory.Published.SiegelWeilUnitaryConvergent`（`…/SiegelWeil₂/SiegelWeilUnitaryConvergent.lean`）。L142 `siegelWeilU_unitary_convergent_of_literature`；`HeckeCharacterZeroLocus.SiegelWeilU.SiegelWeilUnitaryConvergent`。L133 `siegel_weil_unitary_schrodinger_of_literature`；`GlobalTheory.Published.SiegelWeilUnitarySchrodinger`（`…/SiegelWeil₂/SiegelWeilUnitarySchrodinger.lean`）。L138 `weil_siegel_formula_unitary_of_literature`；`GlobalTheory.Published.WeilSiegelFormulaUnitary`（`…/TwistedTraceFormula/WeilSiegelFormulaUnitary.lean`）。L140 `siegel_weil_std_of_literature`；`GlobalTheory.ThK.Dbl.SiegelWeilStd`（`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesS.lean`）。
  - L130 `rallis_inner_product_convergent_of_literature`，由 L123、L128、L129 推出；`GlobalTheory.Published.RallisInnerProductConvergent`（`…/TwistedTraceFormula/LowerLiftsZeroOfWittIdxEqZero.lean`）。
  - L141 `theta_integrals_agree_and_local_matching_of_literature`，由 L139、L140 经 `PositivityTheory.ThKR.theoremK_head2` 推出；`ThetaIntegralsAgree ∧ LocalMatching`（`src/Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`）。
- paper-jaswal-zenodo §6 表 2（Siegel–Weil：Special；Siegel Eisenstein 级数的延拓：Weak）；paper-adriazola-route `EXTERNAL_THEOREMS.md` V5、V6（Siegel–Weil 的常数与两种收敛形式）。
