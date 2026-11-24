## 陈述

开发的前两个最终定理在 `src/Main.lean` 中写作

```lean
theorem riemannHypothesis : RiemannHypothesis := rhOfAll

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
```

第一个的类型是 Mathlib 的常量 `RiemannHypothesis`，逐字见[[mathlib-riemann-hypothesis]]。第二个的类型是 `src/Statements.lean` 中的定义

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

两者读成数学是同一句话：

(S1) 对一切 \(s\in\mathbb C\)，若 \(\zeta(s)=0\)，\(s\notin\{-2,-4,-6,\dots\}\)，且 \(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。

其中 \(\zeta\) 是 Mathlib 的 `riemannZeta`。由函数方程与 \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上不为零，排除平凡零点之后剩下的零点都在临界带内，所以 (S1) 就是[[riemann-hypothesis|黎曼猜想]]。第二个定理把同一个命题展开写出，下文记作 (S1′)。

### 两种写法是同一个命题

Mathlib 的定义用匿名约束 `(_ : P)` 写三个假设，`Statements.lean` 用箭头 `P → …`；两种写法阐释成同一个依赖函数类型。Mathlib 写 `-2 * (n + 1)`，因为等式左边是复数，\(n+1\) 被阐释成 \(\mathbb C\) 中的 \((n:\mathbb C)+1\)，正是 `Statements.lean` 明写的形式；两处的 `1 / 2` 都是实数 \(0.5\)，因为 `s.re` 的类型是 \(\mathbb R\)。两个定理用同一个证明项 `rhOfAll`，Lean 接受第二个定理，正说明 `RiemannZetaZerosOnLine` 与 `RiemannHypothesis` 按定义展开后相等。所以五个最终定理只有四个不同的陈述。第二种写法的用处是让人不查 Mathlib 也能读到陈述的全文。

### 依赖的 Mathlib 定义与约定值

| 常量 | Mathlib 模块 | 在陈述中的作用 |
|---|---|---|
| `riemannZeta` | `Mathlib.NumberTheory.LSeries.RiemannZeta` | \(\zeta\colon\mathbb C\to\mathbb C\)，在 \(\operatorname{Re}s>1\) 上等于 \(\sum n^{-s}\)，别处是解析延拓（[[mathlib-riemann-zeta]]） |
| `RiemannHypothesis` | `Mathlib.NumberTheory.LSeries.RiemannZeta` | (S1) 本身 |
| `Complex.re`、自然数到 \(\mathbb C\) 的强制转换 | Mathlib 的复数与数系 | 实部；把 \(n\) 看作复数 |

`riemannZeta` 是全函数，在极点 \(s=1\) 也有值。陈述只在这一点触及约定值：Mathlib 证明了 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\)，它不为零，所以条件 \(s\neq1\) 不排除任何零点。平凡零点 \(\zeta(-2n-2)=0\) 是延拓的真实取值，不是约定值。这些边界情形的完整讨论见[[statement-conventions]]，约定值的一般原则见[[mathlib-junk-values]]。

## 例子

把 (S1) 在三个点上逐项读一遍。

- \(s=-2\)：\(\zeta(-2)=0\)，但取 \(n=0\) 时 \(s=-2(0+1)\)，第二个假设不成立，陈述不要求 \(\operatorname{Re}(-2)=\tfrac12\)。去掉这一假设，陈述就是假的。
- \(s=1\)：第三个假设排除它。即使不排除，\(\zeta(1)\approx-0.9769\neq0\)，第一个假设也不成立。
- \(s=\tfrac12+14.1347\,i\)：这是 \(\zeta\) 的第一个非平凡零点（虚部取四位小数），三个假设都成立，结论 \(\operatorname{Re}s=\tfrac12\) 也成立。

(S1) 断言的是：没有哪个点满足三个假设而结论不成立。

## 在本问题中的作用

(S1) 是全书要解释的结论，它的经典含义与历史见[[riemann-hypothesis]]，开发对它的声称见[[claimed-theorem]]。

在代码里，`rhOfAll` 定义在 `src/Supplements/Kernels/MainTheorems.lean`，等于 `Formalism.VW.rh_of_every allChi`：先把唯一的深部陈述 \((\mathrm{ZF}\ast)\) 用于模 \(1\) 的特征，得到 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上无零点，再用函数方程反射到左半平面（[[rh-from-right-half-plane]]）。`allChi` 就是 `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` 中的 `UpperTheory.FinalTheorems.everyCharacter`。同一个文件另有一个定理 `UpperTheory.FinalTheorems.riemannHypothesis`，它经由另一条短推导从同一个 `everyCharacter` 得到 Mathlib 的 `RiemannHypothesis`；五个出口不经过它。

状态分两条轴读。从 \((\mathrm{ZF}\ast)\) 到 (S1) 的推导，本书用 comparator 认证过 {{status:certified}}（[[endgame-reduction]]）。(S1) 作为整个开发的定理，只有他人报告的构建与内核检查，所以页头标第三方核验；在书面证明一轴上它是未追踪的 {{status:unverified}}，因为 \((\mathrm{ZF}\ast)\) 还没有完整的书面证明（[[zf-statement]]、[[three-state-summary]]）。

## 出处

- 归档：`src/Main.lean`（`riemannHypothesis`、`riemannZeta_eq_zero_re`）；`src/Statements.lean`（`RiemannZetaZerosOnLine`）；`src/Supplements/Kernels/MainTheorems.lean`（`rhOfAll`、`allChi`）；`src/Formalism/GammaFactorNonvanishing/CritLine.lean`（`Formalism.VW.rh_of_every`）、`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`（`Formalism.VW.rh_of_right`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`UpperTheory.FinalTheorems.everyCharacter`、`UpperTheory.FinalTheorems.riemannHypothesis`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/RiemannHypothesisOfEveryCharacter.lean`（`UpperTheory.riemannHypothesis_of_everyCharacter`）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`RiemannHypothesis`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）。
- 本仓库：`lean/Challenge/Endgame.lean`（`RHAudit.endgame_riemannHypothesis`、`RHAudit.endgame_zeta_zeros_on_line`）、`lean/comparator/endgame.json`、`lean/Checks/EndgameCoversFinal.lean`。
- 第三方的机器检查：MIT 的核验记录（verify-mit-sutherland），见[第三方核验](#/third-party)。
- 零点的数值：本书用 mpmath 的 `zetazero` 计算；\(\zeta(1)\) 的约定值按 Mathlib 的引理计算。
