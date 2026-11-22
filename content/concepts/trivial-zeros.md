## 陈述

**定理。** \(\zeta(-2n)=0\) 对每个整数 \(n\ge1\) 成立，而且都是单零点。在 \(\operatorname{Re}s<0\) 中 \(\zeta\) 没有别的零点。在其余的非正整数处 \(\zeta\) 不为零：\(\zeta(0)=-\tfrac12\)，\(\zeta(1-2n)=-\dfrac{B_{2n}}{2n}\neq0\)（\(n\ge1\)）。这些 \(-2,-4,-6,\dots\) 称为**平凡零点**。

**证明。** 用[[completed-zeta|完全 \(\zeta\) 函数]] \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)，\(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\)（\(s\neq0\)）。

- 在 \(s=-2n\)（\(n\ge1\)）：\(\Lambda(-2n)=\Lambda(1+2n)=\Gamma_{\mathbb R}(1+2n)\zeta(1+2n)\) 有限且不为零（\(\operatorname{Re}=1+2n>1\)，[[euler-product|Euler 乘积]]），而 \(\Gamma_{\mathbb R}\) 在 \(-2n\) 有单极点，所以 \(\zeta\) 在 \(-2n\) 有单零点。
- 在 \(\operatorname{Re}s<0\)、\(s\neq-2n\)：\(\Gamma_{\mathbb R}(s)\) 有限，\(\Lambda(s)=\Lambda(1-s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\neq0\)（\(\operatorname{Re}(1-s)>1\)），所以 \(\zeta(s)\neq0\)。

**Bernoulli 数的写法。** \(\zeta(-k)=(-1)^k\dfrac{B_{k+1}}{k+1}\)（\(k\ge0\)，\(B_1=-\tfrac12\)）。由于 \(B_3=B_5=\dots=0\)，偶数 \(k\ge2\) 给出零点；奇数 \(k\) 给出 \(-B_{k+1}/(k+1)\neq0\)（[[bernoulli-numbers]]）。

**Mathlib 中的写法。** `riemannZeta_neg_two_mul_nat_add_one (n : ℕ) : riemannZeta (-2 * (n + 1)) = 0`。自然数 \(n\) 从 0 开始，所以 \(-2(n+1)\) 依次是 \(-2,-4,\dots\)；最终陈述 (S1) 的条件 `¬∃ n : ℕ, s = -2 * (n + 1)` 用的是同一个写法（[[mathlib-riemann-hypothesis]]）。

## 直观理解

平凡零点来自阿基米德因子：\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) 在 \(-2n\) 有极点，而 \(\Lambda\) 在那里有限，所以 \(\zeta=\Lambda/\Gamma_{\mathbb R}\) 必须为零。换一种说法：\(1/\Gamma_{\mathbb R}\) 是整函数，零点在 \(0,-2,-4,\dots\)；\(\zeta=\Lambda\cdot(1/\Gamma_{\mathbb R})\) 继承了其中 \(-2,-4,\dots\) 这些零点，而在 0 处 \(\Lambda\) 的极点恰好抵消了 \(1/\Gamma_{\mathbb R}\) 的零点。它们与素数无关，位置完全由 \(\Gamma\) 函数决定，所以叫"平凡"。对奇的 Dirichlet 特征，\(\Gamma\) 因子换成 \(\Gamma_{\mathbb R}(s+1)\)，极点在 \(-1,-3,\dots\)，平凡零点随之移到负奇数：特征在 \(-1\) 处的值决定阿基米德因子，阿基米德因子决定平凡零点的位置。

在素数和里它们的贡献也微不足道。\(\psi\) 的显式公式是
\[
\psi(x)=x-\sum_\rho\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr)\qquad(x>1,\ x\ \text{不是素数幂}),
\]
最后一项正是平凡零点之和 \(-\sum_{k\ge1}x^{-2k}/(-2k)\) 的闭合形式。平滑 Chebyshev 函数的显式公式中，平凡零点 \(-2k\) 贡献 \(-\dfrac{x^{-2k}}{2k(2k+1)}\)，总和是 \(O(x^{-2})\)；非平凡零点贡献 \(x^\rho/(\rho(1-\rho))\)，大小约 \(x^{\operatorname{Re}\rho}\)（[[explicit-formula]]）。

## 例子

**\(\zeta(-2)\) 与 \(\zeta(-3)\)。** \(B_3=0\)，所以 \(\zeta(-2)=(+1)\cdot0/3=0\)。\(B_4=-\tfrac1{30}\)，所以 \(\zeta(-3)=(-1)^3B_4/4=\tfrac1{120}\neq0\)。由函数方程 \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\) 在 \(s=3\) 也可以看出：\(\cos(3\pi/2)=0\)，其余因子有限非零，于是 \(\zeta(-2)=0\)（[[functional-equation-zeta]]）。

**零点是单的。** 经典公式 \(\zeta'(-2n)=(-1)^n\dfrac{(2n)!}{2(2\pi)^{2n}}\zeta(2n+1)\) 在 \(n=1\) 给出
\[
\zeta'(-2)=-\frac{2}{2\cdot4\pi^2}\,\zeta(3)=-\frac{\zeta(3)}{4\pi^2}\approx-\frac{1.2020569}{39.4784}\approx-0.0304485\neq0 .
\]

**负实轴上的符号。** 由 Bernoulli 数，\(\zeta(-1)=-\tfrac1{12}\)、\(\zeta(-3)=\tfrac1{120}\)、\(\zeta(-5)=-B_6/6=-\tfrac1{252}\)：在相邻两个平凡零点之间 \(\zeta\) 变号，与零点是单零点一致。由上面的导数公式，\(\zeta'(-4)=\tfrac{4!}{2(2\pi)^4}\zeta(5)\approx0.00798>0\)，斜率的符号也交替。再往左，\(|\zeta(1-2n)|=|B_{2n}|/(2n)\) 按阶乘增长（\(\zeta(-11)=\tfrac{691}{32760}\approx0.021\)，\(\zeta(-13)=-\tfrac1{12}\)），振荡越来越大。

**在显式公式中的贡献。** 在 \(\psi\) 的公式里，\(x=10\) 时平凡零点的总贡献是 \(-\tfrac12\log(1-10^{-2})\approx0.00503\)；在 \(G\) 的公式里，\(k=1\) 的项是 \(-\tfrac{x^{-2}}{6}\)，在 \(x=10\) 处为 \(-0.00167\)，而同一点 \(G(10)\approx1.86\)（[[smoothed-chebyshev-functions]]）。

**\(s=0\) 不是零点。** \(\zeta(0)=-\tfrac12\)：\(\Gamma_{\mathbb R}\) 在 0 也有极点，但 \(\Lambda\) 在 0 同样有极点（留数 \(-1\)），两者相除得 \(-\tfrac12\)。

## 在本问题中的作用

- **(S1) 的排除条件。** Mathlib 的 `RiemannHypothesis` 必须排除平凡零点，否则命题因 \(\zeta(-2)=0\) 而为假。末端推导 `rh_of_right` 中余弦因子的零点 \(t=2k+1\) 对应 \(s=-2k\)：\(k>0\) 的情形正是平凡零点，由这一条件排除；\(k=0\) 的情形由 \(\zeta(0)=-\tfrac12\) 排除。这一推导本站用 comparator 核验过 {{status:certified}}（[[rh-from-right-half-plane]]）。
- **第二条推导。** 归档的 `Claim.zeta` 用 `Complex.Gammaℝ_eq_zero_iff`：\(\Gamma_{\mathbb R}(s)=0\) 推出 \(s=-2n\)，\(n=0\) 时与 \(s\neq0\) 矛盾，\(n=m+1\) 时 \(s=-2(m+1)\) 是平凡零点，与假设矛盾 {{status:code-review}}。
- **Dirichlet L 函数的平凡零点。** 它们随特征的奇偶性而定：偶特征在 \(-2,-4,\dots\)（非平凡的偶本原特征还在 0），奇特征在 \(-1,-3,\dots\)（[[dirichlet-l-function]]）。(S3)、(S4) 只对 \(0<\operatorname{Re}s<1\) 陈述，所以不需要逐一排除。

## 常见误区

- **\(s=0\) 没有被排除，但它不是零点。** 条件 `¬∃ n : ℕ, s = -2 * (n + 1)` 不包括 0；这没有问题，因为 \(\zeta(0)=-\tfrac12\)。
- **"平凡零点"不包括负奇数。** \(\zeta(-1)=-\tfrac1{12}\)、\(\zeta(-3)=\tfrac1{120}\) 都不为零。
- **Mathlib 的证明用的是约定值，结论却是真的。** Mathlib 把 \(\zeta\) 逐点定义为 \(\Lambda(s)/\Gamma_{\mathbb R}(s)\)（\(s\neq0\)），而 `Gammaℝ (-2n) = 0` 是极点处的约定值；于是 `riemannZeta_neg_two_mul_nat_add_one` 的证明只是"分母为 0，按 \(x/0=0\) 得 0"（`hurwitzZetaEven_neg_two_mul_nat_add_one`）。这个值之所以是 \(\zeta\) 的真实值，是因为 Mathlib 另外证明了 `riemannZeta` 在 \(s\neq1\) 处可微：函数在 \(-2n\) 处连续，极限正是 0。约定值碰巧给出正确答案，不能推广成"约定值总是对的"（例如 \(s=1\)）。
- **平凡零点都是单零点。** 它们的阶由 \(\Gamma_{\mathbb R}\) 的单极点决定。
- **显式公式余项的写法不同，并不矛盾。** 对 \(G\)，平凡零点给出 \(O(x^{-2})\) 的余项；对非平凡的偶特征 \(\chi\)，\(L(s,\chi)\) 在 \(s=0\) 也为零，\(G_\chi\) 的 Mellin 变换在 0 处的极点升为二阶，余项出现 \(\log y\) 一项。各份重构分别写 \(O(x^{-2})\) 与 \(O(\log y)\)，各自对自己的函数正确；论证本身只用 Mellin 恒等式，不用余项。
- **平凡零点不在临界带的镜像里。** 函数方程把 \(-2n\) 映到 \(1+2n\)，那里 \(\zeta\) 不为零；平凡零点没有"对称伙伴"，因为它们是 \(\Gamma_{\mathbb R}\) 而不是 \(\Lambda\) 的特征。

## 出处

- Titchmarsh 1986：平凡零点与函数方程。
- Washington 1997（*Introduction to Cyclotomic Fields*）：\(\zeta(1-n)=-B_n/n\)。
- Davenport 2000：含 \(-\tfrac12\log(1-x^{-2})\) 项的 \(\psi\) 的显式公式。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta_neg_two_mul_nat_add_one`、`riemannZeta_zero`、`RiemannHypothesis`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（`HurwitzZeta.hurwitzZetaEven`、`HurwitzZeta.hurwitzZetaEven_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean`（`riemannZeta_neg_nat_eq_bernoulli`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Complex.Gammaℝ_eq_zero_iff`）。
- repo-community-issue34：开发的本原特征陈述与独立写成的 GRH 陈述等价，用函数方程补上 \(\operatorname{Re}s\le0\) 的情形。
- 本仓库 `paper/parts/01-analytic/05-chebyshev.tex`（\(G\) 的显式公式中平凡零点的项）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.rh_of_right`）。归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）。
