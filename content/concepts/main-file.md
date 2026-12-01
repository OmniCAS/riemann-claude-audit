## 内容

五条最终陈述写在两个短文件里：`Statements.lean` 定义四个命题，`Main.lean` 写出五个定理。要知道形式化声称了什么，只需读这两个文件、它们引用的 Mathlib 定义，以及五个定理的公理列表（[[statement-faithfulness]]、[[print-axioms]]）。

### 定义四个命题的文件

`Statements.lean` 只有一行导入 `import Mathlib`，没有 `open`，也没有命名空间。它定义四个命题：

| 定义 | 读成数学 | 页面 |
|---|---|---|
| `RiemannZetaZerosOnLine` | (S1)：\(\zeta\) 在平凡零点与 \(s=1\) 之外的零点都在 \(\operatorname{Re}s=\tfrac12\) 上 | [[final-statement-rh]] |
| `DirichletLNonvanishingRightOfHalf` | (S2)：一切 \(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零（主特征去掉 \(s=1\)） | [[final-statement-nonvanishing]] |
| `DirichletLZerosOnLine` | (S3)：一切 \(L(s,\chi)\) 在开带内的零点都在线上 | [[final-statement-critical-line-all]] |
| `PrimitiveDirichletLZerosOnLine` | (S4)：同上，只对本原特征 | [[final-statement-critical-line-all]] |

它们只引用 Mathlib 与 Lean 核心库的常量：`riemannZeta`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive`、`NeZero`、复数的实部与数的类型转换。文件只导入 Mathlib，这些名字只能解析到 Mathlib 中的常量。

### 写出五个定理的文件

`Main.lean` 由一行导入、一行注释与五个定理组成；略去注释与文档注释，它是

```lean
import New.Main

theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

文件没有 `open`，也没有命名空间，所以 `RiemannHypothesis` 解析为根命名空间中 Mathlib 的常量，五个定理名也都在根命名空间。

### 证明项从哪里来

证明项只用到三个声明。`New.grh` 在 `New/Reduction/OneSidedBound.lean` 的末尾，类型就是 `DirichletLNonvanishingRightOfHalf`（[[final-statement-nonvanishing]]）。`New.zeros_on_line` 与 `New.zeta_zeros_on_line` 在 `New/Main.lean`，以 `DirichletLNonvanishingRightOfHalf` 的一个证明为参数，结论分别是 `DirichletLZerosOnLine` 与 `RiemannZetaZerosOnLine`；它们的论证是[[endgame-reduction]]的定理 1。所以除第一个定理外，每个证明项的类型就是 `Statements.lean` 中的常量本身；第一个定理用到 `RiemannZetaZerosOnLine` 与 `RiemannHypothesis` 按定义展开后相等（[[final-statement-rh]]）。

导入的链条是：`Main` 导入 `New.Main`，后者导入 `New.Reduction.OneSidedBound`，它导入 `Statements` 与论证的其余部分。`Statements` 只导入 Mathlib，不导入背景库的全局设置文件，所以那些设置不影响四个定义的阐释（[[global-settings]]）。

### 挑战文件

`grh/` 的根目录另有 `Challenge.lean`：它只导入 `Statements`，把五个定理重写一遍，证明换成 `sorry`；没有任何文件导入它，构建也不编译它。配置文件 `comparator.json` 列出五个定理名、允许的三条公理 `propext`、`Quot.sound`、`Classical.choice`，并打开第二个内核 nanoda。陈述比对工具用这两份文件检查 `Main` 证明的五个定理与挑战文件中的陈述逐个相同（[[what-a-build-establishes]]）。谁运行过这项检查，见[[community-checks]]。

## 例子

把它与原始归档的同名文件对照。社区仓库 2026-11-22 的副本中，原始归档的 `Main.lean` 是

```lean
import Statements
import Supplements.Kernels.MainTheorems

theorem riemannHypothesis : RiemannHypothesis := rhOfAll
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

五个定理名与类型逐字相同，`Statements.lean` 的四个定义也逐字相同，只是那份副本的导入收窄为 `Mathlib.NumberTheory.LSeries.DirichletContinuation`。不同的是证明项：原始归档的证明项是另一套代码中的常量（[[three-editions]]）。陈述不变而证明换了，正说明陈述与证明可以分开读：声称的内容由这两个文件决定，与证明怎样写无关。

## 在本问题中的作用

这两个文件是形式化中必须由人读的部分。`grh/` 自带的阅读指南也是这样说的：要信任结果，读 `Statements.lean`、`Main.lean` 中的五个陈述与 `#print axioms` 给出的公理列表；其余定义只出现在证明内部。五条陈述作为数学的含义见[五条最终陈述](#/book/s-statements)，边界情形见[[statement-conventions]]。

## 出处

- Lean，在提交 `72fead10` 处对照：`Statements.lean`；`Main.lean`；`Challenge.lean`；`comparator.json`；`New/Main.lean`（`New.zeros_on_line`、`New.zeta_zeros_on_line`）；`New/Reduction/OneSidedBound.lean`（`New.grh`，导入 `Statements`）；`GUIDE.md` §1（要读的文件）。
- 社区仓库（repo-community）2026-11-22 的副本：`src/Main.lean`、`src/Statements.lean`、`src/Challenge.lean`。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页）、附录 E.2（第 490 页：挑战文件与比对工具）。
