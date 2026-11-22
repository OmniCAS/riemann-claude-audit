## 内容

**全函数约定。** 在 Lean 中，类型为 `ℝ → ℝ` 或 `ℂ → ℂ` 的函数必须对**每个**输入给出一个值。数学上无定义的地方，Mathlib 选一个方便的值，通常是 0，称为约定值（社区俗称 junk value）。下面每一条，本站都在固定的工具链上运行过或在 Mathlib 源码中找到了对应的引理：

| Lean | 值 | 说明 |
|---|---|---|
| `(1 : ℝ) / 0` | \(0\) | `div_zero`；一般地 \(x/0=0\)，\(0^{-1}=0\) |
| `(2 : ℕ) - 3` | \(0\) | 自然数的减法截断在 0 |
| `(7 : ℕ) / 2` | \(3\) | 自然数的除法向下取整 |
| `Real.sqrt (-1)` | \(0\) | `Real.sqrt_eq_zero'`：\(x\le0\) 时 \(\sqrt x=0\) |
| `Real.log 0` | \(0\) | `Real.log_zero`；另有 \(\log(-x)=\log x\) |
| `Complex.Gamma (-3)` | \(0\) | `Complex.Gamma_neg_nat_eq_zero`：在极点 \(0,-1,-2,\dots\) 处取 0 |
| `deriv f x`（\(f\) 在 \(x\) 不可微） | \(0\) | `deriv_zero_of_not_differentiableAt` |
| `LSeries f s`（级数不绝对收敛） | \(0\) | 不是延拓（[[dirichlet-series]]） |
| `analyticOrderAt f z₀`（\(f\) 在 \(z_0\) 不解析） | \(0\) | 局部恒为零时取 \(\infty\) |
| `riemannZeta 1` | \((\gamma-\log4\pi)/2\approx-0.97690\) | `riemannZeta_one`；极点处的约定值，非零 |

**为什么这样做。** 全函数让陈述与改写都简单：可以直接写 \(x/y\) 而不必每次附上 \(y\neq0\) 的证明。代价被转移到引理上：凡是约定值会使结论出错的地方，引理带上假设，例如 `div_self` 要求 \(a\neq0\) 才给出 \(a/a=1\)（否则 \(0/0=0\neq1\)）。反过来，**陈述**也要在约定值会让它变假或变空的地方带上条件；读一条形式化陈述时，要问的正是：附加的条件是否恰好排除了约定值被触及的情形。

**\(\zeta(1)\) 的值从哪里来。** Mathlib 中 \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\)（\(s\neq0\)），而完全 \(\zeta\) 函数写成 \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\)，\(\Lambda_0\) 是整函数（`completedRiemannZeta_eq`）。在 \(s=1\) 处，\(\tfrac1{1-s}=\tfrac10=0\)，于是 \(\Lambda(1)=\Lambda_0(1)-1\)；又 \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，所以 \(\zeta(1)=\Lambda_0(1)-1\)。这正是 \(\zeta(s)-\tfrac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 在 \(s\to1\) 时的极限：用 \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\) 与 \(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\)，极限是 \(\gamma-\tfrac{\gamma+\log4\pi}2=\tfrac{\gamma-\log4\pi}2\)。它不是 Laurent 展开的常数项 \(\gamma\)（[[mathlib-riemann-zeta]]）。

## 直观理解

约定值不是数学内容，是记账方式。它们不会让假命题变成可证的：内核检查的仍是严格的推导，只是推导的对象是 Mathlib 意义下的函数。危险只在读的一侧：一条陈述若在约定值处被触及，它说的就可能不是读者以为的那件事。所以对每条最终陈述都要检查一遍边界。

## 例子

**逐条检查五个最终陈述。** 陈述的原文见 [Lean 陈述的读法](#/lean-reading) 与 [[mathlib-riemann-hypothesis]]。

| 陈述 | 可能触及约定值之处 | 陈述中的条件 | 结论 |
|---|---|---|---|
| (S1) `RiemannHypothesis`、(S1′) | \(\zeta(1)\) | `s ≠ 1` | 约定值非零（`riemannZeta_one_ne_zero`），条件不排除任何零点，是对约定的保险 |
| (S1)、(S1′) | `1 / 2` | `s.re : ℝ` | 实数除法，值为 \(0.5\)；在 \(\mathbb N\) 中 `1 / 2` 才是 0 |
| (S2) 半平面非零 | 平凡特征在 \(s=1\) 的值 | `χ ≠ 1 ∨ s ≠ 1` | `LFunction χ` 只在 \(\chi=1\)、\(s=1\) 处可能不可微（`differentiableAt_LFunction`），条件恰好排除这一点；对 \(\chi\neq1\)，\(L(1,\chi)\) 是真实值，且不为零 |
| (S2)–(S4) | 模 \(N=0\) | `[NeZero N]` | `ZMod 0` 是 \(\mathbb Z\)，`LFunction` 的定义要对 `ZMod N` 求和，必须 \(N\ge1\) |
| (S3)、(S4) 临界线 | 无（带内 `LFunction` 是解析的） | `0 < s.re`、`s.re < 1` | 开带排除了 \(s=1\)；也排除了非本原特征在 \(\operatorname{Re}s=0\) 上的真零点（如 \(L(0,\mathbf 1_3)=0\)），这些不是约定值，但没有这个条件陈述就是假的 |

结论：五条陈述的条件都使约定值无害，(S1) 的 \(s\neq1\) 在这个 Mathlib 版本里是空的（[[statement-conventions]]）{{status:code-review}}。

**约定值让引理“更强”。** `riemannZeta_ne_zero_of_one_le_re` 说 \(\operatorname{Re}s\ge1\) 时 \(\zeta(s)\neq0\)，不要求 \(s\neq1\)；Mathlib 的注释说明这是因为 \(s=1\) 处的约定值碰巧非零。这是约定的性质，不是数学内容。

## 在本问题中的作用

- **末端推导。** 本站的 `rh_of_right` 在 \(\operatorname{Re}s<\tfrac12\) 时把零点反射到 \(1-s\)；函数方程 `riemannZeta_one_sub` 要求 \(s\notin\{0,-1,-2,\dots\}\) 且 \(s\neq1\)，因为在这些点上 \(\Gamma\) 与 \(\zeta\) 取的是约定值。证明逐一排除了这些点（\(\zeta(0)=-\tfrac12\neq0\)），comparator 接受了它（[[our-comparator-endgame]]）{{status:certified}}。
- **开发中的其他位置。** 开发的中间定义也可能触及约定值；第六部讨论了一个例子：占位值在 (LG) 中不起作用（[[junk-values-inert]]）{{status:paper}}。
- **读法的一般原则。** 每遇到一个除法、对数、导数或延拓，先问它在边界上取什么值，再看陈述的条件是否排除了边界（[[statement-faithfulness]]）。

## 常见误区

- **约定值使 Mathlib 不可靠。** 不会。约定值只是定义的一部分；所有定理都在这个定义下严格成立。
- **\(\zeta(1)=\gamma\)。** Mathlib 的 \(\zeta(1)\) 是 \((\gamma-\log4\pi)/2\)，不是 Laurent 常数 \(\gamma\)，也不是 \(\infty\)。
- **`LSeries` 就是 \(L\) 函数。** `LSeries` 在收敛区域外取 0；最终陈述用的是延拓 `riemannZeta` 与 `DirichletCharacter.LFunction`。
- **条件 \(s\neq1\) 是多余的，可以删掉。** 在这个版本里删掉不改变 (S1) 的真假，但写上它使陈述不依赖于约定值的选择；若将来约定值改为 0，没有它的陈述会变假。

## 出处

- Mathlib（本站固定版本 tag v4.33.1）：`Mathlib/Algebra/GroupWithZero/Basic.lean`（`div_zero`）、`Mathlib/Algebra/GroupWithZero/Units/Basic.lean`（`div_self`）、`Mathlib/Analysis/SpecialFunctions/Log/Basic.lean`（`Real.log_zero`）、`Mathlib/Analysis/Real/Sqrt.lean`（`Real.sqrt_eq_zero'`）、`Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean`（`Complex.Gamma_neg_nat_eq_zero`）、`Mathlib/Analysis/Calculus/Deriv/Basic.lean`（`deriv_zero_of_not_differentiableAt`）、`Mathlib/Analysis/Analytic/Order.lean`（`analyticOrderAt`）、`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`completedRiemannZeta_eq`、`riemannZeta_def_of_ne_zero`）、`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）、`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`riemannZeta_ne_zero_of_one_le_re`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`differentiableAt_LFunction`）。
- 本仓库：`lean/Challenge/Final.lean`（五个最终陈述的副本）、`lean/Solution/Endgame.lean`（`RHAudit.rh_of_right`）；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
- 归档：`src/Statements.lean`、`src/Main.lean`。
