## 定义

在本站固定的 Mathlib 版本中，Dirichlet \(L\) 函数由三层定义给出（逐字，模块见出处）：

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R

noncomputable def LFunction (Φ : ZMod N → ℂ) (s : ℂ) : ℂ :=
  N ^ (-s) * ∑ j : ZMod N, Φ j * hurwitzZeta (toAddCircle j) s

noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

第二个是 `ZMod.LFunction`，第三个是 `DirichletCharacter.LFunction`，两者都在 `variable {N : ℕ} [NeZero N]` 之下。读成数学：

1. 模 \(N\) 的 Dirichlet 特征是 \(\mathbb Z/N\mathbb Z\) 上取值于 \(\mathbb C\) 的乘法特征，在非单位上取 0（[[dirichlet-character]]）。
2. 对任意周期函数 \(\Phi\colon\mathbb Z/N\mathbb Z\to\mathbb C\)，
\[
L(\Phi,s)=N^{-s}\sum_{j\bmod N}\Phi(j)\,\zeta\bigl(s,\tfrac jN\bigr),
\]
其中 \(\zeta(s,a)\) 是 Mathlib 的 [[hurwitz-zeta|Hurwitz \(\zeta\) 函数]]，`toAddCircle j` 是 \(j/N\) 在 \(\mathbb R/\mathbb Z\) 中的像。在 \(\operatorname{Re}s>1\) 上，把 \(n\equiv j\) 的项归在一起即得 \(\sum_n\Phi(n)n^{-s}\)，所以右边是这个级数的延拓。
3. `DirichletCharacter.LFunction χ` 就是取 \(\Phi=\chi\)。它对**每个** \(N\ge1\) 与**每个**特征定义，不要求本原，也不补回非本原特征缺少的 Euler 因子；文档注释称它为“在级数收敛处与 \(\sum\chi(n)n^{-s}\) 相等的唯一亚纯函数”。

**基本性质**（都在 Mathlib 中）{{status:mathlib}}：\(\operatorname{Re}s>1\) 上等于级数 `LSeries (χ ·) s`（`LFunction_eq_LSeries`）；除了平凡特征在 \(s=1\) 处以外处处可微（`differentiableAt_LFunction`），非平凡特征时是整函数（`differentiable_LFunction`）；模 1 时等于 `riemannZeta`（`LFunction_modOne_eq`）；平凡特征满足 \(L(s,\mathbf 1_N)=\prod_{p\mid N}(1-p^{-s})\,\zeta(s)\)，但只对 \(s\neq1\) 陈述（`LFunctionTrivChar_eq_mul_riemannZeta`）。函数方程、完全 \(L\) 函数与 \(\operatorname{Re}s\ge1\) 上的非零性见 [[mathlib-dirichlet-continuation]]。

## 直观理解

Mathlib 把 \(L\) 函数归结为 Hurwitz \(\zeta\) 函数的有限线性组合：按模 \(N\) 的剩余类把 \(n\) 分组，每一组就是一个平移的 \(\zeta\)。这样延拓、函数方程与特殊值都从 Hurwitz \(\zeta\) 函数继承，而“特征”只是系数。由于定义对任意周期函数成立，非本原特征也照样有 \(L\) 函数：它就是那个模 \(N\) 的级数的延拓，比本原特征的 \(L\) 函数少若干 Euler 因子（[[l-function-imprimitive-factors]]）。

## 例子

**模 4 的非平凡特征。** \(\chi_4(1)=1\)，\(\chi_4(3)=-1\)，\(\chi_4(0)=\chi_4(2)=0\)。定义给出
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
在 \(s=2\)：\(\zeta(2,\tfrac14)=17.19733\)，\(\zeta(2,\tfrac34)=2.54188\)，差除以 16 得 \(0.915966\)，正是 Catalan 常数 \(1-\tfrac19+\tfrac1{25}-\cdots\)。在 \(s=1\)：两个 Hurwitz \(\zeta\) 函数都有极点，但差是有限的，\(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) 给出 \(L(1,\chi_4)=\tfrac14\bigl(\psi(\tfrac34)-\psi(\tfrac14)\bigr)=\tfrac\pi4\)，即 Leibniz 级数 \(1-\tfrac13+\tfrac15-\cdots\)。因为 `LFunction χ₄` 在 \(s=1\) 处可微，它在 \(1\) 处的值就是这个极限，不是约定值。

**为什么需要 `[NeZero N]`。** `ZMod 0` 是 \(\mathbb Z\)（[[dependent-type-theory]]），对它的全部元素求和没有意义；Mathlib 只在 `NeZero N` 时给出 `ZMod N` 的 `Fintype` 实例。所以 `LFunction` 的类型本身就要求 \(N\ge1\)，最终陈述中的 `∀ (N : ℕ) [NeZero N]` 不是多余的限制，而是让陈述能写出来的条件。

**平凡特征在 \(s=1\)。** 对 \(\chi=\mathbf 1_N\)，\(s=1\) 是极点，`LFunction` 在那里取约定值；Mathlib 的乘积关系只对 \(s\neq1\) 陈述，所以这个值不由 \(\zeta(1)\) 决定。最终陈述用 `χ ≠ 1 ∨ s ≠ 1` 把这一点排除在外（[[mathlib-junk-values]]）。

## 在本问题中的作用

- **(S2)–(S4) 的对象。** 后三条最终陈述都用 `DirichletCharacter.LFunction`，对一切 \(N\ge1\) 与一切模 \(N\) 的特征量化：包括平凡特征（于是 (S2) 含 \(\zeta\) 的半平面非零）与非本原特征（它们在临界带内与诱导它们的本原特征有相同的零点）{{status:code-review}}。数学上的含义与 Euler 因子的讨论在 [[dirichlet-l-function]]、[[final-statement-nonvanishing]] 与 [[final-statement-critical-line-all]] 中。
- **末端推导用到的性质。** 本站的末端证明用 `LFunction_modOne_eq` 回到 \(\zeta\)，用 `LFunction_changeLevel` 把带内零点转到本原特征，用本原特征的函数方程反射；comparator 接受了这一推导（[[our-comparator-endgame]]、[[standard-facts-m1-m10]]）{{status:certified}}。
- **深部陈述。** 开发的深部陈述就是对这个函数的半平面非零：对一切 \(N\ge1\)、一切 \(\chi\) 与 \(\operatorname{Re}s>\tfrac12\)，若 \(\chi\neq1\) 或 \(s\neq1\)，则 `LFunction χ s ≠ 0`（[[deep-statement-every-character]]）；它在内核下成立只有第三方报告 {{status:third-party}}。

## 常见误区

- **`LFunction` 是本原 \(L\) 函数。** 对非本原特征它不是：它少了整除 \(N\) 而不整除导子的素数处的 Euler 因子，因而在虚轴上多出零点。
- **`LFunction` 与 `LSeries` 相同。** `LSeries` 在 \(\operatorname{Re}s\le1\) 上取 0，两者只在 \(\operatorname{Re}s>1\) 上相等。
- **非平凡特征在 \(s=1\) 处也取约定值。** 不：非平凡特征的 `LFunction` 是整函数，\(L(1,\chi)\) 是真实的值，并且不为零（`LFunction_apply_one_ne_zero`）。
- **模 \(N\) 的特征可以取 \(N=0\)。** `DirichletCharacter ℂ 0` 作为类型是存在的（\(\mathbb Z\) 上的乘法特征），但 `LFunction` 不对它定义。

## 出处

- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`）；`Mathlib/NumberTheory/LSeries/ZMod.lean`（`ZMod.LFunction`、`ZMod.differentiableAt_LFunction`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_eq_LSeries`、`differentiableAt_LFunction`、`differentiable_LFunction`、`LFunction_modOne_eq`、`LFunctionTrivChar_eq_mul_riemannZeta`、`LFunction_changeLevel`）；`Mathlib/NumberTheory/LSeries/HurwitzZeta.lean`（`HurwitzZeta.hurwitzZeta`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_apply_one_ne_zero`）；`Mathlib/Data/ZMod/Defs.lean`（`ZMod`、`ZMod.fintype`）。
- Apostol 1976（T. M. Apostol, *Introduction to Analytic Number Theory*, Springer）：用 Hurwitz \(\zeta\) 函数表示与延拓 \(L\) 函数。
- 本仓库：`lean/Challenge/Final.lean`、`lean/Solution/Endgame.lean`；数值核对脚本 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/lchi4.py`（mpmath 1.3.0）。
- 归档：`src/Statements.lean`。
