## 内容

开发的五个最终陈述写在两个短文件里。`src/Statements.lean` 定义四个命题，`src/Main.lean` 写出五个定理。要知道开发声称了什么，只需读这两个文件和它们引用的 Mathlib 定义（[[statement-faithfulness]]）。本页逐个读这两个文件，再说明五个证明项从哪里来，以及最终组装中多出的几个导入。

### 定义四个命题的文件

`Statements.lean` 的第一行是 `import Mathlib`，此外没有别的导入，没有 `open`，也没有命名空间。它定义四个命题：

| 定义 | 读成数学 | 页面 |
|---|---|---|
| `RiemannZetaZerosOnLine` | \(\zeta\) 的非平凡零点都在临界线上 | [[final-statement-rh]] |
| `DirichletLNonvanishingRightOfHalf` | 一切 \(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零（平凡特征去掉 \(s=1\)） | [[final-statement-nonvanishing]] |
| `DirichletLZerosOnLine` | 一切 \(L(s,\chi)\) 在开带内的零点都在线上 | [[final-statement-critical-line-all]] |
| `PrimitiveDirichletLZerosOnLine` | 本原 \(L(s,\chi)\) 在开带内的零点都在线上 | [[final-statement-critical-line-primitive]] |

四个定义的全文见各自的页面。它们只引用 Mathlib 与 Lean 核心库的常量：`riemannZeta`、`DirichletCharacter`、`DirichletCharacter.LFunction`、`DirichletCharacter.IsPrimitive`、`NeZero`、复数的实部与数的强制转换。因为文件只导入 Mathlib，这些名字只能解析到 Mathlib 中的常量。

### 写出五个定理的文件

`Main.lean` 全文如下：

```lean
import Statements
import Supplements.Kernels.MainTheoremsAll

theorem riemannHypothesis : RiemannHypothesis := rhOfAll

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll

theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi

theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1

theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

文件没有 `open`，也没有命名空间，所以 `RiemannHypothesis` 只能解析到根命名空间中 Mathlib 的常量，五个定理名也都在根命名空间。全库没有任何声明、`export`、`notation` 或 `syntax` 遮蔽这些名字，扫描的细节见[[statement-resolution-check]]。

### 五个证明项从哪里来

四个证明项 `rhOfAll`、`allChi`、`claimAll`、`critAll` 定义在 `src/Supplements/Kernels/MainTheorems.lean`：

```lean
theorem allChi : UpperTheory.EveryCharacter := UpperTheory.FinalTheorems.everyCharacter
theorem rhOfAll : RiemannHypothesis := Formalism.VW.rh_of_every allChi
theorem critAll (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (hχ : χ.IsPrimitive) (s : ℂ)
    (h0 : 0 < s.re) (h1 : s.re < 1) (hz : LFunction χ s = 0) : s.re = 1 / 2 :=
  Formalism.VW.critLine allChi N χ hχ s h0 h1 hz
theorem claimAll : Claim.HalfPlane ∧ Claim.Strip ∧ Claim.Zeta :=
  ⟨allChi, Claim.strip allChi, Claim.zeta allChi⟩
```

这些证明项的类型不是 `Statements.lean` 中的常量，而是开发内部的同文副本：`UpperTheory.EveryCharacter`（`CharacterBoxes/EveryCharacter.lean`），`Claim.HalfPlane`、`Claim.Strip`、`Claim.Zeta`（`CharacterBoxes/HalfPlane.lean`），以及 `critAll` 的显式量词。`Statements.lean` 甚至不在 `MainTheorems` 的导入闭包里。Lean 接受 `Main.lean` 中的五行，是因为每个副本与对应的定义按定义展开后相等；内核在检查这五行时做的就是这个比较。所以 `Statements.lean` 的四个定义是独立写给读者的，它们与证明所用的副本相同这一点，由内核检查，而不靠人读。`allChi` 背后的唯一深部陈述在 `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 中给出（[[endgame-reduction]]）。

### 未使用的导入

`Main.lean` 导入的不是 `MainTheorems`，而是 `MainTheoremsAll`。后者只有两行导入：`MainTheoremsCritical` 与小类数目录下的 `CorGKOf`；`MainTheoremsCritical` 又只有四行导入：`MainTheorems` 与同一目录下的 `ClassNumberThree`、`LenEqZeroIff`、`OnePoint`。这两个文件没有任何声明。五个证明项在 `MainTheorems` 中阐释，而这四个小类数文件不在 `MainTheorems` 的导入闭包里，所以它们的声明不可能出现在五个证明中。它们只让构建变大：`Main` 的导入闭包有 175,187 个模块，即归档的全部文件；`MainTheorems` 的导入闭包有 175,179 个；相差的 8 个正是这四个文件、两个汇总模块、`Statements` 与 `Main` 本身。

## 证据与范围

本页的结论来自静态阅读：两个文件与 `MainTheorems.lean` 逐行读过，导入闭包由一个只读取 `import` 行的脚本对归档逐文件计算。本书没有编译归档。定义展开后相等这一点，是第三方报告的构建与内核重放接受 `Main.lean` 的直接结果（[[third-party-build]]）。

社区仓库后来的提交只改了两个文件的导入：`Main.lean` 直接导入 `MainTheorems`，去掉四个小类数文件；`Statements.lean` 只导入 `Mathlib.NumberTheory.LSeries.DirichletContinuation` 而不是整个 Mathlib。四个定义与五个定理的文字逐字不变（[原始代码与社区精简版](#/community-version)）。

## 在本问题中的作用

这两个文件是整个开发中必须由人读的部分。它们的文字被逐字抄进只导入 Mathlib 的挑战文件，供 comparator 对整个开发做陈述比对（[[full-development-config]]、[[comparator-tool]]）；第三方的两种陈述比对用的也是这样的挑战文件（[第三方核验](#/third-party)）。陈述中各个边界情形的读法见[[statement-conventions]]，五条陈述作为数学的含义见[五条最终陈述](#/book/s-statements)。

## 出处

- 归档：`src/Statements.lean`；`src/Main.lean`；`src/Supplements/Kernels/MainTheorems.lean`、`MainTheoremsCritical.lean`、`MainTheoremsAll.lean`；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/SmallClassNumbers/`（`ClassNumberThree.lean`、`LenEqZeroIff.lean`、`OnePoint.lean`、`CorGKOf.lean`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean`、`EveryCharacter.lean`、`MainConclusion.lean`。
- 导入闭包：本书的脚本 `projects/11-22-riemann-claude-audit/playground/writing/event-calc/closure.py`（输出 `closure-Main.txt`、`closure-MainTheorems.txt`）；全部模块的清单 `projects/11-22-riemann-claude-audit/reference/main-closure-modules.txt`。
- 社区仓库（repo-community）提交 `7cce738ba719a32964ca3822d0994f4c6952c7ae`：`src/Main.lean`、`src/Statements.lean`、`src/Challenge.lean`。
- 本仓库：`lean/Challenge/Final.lean`。
