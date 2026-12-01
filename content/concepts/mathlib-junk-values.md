## 内容

在 Lean 中，类型为 `ℝ → ℝ` 或 `ℂ → ℂ` 的函数必须对每个输入给出一个值。数学上无定义的地方，Mathlib 选一个方便的值，通常是 \(0\)，称为约定值（社区俗称 junk value）。下表每一行都对应 Mathlib 中的一条引理或定义，名字列在出处中。

| Lean | 值 | 说明 |
|---|---|---|
| `(1 : ℝ) / 0` | \(0\) | `div_zero`；一般地 \(x/0=0\)，\(0^{-1}=0\) |
| `(2 : ℕ) - 3` | \(0\) | 自然数的减法截断在 \(0\) |
| `(7 : ℕ) / 2` | \(3\) | 自然数的除法向下取整 |
| `Real.sqrt (-1)` | \(0\) | `Real.sqrt_eq_zero'`：\(x\le0\) 时 \(\sqrt x=0\) |
| `Real.log 0` | \(0\) | `Real.log_zero`；另有 \(\log(-x)=\log x\) |
| `Complex.Gamma (-3)` | \(0\) | `Complex.Gamma_neg_nat_eq_zero`：在极点 \(0,-1,-2,\dots\) 处取 \(0\) |
| `deriv f x`（\(f\) 在 \(x\) 不可微） | \(0\) | `deriv_zero_of_not_differentiableAt` |
| `LSeries f s`（级数不绝对收敛） | \(0\) | 不是延拓（[[dirichlet-series]]） |
| `riemannZeta 1` | \((\gamma-\log4\pi)/2\approx-0.97690\) | `riemannZeta_one`；极点处的约定值，非零 |

全函数让陈述与改写都简单：可以直接写 \(x/y\)，不必每次附上 \(y\neq0\) 的证明。代价转移到引理上：凡是约定值会使结论出错的地方，引理带上假设，例如 `div_self` 要求 \(a\neq0\) 才给出 \(a/a=1\)（否则 \(0/0=0\neq1\)）。反过来，陈述也要在约定值会让它变假或变空的地方带上条件。读一条形式陈述时要问的正是：附加的条件是否恰好排除了约定值被触及的情形。

约定值不是数学内容，是记账方式。它们不会让假命题变成可证的：内核检查的仍是严格的推导，只是推导的对象是 Mathlib 意义下的函数。危险只在读的一侧：一条陈述若在约定值处被触及，它说的就可能不是读者以为的那件事。

### \(\zeta(1)\) 的值从哪里来

Mathlib 中 \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\)（\(s\neq0\)），而完全 \(\zeta\) 函数写成 \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\)，\(\Lambda_0\) 是整函数。在 \(s=1\) 处，\(\tfrac1{1-s}=\tfrac10=0\)，于是 \(\Lambda(1)=\Lambda_0(1)-1\)；又 \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，所以 \(\zeta(1)=\Lambda_0(1)-1\)。这正是 \(\zeta(s)-\tfrac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 在 \(s\to1\) 时的极限：由
\[
\frac1{\Gamma_{\mathbb R}(s)}=1+\frac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr),\qquad \zeta(s)=\frac1{s-1}+\gamma+O(s-1),
\]
极限是 \(\gamma-\tfrac{\gamma+\log4\pi}2=\tfrac{\gamma-\log4\pi}2\)。它不是 Laurent 展开的常数项 \(\gamma\)，也不是 \(\infty\)（[[mathlib-riemann-zeta]]）。

## 例子

约定值会让引理“更强”。`riemannZeta_ne_zero_of_one_le_re` 说 \(\operatorname{Re}s\ge1\) 时 \(\zeta(s)\neq0\)，不要求 \(s\neq1\)；Mathlib 的注释说明这是因为 \(s=1\) 处的约定值碰巧非零。这是约定的性质，不是数学内容。

反过来，约定值会让一条看似无害的陈述变假。把 (S1) 中的 `riemannZeta` 换成级数 `LSeries 1`：它在 \(\operatorname{Re}s\le1\) 上按约定取 \(0\)，于是 \(s=0.7\) 满足“\(\sum n^{-s}=0\)”，而 \(\operatorname{Re}s\neq\tfrac12\)，陈述为假。最终陈述用的是延拓 `riemannZeta` 与 `DirichletCharacter.LFunction`，不是 `LSeries`。

## 在本问题中的作用

所讲的四条最终陈述只在 \(s=1\) 的两处触及约定值，陈述的条件使它们无关紧要，逐条的检查见[[statement-conventions]]。在证明内部，`New/Main.lean` 与 `Lib/Analytic/ZeroSymmetry.lean` 用函数方程反射零点时，逐一排除 \(\Gamma_{\mathbb R}\) 的极点（在那里 Mathlib 给它赋值 \(0\)）与 \(s=0,1\)（[[endgame-reduction]]）。读法的一般原则是：每遇到一个除法、对数、导数或延拓，先问它在边界上取什么值，再看陈述的条件是否排除了边界（[[statement-faithfulness]]）。

## 出处

- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/Algebra/GroupWithZero/Basic.lean`（`div_zero`）、`Mathlib/Algebra/GroupWithZero/Units/Basic.lean`（`div_self`）、`Mathlib/Analysis/SpecialFunctions/Log/Basic.lean`（`Real.log_zero`）、`Mathlib/Analysis/Real/Sqrt.lean`（`Real.sqrt_eq_zero'`）、`Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean`（`Complex.Gamma_neg_nat_eq_zero`）、`Mathlib/Analysis/Calculus/Deriv/Basic.lean`（`deriv_zero_of_not_differentiableAt`）、`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`completedRiemannZeta_eq`、`riemannZeta_def_of_ne_zero`）、`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）、`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`riemannZeta_ne_zero_of_one_le_re` 及其注释）。
- Lean，在提交 `72fead10` 处：`Statements.lean`、`New/Main.lean`、`Lib/Analytic/ZeroSymmetry.lean`。
