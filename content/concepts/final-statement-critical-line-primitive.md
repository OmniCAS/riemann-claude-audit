## 陈述

第五个最终定理在 `src/Main.lean` 中写作

```lean
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

它的类型定义在 `src/Statements.lean`：

```lean
def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

读成数学：

(S4) 对每个 \(N\ge1\)、每个模 \(N\) 的本原 Dirichlet 特征 \(\chi\) 与每个 \(s\)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，则 \(\operatorname{Re}s=\tfrac12\)。

这是教科书上 [[grh-dirichlet|Dirichlet L 函数的广义黎曼猜想]]的标准形式：对本原特征，非平凡零点恰好是开带内的零点。它与 [[final-statement-critical-line-all]] 只差“本原”这一假设，两者等价，理由见那一页。

### 本原的定义

Mathlib 的 `DirichletCharacter.IsPrimitive χ` 定义为 `conductor χ = N`：特征的导子，即它能经由 \(\mathbb Z/d\mathbb Z\) 分解的最小的 \(d\mid N\)，等于模数本身。这与经典定义一致。模 \(1\) 的平凡特征导子为 \(1\)，是本原的，所以 (S4) 在 \(N=1\) 时说 \(\zeta\) 在开带内的零点都在线上，由经典事实它与 (S1) 等价。模 \(N>1\) 的平凡特征不是本原的。

### 依赖的 Mathlib 定义与约定值

在 (S3) 所用的常量之外，多了 `DirichletCharacter.IsPrimitive` 与 `DirichletCharacter.conductor`（`Mathlib.NumberTheory.DirichletCharacter.Basic`）。与 (S3) 一样，开带不含 \(s=1\)，陈述不触及约定值（[[statement-conventions]]）。

## 例子

模 \(12\) 有 \(\varphi(12)=4\) 个特征：平凡特征（导子 \(1\)）、由 \(\chi_{-4}\) 诱导的特征（导子 \(4\)）、由 \(\chi_{-3}\) 诱导的特征（导子 \(3\)），以及 \(\chi_{12}=\chi_{-4}\chi_{-3}\)，即 Kronecker 符号 \(\bigl(\tfrac{12}{\cdot}\bigr)\)，它在 \(n\equiv1,5,7,11\pmod{12}\) 上取 \(1,-1,-1,1\)，导子为 \(12\)。所以 (S4) 在 \(N=12\) 时只涉及 \(\chi_{12}\) 一个特征，(S3) 涉及全部四个；其余三个的开带零点分别是 \(\zeta\)、\(L(s,\chi_{-4})\)、\(L(s,\chi_{-3})\) 的零点，已由 (S4) 在 \(N=1,4,3\) 时覆盖。\(L(s,\chi_{12})\) 的一个零点约为 \(\tfrac12+3.8046\,i\)。

## 在本问题中的作用

在代码中，`critAll` 定义在 `src/Supplements/Kernels/MainTheorems.lean`，把 (S2) 交给 `src/Formalism/GammaFactorNonvanishing/CritLine.lean` 中的 `Formalism.VW.critLine`。它的论证不经过诱导特征：设 \(\chi\) 本原、\(L(s,\chi)=0\) 且 \(0<\operatorname{Re}s<\tfrac12\)，因 \(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上不为零，完全 \(L\) 函数在 \(s\) 处为零；\(\chi^{-1}=\bar\chi\) 也本原，函数方程给出 \(L(1-s,\bar\chi)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与 (S2) 矛盾；\(\operatorname{Re}s>\tfrac12\) 的情形直接与 (S2) 矛盾（[[critical-line-all]]）。

从 (S2) 到 (S4) 的推导本书用 comparator 认证过 {{status:certified}}（[[endgame-reduction]]）。(S4) 作为整个开发的定理只有他人报告的机器检查，即页头的第三方核验；在书面证明一轴上它是未追踪的，因为它以 (S2) 为前提（[[three-state-summary]]）。GRH 一侧另有一项第三方的机器检查：(S4) 与一份独立写成的 GRH 陈述被证明等价，并以那份陈述为挑战文件通过了陈述比对（[[claimed-theorem]]）。

## 出处

- 归档：`src/Main.lean`（`LFunction_eq_zero_re_of_isPrimitive`）；`src/Statements.lean`（`PrimitiveDirichletLZerosOnLine`）；`src/Supplements/Kernels/MainTheorems.lean`（`critAll`）；`src/Formalism/GammaFactorNonvanishing/CritLine.lean`（`Formalism.VW.critLine`、`Formalism.VW.gammaFactor_ne_zero`）。
- Mathlib（tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter.IsPrimitive`、`DirichletCharacter.conductor`、`conductor_inv`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_eq_completed_div_gammaFactor`、`IsPrimitive.completedLFunction_one_sub`）。
- 本仓库：`lean/Challenge/Endgame.lean`（`RHAudit.endgame_zeros_on_line_primitive`）、`lean/comparator/endgame.json`。
- 与独立 GRH 陈述的等价与比对：repo-community-issue34、repo-formal-conjectures-grh、repo-community-pr88。第三方的机器检查：MIT 的核验记录（verify-mit-sutherland）。
- Davenport 2000：本原特征、导子、函数方程。数值由本书用 mpmath 计算。
