五个最终定理的证明都经过同一条陈述：每个 Dirichlet L 函数在 \(\operatorname{Re}s>\tfrac12\) 上不为零。本章写出这条陈述、从 `Main.lean` 到它的顶层依赖链，以及它由哪三个输入组成。

## 陈述

开发的深部只交出一条陈述，类型名为 `UpperTheory.EveryCharacter` {{status:code-review}}：

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

它字面上就是第三个最终定理的命题 `DirichletLNonvanishingRightOfHalf`，即[末端推导](#/endgame) 中的 \((\mathrm{ZF}\ast)\) {{status:code-review}}。在开发中这一命题出现在三个名字下（深部论证的目标、半平面断言、最终陈述 (S2)），三者是同一个命题 {{status:paper}}。

## 顶层依赖链

```text
Main.riemannHypothesis := rhOfAll
rhOfAll := Formalism.VW.rh_of_every allChi              -- 只用 Mathlib 的函数方程
allChi := UpperTheory.FinalTheorems.everyCharacter       -- 类型 UpperTheory.EveryCharacter
everyCharacter := everyCharacter_of_row UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter
everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)
```

`Formalism.VW.rh_of_right` 只导入 Mathlib，用 \(\zeta\) 的函数方程把“右半平面无零点”推成 `RiemannHypothesis`；`Formalism.VW.critLine` 用完全 \(L\) 函数的函数方程推出本原特征的临界线陈述 {{status:code-review}}。

## 三个输入

`everyCharacter` 由三块组成 {{status:code-review}}：

| 输入 | 内容 | 本站章节 |
|---|---|---|
| (LG) | 弱局部–整体陈述：CM 域上正则代数、极化的尖点表示对应的 Galois 表示，只在两种受限情形下要求与局部对应相容；用了两次 | [第六部 Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois) |
| \((\mathrm{LLC}^{-})\) | 部分局部 Langlands 陈述：一个满足若干规则的局部参数映射；满足这些规则的映射不必是局部 Langlands 对应 | [第六部 Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois) |
| (V) | \(\text{Ш}\) 窗口界：Tate 扭的 Tate–Shafarevich 群在窗口上的一致界 | [第六部 Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois) |

主线论文把几何核心进入分析框架的地方写成六条接口陈述 R1–R6：R6 是窗口上的单侧不等式，由[[windowed-landau-criterion|带窗口的 Landau 判据]]（第一部）推出半平面非零；R5 给出每个尺度上的域与辅助数据，它的输入是 R4（其中有 \(\text{Ш}\) 窗口界 (V)，[第六部](#/book/part-galois)）以及关于素数与 \(L\) 函数零点的陈述；R1、R2 与 R4 是链上格不等式的来源 {{status:paper}}。这些接口陈述是归档的定理，主线论文只写出它们的陈述，证明是从 Lean 文本重构的 {{status:unverified}}。中间还经过形式化的文献（[第十部](#/book/part-literature)）与数据族的构造（第四部），最后由本原特征推到全部特征 {{status:code-review}}。

## 核验状态

这条陈述是整个论证的实质。它在 Lean 内核意义下成立，只有第三方的整体核验支持，本站没有复现 {{status:third-party}}。它背后的数学还没有经人审阅的完整证明：主线论文证明了分析框架，四个承重点中只有 (A) 在文中证明，(B)、(C)、(D) 是从 Lean 文本重构的，七个内部包没有读完 {{status:unverified}}。

## 最终组装多载入的文件

`Main.lean` 导入的 `MainTheoremsAll` 另外载入了讲小类数的部分，最终证明用不到它们；社区讨论中也有人指出，小类数界只出现在这一未用的分支里。构建因此比证明需要的略多，但不影响逻辑 {{status:code-review}}。社区版改为导入 `MainTheorems`，去掉了这些文件（[原始代码与社区精简版](#/community-version)）{{status:code-review}}。

## 出处

- 归档：`src/Main.lean` 与它导入的 `src/Supplements/Kernels/`；顶层依赖链按源码读出（本站审查报告第 5 节，未公开）。
- 主线论文：§6（接口陈述 R1–R6）、§4.6（`VWin` 的自守性）、§9（存在性陈述 R5 与它的输入）、§1（归档中 Galois 表示陈述只在两种受限情形下要求局部–整体相容）；J. Adriazola，<https://github.com/jimjamzola/RH-Alpoge-Reconstruction>，提交 `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`。
- 局部参数映射不必是局部 Langlands 对应：M. Jaswal，*The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*，<https://doi.org/10.5281/zenodo.24410057>（`RecTExists`、`IsRecT`）。
- 小类数界只在未用的分支里：Lean Zulip 主讨论帖 2026-11-21 19:51 UTC（<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642541775>）。
- 社区仓库：<https://github.com/leanprover-community/riemann-hypothesis>，提交 `7cce738ba719a32964ca3822d0994f4c6952c7ae` 中 `Main.lean` 的导入。
