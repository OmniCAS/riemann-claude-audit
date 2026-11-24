## 陈述

第四个最终定理在 `src/Main.lean` 中写作

```lean
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
```

它的类型定义在 `src/Statements.lean`：

```lean
def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

读成数学：

(S3) 对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（本原与否均可）与每个 \(s\)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，则 \(\operatorname{Re}s=\tfrac12\)。

量词、特征与 \(L\) 函数的读法同 [[final-statement-nonvanishing]]。

### 为什么写成“开带内的零点”

教科书的广义黎曼猜想说本原 \(L\) 函数的非平凡零点都在临界线上；对本原特征，非平凡零点恰好是开带 \(0<\operatorname{Re}s<1\) 内的零点（[[grh-dirichlet]]）。(S3) 对一切特征量化，对非本原特征就不能写“非平凡零点”：设模 \(N\) 的 \(\chi\) 由本原特征 \(\chi^*\) 诱导，则

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]

多出的 Euler 因子在 \(\operatorname{Re}s=0\) 上有无穷多个零点，它们既不平凡也不在临界线上。写成“开带内的零点”恰好把它们排除：在 \(0<\operatorname{Re}s<1\) 上 \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\)，Euler 因子不为零，所以 \(L(s,\chi)\) 与 \(L(s,\chi^*)\) 在开带内零点相同。因此 (S3) 等价于对本原特征的陈述 [[final-statement-critical-line-primitive]]，既没有变强也没有变弱。

### 依赖的 Mathlib 定义与约定值

所用的常量与 (S2) 相同：`DirichletCharacter`、`DirichletCharacter.LFunction`（[[mathlib-dirichlet-l-function]]）与 `NeZero`。开带不含 \(s=1\)，所以陈述不触及任何约定值：在 \(0<\operatorname{Re}s<1\) 上 `DirichletCharacter.LFunction` 就是经典的解析延拓。

## 例子

设 \(\chi\) 是模 \(12\) 的、由 \(\chi_{-4}\) 诱导的特征。因为 \(\chi_{-4}(3)=-1\)，

\[
L(s,\chi)=L(s,\chi_{-4})\,(1+3^{-s}).
\]

因子 \(1+3^{-s}\) 在 \(s=(2k+1)\pi i/\log3\) 处为零，最小的一个是 \(s\approx2.8596\,i\)。它在 \(\operatorname{Re}s=0\) 上，不在开带内，(S3) 对它不作要求。开带内的零点就是 \(L(s,\chi_{-4})\) 的零点，第一个约为 \(\tfrac12+6.0209\,i\)，在线上。若把 (S3) 写成“除非正整数处的平凡零点外，零点都在线上”，\(2.8596\,i\) 就是反例。

## 在本问题中的作用

(S3) 是末端推导的输出之一。在代码中，`claimAll` 定义在 `src/Supplements/Kernels/MainTheorems.lean`，是三元组 `⟨allChi, Claim.strip allChi, Claim.zeta allChi⟩`；`.2.1` 取出第二项，即 `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` 中的 `Claim.strip` 作用于 (S2)。`Claim.strip` 的论证是：设零点在开带内且 \(\operatorname{Re}s<\tfrac12\)，先经 Euler 因子过渡到诱导它的本原特征，再用完全 \(L\) 函数的函数方程把零点反射到 \(1-s\)，与 (S2) 矛盾；\(\operatorname{Re}s>\tfrac12\) 的情形直接与 (S2) 矛盾（[[critical-line-all]]）。这个文件只导入 Mathlib。

从 (S2) 到 (S3) 的推导本书用 comparator 认证过 {{status:certified}}（[[endgame-reduction]]）。(S3) 作为整个开发的定理只有他人报告的机器检查，即页头的第三方核验；在书面证明一轴上它与 (S2) 一样是未追踪的（[[three-state-summary]]）。

## 出处

- 归档：`src/Main.lean`（`LFunction_eq_zero_re`）；`src/Statements.lean`（`DirichletLZerosOnLine`）；`src/Supplements/Kernels/MainTheorems.lean`（`claimAll`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.strip`、`Claim.prim_zero`、`Claim.prim_reflect`、`Claim.factor_ne_zero`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean`（`Claim.HalfPlane`、`Claim.Strip`）。
- Mathlib（tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_changeLevel`、`LFunction_eq_completed_div_gammaFactor`、`IsPrimitive.completedLFunction_one_sub`）。
- 本仓库：`lean/Challenge/Endgame.lean`（`RHAudit.endgame_zeros_on_line_all`）、`lean/comparator/endgame.json`。
- 第三方的机器检查：MIT 的核验记录（verify-mit-sutherland），见[第三方核验](#/third-party)。
- Davenport 2000：诱导特征与 Euler 因子。数值由本书用 mpmath 计算。
