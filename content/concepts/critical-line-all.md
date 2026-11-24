## 陈述

命题。设 (ZF*) 成立（[[zf-statement]]）。

(a) 若 \(\chi\) 是模 \(N\) 的本原特征，\(L(s,\chi)=0\)，\(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\)。

(b) 若 \(\chi\) 是模 \(N\ge1\) 的任意 Dirichlet 特征，\(L(s,\chi)=0\)，\(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\)。

(a) 与 (b) 分别是最终陈述 (S4) 与 (S3)，即 Dirichlet L 函数的广义黎曼猜想对本原特征与对一切特征的形式。\(N=1\) 时 (a) 是临界带中的黎曼猜想。

所用的事实如下（[[completed-dirichlet-l-function]]、[[functional-equation-dirichlet]]）。设 \(\chi\) 模 \(N\) 本原，奇偶指标 \(\mathfrak a\in\{0,1\}\) 由 \(\chi(-1)=(-1)^{\mathfrak a}\) 确定（[[character-parity]]）。令 \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\)，\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，以及 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\)。则 \(\bar\chi\) 也是模 \(N\) 的本原特征，并且
\[
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),\qquad|\varepsilon(\chi)|=1 .
\]
\(N=1\) 时这是 \(\Lambda(1-s)=\Lambda(s)\)，\(\Lambda\) 在 \(s=0,1\) 有极点；\(N>1\) 时两边是整函数。

## 证明

引理（\(\Gamma\) 因子）。若 \(\operatorname{Re}s>0\)，则 \(\gamma_\chi(s)\) 有限且不为零。

证明。\(\Gamma\) 没有零点，极点只在非正整数处；\(\operatorname{Re}\tfrac{s+\mathfrak a}2>0\)，所以 \(\Gamma\bigl(\tfrac{s+\mathfrak a}2\bigr)\) 有限且非零，\(\pi^{-(s+\mathfrak a)/2}\) 也非零。∎

(a) 的证明。若 \(\operatorname{Re}s>\tfrac12\)：\(s\neq1\)，因为 \(\operatorname{Re}s<1\)，与 (ZF*) 矛盾。设 \(\operatorname{Re}s<\tfrac12\)。由引理，\(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)=0\)；这里 \(s\neq0,1\)，即使 \(N=1\)，\(\Lambda\) 在 \(s\) 处也是全纯的。对本原特征 \(\bar\chi\) 用函数方程，\(\Lambda(1-s,\bar\chi)=\varepsilon(\bar\chi)N^{s-1/2}\Lambda(s,\chi)=0\)。因为 \(\operatorname{Re}(1-s)>0\)，由引理 \(\gamma_{\bar\chi}(1-s)\) 有限且非零，所以 \(L(1-s,\bar\chi)=0\)。而 \(\operatorname{Re}(1-s)>\tfrac12\) 且 \(1-s\neq1\)，与 (ZF*) 对 \(\bar\chi\) 矛盾。所以 \(\operatorname{Re}s=\tfrac12\)。∎

(b) 的证明。设 \(\chi\) 由本原特征 \(\chi^*\) 诱导。因为 \(s\neq1\)，
\[
0=L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
而 \(\operatorname{Re}s>0\) 时每个 Euler 因子都不为零（[[zf-statement]] 中的引理）。所以 \(L(s,\chi^*)=0\)，由 (a) 得 \(\operatorname{Re}s=\tfrac12\)。∎

(a) 是 (b) 的特例，所以也可以先证 (b)：\(\operatorname{Re}s>\tfrac12\) 时直接对 \(\chi\) 用 (ZF*)；\(\operatorname{Re}s<\tfrac12\) 时先过渡到 \(\chi^*\)，再用 (a) 的反射论证，得到 \(L(1-s,\bar\chi^*)=0\)，与 (ZF*) 对 \(\bar\chi^*\) 矛盾。comparator 核验所用的证明就按这个顺序写。

## 例子

取模 \(4\) 的非平凡特征 \(\chi_{-4}\)。它是奇的，\(\mathfrak a=1\)，\(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\)。Gauss 和 \(\tau(\chi_{-4})=e^{\pi i/2}-e^{3\pi i/2}=2i\)，根数 \(\varepsilon=\tau/(i\sqrt4)=1\)；\(\chi_{-4}\) 是实特征，\(\bar\chi=\chi\)，所以函数方程是 \(\Lambda(1-s,\chi_{-4})=4^{s-1/2}\Lambda(s,\chi_{-4})\)。在 \(s=\tfrac12\) 处两边相同，与 \(\varepsilon=1\) 一致。\(L(s,\chi_{-4})\) 的第一个零点在 \(\tfrac12+6.020949\,i\)。若它在 \(0.3+6i\) 处有零点，函数方程给出 \(0.7-6i\) 处的零点，取共轭又得 \(0.7+6i\) 处的零点，与 (ZF*) 矛盾。

陈述限制在开带 \(0<\operatorname{Re}s<1\) 中是必要的。由 \(\chi_{-4}\) 诱导的模 \(12\) 的特征 \(\chi\) 有 \(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\)，它在 \(s=\pm\pi i/\log3\approx\pm2.8596\,i\) 处为零，实部是 \(0\)。所以 (b) 若包含 \(\operatorname{Re}s=0\) 就不成立；在开带中 Euler 因子不为零，非本原特征没有多出的零点。

## 在本问题中的作用

这是最终陈述中广义黎曼猜想的两条，即 (S3) 与 (S4) 的推导。它与[[rh-from-right-half-plane]]一起构成末端推导，汇总与 comparator 核验见[[endgame-reduction]]。在问题本身一侧，它说明 (ZF*) 与 Dirichlet L 函数的广义黎曼猜想等价（[[grh-dirichlet]]）：反方向只需 \(L(s,\chi)\) 在 \(\operatorname{Re}s\ge1\) 上不为零这一经典事实。

## 出处

- Davenport 2000（本原特征的函数方程与 Gauss 和）；Montgomery–Vaughan 2007。
- paper-jaswal-zenodo §2.1（Lemma 2.1 (c)：本原的情形与一般的情形）。
- alpoge-lean-archive：`src/Formalism/GammaFactorNonvanishing/CritLine.lean`（`Formalism.VW.gammaFactor_ne_zero`、`Formalism.VW.critLine`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.factor_ne_zero`、`Claim.prim_zero`、`Claim.gamma_ne_zero`、`Claim.prim_reflect`、`Claim.strip`）；`src/Supplements/Kernels/MainTheorems.lean`（`critAll`、`claimAll`）。
- Mathlib：`DirichletCharacter.IsPrimitive.completedLFunction_one_sub`、`DirichletCharacter.LFunction_eq_completed_div_gammaFactor`、`DirichletCharacter.LFunction_changeLevel`（`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`）；`DirichletCharacter.conductor_inv`（`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`）；`Complex.Gammaℝ_ne_zero_of_re_pos`（`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`）。
- 数值用 mpmath 计算。
