## 内容

归档里没有 `sorry`，没有自定义公理，最终定理也不带假设，所以路线上的每一步在代码中都有证明。一份端到端的重构把这些证明从 Lean 文本读成普通的数学，一直读到经典陈述或有名字的已发表定理为止；读不到底的地方，它划出七个**内部包**（internal packages）PC-1 至 PC-7。一个内部包是一组定理：它们的陈述、在路线中的用处、证明的顶层与机制都已知道，最早的一条没有读过的证明也已定位，但证明体还没有读成数学。它们不是代码中的缺口：代码中有证明，并经第三方的机器检查 {{status:third-party}}；但它们仍是书面证明中的缺口。

| 包 | 数学内容 | 路线中的用处 | 最早未读的声明 | 规模（重构的估计） |
|---|---|---|---|---|
| [[package-pc1-local-hodge-tate|PC-1]] | 好素数处的局部整 Hodge–Tate 与有限平坦包 | 平均斜率界对水平一致，进入协体积界与 (A4) | `FamEx.TestPt.testFacts` | 中到大，最大的一个 |
| [[package-pc2-tower-covolume|PC-2]] | 整模型的截断塔与协体积的整体组装 | 塔的公理与协体积界中高度以外的各项 | `exists_good_tower` | 中 |
| [[package-pc3-wach-modules|PC-3]] | 两条局部提升定理共用的 Wach 模计算 | 交错弧上 (LN) 的指数，即扭位处的损失 | `LevC.secCrit_all`、`expCrit_D'` | 中，行数多 |
| [[package-pc4-finite-place-seesaw|PC-4]] | seesaw 取值背后有限位处的调和分析 | 双步常数 \(c_V(j)\)，进入 Bessel 恒等式 | `GlobalTheory.TriStep.tri` | 中 |
| [[package-pc5-lattice-counting|PC-5]] | 亏格上子格的平均计数 | 近正交的维数条款与 (LIRR) | `count_terms_gramClass_over_sublattice` | 中 |
| [[package-pc6-record-construction|PC-6]] | 记录的构造与目标格的斜率界 | 记录的存在，以及 (A4) 中目标格的斜率 | `fun0Fit_of_leaves` | 中 |
| [[package-pc7-small-leaves|PC-7]] | 水平结构 theta 级数的两条标记定理与七个整性生成器 | 扭位处所用的整晶体格 | `Dict.DualMark.dual_marking` | 小到中 |

重构的正文把第七项写成“小叶子”，把两条标记定理与各处的小叶子放在一起；它的状态文件把第七项定为标记与整性生成器，另把不含新机制的小叶子分成五组 SL-1 至 SL-5。本书按状态文件计数；路线各页引用 §1.3 的“内部包 PC-7”时，若指秩四自守性或拼接一类的小叶子，指的是正文的第七项，即下面的 SL-2 与 SL-4。五组小叶子是：协体积界的旗高度与测试叶子（SL-1）；秩四自守性论证的标准叶子（SL-2）；近正交一侧模型代数中的框架引理（SL-3）；拼接与增长界一类的生成器（SL-4）；以及记账，包括同一陈述两个版本之间的选择、一处有余量的预算不等式与存在性路线到最终定理的追踪（SL-5）。

两处常数的相容性检查也没有完成。其一在 PC-5 与 PC-6 之间：计数引擎的间隙供给要求族的常数满足 \(C_\ell\ge2C\) 与 \(\log\operatorname{rd}_E\le L/C_\ell\)，在 \(C=8\cdot10^{14}(C_g+4)\) 时即 \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\)，它要与记录的其余条件同时满足。其二在 PC-5 内部：近正交维数条款中的水平幂等元，要与一条关于近幂幺元的假设相容。

内部包之外还有另一层：重构停在许多有名字的已发表定理上，这些定理在归档中的形式还没有逐条与原文双向对照。那是文献的边界，与内部包互不相交，见[形式化的经典定理](#/book/part-literature)。

## 证据与范围

本书在归档中找到了七条最早未读的声明，各自位于下表的文件中。它们的模块都在最终定理的导入闭包里，但闭包包含归档的全部模块，这一点不提供证据；它们在路线上的根据是重构对调用关系的追踪。行数是本书数得的所在文件的行数；包的总规模只有重构给出的估计。

| 包 | 声明所在文件的行数 | 重构给出的规模 |
|---|---|---|
| PC-1 | 137 | 证明目录的导入闭包至多 779 个文件、50,664 行 |
| PC-2 | 146 | 中等；其中一个叶子 361 行 |
| PC-3 | 183 与 69 | 定理 \(B\) 一侧至少约一万行，其中一个文件 2,688 行 |
| PC-4 | 145 | 第一组约 3,000 行；所在命名空间至多 391 个文件、53,166 行 |
| PC-5 | 10（陈述）与 267（证明） | 中等 |
| PC-6 | 403 | 中等 |
| PC-7 | 364 | 小到中 |

本书没有读这些证明。每个包读到哪一层、哪些没有读，见各包的页面。

## 在本问题中的作用

七个包都在几何核心里：PC-1、PC-2、PC-5 在阿基米德侧，PC-3、PC-7 在扭位处的损失，PC-4、PC-6 在 seesaw 与记录。可除性一侧（惰性素数处的增益与 Hecke 算子的非退化）与解析框架、辅助素数、组装都不在任何包之下。路线各页标“未追踪”的结论，很多正是因为它们停在这里：[[cusp-form-covolume-bound]] 停在 PC-1、PC-2，[[near-orthogonality-theorem-s]] 停在 PC-5，[[loss-at-twisted-places]] 停在 PC-3，[[seesaw-along-chain]] 停在 PC-4，[[kits-and-family-assembly]] 停在 PC-6。读完这七个包，并把文献边界逐条对照原文，是把路线写成完整书面证明的两项主要工作（[[open-questions]]）。

## 出处

- paper-adriazola-route §1.3（七个包的描述与两项常数检查），§11 表格（各结果停在哪个包，以及外部边界）。
- 重构仓库的状态文件：`RECONSTRUCTION_STATUS.md` 第 3–4 节（PC-1…PC-7、SL-1…SL-5、两项相容性检查）；`audit/Post_Closure_Internal_Residuals.md`（总表、规模、机制、风险，以及各包之上已读完的部分）。仓库与提交见[文献](#/papers)中的 paper-adriazola-route。
- 归档（alpoge-lean-archive）中最早未读的声明：`Development/AutomorphicSpectrum/Proofs/GeometryProofs/OrdinaryCurveHodgePrime.lean`（`testFacts`）；`Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean`（`exists_good_tower`）；`Formalism/SharpRestriction/LevelLetterCocycles/SecCritAll.lean`（`secCrit_all`）与 `…/QuotientImageDivisibility/IsAdicCompleteOfLe.lean`（`expCrit_D'`）；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SplitPlaceDoubleStepTrilinearFormProperties.lean`（`tri`）；`Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublatticeStatement.lean` 与 `CountTermsGramClassOverSublattice.lean`；`Development/AbelianVarietyTheory/Definitions/Divisors/TwistedPlaceChoiceLiesOverPair.lean`（`fun0Fit_of_leaves`）；`Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean`（`dual_marking`）。
