## 定义

**开放文献陈述** \(O\) 是三个命题的合取：

1. 以 Caraiani 的局部–整体相容定理命名的命题；
2. 部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)（[[partial-llc]]）；
3. 以“极化对的 Galois 表示”命名的命题。

第一个与第三个是同一个命题，即弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）。所以 \(O\) 的内容只是 \((\mathrm{LG})\wedge(\mathrm{LLC}^{-})\)。这两条都是文献定理的弱形式，由路线自己证明（[[lg-vs-literature]]）。

**最终蕴含**是文献模块的最后一条定理：

> 若 \(O\) 与 \(\text{Ш}\) 窗口界 (V) 成立（[[sha-window-bound-v]]），则 \((\mathrm{ZF}^{*})\) 成立：对每个 \(N\ge1\)、模 \(N\) 的每个 Dirichlet 特征 \(\chi\) 与每个 \(\operatorname{Re}s>\tfrac12\)，只要 \(\chi\neq1\) 或 \(s\neq1\)，就有 \(L(s,\chi)\neq0\)。

它的证明把一个消费引理应用于七个参数：

1. 酉群假设束 \(P\)（B7，[[unitary-group-hypotheses]]）；
2. theta 局部输入束（B8）；
3. 与 4. 文献定理 L141 的两半：去掉一个双曲平面后两对酉对偶对上 theta 积分的比例关系，以及局部匹配（[[theta-integral-agreement]]）；
5. 酉 Shimura 簇上尖形式格的协体积界（[[cusp-form-covolume-bound]]），由下面的十五个输入推出；
6. 文献定理 L85，即 \((\mathrm{LLC}^{-})\) 的第二个副本；
7. (V)。

消费引理再由 \(P\) 中的 Green 正则特征（L102）得到 Green 参数化 (G)（[[statement-g-green]]），由第 1–6 个参数构造主假设表定号一侧的一个元素（[[master-hypothesis-list]]），然后用 (G)、(V) 与这个元素推出 \((\mathrm{ZF}^{*})\)（[[g-v-h-imply-zf]]）。

### 协体积界的十五个输入

| 序 | 输入 | 来源 |
|---|---|---|
| 1 | 特征零的奇点解消 | L185 |
| 2 | 特征零、带简单正规交叉除子的主化 | L184 |
| 3 | 积分形式的 Poincaré–Lelong 公式 | L175 |
| 4 | 算术 Hilbert–Samuel 的上界与算术 Kleiman 不等式 | 模块外无条件证明 |
| 5 | Moriwaki 的算术大性：体积不小于顶次自交数 | 模块外无条件证明 |
| 6 | Fargues 正合性 | L43 |
| 7 | Zarhin 技巧 | L37 |
| 8 | nef 扭的算术 Riemann–Roch | L174 |
| 9 | Siegel 模簇环面紧化的整性 | L164 |
| 10 | 扇的环面图卡 | L166 |
| 11 | 半阿贝尔概形 Lie 代数的半负性 | L34 |
| 12 | 点分离 | L182 |
| 13 | 算术次数 | L168 |
| 14 | 算术几何束 | B9，28 个字段 |
| 15 | Grothendieck 形变理论 | L30 |

协体积界本身不是文献定理：它由这十五个输入在代码中推出，推导属于尚未读完的内部包 PC-2（[[package-pc2-tower-covolume]]、[[cusp-form-covolume-bound]]）。

在最终路线上，\(O\) 取为 \((h,r,h)\)：\(h\) 是 (LG) 的证明，\(r\) 是 \((\mathrm{LLC}^{-})\) 的无条件证明；(V) 也由 \(h\) 推出。所以最终定理没有任何假设。

## 例子

跟踪 \(O\) 的三个分量在模块中的去向，可以看出 \(O\) 实际被用到哪里。

- 第一个分量 (LG) 被 B2 的局部–整体相容字段直接取用，又被 L67 使用；L68 由 L67、L85 与 L143 推出，进入 B7 的“\(\ell\) 之上的局部–整体相容”字段。
- 第二个分量 \((\mathrm{LLC}^{-})\) 就是 L75。L75 是 B1 的一个字段，又被 L59 与 L85 使用；L85 是最终蕴含的第六个参数，并经 L64、L65 进入 B2 与 B7 中关于 Hecke 特征 \(\ell\) 进实现的字段。
- 第三个分量 (LG) 被 L59 使用；L59 是 B2 的 Galois 表示字段，L62 由 L59 推出，是 B7 的“极化尖表示的 Galois 表示”字段。

这三条路径之外，模块中再没有地方用到 \(O\)：185 条文献定理中只有这里提到的 L59、L62、L64、L65、L67、L68、L75、L85 依赖它（[[literature-module]]）。

## 在本问题中的作用

最终蕴含是路线中模块的经典文献与两条深部陈述会合的地方。它之前的几何核心以文献陈述为显式假设；它之后只剩 \(O\) 与 (V)，而二者都来自 Galois 侧对 (LG) 与 \((\mathrm{LLC}^{-})\) 的证明（[[load-bearing-e-galois-bc]]）。(V) 的证明链另带一组文献陈述，它们不经过最终蕴含与文献模块（[[literature-module]]、[[lg-to-counting-chain]]）。最终蕴含及其七个参数的形状由本书读代码得到；它在代码中是定理，但证明经过几何核心，几何核心还没有完整的书面证明 {{status:unverified}}。整个推导的组装见[组装](#/book/part-assembly)。

## 常见误区

- 以为 \(O\) 是最终定理的假设。它在最终路线上被定理填入；最终定理没有假设。
- 以为 185 条文献定理都以 \(O\) 为前提。只有 8 条用到它，其余 177 条的证明不碰 \(O\)。
- 以为协体积界是一条文献定理。它是由十五个输入在代码中推出的结论，其中两个输入在模块之外证明。
- 以为路线用到的经典定理全都经过文献模块。(V) 一侧的秩 \(n\) 文献假设与扩展假设表另由一个构造带入，其中有几条陈述不在 185 条之中（[[literature-module]]）。

## 出处

- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`：`UpperTheory.LiteratureTheorems.OpenLiteratureStatements`（字段 `caraianiLocalGlobalDual : UpperTheory.One.M.Row`、`localLanglandsExists : UpperTheory.Zero.LLC.RecTExists`、`galoisRepOfPolarizedPairLit : UpperTheory.One.M.Row`）；`every_character_of_literature_of_vWin (O) (hV : UpperTheory.Top.VWin) : UpperTheory.EveryCharacter`（第 810 行）。
- 消费引理：`UpperTheory.Lit.every_character_of_theta_integrals_local_matching` 与 `nonempty_hyps_definite_side_of_closed_bound`（`ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`）；`UpperTheory.Top.every_character_of_green_v_win`（`ThirdPlaceSeries/TopPlug.lean`）；`UpperTheory.EveryCharacter`（`CharacterBoxes/EveryCharacter.lean`）。
- 协体积界：`SelfIntersectionVolumeEstimates.topCovolSlim2_use_alt_alt`（`ThirdPlaceSeries/TopCovolSlim2Use.lean`），结论 `GlobalTheory.CovTop.CovolumeBoundOfX`；两个模块外的输入是 `PositivityTheory.Pf1.HilbertSamuelMoriwaki.hsUse_outright` 与 `moriwakiBig_outright`。
- 最终路线：`UpperTheory.FinalTheorems.everyCharacter_of_row` 与 `everyCharacter`（`CharacterBoxes/MainConclusion.lean`），\(O=\langle h,\) `UpperTheory.Zero.LLC.recTExists`\(,h\rangle\)，\(h=\) `UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter`，(V) 由 `UpperTheory.One.vwin_of_row h` 给出。
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V7、V12（协体积分支的已发表输入与 `deep_slim_use` 的叶子）；paper-jaswal-zenodo §4.6（协体积界的输入）、§6 表 2（算术 Hilbert–Samuel 与算术大性的形式）。
