## 陈述

命题。若 \(\zeta(s)\neq0\) 对一切满足 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 的 \(s\) 成立，则对每个满足 \(\zeta(s)=0\)、\(s\notin\{-2,-4,-6,\dots\}\)、\(s\neq1\) 的 \(s\in\mathbb C\)，都有 \(\operatorname{Re}s=\tfrac12\)。

结论就是黎曼猜想，写成不提临界带的形式（[[riemann-hypothesis]]）。条件 \(s\neq1\) 来自 Mathlib 的陈述：\(\zeta\) 在极点 \(s=1\) 处取一个非零的约定值，这个条件无害（[[mathlib-riemann-hypothesis]]）。反方向是平凡的，所以假设与黎曼猜想等价；这是黎曼猜想的等价形式中把零点关于临界线反射的那一条，这里给出直接的证明。

推论。(ZF*) 推出最终陈述 (S1)。把 (ZF*) 用于 \(N=1\) 与平凡特征即可，因为模 \(1\) 的平凡特征的 \(L\) 函数就是 \(\zeta\)。

证明只用四件事：\(\zeta\) 的非对称函数方程（[[functional-equation-zeta]]），对 \(s\notin\{0,-1,-2,\dots\}\)、\(s\neq1\)，
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr)\zeta(s);
\]
\(\zeta(0)=-\tfrac12\)；\(\Gamma\) 没有零点（[[gamma-function]]）；以及 \(\cos z=0\) 当且仅当 \(z\in\tfrac\pi2+\pi\mathbb Z\)。

## 证明

设 \(\zeta(s)=0\)，\(s\neq1\)，\(s\) 不是平凡零点。若 \(\operatorname{Re}s>\tfrac12\)，与假设矛盾；若 \(\operatorname{Re}s=\tfrac12\)，已证完。设 \(\operatorname{Re}s<\tfrac12\)。由 \(\zeta(0)=-\tfrac12\) 得 \(s\neq0\)。令 \(t=1-s\)，则 \(\operatorname{Re}t>\tfrac12\)；\(t\neq1\)，因为 \(s\neq0\)；\(t\) 不是非正整数，因为 \(\operatorname{Re}t>0\)。在 \(t\) 处用函数方程：
\[
0=\zeta(s)=\zeta(1-t)=2(2\pi)^{-t}\,\Gamma(t)\cos\Bigl(\frac{\pi t}2\Bigr)\zeta(t).
\]
右边 \(2(2\pi)^{-t}\neq0\)，\(\Gamma(t)\neq0\)，由假设 \(\zeta(t)\neq0\)。所以 \(\cos(\pi t/2)=0\)，即 \(t=2k+1\)、\(s=-2k\)，\(k\in\mathbb Z\)。\(k<0\) 时 \(\operatorname{Re}s=-2k\ge2\)，与 \(\operatorname{Re}s<\tfrac12\) 矛盾；\(k=0\) 时 \(s=0\)，已排除；\(k\ge1\) 时 \(s\) 是平凡零点，也已排除。矛盾。∎

第二个证明用对称形式。记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)、\(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)（[[completed-zeta]]）。\(\Lambda\) 只在 \(s=0,1\) 有极点，满足 \(\Lambda(1-s)=\Lambda(s)\)；\(\Gamma_{\mathbb R}\) 没有零点，极点恰在 \(0,-2,-4,\dots\)。设 \(\zeta(s)=0\)，\(\operatorname{Re}s<\tfrac12\)，\(s\) 不是平凡零点；由 \(\zeta(0)\neq0\)，\(s\) 也不是 \(0\)。于是 \(\Gamma_{\mathbb R}(s)\) 有限且非零，\(\Lambda(s)=0\)，从而 \(\Lambda(1-s)=0\)。因为 \(\operatorname{Re}(1-s)>0\)，\(\Gamma_{\mathbb R}(1-s)\) 有限，所以 \(\zeta(1-s)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)、\(1-s\neq1\)，与假设矛盾。两个证明的差别只在平凡零点从哪里来：第一个来自余弦因子的零点，第二个来自 \(\Gamma_{\mathbb R}\) 的极点。最终陈述中的黎曼猜想，以及 comparator 核验的解答，都用第一个证明。第二个证明在 Lean 代码中另有一份形式化，它把 \(0<\operatorname{Re}s<1\) 的情形交给模 \(1\) 的特征的临界线陈述，\(\operatorname{Re}s\ge1\) 与 \(\operatorname{Re}s\le0\) 的情形用 \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上不为零（[[zeta-nonvanishing-re-one]]）；最终定理中的黎曼猜想不是由它得到的 {{status:code-review}}。

## 例子

函数方程中的因子有限且非零，正是它把零点从左边搬到右边。设想 \(\zeta\) 在 \(s=0.3+20i\) 处有零点。取 \(t=1-s=0.7-20i\)，数值计算给出
\[
\Bigl|2(2\pi)^{-t}\,\Gamma(t)\cos\frac{\pi t}2\Bigr|=1.2606,
\]
与 Stirling 公式给出的 \((20/2\pi)^{0.2}=1.2606\) 一致；作为检验，\(|\zeta(0.3+20i)|=1.3162\)，\(|\zeta(0.7+20i)|=1.0441\)，比值正是 \(1.2606\)。所以 \(s\) 处的零点会迫使 \(0.7-20i\) 处有零点，再由 \(\zeta(\bar s)=\overline{\zeta(s)}\)，\(0.7+20i\) 处也有，后者在假设排除的半平面里。

余弦因子的零点给出证明中的三种情形。\(t=-1\) 对应 \(s=2\)，\(\zeta(2)=\pi^2/6\neq0\)，不是零点；\(t=1\) 对应 \(s=0\)，\(\zeta(0)=-\tfrac12\)；\(t=3\) 对应 \(s=-2\)，函数方程给出 \(\zeta(-2)=2(2\pi)^{-3}\Gamma(3)\cos\tfrac{3\pi}2\,\zeta(3)=0\)，这就是第一个平凡零点。临界线上的零点 \(\rho=\tfrac12+14.1347\,i\) 反射到 \(1-\rho=\bar\rho\)，仍在线上。

## 在本问题中的作用

这是最终陈述中黎曼猜想那一条的推导。在证明路线中，它把 (ZF*) 在 \(N=1\) 处的情形，即 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上不为零，变成黎曼猜想；最终的五个定理中前两个都由它得到。末端推导的其余部分见[[critical-line-all]]，汇总与核验见[[endgame-reduction]]。平凡零点与临界带的经典事实见[[trivial-zeros]]与[[critical-strip-line]]。

## 出处

- Riemann 1859；Titchmarsh 1986；Davenport 2000（函数方程与平凡零点）。
- paper-jaswal-zenodo §2.1（Lemma 2.1 (a) 用第二个证明；同节末说明归档的最终定理用第一个证明）。
- alpoge-lean-archive：`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`（`Formalism.VW.rh_of_right`）；`src/Formalism/GammaFactorNonvanishing/CritLine.lean`（`Formalism.VW.rh_of_every`）；`src/Supplements/Kernels/MainTheorems.lean`（`rhOfAll`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`，第二个证明）。
- Mathlib：`riemannZeta_one_sub` 与 `RiemannHypothesis`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）、`riemannZeta_zero`、`Complex.Gamma_ne_zero_of_re_pos`（`Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean`）、`completedRiemannZeta_one_sub`、`riemannZeta_ne_zero_of_one_le_re`（`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`）。
- 数值用 mpmath 计算。
