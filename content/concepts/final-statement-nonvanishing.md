## 陈述

第三个最终定理在 `src/Main.lean` 中写作

```lean
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
```

它的类型定义在 `src/Statements.lean`：

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

读成数学：

(S2) 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（本原与否均可）与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)：若 \(\chi\) 不是平凡特征或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。

这正是[[endgame-reduction|半平面非零陈述]] \((\mathrm{ZF}\ast)\)，逐字相同。它是[[grh-dirichlet|Dirichlet L 函数的广义黎曼猜想]]在右半平面上的形式；另外三条最终陈述都由它经末端推导得到（[[endgame-reduction]]）。

### 逐项读法

量词 `∀ (N : ℕ) [NeZero N]` 对自然数 \(N\) 量化，实例参数 `NeZero N` 要求 \(N\neq0\)，所以 \(N\) 取遍正整数；模 \(0\) 的“特征”（\(\mathbb Z\) 上的乘法特征）因此不在陈述之内。`DirichletCharacter ℂ N` 是 \(\mathbb Z/N\mathbb Z\) 上取复值的乘法特征，在与 \(N\) 不互素的剩余类上取 \(0\)，与教科书的定义一致（[[dirichlet-character]]）。`χ ≠ 1` 中的 `1` 是模 \(N\) 的平凡特征。`1 / 2 < s.re` 中的 `1 / 2` 是实数。

条件“\(\chi\neq1\) 或 \(s\neq1\)”只去掉一种情形：平凡特征在 \(s=1\) 处。那里经典的 \(L\) 函数有极点，Mathlib 的函数取约定值；去掉它，陈述就不依赖那个值。对非平凡特征，\(s=1\) 仍在陈述之内，所以 (S2) 包含经典的 \(L(1,\chi)\neq0\)。

### 依赖的 Mathlib 定义与约定值

| 常量 | Mathlib 模块 | 在陈述中的作用 |
|---|---|---|
| `DirichletCharacter` | `Mathlib.NumberTheory.DirichletCharacter.Basic` | 模 \(N\) 的 Dirichlet 特征，即 `MulChar (ZMod N) ℂ` |
| `DirichletCharacter.LFunction` | `Mathlib.NumberTheory.LSeries.DirichletContinuation` | \(L(s,\chi)\)：用 Hurwitz \(\zeta\) 函数写成的全函数，在 \(\operatorname{Re}s>1\) 上等于 \(\sum\chi(n)n^{-s}\)（[[mathlib-dirichlet-l-function]]） |
| `NeZero` | Lean 核心库 `Init.Data.NeZero` | \(N\neq0\) |

`DirichletCharacter.LFunction` 对每个特征都有定义，不要求本原，也不补回非本原特征缺少的 Euler 因子。它的约定值只出现在平凡特征的 \(s=1\) 处，而这一点被排除。模 \(1\) 时它就是 `riemannZeta`（Mathlib 的 `LFunction_modOne_eq`）；模 \(1\) 只有平凡特征，所以 (S2) 在 \(N=1\) 时说 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上无零点。边界情形的完整讨论见[[statement-conventions]]。

## 例子

- 模 \(4\) 的非平凡特征 \(\chi_{-4}\)：\(s=1\) 在陈述之内，而 \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\pi/4\approx0.7854\neq0\)。
- 模 \(4\) 的平凡特征 \(\chi_0\)：\(L(s,\chi_0)=(1-2^{-s})\zeta(s)\)（\(s\neq1\)）。在 \(s=0.75\) 处，\(1-2^{-0.75}\approx0.4054\)，\(\zeta(0.75)\approx-3.4413\)，乘积不为零，与 (S2) 一致；\(s=1\) 被条件排除。
- 模 \(1\)：(S2) 包含“\(\zeta(s)\neq0\)，\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)”，再加上函数方程就是 (S1)（[[final-statement-rh]]）。

## 在本问题中的作用

(S2) 是整条论证的目标。在代码中，`allChi` 定义在 `src/Supplements/Kernels/MainTheorems.lean`，就是 `UpperTheory.FinalTheorems.everyCharacter`（`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`）；它的类型 `UpperTheory.EveryCharacter` 与 `DirichletLNonvanishingRightOfHalf` 逐字相同，前者定义在 `CharacterBoxes/EveryCharacter.lean`。深部论证先对一切本原特征证明 (ZF)，再由 Euler 因子过渡到一切特征（[[endgame-reduction]]）；(ZF) 怎样被归结为窗口不等式，见[解析框架](#/book/part-statement)。

本书的 comparator 核验以 (S2) 为显式假设，所以它对 (S2) 本身什么也不检查：覆盖检查只确认第五条最终陈述就是这个假设（[[endgame-reduction]]）。(S2) 作为 Lean 定理的成立只有他人报告的构建与内核检查，即页头的第三方核验；在书面证明一轴上它是未追踪的 {{status:statement}}：这是唯一的深部陈述，至今没有完整的书面证明（[[three-state-summary]]）。

## 出处

- 归档：`src/Main.lean`（`LFunction_ne_zero_of_half_lt_re`）；`src/Statements.lean`（`DirichletLNonvanishingRightOfHalf`）；`src/Supplements/Kernels/MainTheorems.lean`（`allChi`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`UpperTheory.EveryCharacter`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`UpperTheory.FinalTheorems.everyCharacter`）。
- Mathlib（tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_modOne_eq`、`LFunction_eq_LSeries`）；Lean v4.33.1 核心库 `Init/Data/NeZero.lean`（`NeZero`）。
- 本仓库：`lean/Challenge/Final.lean`（逐字抄录的定义）、`lean/Checks/EndgameCoversFinal.lean`。
- 第三方的机器检查：MIT 的核验记录（verify-mit-sutherland），见[第三方核验](#/third-party)。
- Davenport 2000：Dirichlet 特征、\(L(1,\chi)\neq0\)。数值由本书用 mpmath 计算。
