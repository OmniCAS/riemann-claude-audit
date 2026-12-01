## 陈述

在所钉的 Mathlib 提交中，文件 `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` 与 `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` 对每个 \(N\ge1\)（Lean 写作实例参数 `[NeZero N]`）与每个模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]] \(\chi\)（本原与否均可）证明了下面几件事。记 \(L(s,\chi)\) 为 `DirichletCharacter.LFunction χ s`（[[mathlib-dirichlet-l-function]]）。

1. **可微性。** 若 \(\chi\) 非主，\(L(\cdot,\chi)\) 在 \(\mathbb C\) 上处处可微（`differentiable_LFunction`）；一般地，只要 \(s\neq1\) 或 \(\chi\) 非主，它在 \(s\) 处可微（`differentiableAt_LFunction`）。
2. **改变模数。** 若 \(M\mid N\)，\(\chi\) 是模 \(M\) 的特征，\(\chi_N\) 是它诱导的模 \(N\) 的特征，则在 \(\chi\) 非主或 \(s\neq1\) 时
\[
L(s,\chi_N)=L(s,\chi)\prod_{p\mid N}\bigl(1-\chi(p)p^{-s}\bigr)
\]
（`LFunction_changeLevel`；整除 \(M\) 的素数处因子等于 \(1\)）。
3. **完全 \(L\) 函数。** \(\Gamma\) 因子 `gammaFactor χ s` 对偶特征是 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，对奇特征是 \(\Gamma_{\mathbb R}(s+1)\)。完全 \(L\) 函数 \(\Lambda(s,\chi)\)（`completedLFunction`）满足：若 \(s\neq0\) 或 \(N\neq1\)，则 \(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\)（`LFunction_eq_completed_div_gammaFactor`）。
4. **函数方程。** 若 \(\chi\) 本原，则对一切 \(s\)
\[
\Lambda(1-s,\chi)=N^{s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},
\]
其中 \(\tau(\chi)\) 是 [[gauss-sum|Gauss 和]]，\(\mathfrak a\in\{0,1\}\) 按 \(\chi\) 偶、奇取值（`IsPrimitive.completedLFunction_one_sub`，`rootNumber`）。
5. **\(\operatorname{Re}s\ge1\) 上不为零。** 若 \(\chi\) 非主或 \(s\neq1\)，且 \(\operatorname{Re}s\ge1\)，则 \(L(s,\chi)\neq0\)（`LFunction_ne_zero_of_one_le_re`）。

与教科书的写法相比有两处不同：Mathlib 的完全 \(L\) 函数不含因子 \(N^{s/2}\)，所以函数方程右边出现 \(N^{s-1/2}\)；奇特征的 \(\Gamma\) 因子取 \(\Gamma_{\mathbb R}(s+1)\)，与教科书的 \((N/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)\) 只差一个指数因子。两者给出同一个[[functional-equation-dirichlet|函数方程]]。

第 3 条写成除法而不是乘法，是为了在 \(\Gamma\) 因子的极点上也成立。Lean 中 \(x/0=0\)，而 Mathlib 让 \(\Gamma\) 在极点 \(0,-1,-2,\dots\) 取值 \(0\)，于是 \(\Gamma_{\mathbb R}(-2n)=0\)。在这些点上除法给出 \(0\)；对偶的非主特征，\(L\) 在这些点恰好有[[trivial-zeros|平凡零点]]，所以约定值与真值一致。唯一的例外是 \(N=1\)、\(s=0\)：\(\zeta(0)=-\tfrac12\neq0\)，而 \(\Lambda(0)/\Gamma_{\mathbb R}(0)\) 在 Lean 中等于 \(0\)。条件“\(s\neq0\) 或 \(N\neq1\)”排除的正是这一点。

## 例子

在 \(s=1\) 处手算模 \(4\) 的函数方程。设 \(\chi_{-4}\) 是模 \(4\) 的非主特征，本原、奇，实值，所以 \(\chi_{-4}^{-1}=\chi_{-4}\)，\(\mathfrak a=1\)，\(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\)。

- \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\)，\(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\tfrac1\pi\)，所以 \(\Lambda(1,\chi_{-4})=\tfrac14\)。
- \(L(0,\chi_{-4})=-\tfrac14\sum_{a=1}^{4}a\,\chi_{-4}(a)=-\tfrac14(1-3)=\tfrac12\)，\(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，所以 \(\Lambda(0,\chi_{-4})=\tfrac12\)。
- \(\tau(\chi_{-4})=\sum_a\chi_{-4}(a)e^{2\pi ia/4}=i-(-i)=2i\)，\(\varepsilon(\chi_{-4})=\tfrac{2i}{i\cdot2}=1\)。

函数方程在 \(s=1\) 处要求 \(\Lambda(0,\chi_{-4})=4^{1/2}\cdot1\cdot\Lambda(1,\chi_{-4})=2\cdot\tfrac14=\tfrac12\)，与左边一致。

再看除法形式的例外点。取 \(N=1\)，\(s=0\)：\(\Lambda(0)\) 在 Lean 中是有限数，\(\Gamma_{\mathbb R}(0)\) 为 \(0\)，所以 \(\Lambda(0)/\Gamma_{\mathbb R}(0)=0\neq\zeta(0)=-\tfrac12\)。取 \(N=2\) 的主特征 \(\chi_0\)，\(s=0\)：由第 2 条，\(L(0,\chi_0)=\zeta(0)(1-2^{0})=0\)，与除法给出的 \(0\) 一致，所以 \(N\neq1\) 时不需要排除 \(s=0\)。

## 在本问题中的作用

`Lib/Analytic/ZeroSymmetry.lean` 的 `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` 只用第 2–4 条：先换到诱导 \(\chi\) 的本原特征，用除法形式过渡到完全 \(L\) 函数，再用本原特征的函数方程把零点 \(s\) 反射到 \(1-s\)（[[endgame-reduction]]的命题 6）。`New/Reduction/OneSidedBound.lean` 的 `New.grh` 用第 2 条把模 \(q\) 的特征提升到模 \(18480q\)，用第 5 条处理 \(s=1\)（[[final-statement-nonvanishing]]）。最终陈述 (S2)–(S4) 中的 \(L(s,\chi)\) 就是这里的 `LFunction`：对一切特征定义，在开带内是真正的解析延拓。

## 出处

- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`differentiableAt_LFunction`、`differentiable_LFunction`、`LFunction_changeLevel`、`gammaFactor`、`completedLFunction`、`LFunction_eq_completed_div_gammaFactor`、`rootNumber`、`IsPrimitive.completedLFunction_one_sub`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_ne_zero_of_one_le_re`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Gammaℝ`、`Gammaℝ_eq_zero_iff`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`conductor_inv`）。
- Lean，在提交 `72fead10` 处：`Lib/Analytic/ZeroSymmetry.lean`（`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`）、`New/Reduction/OneSidedBound.lean`（`New.grh`）。
- Davenport 2000（*Multiplicative Number Theory*）：本原特征的函数方程与根数；\(L(1,\chi_{-4})=\pi/4\)。
