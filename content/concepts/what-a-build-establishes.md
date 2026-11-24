## 陈述

设归档在固定的工具链（Lean 与 Mathlib v4.33.1）下构建成功，五个最终定理的 `#print axioms` 只给出 `propext`、`Classical.choice`、`Quot.sound`，全库没有 `sorry`、`axiom` 与跳过内核的构造（[[print-axioms]]）。

### 能确立的

1. 在 Lean 内核可靠的前提下，五个最终陈述在 Lean 的类型论加三条[[standard-axioms|标准公理]]中有证明，而且不带任何额外假设：最终定理没有前提，开发中没有被当作公理的陈述。若检查走的是“完整导出加独立检查器”，要信任的就从构建环境换成检查器本身，导出文件就是证书。
2. 再加上一项独立的检查，即五个陈述只用 Mathlib 的定义、名字没有被偷换（[[statement-faithfulness]]），它们就是标准的 RH 与 Dirichlet GRH。这一项内核不管，要靠人读定义，或用 comparator 做陈述比对。

### 不能确立的

1. 中间陈述名副其实。以经典定理命名的中间陈述不一定就是那些定理：它可以是特殊情形、弱化形式，甚至是平凡命题。内核只检查最终陈述，不检查中间名字的含义。
2. 人能检查的证明。构建不产生可读的论证。归档有 175,187 个文件、17,374,215 行，没有注释与文档字符串；“机器接受”与“有人读懂”是两回事。
3. 哪些部分是必要的。构建对死代码一视同仁。导入闭包覆盖全部模块，而定义层面的依赖锥要小得多；死代码的估计从约 9%（安全裁剪）到约 24%（未被用到的声明）不等（[[dependency-cone-data]]）{{status:third-party}}。
4. 哪些数学是新的。一条中间陈述是经典结果、经典结果的特例还是新定理，构建不说；这要逐条与文献对照（[[no-human-proof]]）。
5. 所需公理强度是否必要。构建在 Lean 的基础系统里成立；这个系统强于 ZFC，证明是否真的需要更大的宇宙，讨论中尚无定论（[[universes-zfc-strength]]）{{status:unverified}}。

### 为什么

内核是一个类型检查器：给它一个类型（陈述）和一个项（证明），它回答“这个项是否具有这个类型”。它不读名字，不关心项有多长、是否重复、是否能被人看懂。所以一次构建加公理检查是关于五个命题的五张证书，仅此而已。人们对一个证明的其他期待，例如它为什么成立、用到了哪些经典结果、哪一步是新的，都在证书之外。

## 例子

下面两行是本书写的示例，不在归档中。它们可以编译，而且 `#print axioms hasseWeil` 不依赖任何公理：

```lean
def HasseWeilBound : Prop := True
theorem hasseWeil : HasseWeilBound := trivial
```

名字暗示 Hasse–Weil 界，内容是平凡命题。在一个大开发中，这样的定义可以填在某个“文献输入”的位置上，构建照样成功，最终陈述也照样被内核检查，但读名字的人会被误导。

归档里有同类的构造。源码中至少有十处定义的内容是 `True` 或以 `True ∧` 开头 {{status:code-review}}。例如 `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` 第 7 行是

```lean
abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True
```

它位于命名空间 `GlobalTheory.Published` 中，按名字计数“开发引用的文献定理”时会被算进去，内容却是 `True`。路线上的平凡槽位与平凡合取项见[[trivial-literature-slots]]。另一个例子是[[column-chain|提升链]]的结构：类型本身允许链上的映射恒为零，归档自己就构造了这样一个实例 `chainEx`。这些都不影响最终定理在内核意义下的正确性，只说明中间名称不能当作经典定理来读。

反过来，`src/Main.lean` 中 `theorem riemannHypothesis : RiemannHypothesis := rhOfAll` 的类型就是 Mathlib 的 `RiemannHypothesis`；他人报告的构建与公理检查说明，在内核可靠的前提下这个类型有证明项（[[third-party-build]]）。

## 在本问题中的作用

这一页决定全书怎样使用机器检查的结果。机器检查与书面证明分两条轴报告（[状态标签与读法](#/statuses)）。在机器检查一轴上，最终陈述是第三方核验，因为整体的构建与内核重放由他人报告（[第三方核验](#/third-party)）；本书只认证了末端推导。在书面证明一轴上，构建什么也不提供：每一条中间陈述按它的数学有没有被重构、追踪到了哪里另行标注，所以一条只有机器检查、没有书面证明的深部陈述标“未追踪”。[形式化的经典定理](#/book/part-literature)一组逐条对照开发中以文献定理为名的陈述与原文，正是为了回答上面“不能确立的”第 1 条；附录中的[[weakened-elements|减弱、定制或退化的元素]]列出已知的名不副实之处。

## 常见误区

- “编译通过，所以每个引理都对应它的名字。”内核只保证每个声明的类型有证明，不保证类型与名字相符。
- “机器检查了，所以数学界已经认可。”机器检查不是审稿；目前没有经人审阅的完整证明。
- “死代码说明有问题。”不必然。生成的代码中有大量未用的声明，这不影响最终定理，只增加阅读的负担。
- “`True` 占位说明证明是空的。”占位定义只要不出现在最终陈述里，就不能让一个假命题被证明；最终陈述仍由内核对着 Mathlib 的定义检查。

## 出处

- 归档（alpoge-lean-archive）：`src/Main.lean`；`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`（`GlobalTheory.Published.UnusedSlot72`）；`src/Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean`（`chainEx`）。平凡定义的计数：本书对归档源码的正则检索（2026-11-24）。
- 本书的审查报告（2026-11-22，未公开）§2（构建配置与规模）、§4（风险构造扫描）。
- MIT 的核验记录（verify-mit-sutherland）：构建与 `#print axioms`；社区仓库的核验笔记（repo-community-notes）：规模与元编程。
- 死代码的估计：约 9% 的安全裁剪见 repo-community-issue3；未被用到的声明约 24% 见 data-shore-dependencies；导出层的去重见 zc-clary-dedup。
- 名不副实的中间陈述：repo-community-issue39；代码地图（paper-jaswal-zenodo）关于局部参数映射的说明。
- 宇宙与公理强度：zm-carneiro-universes、zm-riou-universes、zm-chow-zfc。
- 检验形式证明的四问：blog-xena-checked-in-lean。
