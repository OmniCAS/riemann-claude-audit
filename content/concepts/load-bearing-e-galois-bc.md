## 陈述

承重点 (E) 是：CM 域上自守表示的 Galois 表示，以及定号酉群与 \(\mathrm{GL}_n\) 之间的转移，以代码中的三个弱形式成立。这三个弱形式是弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）、部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)（[[partial-llc]]）与同构基变换 (BC)（[[isobaric-base-change-bc]]）；(LG) 的证明内部还用到下降 (Desc) 与定号酉群之间的 theta 提升（[[theta-lift-nonvanishing]]）。

依赖关系。(LG) 推出 \(\text{Ш}\) 窗口界 (V)（[[sha-window-bound-v]]）；(LG) 两次、\((\mathrm{LLC}^{-})\) 一次填入开放文献陈述 \(O\)，\(O\) 再与 (BC) 一起填入酉群假设束 \(P\)，用于构造主假设清单的元素，其中包括扭位处的损失界（[[unitary-group-hypotheses]]、[[master-hypothesis-list]]、[[loss-at-twisted-places]]）。所以 (E) 同时支持深部陈述的两半：宿主的供给与主假设清单（[[deep-statement-route]]）。

### 已经确立的

在 Lean 内核的意义下，这三个弱形式以及 (LG) 证明中的每个阶段都是定理，依赖闭包已由他人机器检查。数学上，下面这些已经读过或写出。

1. 陈述。(LG) 与更强的 \((\mathrm{LG}_0)\)、\((\mathrm{LLC}^{-})\) 的律、(BC)、(Desc)、theta 提升，以及 (LG) 证明的各阶段 (Geo)、(Seed)、(Lac)、(Cong)、(Lim)、(Cl)、(Core)、\((\mathrm{Core}_{\mathrm{all}})\) 与坏位处的 (R1)、(R2)（[[bad-places-r1-r2]]；它们不是接口陈述 R1、R2），陈述都已读过，书中各页给出了它们的数学形式。
2. 结构。(LG) 的证明由七个阶段组成，这一结构已在代码中逐个箭头读过（[[lg-construction-architecture]]） {{status:code-review}}。
3. 书中的证明。部分互反映射在好表示上唯一；占位值在 (LG) 中不起作用；减法原理（Frobenius 部分）；(BC) 由两条“运行”陈述与刚性推出的最外层；以及与 (E) 相邻的、由 (HV) 推出缺陷界的一步（[[loss-at-twisted-places]]）。这些都有完整的书面证明。theta 提升的存在性向下核对了一层：它由一个工具包与稳定子的紧性推出。
4. 与文献的关系。在归一化字典成立的前提下，文献中的定理推出 (LG) 与 \((\mathrm{LLC}^{-})\)（[[lg-vs-literature]]）。

### 尚未确立的

1. (Geo) 的证明（全纯 Lefschetz 公式、Kodaira–Spencer 型的一步、\(\ell\) 上方的三步比较）与 (Seed) 从中切出 \(a\) 维表示的论证（[[geometric-statement-geo]]）。
2. (Lac)、(Cong)、(Lim)、(Cl) 的证明：跨权的 \(\ell\) 进同余、迹的极限、晶体 Frobenius 的闭性（[[limit-statement-lim]]）。
3. theta 提升在工具包与稳定子紧性之下的证明。
4. (Desc)、\((\mathrm{Core})\Rightarrow(\mathrm{Core}_{\mathrm{all}})\)、坏位处 (R1)、(R2) 的证明（[[bad-places-r1-r2]]）。
5. (BC) 中候选数据的存在：从 \(\pi\) 产生 \(\mathrm{GL}_N\) 自守表示的分析机制没有被识别，这是这一部分最重要的开放点。
6. \((\mathrm{LLC}^{-})\) 构造的第二步：\(\mathbb Q_p\) 上深度零参数化与占位参数的存在，只读到陈述。
7. 与文献的归一化字典没有逐项写出。

没有一份公开的重构写出这一部分的证明。

### 将来核对的问题

1. 写出归一化字典，逐项验证文献定理推出 \((\mathrm{LG}_0)\)。
2. (Geo) 所用的好 Hecke 塔是哪一个簇；它是否是酉 Shimura 簇上的 Kuga–Sato 型簇。
3. 文献中定号酉群的弱基变换定理是否覆盖 (BC) 所用的全部情形；若是，候选存在这一包可以由引文代替。
4. theta 提升陈述中的阈值 \(d_0\) 与稳定范围 \(2n+2\) 的关系。
5. 导入闭包中关于简单扭迹公式的模块在 (BC) 中起什么作用。

## 证据与范围

与承重点 (B)–(D) 不同，(E) 的内容都有经典的对应：极化尖表示的 Galois 表示与局部–整体相容，\(\mathrm{GL}_n\) 的局部 Langlands 对应，定号酉群的弱基变换，稳定范围中 theta 提升的非零性。所以如果接受文献、补上归一化字典，并核对文献中的弱基变换定理覆盖 (BC) 所用的情形，(E) 不需要新的数学；风险在于代码自己的证明没有人读过，而不在于数学本身。

两个具体的比较说明 (LG) 的强弱。在 \(\pi_w\) 不分歧的位处，(LG) 断言 \(r\) 不分歧、Frobenius 特征值是归一化的 Satake 参数，与文献一样强。在 \(\pi_w\) 是 Steinberg 表示的扭的位处，文献断言单值算子非零，(LG) 只断言维数（[[lg-vs-literature]]）。路线由 (LG) 推出 (V) 时实际用到 (LG) 的哪些部分，我们没有追踪。

## 在本问题中的作用

(E) 是这条路线五个承重点之一，另外四个是辅助素数与扭特征的平方根界、沿链的可除性与损失界、格数据与素数和之间的等同、\(\text{Ш}\) 窗口界的加部（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-c-identification]]、[[load-bearing-d-sha-plus]]）。它在组装中的位置见 [[deep-statement-route]] 的输入表。

## 出处

- paper-jaswal-zenodo §2.3（三个输入），§5.3（两个弱输入；它们都比同名的已发表定理弱，都在归档中证明），Table 2。
- paper-rubinstein-zeta §III.9（(LG) 是 (V) 的证明中唯一的非定理输入；文献命名的结构由定理填入）。
- paper-adriazola-route §1（归档只在两个受限情形要求局部–整体相容，并有自己经由 theta 提升的证明，没有文献出处）。
- paper-kramer-unpacking Ch. 8（按奇偶的归约）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`everyCharacter_of_row`、`everyCharacter`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean`（`galoisLocalGlobalStrong_recParameter`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean`（七个阶段的组合）；`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean`（`recTExists`）；`src/Development/AutomorphicArithmetic/Foundations/BaseChangeIdentities/DefiniteNHolds.lean`（`baseChangeN`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/BaseChangeDescent/BcBackOffT.lean`（`desc`）。
