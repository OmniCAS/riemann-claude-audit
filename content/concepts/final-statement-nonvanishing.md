## 陈述

第三个最终定理是

```lean
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
```

它的类型定义在 `Statements.lean`：

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

读成数学：

(S2) 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（本原与否均可）与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)：若 \(\chi\) 不是主特征或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。

这是 Dirichlet \(L\) 函数的[[grh-dirichlet|广义黎曼猜想]]的半平面形式。另外三条最终陈述都由它推出（[[endgame-reduction]]），路线其余部分声称证明的就是这一条。

### 逐项读法

量词 `∀ (N : ℕ) [NeZero N]` 对自然数 \(N\) 量化，实例参数 `NeZero N` 要求 \(N\neq0\)，所以 \(N\) 取遍正整数。`DirichletCharacter ℂ N` 是 \(\mathbb Z/N\mathbb Z\) 上取复值的乘法特征，在不与 \(N\) 互素的剩余类上取 \(0\)，与教科书的定义一致（[[dirichlet-character]]）。`χ ≠ 1` 中的 `1` 是模 \(N\) 的主特征：在单位上取 \(1\)，在非单位上取 \(0\)。`1 / 2 < s.re` 中的 `1 / 2` 是实数。`DirichletCharacter.LFunction χ` 是级数 \(\sum\chi(n)n^{-s}\) 在 \(\mathbb C\) 上的延拓，对每个特征都有定义，不补回非本原特征缺少的 Euler 因子（[[mathlib-dirichlet-l-function]]）。

条件“\(\chi\neq1\) 或 \(s\neq1\)”只去掉一种情形：主特征在 \(s=1\) 处。那里经典的 \(L\) 函数有极点，Mathlib 的函数取一个约定值；去掉这一点，陈述就不依赖那个值。对非主特征，\(s=1\) 仍在陈述之内，所以 (S2) 包含经典的 \(L(1,\chi)\neq0\)。模 \(1\) 只有一个特征，它的 \(L\) 函数就是 \(\zeta\)，所以 (S2) 在 \(N=1\) 时说 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零。

## 例子

- 模 \(4\) 的非主特征 \(\chi_{-4}\)：\(s=1\) 在陈述之内，而 \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\pi/4\approx0.7854\neq0\)。
- 模 \(4\) 的主特征 \(\chi_0\)：\(s\neq1\) 时 \(L(s,\chi_0)=(1-2^{-s})\zeta(s)\)。在 \(s=0.75\) 处，\(1-2^{-0.75}\approx0.4054\)，\(\zeta(0.75)\approx-3.4413\)，乘积不为零，与 (S2) 一致；\(s=1\) 被条件排除。
- 模 \(1\)：(S2) 包含“\(\zeta(s)\neq0\)，\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)”，再加上函数方程就是 (S1)（[[final-statement-rh]]）。

## 在本问题中的作用

证明项 `New.grh` 就是[[one-sided-criterion]]的推论 3，它把 (S2) 归结为单侧界。设 \(\chi\) 模 \(q\)，\(\operatorname{Re}\rho>\tfrac12\)，且 \(\chi\) 为主特征时 \(\rho\neq1\)。若 \(\rho=1\)，这是 Dirichlet 定理 \(L(1,\chi)\neq0\)。否则取 \(\beta\) 使 \(\tfrac12<\beta<\operatorname{Re}\rho\)，令 \(q_0=18480q\)，\(d_0=9240q-1=q_0/2-1\)。对每个素数 \(d\equiv d_0\pmod{q_0}\)，[[one-sided-bound]]给出充分大的 \(x\) 上 \(R_{q_0}(x)\le x^{\beta-1}\)；单侧判据于是给出 \(L(\rho,\chi')\neq0\)，其中 \(\chi'\) 是 \(\chi\) 诱导的模 \(q_0\) 特征。换级公式
\[
L(\rho,\chi')=L(\rho,\chi)\prod_{p\mid q_0}\bigl(1-\chi(p)p^{-\rho}\bigr)
\]
左边不为零，所以 \(L(\rho,\chi)\neq0\)。这里不需要 Euler 因子不为零：乘积不为零，每个因子就不为零。单侧界本身由[[main-inequality]]推出，这是路线的全部深度所在。

## 出处

- Lean，在提交 `72fead10` 处对照：`Main.lean`（`LFunction_ne_zero_of_half_lt_re`）；`Statements.lean`（`DirichletLNonvanishingRightOfHalf`）；`New/Reduction/OneSidedBound.lean`（`New.grh`，用到 `New.eventually_primeRemainder_le_rpow` 与 `New.LFunction_ne_zero_of_primeRemainder_le`）。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_modOne_eq`、`LFunction_changeLevel`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`DirichletCharacter.LFunction_ne_zero_of_one_le_re`）。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页，定理 1.1）、定理 9.7（第 38 页）。
- Davenport 2000：Dirichlet 特征与 \(L(1,\chi)\neq0\)。数值用双精度计算。
