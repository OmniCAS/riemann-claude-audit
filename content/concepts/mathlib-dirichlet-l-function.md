## 定义

在所钉的 Mathlib 提交中，Dirichlet \(L\) 函数由三层定义给出（逐字，模块见出处）：

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R

noncomputable def LFunction (Φ : ZMod N → ℂ) (s : ℂ) : ℂ :=
  N ^ (-s) * ∑ j : ZMod N, Φ j * hurwitzZeta (toAddCircle j) s

noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

第二个是 `ZMod.LFunction`，第三个是 `DirichletCharacter.LFunction`，两者都在 `variable {N : ℕ} [NeZero N]` 之下。读成数学：

1. 模 \(N\) 的 Dirichlet 特征是 \(\mathbb Z/N\mathbb Z\) 上取值于 \(\mathbb C\) 的乘法特征，在非单位上取 \(0\)（[[dirichlet-character]]）。
2. 对任意周期函数 \(\Phi\colon\mathbb Z/N\mathbb Z\to\mathbb C\)，
\[
L(\Phi,s)=N^{-s}\sum_{j\bmod N}\Phi(j)\,\zeta\bigl(s,\tfrac jN\bigr),
\]
其中 \(\zeta(s,a)\) 是 Mathlib 的 [[hurwitz-zeta|Hurwitz \(\zeta\) 函数]]，`toAddCircle j` 是 \(j/N\) 在 \(\mathbb R/\mathbb Z\) 中的像。在 \(\operatorname{Re}s>1\) 上，把 \(n\equiv j\) 的项归在一起即得 \(\sum_n\Phi(n)n^{-s}\)，所以右边是这个级数的延拓。
3. `DirichletCharacter.LFunction χ` 就是取 \(\Phi=\chi\)。它对每个 \(N\ge1\) 与每个特征定义，不要求本原，也不补回非本原特征缺少的 Euler 因子。

Mathlib 证明了它在 \(\operatorname{Re}s>1\) 上等于级数 `LSeries (χ ·) s`；模 \(1\) 时等于 `riemannZeta`；主特征满足 \(L(s,\mathbf 1_N)=\prod_{p\mid N}(1-p^{-s})\,\zeta(s)\)，但只对 \(s\neq1\) 陈述。可微性、换级、完全 \(L\) 函数与函数方程见[[mathlib-dirichlet-continuation]]。

Mathlib 把 \(L\) 函数归结为 Hurwitz \(\zeta\) 函数的有限线性组合：按模 \(N\) 的剩余类把 \(n\) 分组，每一组就是一个平移的 \(\zeta\)。这样延拓、函数方程与特殊值都从 Hurwitz \(\zeta\) 函数继承，特征只是系数。由于定义对任意周期函数成立，非本原特征也照样有 \(L\) 函数：它就是那个模 \(N\) 的级数的延拓，比本原特征的 \(L\) 函数少若干 Euler 因子（[[l-function-imprimitive-factors]]）。注意 `LFunction` 与 `LSeries` 不同：后者在级数不收敛的 \(\operatorname{Re}s\le1\) 上按约定取 \(0\)，两者只在 \(\operatorname{Re}s>1\) 上相等。

## 例子

模 \(4\) 的非主特征 \(\chi_4\)：\(\chi_4(1)=1\)，\(\chi_4(3)=-1\)，\(\chi_4(0)=\chi_4(2)=0\)。定义给出
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
在 \(s=2\)：\(\zeta(2,\tfrac14)=17.19733\)，\(\zeta(2,\tfrac34)=2.54188\)，差除以 \(16\) 得 \(0.915966\)，正是 Catalan 常数 \(1-\tfrac19+\tfrac1{25}-\cdots\)。在 \(s=1\)：两个 Hurwitz \(\zeta\) 函数都有极点，但差是有限的，\(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) 给出 \(L(1,\chi_4)=\tfrac14\bigl(\psi(\tfrac34)-\psi(\tfrac14)\bigr)=\tfrac\pi4\)，即 Leibniz 级数 \(1-\tfrac13+\tfrac15-\cdots\)。因为 `LFunction χ₄` 在 \(s=1\) 处可微，它在 \(1\) 处的值就是这个极限，不是约定值。

为什么需要 `[NeZero N]`：`ZMod 0` 是 \(\mathbb Z\)（[[dependent-type-theory]]），对它的全部元素求和没有意义；Mathlib 只在 `NeZero N` 时给出 `ZMod N` 的 `Fintype` 实例。所以 `LFunction` 的类型本身就要求 \(N\ge1\)，最终陈述中的 `∀ (N : ℕ) [NeZero N]` 不是多余的限制，而是让陈述能写出来的条件。`DirichletCharacter ℂ 0` 作为类型存在（\(\mathbb Z\) 上的乘法特征），但 `LFunction` 不对它定义。

## 在本问题中的作用

`Statements.lean` 的 (S2)–(S4) 都用 `DirichletCharacter.LFunction`，对一切 \(N\ge1\) 与一切模 \(N\) 的特征量化：包括主特征（于是 (S2) 含 \(\zeta\) 的半平面非零）与非本原特征（它们在开带内与诱导它们的本原特征有相同的零点，[[final-statement-critical-line-all]]）。在证明中，`New/Reduction/OneSidedBound.lean` 的 `New.grh` 用换级公式把模 \(q\) 的特征提升到模 \(18480q\)（[[final-statement-nonvanishing]]），`Lib/Analytic/ZeroSymmetry.lean` 用完全 \(L\) 函数与本原特征的函数方程得到零点的对称（[[endgame-reduction]]）。

## 出处

- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`）；`Mathlib/NumberTheory/LSeries/ZMod.lean`（`ZMod.LFunction`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_eq_LSeries`、`LFunction_modOne_eq`、`LFunctionTrivChar_eq_mul_riemannZeta`）；`Mathlib/NumberTheory/LSeries/HurwitzZeta.lean`（`HurwitzZeta.hurwitzZeta`）；`Mathlib/Data/ZMod/Defs.lean`（`ZMod`、`ZMod.fintype`）。
- Lean，在提交 `72fead10` 处：`Statements.lean`；`New/Reduction/OneSidedBound.lean`（`New.grh`）；`Lib/Analytic/ZeroSymmetry.lean`。
- Apostol 1976（T. M. Apostol, *Introduction to Analytic Number Theory*, Springer）：用 Hurwitz \(\zeta\) 函数表示与延拓 \(L\) 函数。数值用双精度计算。
