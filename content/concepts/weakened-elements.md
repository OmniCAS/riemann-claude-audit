## 内容

内核不读名字。一个以经典对象或经典定理命名的声明，形式陈述可以比名字所指的弱、只是它的特殊情形、是为路线特制的另一种写法，甚至是恒真命题“真”。本书把这种情形称为**名不副实**：名字指向的经典陈述与代码中的陈述不同，差别可以写出来。

名不副实不影响五个最终定理在内核意义下的正确性。最终陈述只用 Mathlib 的定义（[[statement-faithfulness]]），归档没有公理，每一条中间陈述都在代码中被证明，所以一条弱化或平凡的中间陈述不会替最终定理“假设”任何东西：证明真正需要的强度只能来自别处的证明。它影响的是阅读：照名字去理解中间步骤，会误解论证用了什么，高估或低估一步的难度。有人据平凡槽位推断整条假设链是空洞的，这个推理不成立。

已发现的类别如下。

| 类别 | 例子 | 本书的位置 |
|---|---|---|
| 弱于文献的陈述 | 弱局部–整体陈述 (LG) 与极化尖表示的 Galois 表示定理相比，没有极化与纯性，de Rham 性与局部–整体相容只在受限的情形断言 | [[lg-vs-literature]]、[[weak-local-global-lg]] |
| 占位值 | 部分局部 Langlands 陈述在“好”表示之外取占位参数；满足同一组律的映射不必是局部 Langlands 对应 | [[partial-llc]] |
| 特殊情形与特制陈述 | 阿基米德 Howe 对偶、theta 积分的局部匹配是特制的写法；Green 参数化、Casselman–Wallach 只用到特殊情形 | [形式化的经典定理](#/book/part-literature) |
| 平凡槽位与平凡合取项 | 以定理命名、内容为“真”的假设位置，以及一个陈述中站在被删条件位置上的合取项“真” | [[trivial-literature-slots]] |
| 被丢弃的假设与联系 | 由联系链到窗口不等式时只保留顶的集合、厚集、常数族与识别假设，丢掉点、全局与局部联系、整数权、节点的识别与 \(x\) 处的值；弱局部–整体陈述被传进两次，其中一份的字段从未被读取 | [[window-inequality-on-families]]、[[trivial-literature-slots]] |
| 不在路线上的定义与定理 | 旧的记账束只有定义而不被使用；一条记录相容性定理有证明但无人引用；有的假设结构从未被构造 | [[dependency-cone-data]] |

有时也被列入的“没有沿链的 seesaw 陈述”，按代码并不成立：沿链的 seesaw 恒等式在最终定理的依赖闭包中，经由记录一侧进入（[[seesaw-along-chain]]）。成立的是另一件事：没有一条陈述把可除性一侧的核认作 Weil 表示的 theta 核，凡依赖这一认同的读法都以假设 (W) 为条件。

## 证据与范围

本书对全部 175,187 个文件做了正则扫描，找到 12 处定义为“真”或以“真”合取开头的命题，例如：

```lean
abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True
def NoCondition (_ : D7) : Prop := True
def TrivialRankCondition (_D : D7) (_L _C' : ℝ) : Prop := True
```

另有一处 `def anyGeometry : GeoP := fun _ _ _ => True`。这些定义在源码中存在；它们是否都在最终定理的依赖锥中，本书没有逐个核对。社区的一份对照表审读了 105 条以经典定理命名的陈述，按“忠实、特例、弱化、未定”分类，所见的弱化都在安全的方向上：归档证明的是它自己的较弱版本，没有把较强的定理当作假设。另有 83 条未审。文献一部对各条文献陈述给出初步判定。

## 在本问题中的作用

这张表说明为什么本书对路线的每一步都按形式陈述而不是按名字来写，并把“代码中是定理”与“它就是那条经典定理”分开（[[what-a-build-establishes]]）。它也是文献边界核对的起点：每一条以经典定理命名的陈述，都要与原文双向对照，确认归档的形式不比原文强，原文的假设在使用处成立（[[open-questions]]）。

## 出处

- 本书对源码的正则扫描（2026-11-22）；归档（alpoge-lean-archive）：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`（`UnusedSlot72`）、`Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/TrivialLocalCondition.lean`（`UnusedSlot55`、`NoCondition`）、`Development/AbelianVarietyTheory/Definitions/LatticeFrames/NotInhAbsOfGamLe.lean`（`TrivialRankCondition`）、`Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/OverIx.lean` 第 19 行（`anyGeometry`）。
- 联系的取舍：`Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean`（`tiedCore_of_chainTied`）；(LG) 传两次：`everyCharacter_of_row`（本书各批审查报告，第 5b 批第 13 条，见 [[accounts-discrepancies]]）。
- paper-jaswal-zenodo §5（两处输入弱于文献；局部参数映射不是局部 Langlands 对应）。
- repo-community-issue39（105 条具名文献陈述的对照，弱化都在安全方向，另 83 条未审）。
- 空洞性的推断：paper-nielsen-philarchive；对它的反驳见 zm-commelin-nielsen 与 zulip-trust。
