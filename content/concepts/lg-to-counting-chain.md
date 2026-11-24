## 陈述

\(\text{Ш}\) 窗口界 (V)（[[sha-window-bound-v]]）在代码中由弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）推出，这个推导只依赖 Lean 的三条标准公理 {{status:third-party}}。推导经过一串假设束，每一步都是代码中的定理：

1. 开像条件。(LG) 被装进一个只有一个字段的结构，字段的内容就是 (LG) 本身；这个结构是空的，见下面的注记。
2. 秩 \(n\) 文献假设 \(\mathcal L\)。开像条件与同构基变换 (BC)（[[isobaric-base-change-bc]]）合成四组输入：
   - 局部（十八项）：Bernstein–Zelevinsky 有限性、酉表示之积的不可约性（Bernstein）、几何引理、Zelevinsky 多项式环、完全不交的积的不可约性、深度零向量与 Jacquet 模（Moy–Prasad）、缓增表示是平方可积表示之积、本质平方可积表示与片段、平方可积表示的片段、一般表示与互不连接的片段、Langlands 多重片段的唯一性与穷尽、标准模的余底、局部逆定理、深度零的诱导、Brauer 诱导定理（零次形式）、Chevalley 单位定理、Green 的正则特征（[[smooth-representations]]、[[zelevinsky-segments]]、[[depth-zero-supercuspidals]]）；
   - 自守（十五项）：尖形式的速降、Harish-Chandra 有限性、\(\mathrm{GL}\) 上自守形式的有限性、Jacquet–Shalika 刚性、\(\mathrm{GL}\) 的尖谱、(BC)、Gelfand–Kazhdan 对偶、(LG)、Clozel 纯性、Clozel 上同调性、整体 Artin 互反、射线类域、Hecke 特征的 \(\ell\) 进特征、代数特征的 Weil–Deligne 表示、de Rham 表示的潜半稳定性（[[regular-algebraic-representations]]）；
   - 上同调（十二项）：Poitou–Tate 对偶、局部 Tate 对偶、局部与整体 Euler 示性数、局部与整体有限性、Greenberg–Wiles 公式、局部 Bloch–Kato 定理等（[[selmer-groups]]、[[poitou-tate-duality]]）；
   - CM（十一项）：Grothendieck 形变、阿贝尔概形的 de Rham 理论、对偶晶体、周期比较、Gauss–Manin、Serre–Tate 好约化、复乘主定理、\(j\) 生成 Hilbert 类域、Siegel–Klingen 与 Deligne–Ribet、部分 \(\zeta\) 与 Hecke–Tate 的函数方程。
3. 扩展假设表 \(H'\)。\(\mathcal L\) 与下降陈述 (Desc) 合成 \(H'\)，它在 \(\mathcal L\) 之上加入：CM 域上 Clozel 的上同调与共轭陈述、Borel 单射性（尖上同调嵌入整个上同调）、全实域上 \(\mathrm{GL}_2\) 正则代数极化尖表示的 Galois 表示、全实域上的强重数一、Gelfand–Kazhdan 与可容许性、全实域到 CM 域的 \(\mathrm{GL}_2\) 二次基变换、新形式与 \(\mathrm{GL}_2(\mathbb A_{\mathbb Q})\) 尖表示的对应、(Desc)、素数次循环基变换、秩二下降、偶数次全实域上定号四元数代数的存在、全实域上尖形式的半单性（[[hilbert-modular-forms]]、[[base-change-unitary-gl]]）。
4. 由 \(H'\) 推出深的计数输入。有效有限性 (K)（[[effective-finiteness-k]]）；秩三的“端点”陈述与 (RT3)（[[r-equals-t-rt3]]）；(Sp4)（[[gsp4-automorphy-sp4]]）；Kato 消失陈述 (Ka)、带不分歧系数的自守性与形式计数 (NU)（[[one-character-congruence-oc]]）。由它们得到 (CI)、\((\mathrm{CII})\wedge(\mathrm{CIII})\)、(CV)。
5. 组装。再加上由 (K)、Ferrero–Washington 定理与 Poitou–Tate 得到的窗口定理 \((\mathrm{Win})\)（[[window-theorem-w]]），由上同调组中的 Poitou–Tate 与不分歧正交性得到的减部界 \((\mathrm M^-)\)（[[minus-part-bound-m]]），以及情形 \(\mathrm{Z}\) 的 (CZ)（[[case-z-trivial]]），得到 (V)（[[plus-part-bound-p]]、[[joint-window-statement]]）。

注记（开像条件是空的）。最终定理的依赖中没有对这个结构的投影或分情形，所以它的字段从未被读取，名字中的“开像”不对应任何数学内容。在 \(\mathcal L\) 的构造中，诸如“Bernstein–Zelevinsky 有限性”这样的项写成“由开像条件推出”，但证明项直接调用代码中无条件的定理，参数被忽略。所以“(LG) 推出 Bernstein–Zelevinsky 有限性”这样的读法是误读：这些局部定理与 (LG) 无关，(LG) 只经过自守组的一个字段与后面的 \(H'\) 进入。

## 证明

各步都是代码中的项构造，这里给出的是它们的外层。每一组输入的每一项都由代码中的一个定理填充：局部、自守与 CM 三组中，以开像条件为参数的那些定理都不使用这个参数，直接给出结论；(BC) 与 (LG) 是代码中的定理（[[isobaric-base-change-bc]]、[[weak-local-global-lg]]）。读取情况：局部十八项中读取十一项，自守十五项中读取十项，上同调十二项全部读取，CM 十一项一项也不读取，\(H'\) 的十五个字段（连同继承的）中读取十四个。哪些项被读取，没有逐项核对。

这些项的证明大多没有读。它们是否忠实于名字所指的文献定理，在[形式化的经典定理](#/book/part-literature)一部逐项判定。读到的几处有实质内容的推导：全实域上 \(\mathrm{GL}_2\) 的 Galois 表示不是作为文献输入接受的，而是由 \(\mathcal L\)（其中含 (LG)）、二次基变换与可容许性推出；新形式的陈述由尖形式的半单性与可容许性推出；Clozel 上同调陈述由 \(\mathcal L\) 推出。

## 例子

一个从 (LG) 推出的经典定理。设 \(F\) 全实，\(\pi\) 是 \(\mathrm{GL}_2(\mathbb A_F)\) 的正则代数极化尖表示。取 CM 二次扩张 \(E/F\)：二次基变换给出 \(E\) 上的尖表示（或者 \(\pi\) 是 \(E\) 的某个 Hecke 特征的自守诱导），(LG) 在 \(E\) 上给出 Galois 表示，再由若干个 \(E\) 上的表示得到 \(G_F\) 的表示。经 CM 扩张的基变换是构造全实域上 Galois 表示的常用途径；代码沿这条路把定理从 (LG) 推出，而不是作为文献输入接受，最后一步在名为秩二粘合的部分完成，没有读。

## 在本问题中的作用

这条链说明了加部界与 (V) 依赖什么：除了组装中的初等推导，一切深的输入都经 \(H'\) 来自 (LG)、(BC)、(Desc) 与代码中证明的文献定理（[[plus-part-bound-p]]）。(LG) 在最终定理中出现三次，这里是其中一次（[[weak-local-global-lg]]、[[open-literature-statements]]）；构造主假设表所用的酉群假设束 \(P\) 是另一组假设，其中部分项与 \(\mathcal L\) 的局部组相同（[[unitary-group-hypotheses]]、[[master-hypothesis-list]]）。“哪些假设是空的或不被读取”见 [[trivial-literature-slots]]。

## 出处

- paper-rubinstein-zeta §III.9.4（从 `vwin_of_row` 向下读出的结构；八个结构及其字段数与读取数；开像条件的字段从未被读取，其文件中 62 个定理以它为参数而忽略它；依赖计算：`vwin_of_row` 只依赖三条标准公理）。
- paper-jaswal-zenodo §5.2（`vwin_of_row` 的唯一假设是 Row0b；其余输入是归档中的定理；秩四输入由与计数相同的假设束证明）。
- paper-adriazola-route §6（R4），§9（R5 以 R4 为唯一几何输入）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/` 之下：`VwinOfRow.lean`（`UpperTheory.One.vwin_of_row`）；`TopMainZj.lean`（`local_inputs_from_literature`、`automorphic_inputs_from_literature`、`cm_abelian_inputs_from_literature`、`automorphic_window_of_inputs`）；`TemperedProductOfSquareIntegrable.lean`（`UpperTheory.LiteratureTheorems.OpenImageCondition` 及以它为参数的 `…_of_open` 定理）；`LitAut.lean`（`LitLocAlt`、`LiteratureAutomorphyHypothesis`、`LiteratureCMHypothesis`、`LiteratureRankNHypothesis`）；`AutomorphicFormHyp.lean`（`Hypotheses'`）；`AfDesc.lean`（`HypothesesH'`）；`PublishedHypothesesFromPatching.lean`（`published_hypotheses_from_patching_alt`）；`WindowBoundOfLiteratureLevel.lean`（`vwin_of_hypotheses_H_E_alt`、`v_window_of_literal_automorphy_n`）；`HVCore.lean`（`Core.of_four_alt`）。另有 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean`（`vwin_of_counts`）。
