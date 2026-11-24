## 陈述

弱局部–整体陈述 (LG) 是这条路线使用自守表示的 Galois 表示的形式。它的原型是 CM 域上极化正则代数尖表示的 Galois 表示的定理（[[galois-reps-automorphic]]），但它断言的少得多。有限位一部中增益的链接条件记作 \((L_G)\)（[[link-condition-lg]]），与这里的 (LG) 无关。

### 对象

设 \(E\) 是 CM 域，\(E^+\) 是其最大全实子域，\(c\) 是复共轭。\(A_0(E,a)\) 是 \(\mathrm{GL}_a(\mathbb A_E)\) 的尖自守表示：光滑、中等增长的尖形式空间中不可约的 \((\mathfrak g,K_\infty)\times\mathrm{GL}_a(\mathbb A_f)\) 稳定子空间，与标准的定义一致（[[automorphic-forms-adelic]]）。\(\pi\) 在有限位 \(w\) 处的**局部分量**是带非零交织映射到 \(\pi\) 的不可约光滑表示 \(\sigma\)；记 \(\sigma'=\sigma\otimes|\det|^{(1-a)/2}\)。\(\pi\) 在嵌入 \(\tau\colon E\to\mathbb C\) 处的无穷小特征是一个 \(a\) 元复数多重集。\((\pi,\chi)\) 称为**极化对**，如果 \(\chi\) 是 \(E^+\) 的 Hecke 特征，在每个实位 \(v\) 处 \(\chi_v(-1)=(-1)^a\)，并且 \(\pi^\vee\cong\pi^c\otimes(\chi\circ N_{E/E^+}\circ\det)\)（[[regular-algebraic-representations]]）。

对连续表示 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 与 \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，在 \(w\nmid\ell\) 处令 \(x_w=\iota\,\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\)（[[weil-deligne-representations]]）；在 \(w\mid\ell\) 处，\(x_w^{\mathrm{pst}}\) 是 \(D_{\mathrm{pst}}\) 给出的 Weil–Deligne 表示（[[de-rham-crystalline-semistable]]）。**部分互反映射**是满足部分局部 Langlands 陈述中律 1–律 8 的映射 \(\mathrm{rc}\)（[[partial-llc]]）。

定义（弱相容）。称 Weil–Deligne 表示 \(x\) 与 \(y\) **弱相容**，如果：(i) \(\dim x=\dim y\)；(ii) 若 \(y\) 的 Weil 群像是交换的且 \(N_y=0\)，则 \(x\cong y\)；(iii) 若 \(E_w\cong\mathbb Q_p\)（连续同构）且 \(a=1\) 或 \(p>16a^2\)，\(y\) 是驯的，\(N_y=0\)，并且 \(y\) **无平方**（驯惯性生成元的重数 \(\ge2\) 的特征值都是 \(q-1\) 次单位根），则 \(N_x=0\)，并且 \(x\) 与 \(y\) 在惯性群的每个元素上有相同的特征多项式。

### 陈述

**(LG)**：对每个 CM 域 \(E\)、素数 \(\ell\)、同构 \(\iota\)、\(a\ge1\)、正则代数的 \(\pi\in A_0(E,a)\)，以及使 \((\pi,\chi)\) 成为极化对的 \(\chi\)，存在 \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\)、整数 \(\mathrm{wt}\) 与整数多重集 \(\mathrm{HT}_\tau\)（\(\tau\colon E\to\bar{\mathbb Q}_\ell\)），使得

1. \(r\) 连续且半单；
2. 在每个有限位 \(w\nmid\ell\)，对每个部分互反映射 \(\mathrm{rc}\) 与每个局部分量 \(\sigma\)，\(x_w\) 与 \(\mathrm{rc}(\sigma')\) 弱相容；
3. \(\mathrm{HT}_\tau=\{\tfrac{a-1}2-z\}\)，\(z\) 取遍 \(\pi\) 在 \(\iota\circ\tau\) 处的无穷小特征；并且 \(\mathrm{HT}_{\tau\circ c}=\mathrm{wt}-\mathrm{HT}_\tau\)；
4. 在每个位 \(w\mid\ell\)，对每个与具体周期环相联系的周期环模型与每个桥接：(a) 若 \(\pi_w\) 是球表示，则 \(r|_{G_{E_w}}\) 是晶体的与 de Rham 的，在诱导 \(w\) 的每个嵌入 \(\tau\) 处 Hodge–Tate 跳跃是 \(\mathrm{HT}_\tau\)；(b) 对每个 \(\mathrm{rc}\) 与 \(\sigma\)，若 \(\mathrm{rc}(\sigma')\) 满足 (ii) 或 (iii) 的前提且 \(N=0\)，则 \(r|_{G_{E_w}}\) 是 de Rham 的与潜半稳定的，跳跃是 \(\mathrm{HT}_\tau\)，并且 \(x_w^{\mathrm{pst}}\) 与 \(\mathrm{rc}(\sigma')\) 弱相容。

代码证明的是更强的 \((\mathrm{LG}_0)\)：它在 (iii) 中只要求 \(E_w\cong\mathbb Q_p\)，没有“\(a=1\) 或 \(p>16a^2\)”；(LG) 由它减弱得到。

### 周期环模型

在 \(w\mid\ell\) 处的条件不是对 Fontaine 的具体周期环写的，而是对一个抽象的周期环包（带 Galois 作用、Frobenius、滤过、元素 \(t\) 与分圆特征的环 \(B\)、\(B_{\mathrm{dR}}\)）及其 \(A_{\inf}\) 模型写的，要求它与具体的周期环相联系，并对一切这样的模型与桥接量化。如果联系的模型不存在，这样的条件就是空的。代码对每个素数 \(\ell\) 由具体数据构造出一个联系的模型，并证明了潜半稳定性与所选的桥接无关，所以，只要那些具体的环就是 Fontaine 的周期环（这一定义这里没有核对），这些条件说的就是它们看上去说的事 {{status:code-review}}。

### 机制

(LG) 在代码中由几何陈述 (Geo) 与定号酉群之间 theta 提升的存在性推出：奇秩的定号酉群形式的 Galois 表示来自上同调与 \(\ell\) 进极限，偶秩经 theta 提升化为奇秩，再由下降过渡到 \(\mathrm{GL}_a\)，最后在坏位处补上 (R1)、(R2)。这两条是坏位处的陈述（[[bad-places-r1-r2]]），不是律 1、律 2，也不是接口陈述 R1、R2。七个阶段见 [[lg-construction-architecture]]。

### 在路线中的位置

最终定理从 (LG) 推出三件事。第一，它推出 \(\text{Ш}\) 窗口界 (V)；在这一推导中，(LG) 是唯一的假设，其余输入都是已证的定理（[[sha-window-bound-v]]）。第二与第三，开放文献陈述 \(O\) 有三个分量，以一条已发表的局部–整体相容定理与以“极化对的 Galois 表示”命名的两个分量都是 (LG) 这同一个命题，由同一个证明填入；第三个分量是 \((\mathrm{LLC}^{-})\)（[[open-literature-statements]]） {{status:code-review}}。这两个分量又填入酉群假设束 \(P\) 中非内窥情形的文献子束里关于自守性的两个字段（Galois 表示与局部–整体相容），用于构造主假设清单的元素（[[unitary-group-hypotheses]]、[[master-hypothesis-list]]）；损失界 (LN) 的证明在同一半里（[[loss-at-twisted-places]]）。

### 追踪到哪里

(LG) 的陈述已经完整读过，上面就是它的内容；它是代码中的定理。证明的各阶段只读到陈述（[[lg-construction-architecture]]）；它与文献定理之间的归一化字典还没有写出（[[lg-vs-literature]]）。

## 例子

\(a=1\)。\(\pi\) 是 \(E\) 的 Hecke 特征，局部分量就是 \(\pi_w\)，\(\mathrm{rc}(\sigma')=\sigma'\circ\operatorname{Art}^{-1}\)（律 2），交换且 \(N=0\)，所以 (ii) 在每个 \(w\nmid\ell\) 处给出完整的相容：\(r\) 就是代数 Hecke 特征所附的 \(\ell\) 进特征。

\(a=2\) 的三种局部情形。在 \(\pi_w\) 不分歧的位处，\(\sigma'\) 是不分歧主序列，\(\mathrm{rc}(\sigma')\) 是两个不分歧特征之和，(ii) 给出 \(r\) 在 \(w\) 处不分歧、Frobenius 特征值就是归一化的 Satake 参数，与文献一样强。在 \(\pi_w\) 是 Steinberg 表示的扭的位处，\(\mathrm{rc}(\sigma')\) 是 \(\mathrm{Sp}(2)\) 的扭，\(N\ne0\)，(ii) 与 (iii) 都不适用，(LG) 只断言维数为 \(2\)；文献定理在这里断言 \(N\ne0\)（[[local-langlands-gln]]）。在 \(E_w\cong\mathbb Q_p\)、\(\pi_w\) 是深度零尖表示的位处，参数是驯的、无平方的、\(N=0\)；\(p=3\) 时 \(16a^2=64>3\)，(iii) 不适用，只断言维数；\(p=67\) 时 (iii) 适用，断言 \(N=0\) 且惯性特征多项式是 \((X-\theta(z))(X-\theta(z)^{67})\)。

## 在本问题中的作用

(LG) 是路线 Galois 侧的出发点：(V) 由它推出，它也通过 \(P\) 进入主假设清单的构造。它是承重点 (E) 的一半（[[load-bearing-e-galois-bc]]）。在 Lean 内核的意义下它是已证的定理；没有经过人审阅的，是它的证明与它和文献之间的字典。

## 常见误区

- 把 (LG) 读成文献中极化尖表示的 Galois 表示定理（[[galois-reps-automorphic]]）。它不断言极化与纯性，在 Steinberg 型的位处与大多数分歧的位处只断言维数（[[lg-vs-literature]]）。
- 以为 \(\mathrm{HT}_\tau\) 就是 \(r\) 的 Hodge–Tate 权。条件 3 只规定这个多重集；它是实际跳跃这件事，只在条件 4 的两种情形下断言。
- 以为比较的对象是局部 Langlands 对应。条件 2 与满足律的任意映射比较；在好表示上这些映射都与真正的对应一致，在别处条件不触发（[[partial-llc]]）。

## 出处

- paper-jaswal-zenodo §2.3（三个输入：(LG)、\((\mathrm{LLC}^{-})\) 与由 (LG) 证明的 (V)），§5.3（(LG) 的完整陈述，标为“弱”，与文献的比较）。
- paper-rubinstein-zeta §III.9（陈述的记录；规定的多重集与实际跳跃的区别；开放文献陈述属于证明 (LN) 的那一半，两个分量由 (LG) 填入）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjBis.lean`（`Row0b`、`PropsB`、`AwayB`、`AboveB`、`IsQpBig`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjAlt.lean`（`Row0`、`Props`、`Away`、`Tor`、`Sqf`、`RecNotion`）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/DualIsConjByOne.lean`（`PolarizedPair`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean`（`galoisLocalGlobalStrong_recParameter`）；`src/Development/AutomorphicArithmetic/Foundations/UnitarySphericalFixing/SatakeParameters/RecT.lean`（`UpperTheory.One.M.Row`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`everyCharacter_of_row`：三元组 \(\langle h,\ \mathrm{recTExists},\ h\rangle\) 与 `vwin_of_row h`）；`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（`OpenLiteratureStatements`、`pair_u_of_literature`、`carU_local_global_of_literature`、`literature_automorphy`）；`src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean`（`LocPrime`）；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsLocalPrimeAinf.lean`（`tied`）；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/NonemptyLocalPeriodRingsData.lean`（`nonempty_core`）；`src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/IsPotSemistableIndependentOfInducingEmbeddingStatement.lean`。
