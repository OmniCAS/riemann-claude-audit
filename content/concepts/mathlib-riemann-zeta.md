## 定义

在本站固定的 Mathlib 版本中，\(\zeta\) 是一条定义链的末端。各定义逐字是（模块见出处）：

```lean
def riemannZeta := hurwitzZetaEven 0

noncomputable def hurwitzZetaEven (a : UnitAddCircle) :=
  Function.update (fun s ↦ completedHurwitzZetaEven a s / Gammaℝ s)
  0 (if a = 0 then -1 / 2 else 0)

def completedHurwitzZetaEven (a : UnitAddCircle) (s : ℂ) : ℂ :=
  ((hurwitzEvenFEPair a).Λ (s / 2)) / 2

noncomputable def Gammaℝ (s : ℂ) := π ^ (-s / 2) * Gamma (s / 2)
```

读成数学：

1. `riemannZeta` 是参数 \(a=0\) 的偶 Hurwitz \(\zeta\) 函数，类型 `ℂ → ℂ`，是全函数。
2. 对 \(s\neq0\)，\(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\)，其中 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，\(\Lambda\) 是[[completed-zeta|完全 \(\zeta\) 函数]]（Mathlib 的 `riemannZeta_def_of_ne_zero`）。
3. \(\Lambda\) 由“函数方程对”`hurwitzEvenFEPair 0` 构造：它是 Jacobi theta 函数 \(\sum_ne^{-\pi n^2x}\) 的 Mellin 变换，去掉 \(s=0,1\) 处的极点后是整函数 \(\Lambda_0\)，并且 \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) 对**一切** \(s\) 成立（`completedRiemannZeta_eq`）。这就是 Riemann 的 theta 函数方法（[[riemann-zeta-function]]）。
4. 在 \(s=0\) 处，商 \(\Lambda/\Gamma_{\mathbb R}\) 是两个“极点”的约定值之比，Mathlib 用 `Function.update` 直接把值设为 \(-\tfrac12\)，即真实值 \(\zeta(0)=-\tfrac12\)（`riemannZeta_zero`）。
5. 在 \(s=1\) 处，\(\tfrac1{1-s}\) 取约定值 \(0\)，\(\Gamma_{\mathbb R}(1)=1\)，于是 \(\zeta(1)=\Lambda_0(1)-1=(\gamma-\log4\pi)/2\)（`riemannZeta_one`），非零（`riemannZeta_one_ne_zero`）。

## 直观理解

Mathlib 不是先定义级数 \(\sum n^{-s}\) 再延拓，而是直接定义延拓：用 theta 函数的 Mellin 变换一次得到全平面上的亚纯函数与函数方程，然后**证明**它在 \(\operatorname{Re}s>1\) 上等于级数。这样函数方程几乎是定义的一部分，而“延拓是唯一的”保证了这就是教科书中的 \(\zeta\)（[[analytic-continuation]]）。代价是两个特殊点：\(s=0\) 处的值要手工指定，\(s=1\) 处的值由约定 \(x/0=0\) 决定（[[mathlib-junk-values]]）。

怎样确认它就是教科书中的 \(\zeta\)？三件事就够：它在 \(\operatorname{Re}s>1\) 上等于级数（`zeta_eq_tsum_one_div_nat_cpow`）；它在连通开集 \(\mathbb C\setminus\{1\}\) 上解析（`analyticOn_riemannZeta`）；由[[identity-theorem-isolated-zeros|恒等定理]]，满足这两条的函数在 \(s\neq1\) 处只有一个。所以 \(s\neq1\) 处的每个值都由级数唯一决定，与 Mathlib 选用的构造无关，只有 \(s=1\) 一点是约定。审查一条只用 `riemannZeta` 的陈述，需要知道的就是这些。

## 例子

**\(s=1\) 处的约定值。** \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\)，因为 \(\tfrac{d}{ds}\log\Gamma_{\mathbb R}(s)\big|_{s=1}=-\tfrac12\log\pi+\tfrac12\psi(\tfrac12)=-\tfrac12(\gamma+\log4\pi)\)（\(\psi(\tfrac12)=-\gamma-2\log2\)）。所以
\[
\lim_{s\to1}\Bigl(\zeta(s)-\frac1{(s-1)\Gamma_{\mathbb R}(s)}\Bigr)=\gamma-\frac{\gamma+\log4\pi}2=\frac{\gamma-\log4\pi}2=\frac{0.57722-2.53102}2\approx-0.97690 ,
\]
这就是 Mathlib 的 \(\zeta(1)\)。它与 Laurent 常数 \(\gamma\approx0.57722\) 不同，因为 Mathlib 减去的是 \(\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\) 而不是 \(\tfrac1{s-1}\)。

**为什么 \(s=0\) 要手工赋值。** 若不用 `Function.update`，通用公式在 \(s=0\) 处给出 \(\Lambda(0)/\Gamma_{\mathbb R}(0)\)：分子是 \(\Lambda_0(0)-\tfrac10-1=\Lambda_0(0)-1\)，分母是 \(\pi^0\,\Gamma(0)=0\)（\(\Gamma\) 在极点取约定值 0），商按约定是 \(0\)。那样 \(\zeta(0)=0\)，\(0\) 就会成为一个“零点”，(S1) 也会因 \(\operatorname{Re}0\neq\tfrac12\) 而为假。Mathlib 把这一点的值改成真实值 \(-\tfrac12\)，避免了这个问题。

**定义上的相等。** 本站在固定的工具链上检查过 `example : riemannZeta = HurwitzZeta.hurwitzZetaEven 0 := rfl`；Mathlib 自己也有 `HurwitzZeta.hurwitzZetaEven_zero : hurwitzZetaEven 0 = riemannZeta := rfl`。

**常用引理。** \(\operatorname{Re}s>1\) 上的级数表示 `zeta_eq_tsum_one_div_nat_cpow`、\(s\neq1\) 处可微 `differentiableAt_riemannZeta`、函数方程 `riemannZeta_one_sub`、Euler 乘积 `riemannZeta_eulerProduct_tprod`、平凡零点 `riemannZeta_neg_two_mul_nat_add_one`、\(\operatorname{Re}s\ge1\) 上不为零 `riemannZeta_ne_zero_of_one_le_re`；它们的数学内容在 [[riemann-zeta-function]] 中讲 {{status:mathlib}}。

## 在本问题中的作用

- **(S1) 的 \(\zeta\)。** Mathlib 的 `RiemannHypothesis` 用的就是 `riemannZeta`（[[mathlib-riemann-hypothesis]]）；开发的 (S1) 的类型是这个常量，名字没有被遮蔽（[[final-statement-rh]]、[[statement-resolution-check]]）{{status:code-review}}。由于 \(\zeta(1)\neq0\)，(S1) 中的条件 \(s\neq1\) 不排除任何零点（[[statement-conventions]]）{{status:code-review}}。
- **末端推导。** 本站的 `endgame_riemannHypothesis` 用 `LFunction_modOne_eq`（模 1 的 \(L\) 函数就是 `riemannZeta`）把半平面非零的假设特化到 \(\zeta\)，再由 `rh_of_right` 借 `riemannZeta_one_sub` 与 `riemannZeta_zero` 反射到左半平面；comparator 接受了这一推导（[[our-comparator-endgame]]）{{status:certified}}。
- **解析框架。** 第一部的 \(G\) 在归档中用 Mathlib 的 von Mangoldt 函数与 Euler 常数直接写成（`Formalism.Gz`），\(\zeta\) 本身通过模 1 的 `DirichletCharacter.LFunction` 进入特征族 {{status:code-review}}。

## 常见误区

- **`riemannZeta` 是级数。** 级数是 `LSeries 1`，在 \(\operatorname{Re}s\le1\) 上取 0；`riemannZeta` 是延拓，两者只在 \(\operatorname{Re}s>1\) 上相等。
- **\(\zeta(1)\) 是 \(\gamma\) 或无穷。** 都不是；见上面的例子。
- **\(\zeta(0)\) 也是约定值。** 不是：\(-\tfrac12\) 是真实的值，只是 Mathlib 需要手工写入，因为通用的公式在 \(s=0\) 处退化。
- **函数方程无条件成立。** `riemannZeta_one_sub` 要求 \(s\notin\{0,-1,-2,\dots\}\) 且 \(s\neq1\)；在这些点上 \(\Gamma\) 或 \(\zeta\) 取约定值，等式可能不成立。

## 出处

- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`completedRiemannZeta`、`completedRiemannZeta_eq`、`riemannZeta_def_of_ne_zero`、`riemannZeta_zero`、`differentiableAt_riemannZeta`、`HurwitzZeta.hurwitzZetaEven_zero`、`zeta_eq_tsum_one_div_nat_cpow`、`riemannZeta_one_sub`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（`HurwitzZeta.hurwitzZetaEven`、`HurwitzZeta.completedHurwitzZetaEven`、`HurwitzZeta.hurwitzEvenFEPair`）；`Mathlib/NumberTheory/LSeries/AbstractFuncEq.lean`（`WeakFEPair.Λ`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Complex.Gammaℝ`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）；`Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean`（`riemannZeta_eulerProduct_tprod`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`riemannZeta_ne_zero_of_one_le_re`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.endgame_riemannHypothesis`、`RHAudit.rh_of_right`）；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
- 归档：`src/Main.lean`、`src/Formalism/StatementOC.lean`（`Formalism.Gz`）。
