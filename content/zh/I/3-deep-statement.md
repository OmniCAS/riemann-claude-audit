# 唯一的深部陈述

## 陈述

开发的深部只交出一条陈述，类型名为 `UpperTheory.EveryCharacter` {{code-review}}：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

它字面上就是第三个最终定理的命题 `DirichletLNonvanishingRightOfHalf`，即 [I.2](#ch:I.2) 中的 (ZF∗) {{code-review}}。在开发中这一命题出现在三个名字下（深部论证的目标、半平面断言、最终陈述 (S2)），三者是同一个命题 {{paper}}。

## 顶层依赖链

```text
Main.riemannHypothesis := rhOfAll
rhOfAll := Formalism.VW.rh_of_every allChi              -- 只用 Mathlib 的函数方程
allChi := UpperTheory.FinalTheorems.everyCharacter       -- 类型 UpperTheory.EveryCharacter
everyCharacter := everyCharacter_of_row UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter
everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)
```

`Formalism.VW.rh_of_right` 只导入 Mathlib，用 ζ 的函数方程把“右半平面无零点”推成 `RiemannHypothesis`；`Formalism.VW.critLine` 用完全 L 函数的函数方程推出本原特征的临界线陈述 {{code-review}}。

## 三个输入

`everyCharacter` 由三块组成 {{code-review}}：

| 输入 | 内容 | 本站章节 |
|---|---|---|
| (LG) | 弱局部–整体陈述：CM 域上正则代数、极化的尖点表示对应的 Galois 表示，带受限的局部–整体相容性；用了两次 | [VI.1](#ch:VI.1) |
| (LLC⁻) | 部分局部 Langlands 陈述：满足规则 (R1)–(R8) 的映射，在“好”表示上是真正的对应，其余取占位值 | [VI.2](#ch:VI.2) |
| (V) | Ш 窗口界：Tate 扭的 Tate–Shafarevich 群在窗口上的一致界 | [V.1](#ch:V.1) |

按重构的读法，最后一步的形状是：(LG) 推出 [(LG) ∧ (LLC⁻) ∧ (LG) 这三条“开放文献陈述”，以及由第五部推出的 (V)]，再推出 (ZF∗) {{paper}}。中间经过文献模块（[VII.1](#ch:VII.1)）、Green 参数化、主假设表与顶条件（第四部）、带窗口的 Landau 判据（第二部），最后由本原特征推到全部特征 {{paper}}。

## 核验状态

这条陈述是整个论证的实质。它在 Lean 内核意义下成立，只有第三方的整体核验支持，本站没有复现 {{third-party}}。它背后的数学有四个承重点 (A)–(D) 只追踪到陈述层面 {{not-verified}}。

## 最终组装多载入的文件

`Main.lean` 导入的 `MainTheoremsAll` 另外载入了四个讲小类数的部分，最终证明用不到它们；构建因此比证明需要的略多，但不影响逻辑 {{paper}}。社区版改为导入 `MainTheorems`，去掉了这些文件（[VIII.5](#ch:VIII.5)）{{code-review}}。
