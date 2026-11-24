## 内容

文献陈述的名字说它是什么，形式陈述才决定它是什么。名字与内容不符的情形中，有三种不涉及数学深度，只要读代码就能确认。

**平凡槽位**是假设束中的一个位置，它以一条定理命名，形式陈述却是恒真命题“真”。任何证明都能填它，它不携带信息。

**平凡合取项**是一个本来有内容的陈述中的一个合取项“真”，常常站在某个被删去的条件原来的位置上。

**被丢弃的假设**是一个引理的假设，引理的证明从不使用它。这样的假设在形式上出现在依赖关系里，实际上不进入证明。

三者都不影响最终定理在 Lean 中的正确性，因为内核只检查证明项；它们影响的是读者对论证的理解：名单上出现某条定理，不等于路线用到了它的内容（[[statement-faithfulness]]）。

### 文献模块中的例子

1. 单极点槽位 L132：酉群假设束 \(P\)（B7）有一个字段名为“Siegel Eisenstein 级数的单极点”，填它的文献定理 L132 的陈述就是“真”，证明是平凡的（[[unitary-group-hypotheses]]）。代码里较早的假设束在同一位置放的是一条真正的陈述：对酉群 \(U(n,n)\) 上由退化主序列截面 \(\varphi\) 作成的 Siegel Eisenstein 级数 \(E(g,s,\varphi)\)，当 \(b>n\) 时它在 \(s=\tfrac{b-n}2\) 处至多有一阶极点。路线上这条陈述被换成了“真”。所以 Siegel Eisenstein 级数的单极点性质并不经由这个字段进入最终论证。
2. 倍化方法中的平凡合取项 L123：倍化方法的陈述 L123 是三个合取项：Siegel Eisenstein 级数的亚纯延拓与正则性；“真”；倍化积分的展开恒等式与局部 zeta 积分的延拓。中间那一项站在单极点陈述的位置上。L123 由尖形式的速降（L152）与 Eisenstein 级数的延拓（L122）证明，证明中的引理另有第三个假设，类型是“真”，被丢弃（[[lit-siegel-weil-convergent]]）。
3. 十二个假设、用一个的引理 L85：\((\mathrm{LLC}^{-})\) 的第二个副本 L85 由一个引理产生，这个引理有十二个假设：\((\mathrm{LLC}^{-})\)、局部逆定理、深度零诱导、度为零的 Brauer 诱导、Chevalley 单位定理、整体 Artin 互反、Langlands 穷尽、Langlands 多重片段、标准模的余基座、Zelevinsky 多项式环、几何引理、Bernstein–Zelevinsky 有限性；结论就是第一个假设。所以后十一条并不进入 L85，L85 与 L75 是同一个证明（[[lit-partial-llc]]）。它们在别处另有去向：除整体 Artin 互反外，它们都是局部表示论束 B1 的字段；整体 Artin 互反在 B2、B6、B7 中。
4. 被丢弃的 \(O\)：185 条文献定理都以开放文献陈述 \(O\) 为假设，其中 177 条的证明不使用它（[[literature-module]]）。
5. 不读取束的投影：算术几何束 B9 的字段编号有空缺；其中三个空号保留为以 B9 为参数的函数，它们不读取 B9，直接返回在别处无条件证明的陈述：Hermite 类的有限性、典范延拓的秩一性质、真相交的长度。

### 路线条件中的例子

文献模块之外，路线自己的条件里也有平凡槽位与平凡合取项。名为“附于格数据的尖 Galois 表示不分歧”的条件，定义为每个指标上一个恒真命题的合取，所以它恒成立，只是名字暗示了一个不分歧性的检验。另有若干条件的定义中出现“真”这个合取项，例如晶体 Selmer 上闭链所在位的假设与扭位处驯惯性的 Galois 假设；整个归档中形如“命题 := 真”的定义共有八个。它们都不携带信息。

## 例子

L85 的引理可以直接写出来。记十二个假设为 \(H_1,\dots,H_{12}\)，其中 \(H_1=(\mathrm{LLC}^{-})\)。引理断言
\[
H_1\Rightarrow H_2\Rightarrow\cdots\Rightarrow H_{12}\Rightarrow H_1 ,
\]
证明是取出第一个假设：\(\lambda h_1\,h_2\cdots h_{12}.\;h_1\)。这是一个重言式，与 \(H_2,\dots,H_{12}\) 说什么无关；即使把它们都换成“假”，引理仍然成立。所以这个引理在依赖图里连到局部逆定理等十一条文献定理，却不从它们取得任何内容。

再数一下 B7：60 个字段中有 1 个是平凡槽位（L132），占 \(1/60\)。L123 在 B7 中出现两次，一次作为 B7 自己的字段，一次在解析束 B5 之内；它带一个平凡合取项，把它也算上，平凡的部分是 \(2/60\)。比例很小，但单极点这一项的名字与内容差得最远。

## 在本问题中的作用

这一页的结论都是读代码得到的，不涉及数学证明。它们对路线的含义有两点。第一，判断路线用到了哪些已发表的结果，要看形式陈述与证明项，不能看名字与假设表：单极点这个字段不提供任何内容，局部逆定理也不是 L85 的输入。第二，这些情形都朝“少用”的方向偏：平凡槽位与被丢弃的假设只会让路线依赖的文献比名单显示的少，不会多。逐条的判定见本部各章，判定的标准见 [[bespoke-notions-caveat]]。

## 出处

- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`（`abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True`，`DoublingMethodLocalZetaIntegrals := ResidueKilled.DM`）；文献模块中的 `siegel_eisenstein_simple_pole`（L132，证明为 `trivial`）与 `doubling_method`（L123，证明为 `ResidueKilled.dm_of_two (L152) (L122) trivial`）；B7 的字段 `siegelEisensteinSimplePole : GlobalTheory.Published.UnusedSlot72`。
- 较早的单极点陈述：`src/Development/AbelianVarietyTheory/PublishedTheorems/SiegelWeil₂/SiegelEisensteinSimplePoleOfDoublingMethod.lean`（`GlobalTheory.Published.SiegelEisensteinSimplePole`，结论 `EisPoleLE V (flat V a φ s₁) ((b - V.rank)/2) 1`），它是 `Definitions/Divisors/HypothesisBundleConversions.lean` 等处较早假设束的字段。
- 倍化方法：`src/Development/WeilBound/RepresentationTheoryGL/EisensteinResidues/AnisotropicGlobalForms/DmOfHyp.lean`（`ResidueKilled.DM` 的中间合取项 `True`；`dm_of_two : CuspRapidDecay → SiegelEisensteinContinuation → True → DM`）。
- L85：`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LlOf.lean`（`UpperTheory.One.M.New.llOf_alt`，证明 `fun h _ _ _ _ _ _ _ _ _ _ _ => h`）；文献模块中的 `local_langlands_gl_recT_exists_of_literature`。
- B9 的投影：`ThetaPairLifts/HodgeBundleWeights/ToKnownTheoremsOf.lean`（`PublishedHodgeBundleTheorems.p18`、`q2`、`q12`，返回 `finitenessOfHermitianClasses_holds`、`canonicalExtensionRankOne_holds`、`ProperIntersectionLength_holds`）。
- 路线条件：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/TrivialLocalCondition.lean`（`UpperTheory.GalS.UnusedSlot55 … := True`、`NoCondition`），`ThirdPlaceSeries/CuspidalGaloisUnramified.lean`（`CuspidalGaloisUnramified'`）；`src/Development/AbelianVarietyTheory/BlockTheory/TorsionBlocks/SelmerCrystallineCocycles.lean`（`Hyps` 的第二个合取项）；`src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/IsTameInertiaElementAtTwistPrime.lean`（`GalHyp`）。八个 `Prop := True` 定义另有 `trivialClassCondition`（三个文件）、`TrivialRankCondition`、`UpperTheory.One.M.TrivialCondition`；这是本书对全部源码的文本搜索。
- Kudla–Rallis 1994、Tan 1999（Siegel Eisenstein 级数的极点）；Piatetski-Shapiro–Rallis 1987（倍化方法）。
