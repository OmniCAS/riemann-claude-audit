## 定义

在所钉的 Mathlib 提交中，\(\zeta\) 是一条定义链的末端。各定义逐字是（模块见出处）：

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
2. 对 \(s\neq0\)，\(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\)，其中 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，\(\Lambda\) 是[[completed-zeta|完全 \(\zeta\) 函数]]。
3. \(\Lambda\) 由“函数方程对”`hurwitzEvenFEPair 0` 构造：它是 Jacobi theta 函数 \(\sum_ne^{-\pi n^2x}\) 的 Mellin 变换，去掉 \(s=0,1\) 处的极点后是整函数 \(\Lambda_0\)，并且 \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) 对一切 \(s\) 成立。这就是 Riemann 的 theta 函数方法（[[riemann-zeta-function]]）。
4. 在 \(s=0\) 处，商 \(\Lambda/\Gamma_{\mathbb R}\) 是两个约定值之比，Mathlib 用 `Function.update` 直接把值设为 \(-\tfrac12\)，即真实值 \(\zeta(0)=-\tfrac12\)。
5. 在 \(s=1\) 处，\(\tfrac1{1-s}\) 取约定值 \(0\)，\(\Gamma_{\mathbb R}(1)=1\)，于是 \(\zeta(1)=\Lambda_0(1)-1=(\gamma-\log4\pi)/2\)，非零（[[mathlib-junk-values]]）。

Mathlib 不是先定义级数 \(\sum n^{-s}\) 再延拓，而是直接定义延拓：用 theta 函数的 Mellin 变换一次得到全平面上的亚纯函数与函数方程，然后证明它在 \(\operatorname{Re}s>1\) 上等于级数。要确认它就是教科书中的 \(\zeta\)，三件事就够：它在 \(\operatorname{Re}s>1\) 上等于级数；它在连通开集 \(\mathbb C\setminus\{1\}\) 上解析；由[[identity-theorem-isolated-zeros|恒等定理]]，满足这两条的函数只有一个。所以 \(s\neq1\) 处的每个值都由级数唯一决定，与 Mathlib 选用的构造无关，只有 \(s=1\) 一点是约定。

## 例子

先看 \(s=1\) 处的约定值。由 \(\tfrac{d}{ds}\log\Gamma_{\mathbb R}(s)\big|_{s=1}=-\tfrac12\log\pi+\tfrac12\psi(\tfrac12)=-\tfrac12(\gamma+\log4\pi)\)（这里 \(\psi(\tfrac12)=-\gamma-2\log2\)），\(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\)。所以
\[
\lim_{s\to1}\Bigl(\zeta(s)-\frac1{(s-1)\Gamma_{\mathbb R}(s)}\Bigr)=\gamma-\frac{\gamma+\log4\pi}2=\frac{\gamma-\log4\pi}2=\frac{0.57722-2.53102}2\approx-0.97690 ,
\]
这就是 Mathlib 的 \(\zeta(1)\)。它与 Laurent 常数 \(\gamma\approx0.57722\) 不同，因为 Mathlib 减去的是 \(\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\) 而不是 \(\tfrac1{s-1}\)。

再看为什么 \(s=0\) 要手工赋值。若不用 `Function.update`，通用公式在 \(s=0\) 处给出 \(\Lambda(0)/\Gamma_{\mathbb R}(0)\)：分子是 \(\Lambda_0(0)-\tfrac10-1=\Lambda_0(0)-1\)，分母是 \(\pi^0\,\Gamma(0)=0\)（\(\Gamma\) 在极点取约定值 \(0\)），商按约定是 \(0\)。那样 \(\zeta(0)=0\)，\(0\) 就会成为一个“零点”，(S1) 也会因 \(\operatorname{Re}0\neq\tfrac12\) 而为假。Mathlib 把这一点的值改成真实值 \(-\tfrac12\)，避免了这个问题。

## 在本问题中的作用

(S1) 用的就是 `riemannZeta`（[[final-statement-rh]]）。`New/Main.lean` 中的 `New.zeta_zeros_on_line` 由 (S2) 推出 (S1)，用到的正是上面几条：由 \(\zeta(0)=-\tfrac12\) 排除 \(s=0\)；由 \(\Gamma_{\mathbb R}\) 的极点恰是 \(0,-2,-4,\dots\)，排除平凡零点之后 \(\Gamma_{\mathbb R}(s)\neq0\)；于是 \(\Lambda(s)=0\)，由完全 \(\zeta\) 函数的函数方程 \(\Lambda(1-s)=\Lambda(s)\) 得 \(\zeta(1-s)=0\)；最后对 \(s\) 与 \(1-s\) 都用模 \(1\) 的 (S2)（[[endgame-reduction]]）。由于 \(\zeta(1)\neq0\)，(S1) 中的条件 \(s\neq1\) 不排除任何零点（[[statement-conventions]]）。

## 出处

- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`completedRiemannZeta_eq`、`riemannZeta_def_of_ne_zero`、`riemannZeta_zero`、`completedRiemannZeta_one_sub`、`differentiableAt_riemannZeta`、`analyticOn_riemannZeta`、`HurwitzZeta.hurwitzZetaEven_zero`、`zeta_eq_tsum_one_div_nat_cpow`、`riemannZeta_one_sub`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（`HurwitzZeta.hurwitzZetaEven`、`HurwitzZeta.completedHurwitzZetaEven`、`HurwitzZeta.hurwitzEvenFEPair`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Complex.Gammaℝ`、`Complex.Gammaℝ_eq_zero_iff`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）；`Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean`（`riemannZeta_eulerProduct_tprod`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`riemannZeta_ne_zero_of_one_le_re`）。
- Lean，在提交 `72fead10` 处：`New/Main.lean`（`New.zeta_zeros_on_line`）。
- Titchmarsh 1986：theta 函数方法与函数方程。
