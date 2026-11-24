## 内容

路线用到的经典定理，在形式化中没有一条是公理。每一条都写成一个命名命题，叫作**文献陈述**，并在代码中证明。最终蕴含所用的文献陈述集中在一个**文献模块**里，各证明一次，再打包交给最终蕴含；Tate–Shafarevich 窗口界 (V) 的证明链另带一组文献陈述，见下面的“(V) 一侧的文献”。模块依次由四部分组成。

1. **开放文献陈述** \(O\) 的定义：三个命题的合取，其中两个是同一个命题，弱局部–整体陈述 (LG)，另一个是部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)（[[open-literature-statements]]）。
2. **185 条文献定理**，每条形如 \(O\Rightarrow S\)，\(S\) 是一条文献陈述。本书把它们按领域编号为 L1–L185；模块中的排列次序与此不同。185 条的结论共有 183 个不同的命题：\((\mathrm{LLC}^{-})\) 出现两次（L75、L85），\(\ell\) 处的局部–整体相容也出现两次（L67、L68）。
3. **九个文献束**：把文献定理按消费者的需要装进九个结构，每个也写成 \(O\Rightarrow(\text{束})\)。
4. **最终蕴含** \(O\wedge(\mathrm V)\Rightarrow(\mathrm{ZF}^{*})\)（[[open-literature-statements]]）。

### 九个束

| 记号 | 名称 | 字段数 | 内容 | 去向 |
|---|---|---|---|---|
| B1 | 局部表示论束 | 19 | \(p\) 进 \(\mathrm{GL}_n\)：有限性、几何引理、酉乘积的不可约、Zelevinsky 分类、缓增表示、Moy–Prasad 同构、局部逆定理、\((\mathrm{LLC}^{-})\)、深度零诱导，以及 Brauer、Chevalley 与 Green 的三条 | B4 |
| B2 | 自守性与 Galois 束 | 16 | 尖形式的速降与有限性、Jacquet–Shalika、尖谱、基变换、Gelfand–Kazhdan、(LG) 本身与由它推出的 L59、Clozel、Artin 互反、射线类域、Hecke 特征的 \(\ell\) 进实现、Berger 定理 | B4 |
| B3 | Galois 上同调束 | 12 | L44–L55：局部 Bloch–Kato、Poitou–Tate、局部与整体的有限性、对偶与 Euler 示性数、Greenberg–Wiles、不分歧正交性 | B4 |
| B4 | 非内窥束 | 5 | B1、B2、B3，L19，Hecke–Tate 函数方程 L15 | B7 |
| B5 | 解析束 | 12 | 酉对偶对的 Weil 表示、离散序列、Harish-Chandra 解析性、尖迹类、Dixmier–Malliavin、Flath、Siegel–Weil、倍化方法、部分 Hecke \(L\) 函数、Hodge–Tate 跳跃的个数 | B7 |
| B6 | 局部束 | 7 | \(B_{\mathrm{cris}}\)、Artin 互反、局部 Bloch–Kato、\(K\) 上的局部对偶、Euler 示性数与有限性、Bhatt–Scholze | B7 |
| B7 | 酉群假设束 \(P\) | 60 | 见 [[unitary-group-hypotheses]]；其中三个字段是 B4、B5、B6 | 最终蕴含 |
| B8 | theta 局部输入束 | 53 | Weil 表示、Howe 对偶、Siegel–Weil、Rallis 内积公式、实群、尖形式、Hermite 型、Green 级数、Linnik 定理等 | 最终蕴含 |
| B9 | 算术几何束 | 28 | 环面紧化、算术相交与体积、阿贝尔概形、消没与延拓、主化、形式代数化等 | 协体积界 |

B1–B6 只经由 B7 进入路线。最终蕴含的顶层参数是 B7、B8、协体积界（它由 B9 与另外十二条文献定理、两条在模块外无条件证明的 Arakelov 陈述推出）、另外两条单独的文献定理 L85 与 L141，以及 (V)。所以束不是文献定理的划分：许多条同时在 B7 与 B8 中，有些只通过另一条文献定理进入，例如 L17 只用于 L18，L18 只用于 L19，L19 才进入 B4。本部按数学内容把 185 条分成 29 束，一束一页，每一行注明该条从哪里进入路线。

### \(O\) 在证明中实际起的作用

185 条中只有 8 条依赖 \(O\)：L59、L67、L75 直接取 \(O\) 的分量，L62、L64、L65、L68、L85 经由它们依赖 \(O\)。另外 177 条的证明不碰 \(O\)，等于无条件地证明了 \(S\)；写成 \(O\Rightarrow S\) 只是为了让全部文献定理有同一个形状。此外 B2 中有一个字段直接取 \(O\) 的第一个分量。因此，在代码中每条文献陈述都是定理，没有一条是假设；需要逐条判断的只是它是否忠实于名字所指的已发表定理（[[bespoke-notions-caveat]]）。

### 从未构造的假设束

代码中还有一组较早的文献假设束：一个局部束（23 条）、一个自守束（18 条）、一个复乘束（12 条），以及它们与 Galois 上同调束的合取（65 条）。上同调束（12 条）就是 B3 本身：它在模块中被构造，在 (V) 一侧又被构造一次。局部束、自守束、复乘束与合取这四个则从未被构造：整个归档中没有一个声明的结论是它们，它们只作为假设出现，所以以它们为假设的引理都不可能出现在无条件的最终路线上。它们的近亲却在路线上被构造：(V) 一侧的局部组（18 条）、自守组（15 条）与 CM 组（11 条）分别是局部束、自守束与复乘束的改写本（见下一小节）。

局部束与自守束合起来的 41 条，是一个引理的全部假设。这个引理条件地证明完整的局部 Langlands 对应（带双射性与成对 \(\varepsilon\) 因子的形式），同时证明另一条陈述。局部 Langlands 的部分只用到 41 条中的 13 条，其中两条，即局部 Langlands 对应的存在陈述与深度零尖表示的局部 Langlands 对应，归档中从未证明；引理读取的另外 27 条都只用于另一条陈述。所以完整的局部 Langlands 对应在归档中是从 13 条陈述条件地推出的，其中两条归档从未证明；41 是两个从未构造的假设表的字段数，由一个同时证明另一条陈述的引理读取。

文献模块中的束是这些束的改写本：B1 去掉了 Mínguez 的 theta 对应、\(\mathrm{GL}_n\) 的酉对偶、深度零尖表示的局部 Langlands 与深度零类型的惯性四条，并把完整局部 Langlands 换成 \((\mathrm{LLC}^{-})\)；B2 去掉了离散谱的剩余部分与 Caraiani 的缓增性两条，并把基变换、极化对的 Galois 表示与局部–整体相容换成路线自己的形式；复乘束换成它的推论 L19 与 Hecke–Tate 函数方程。

### (V) 一侧的文献

185 条是最终蕴含的文献。窗口界 (V) 的证明链另带一组文献陈述，不经过文献模块（[[lg-to-counting-chain]]）。在最终路线上，(V) 由 (LG) 的证明经一个构造得到：构造以一个只含 (LG) 的“开像条件”为参数，组装秩 \(n\) 文献假设，它有四组，即局部组（18 条）、自守组（15 条）、Galois 上同调束（12 条，就是 B3，在这里再构造一次）与 CM 组（11 条）。这些分量的字段，除下面提到的六个外，都由另一个文件中的 61 条形如“开像条件 \(\Rightarrow S\)”的定理填入；它们都不使用这个参数，它们的结论都是 185 条中的陈述，所以本部的判定对它们同样适用。自守组另有两个字段直接取同构基变换 (BC) 与 (LG) 本身。CM 组中有四条不在 185 条之中：阿贝尔概形对偶的晶体、周期比较、Gauss–Manin 周期与 Serre–Tate 好约化，由别处的定理直接给出。扩展假设表 \(H'\) 在秩 \(n\) 文献假设之上再加入更多陈述（[[lg-to-counting-chain]]）。所以文献模块是经典定理进入最终蕴含的入口，不是进入路线的唯一入口。

### 计数

不同的数数的是不同的东西。185 是模块中文献定理的条数；其中 155 条的结论在代码的“已发表定理”命名空间里。内核层的依赖数据在最终定理的依赖闭包中列出 446 个属于这一命名空间的声明；它数的是闭包中这一命名空间的全部声明，不是模块的条目，所以与 185 或 155 不可直接比较。社区仓库的一张表审读了 105 条具名文献陈述，另有 83 条未审。本书以模块的 185 条为骨架。

### 判定统计

本部把每条文献定理在代码中的陈述与名字所指的已发表定理比较，给出一个判定（标准见 [[bespoke-notions-caveat]]）。下表按判定数 185 条，并数出每种判定中带“概念未展开”标记的条数。它衡量的是路线有多少处依赖代码自己的陈述，而不只依赖文献：判为忠实、特殊情形或较弱的 181 条，接受文献的读者可以把代码中的证明换成一句引文；判为定制的 3 条，路线依赖的是代码自己的陈述与证明；平凡槽位的 1 条不携带内容。

| 判定 | 条数 | 其中概念未展开 | 条目 |
|---|---|---|---|
| 忠实 | 80 | 8 |  |
| 特殊情形 | 82 | 2 |  |
| 较弱 | 19 | 0 |  |
| 定制 | 3 | 0 | [[lit-siegel-klingen-deligne-ribet|L19]]、[[lit-metaplectic-representation|L135]]、[[lit-siegel-weil-convergent|L141]] |
| 平凡槽位 | 1 | 0 | [[lit-siegel-weil-convergent|L132]] |
| 未判定 | 0 | 0 |  |
| 合计 | 185 | 10 | |

L107 只对 \(\mathrm U(p,q)\) 陈述，对其余 \(K\) 型的界又较弱，计入较弱。带“概念未展开”标记的十条是 L28、L38、L41、L44、L57、L64、L65、L178（忠实）与 L56、L74（特殊情形），它们的判定以代码对核心概念的定义忠实为前提。曾判为未判定的 L36 经比较定义后判为忠实：代码的对偶就是经典的对偶（[[lit-semistable-reduction]]）。

各束页面的表格有一栏状态，按判定取值：忠实、特殊情形与较弱标经典结果；定制标未追踪，因为书中没有给出它们的完整书面证明；平凡槽位不标。例外有三处。\((\mathrm{LLC}^{-})\) 的两个副本 L75、L85：由局部 Langlands 对应推出它们的论证写在 [[partial-llc]]，所以标文字重构。L56 是特殊情形，书中给出它的完整证明（[[lit-hecke-l-adic-characters]]），也标文字重构。L125 是 Howe 对偶的特殊情形，但把代码的陈述化为 Howe 对偶的几步书中尚未写全，所以仍标未追踪（[[lit-metaplectic-representation]]）。每页页头取各行中最弱的一个，经典结果算作有书面证明。于是含定制条目的三页，即 [[lit-siegel-klingen-deligne-ribet]]、[[lit-metaplectic-representation]] 与 [[lit-siegel-weil-convergent]]，页头是未追踪；[[lit-partial-llc]] 与 [[lit-hecke-l-adic-characters]] 是文字重构；其余二十四页是经典结果。

### 代码中的文献引用

代码不引用任何文献：归档中没有注释，也没有文档字符串，一条文献陈述与已发表定理之间的联系只有它的名字。补上引文的工作在代码之外进行：一份文献归属笔记用经典语言叙述论证的各部分，并指出它们来自哪些已有文献；社区仓库的一个合并请求按 Mathlib 的惯例在代码中加入引文与参考文献表；社区仓库的一张表逐条审读具名的文献陈述，就是上面计数中提到的那张。本部的判定与这些工作相互独立，各页的出处一节为每条文献陈述给出原始文献。

## 例子

跟踪一条文献定理。L2 是整体 Artin 互反律。代码的陈述是：对每个数域 \(E\)，存在同态 \(\mathrm{art}\colon\mathbb A_E^\times\to\operatorname{Gal}(\bar E/E)^{\mathrm{ab}}\)，它是开的满射，核是 \(E^\times\) 与无穷部分单位连通分支之积的闭包，每个有限位处的局部单位恰好映满惯性群的像，一致化元映到几何 Frobenius，局部理想元的像在分解群的像中稠密（[[global-class-field-theory]]、[[lit-global-artin-reciprocity]]）。它在模块中的证明不用 \(O\)。它被直接放进 B2、B6、B7 三个束，又被 L11（射线类特征作为 Galois 特征）、L58（代数特征的 Weil–Deligne 相容）与 L85 的证明引用。B2 经 B4 进入 B7，B6 也进入 B7，B7 是最终蕴含的第一个参数。所以 L2 作为字段在 B7 里出现三处：B7 自己的字段、B4 内 B2 的字段、B6 的字段；此外它还经 L11、L58 间接进入 B7。它也是产生 L85 的引理的一个假设，但那个引理丢弃了它，所以 L2 并不经 L85 进入最终蕴含（[[trivial-literature-slots]]）。

再数一下 B7 的叶子。B7 有 60 个字段，其中 3 个是子束，所以有 57 个直接字段；B4 含 \(19+16+12+2=49\) 个叶子，B5 有 12 个，B6 有 7 个。合计 \(57+49+12+7=125\) 个槽位，填入的文献定理有重复。

## 在本问题中的作用

文献模块是经典定理进入最终蕴含的入口：在它之前，几何核心中需要经典定理的引理把这些定理作为显式假设，以束或单条陈述的形式携带；在它之后，最终蕴含只剩 \(O\) 与 (V) 两个假设，而这两个都在最终路线上由别处的定理填入（[[open-literature-statements]]、[[weak-local-global-lg]]、[[sha-window-bound-v]]）。(V) 一侧的文献不经过模块，而由上面的构造带入（[[lg-to-counting-chain]]）。因此最终定理没有文献假设；它对文献的依赖，变成了代码中这些陈述是否就是文献中的定理这个忠实性问题：模块的 185 条，加上 (V) 一侧 CM 组的四条与扩展假设表 \(H'\) 新增的陈述。本部逐条判定的是 185 条。各条的判定在本部后面各章，判定的标准与定制概念在 [[bespoke-notions-caveat]]，平凡槽位与被丢弃的假设在 [[trivial-literature-slots]]。

## 出处

- alpoge-lean-archive：文献模块 `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（814 行）：`UpperTheory.LiteratureTheorems.OpenLiteratureStatements`（第 215 行）；185 条文献定理（第 219–587 行）；九个束定理 `literature_local`、`literature_automorphy`、`literature_cohomology`、`literature_nonexistence`、`published_results_analytic`、`published_results_local`、`published_results_eigen`、`published_results_first`、`published_results_arithmetic`（第 589–809 行）；`every_character_of_literature_of_vWin`（第 810 行）。依赖 \(O\) 的条目：`local_langlands_recT_exists_of_literature`（L75，即 `O.localLanglandsExists`）、`pair_u_of_literature`（L59）、`carU_local_global_of_literature`（L67），以及 `local_langlands_gl_recT_exists_of_literature`、`cusp_u_of_literature`、`hecke_l_adic_character_crystalline_of_literature`、`hecke_l_adic_character_above_of_literature`、`carU_above_l_of_literature`。
- 束的结构：B1、B2 在 `ThirdPlaceSeries/LocalRepresentationTheoryHypotheses.lean`（`GlobalTheory.Mem.LiteralAutomorphy.LocalRepresentationTheoryHypothesesAlt`、`GlobalAutomorphicGaloisHypotheses'`）；B4、B7 在 `ThirdPlaceSeries/BernsteinUnitaryProductIrreducible.lean`（`NonEndoscopicHypothesesAlt`、`GlobalTheory.Fc.S0.UnitaryGroupThirdPlaceHypotheses`）；B5 `GlobalTheory.NRows.GeometricGaloisRepCompatibility`；B6 `GlobalTheory.NLink.Hypotheses₂`；B8 `GlobalTheory.FunPr.ThetaLocalInputs`；B9 `GlobalTheory.CovTop.PublishedHodgeBundleTheorems`（`ThetaPairLifts/HodgeBundleWeights/ToKnownTheoremsOf.lean`，编号有空缺，`p18`、`q2`、`q12` 是不读取束本身、直接返回无条件定理的函数）。
- 较早的假设束：`src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean`（`LitLoc` 23 个字段，`LitAut` 18，`LitCoh` 12，`LitCM` 12，`LitN`）；`Definitions/Divisors/HypothesisBundleConversions.lean`（`LitNE`、`LitN.toE`、`LitCM.joinOut`）；完整局部 Langlands 的条件证明 `GlobalTheory.Mem.LiteralAutomorphy.localLanglandsGL_and_prN_of_lit : LitLoc → LitAut → GlobalTheory.Published.LocalLanglandsGL ∧ PrN`（`Proofs/IwasawaDecomposition/LocalLanglandsOfLiterature.lean`），由 `GlobalTheory.MemberClose.hyps_of_litNE`（`Proofs/DivisorProofs/LocalLanglandsHypothesesOfLiterature.lean`）使用。路线上的对应引理：`localLanglandsGL_and_purity_at_member_alt`、`GlobalTheory.MemberClose.exists_hyp_n_of_geometric_galois_compat`（`ThirdPlaceSeries/` 下）。局部 Langlands 部分是 `GlobalTheory.T.local_langlands_of_published`（`Proofs/InertiaEigenvalues/LocalLanglandsOfPublishedStatement.lean`）的 13 个假设，其中 `LocalLanglandsExists` 与 `DepthZeroCuspidalLL`（`PublishedTheorems/GaloisCohomology₂/` 下的同名文件）没有无条件的证明；另一条陈述是 `PrN`。归档中没有结论为 `LitLoc`、`LitAut`、`LitCM`、`LitN` 的声明，这是本书对全部源码的文本搜索结果；`LitCoh` 由 `literature_cohomology`（B3）与 `UpperTheory.LiteratureTheorems.galois_cohomology_from_literature` 构造。
- (V) 一侧：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/` 下的 `VwinOfRow.lean`（`UpperTheory.One.vwin_of_row`）、`TopMainZj.lean`（`automorphic_window_of_inputs`、`local_inputs_from_literature`、`automorphic_inputs_from_literature`、`cm_abelian_inputs_from_literature`）、`LitAut.lean`（`LitLocAlt` 18 个字段、`LiteratureAutomorphyHypothesis` 15、`LiteratureCMHypothesis` 11、`LiteratureRankNHypothesis`）、`TemperedProductOfSquareIntegrable.lean`（`UpperTheory.LiteratureTheorems.OpenImageCondition`，61 条以它为参数的定理与 `galois_cohomology_from_literature`）；CM 组的四条由 `GlobalTheory.abelianDualCrystal_of_dual_of_smoothLift`、`GlobalTheory.PeriodFamily.periodComparison_holds`、`GlobalTheory.GaussManinTop.main`、`UpperTheory.Lit.serreTateGoodReduction` 给出。
- 模块中的证明项调用的定理分布在归档的几个目录里，例如 `src/PositivityTheory`、`src/CompanionTheory`、`src/GroundTheory`、`src/Development/DiscreteGroups`；B3 的陈述在 `ReciprocityTheory.Gal` 与 `Formalism.GaloisCohomology` 命名空间中。
- paper-jaswal-zenodo §5.3（完整局部 Langlands 只在两个束上条件地证明，较大的束约 65 条）、§6 表 2（经典输入与归档形式的比较）。
- data-kanani-explorer、zulip-depmap（446 条已发表定理陈述）；repo-community-issue39（105 条已审，83 条未审）。
- 判定统计：本部 29 个束页面判定栏的逐行统计，每条恰在一页，与本书的条目归属表一致；状态栏与页头按上文的规则由判定得出。
- 代码中的文献引用：归档中没有注释与文档字符串，这是本书对全部源码的文本搜索结果；文献归属笔记（paper-zhang-ihes）；repo-community-pr78（`docs/references.bib` 与文档字符串中的引文）；repo-community-issue39（具名文献陈述的审读表）。
