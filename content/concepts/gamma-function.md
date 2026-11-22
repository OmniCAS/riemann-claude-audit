## 内容

**\(\Gamma\) 函数。** 对 \(\operatorname{Re}s>0\)，
\[
\Gamma(s)=\int_0^\infty e^{-t}\,t^{s-1}\,dt .
\]
分部积分给出 \(\Gamma(s+1)=s\Gamma(s)\)，\(\Gamma(n+1)=n!\)。用这条递推把 \(\Gamma\) 一步步向左延拓，得到 \(\mathbb C\) 上的亚纯函数，它的性质是：

- **极点。** 只在 \(s=0,-1,-2,\dots\) 有单极点，\(s=-n\) 处留数为 \((-1)^n/n!\)。
- **没有零点。** \(1/\Gamma\) 是整函数。
- **反射公式。** \(\Gamma(s)\Gamma(1-s)=\pi/\sin(\pi s)\)。
- **倍元公式。** \(\Gamma(s)\Gamma(s+\tfrac12)=2^{1-2s}\sqrt\pi\,\Gamma(2s)\)。
- **Stirling 公式。** 在竖直带 \(a\le\sigma\le b\) 中，\(|t|\to\infty\) 时 \(|\Gamma(\sigma+it)|\sim\sqrt{2\pi}\,|t|^{\sigma-1/2}e^{-\pi|t|/2}\)；在实轴上 \(\Gamma(x+1)\sim\sqrt{2\pi x}\,(x/e)^x\)。
- **对数导数。** \(\psi=\Gamma'/\Gamma\) 满足 \(\psi(s)=-\gamma-\tfrac1s+\sum_{n\ge1}\bigl(\tfrac1n-\tfrac1{s+n}\bigr)\)，且在远离负实轴处 \(\psi(s)=\log s+O(1/|s|)\)。它出现在 \(\zeta'/\zeta\) 的部分分式与显式公式中（[[hadamard-product]]）。
- **临界线上的模。** 由反射公式与 \(\overline{\Gamma(s)}=\Gamma(\bar s)\)，\(|\Gamma(\tfrac12+it)|^2=\Gamma(\tfrac12+it)\Gamma(\tfrac12-it)=\pi/\cosh(\pi t)\)。
- **唯一性（Bohr–Mollerup）。** 在 \((0,\infty)\) 上，\(\Gamma\) 是唯一满足 \(\Gamma(1)=1\)、\(\Gamma(x+1)=x\Gamma(x)\) 且 \(\log\Gamma\) 为凸函数的函数；倍元公式可以由这一刻画直接验证。

**\(\Gamma_{\mathbb{R}}\) 与 \(\Gamma_{\mathbb{C}}\)。** 记
\[
\Gamma_{\mathbb R}(s)=\pi^{-s/2}\,\Gamma(s/2),\qquad \Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\,\Gamma(s).
\]
\(\Gamma_{\mathbb R}\) 只在 \(s=0,-2,-4,\dots\) 有单极点，没有零点，\(\Gamma_{\mathbb R}(1)=1\)，在 \(s=0\) 处的留数为 2；当 \(\operatorname{Re}s>0\) 时 \(\Gamma(s)\neq0\)、\(\Gamma_{\mathbb R}(s)\neq0\)。由倍元公式，
\[
\Gamma_{\mathbb R}(s)\,\Gamma_{\mathbb R}(s+1)=\pi^{-s-1/2}\,\Gamma\bigl(\tfrac s2\bigr)\Gamma\bigl(\tfrac{s+1}2\bigr)=\pi^{-s-1/2}\cdot2^{1-s}\sqrt\pi\,\Gamma(s)=\Gamma_{\mathbb C}(s).
\]
[[riemann-zeta-function|\(\zeta\)]] 的阿基米德因子是 \(\Gamma_{\mathbb R}(s)\)；Dirichlet 特征按[[character-parity|奇偶性]]取 \(\Gamma_{\mathbb R}(s)\) 或 \(\Gamma_{\mathbb R}(s+1)\)（[[completed-dirichlet-l-function]]）。

**Mathlib 的约定。** `Complex.Gamma` 是 \(\mathbb C\to\mathbb C\) 的全函数，在极点 \(-n\) 处取约定值 0（`Complex.Gamma_neg_nat_eq_zero`）。所以 Mathlib 中 `Gammaℝ s = 0` 当且仅当 \(s=-2n\)（\(n\in\mathbb N\)），即 `Complex.Gammaℝ_eq_zero_iff`。数学上这些点是**极点**，不是零点（[[mathlib-junk-values]]）。

## 直观理解

\(\Gamma_{\mathbb R}\) 是"无穷素位处的 Euler 因子"：
\[
\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\frac{dx}{|x|}=2\int_0^\infty e^{-\pi x^2}x^{s-1}\,dx=\pi^{-s/2}\Gamma(s/2)=\Gamma_{\mathbb R}(s),
\]
正如 \(\int_{\mathbb Z_p}\) 上的类似积分给出 \((1-p^{-s})^{-1}\)（[[tate-thesis]]）。把它乘到 Euler 乘积上，函数方程就变成对称的 \(\Lambda(1-s)=\Lambda(s)\)（[[completed-zeta]]）。\(\Gamma_{\mathbb R}\) 的极点造成 \(\zeta\) 的[[trivial-zeros|平凡零点]]；它没有零点，所以在临界带里 \(\Lambda\) 与 \(\zeta\) 的零点完全相同。

\(\Gamma\) 沿竖直方向指数衰减：\(|\Gamma_{\mathbb R}(\sigma+it)|\) 约为 \(|t|^{(\sigma-1)/2}e^{-\pi|t|/4}\)。而 \(\zeta\) 在竖直带中至多多项式增长，所以 \(\Lambda\) 在竖直方向迅速衰减，这是移动积分线、使用 \(\theta\) 函数表示的分析基础。反过来，非对称函数方程中的因子 \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\) 的模约为 \((|t|/2\pi)^{\sigma-1/2}\)：指数衰减相互抵消，只剩多项式。这就是 \(\zeta\) 在左半平面按 \(|t|^{1/2-\sigma}\) 增长的原因（[[functional-equation-zeta]]）。

## 例子

**\(\Gamma(\tfrac12)=\sqrt\pi\)。** 令 \(t=u^2\)：\(\Gamma(\tfrac12)=\int_0^\infty e^{-t}t^{-1/2}dt=2\int_0^\infty e^{-u^2}du=\sqrt\pi\)。于是 \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\)，\(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\pi^{-1}\)。

**反射与倍元在 \(s=\tfrac12\)。** 反射：\(\Gamma(\tfrac12)^2=\pi/\sin(\pi/2)=\pi\)，与上一条一致。倍元：\(\Gamma(\tfrac12)\Gamma(1)=2^{0}\sqrt\pi\,\Gamma(1)\)，两边都是 \(\sqrt\pi\)。

**留数。** 在 \(s=-1\) 附近，\(\Gamma(s)=\Gamma(s+2)/\bigl(s(s+1)\bigr)\)，\(\Gamma(1)=1\)，所以 \((s+1)\Gamma(s)\to1/(-1)=-1=(-1)^1/1!\)。在 \(s=0\) 附近，\(s\Gamma_{\mathbb R}(s)=2\pi^{-s/2}\cdot\tfrac s2\Gamma(\tfrac s2)\to2\)。

**Stirling 公式的精度。** 把 \(\Gamma(x)\sim\sqrt{2\pi/x}\,(x/e)^x\) 用在 \(x=5\)：\(\sqrt{2\pi/5}\,(5/e)^5\approx1.1210\times21.055\approx23.604\)，而 \(\Gamma(5)=4!=24\)。比值 \(24/23.604\approx1.0168\)，与下一阶修正因子 \(1+\tfrac1{12x}=1.0167\) 一致。

**临界线上的模。** \(t=1\)：\(|\Gamma(\tfrac12+i)|^2=\pi/\cosh\pi\approx3.1416/11.592\approx0.2710\)。\(t\) 每增加 1，\(\cosh\pi t\) 大约乘以 \(e^\pi\approx23\)，这就是竖直方向的指数衰减。

**导数与 Euler 常数。** \(\Gamma'(1)=-\gamma\)，\(\gamma\) 是 [[euler-mascheroni-constant|Euler 常数]]；由此 \(\Gamma_{\mathbb R}'(1)=-\tfrac12(\gamma+\log4\pi)\)，这正是 Mathlib 在 \(s=1\) 处给 \(\zeta\) 的约定值 \((\gamma-\log4\pi)/2\) 的来源（`riemannZeta_one`）。

## 在本问题中的作用

- **末端推导的事实 (M4)。** "\(\operatorname{Re}s>0\) 时 \(\Gamma(s)\neq0\)、\(\Gamma_{\mathbb R}(s)\neq0\)，且 \(\Gamma_{\mathbb R}(s)=0\) 当且仅当 \(s=-2n\)"是[[standard-facts-m1-m10|末端所用的标准事实]]之一。本站的 `rh_of_right` 在 \(t=1-s\)（\(\operatorname{Re}t>\tfrac12\)）处用 `Complex.Gamma_ne_zero_of_re_pos` 排除 \(\Gamma(t)=0\)；`gamma_ne_zero` 用 `Complex.Gammaℝ_ne_zero_of_re_pos` 证明 Dirichlet 特征的 \(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上不为零（[[gamma-factor-nonvanishing]]）。这些推导本站用 comparator 核验过 {{status:certified}}。
- **第二条推导。** 归档的 `Claim.zeta` 处理 \(\operatorname{Re}s\le0\) 的零点时，用 `Complex.Gammaℝ_eq_zero_iff`：若 \(\Gamma_{\mathbb R}(s)=0\)，则 \(s=-2n\)，\(n=0\) 给出 \(s=0\)（与 \(\zeta(0)=-\tfrac12\) 矛盾），\(n\ge1\) 给出平凡零点（被假设排除）{{status:code-review}}。这里用到的正是 Mathlib 的约定值（[[rh-second-route]]）。
- **函数方程。** 非对称函数方程中的 \(2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\) 就是 \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\)（[[functional-equation-zeta]]）。
- **窗口判据的核。** 带窗口的 Landau 判据看 Mellin 变换在实点 \(\sigma\) 处的第 \(k\) 个 Taylor 系数，其核是 \(e^{-\sigma u}u^k/k!\)。由 \(\Gamma\) 积分，\(\int_0^\infty e^{-\sigma u}u^k\,du/k!=\Gamma(k+1)/(k!\,\sigma^{k+1})=\sigma^{-k-1}\)：核乘以 \(\sigma^{k+1}\) 后是一个 Gamma 分布的密度，集中在 \(u\approx k/\sigma\)。主线论文 §2.2 的 Lemma 2.1 估计这个积分的尾部，是判据证明所用的三个小引理之一 {{status:paper}}（[[taylor-window-lemmas]]、[[windowed-landau-criterion]]）。

## 常见误区

- **\(\Gamma_{\mathbb R}(-2n)=0\) 只是约定。** 数学上 \(\Gamma_{\mathbb R}\) 在 \(-2n\) 处是极点。末端推导里"\(\Gamma_{\mathbb R}(s)=0\Rightarrow s=-2n\)"是关于 Mathlib 约定值的陈述。Mathlib 甚至用这个约定值（加上 \(x/0=0\)）得到 \(\zeta(-2n)=0\)；结果正确，是因为 \(\zeta\) 在那里连续（[[trivial-zeros]]）。只有 \(s=0\) 处 \(\zeta\) 的值是单独规定的（\(-\tfrac12\)）。
- **`Gammaℝ` 不是 `Real.Gamma`。** 前者是 Deligne 的阿基米德因子 \(\pi^{-s/2}\Gamma(s/2)\)，定义在 \(\mathbb C\) 上；后者是实变量的 \(\Gamma\) 函数。
\(- **\Gamma_{\mathbb{C}}\) 的归一化。** Mathlib 的 `Gammaℂ s` 含因子 2，有的书省掉它。
\(- **\Gamma\) 没有零点。** 末端推导需要的只是这一点：\(\Gamma\) 因子在右半平面不为零，所以 \(L\) 函数与完全 \(L\) 函数在那里零点相同。
- **\(\Gamma(s/2)\) 与 \(\Gamma(s)\) 的极点不同。** \(\zeta\) 的因子是 \(\Gamma(s/2)\)，极点在 \(0,-2,-4,\dots\)；非对称函数方程里的 \(\Gamma(s)\) 极点在全部非正整数，所以那里的条件是 \(s\notin\{0,-1,-2,\dots\}\)。奇特征的因子 \(\Gamma_{\mathbb R}(s+1)\) 的极点在 \(-1,-3,\dots\)，这就是奇特征的平凡零点所在。

## 出处

\(- E\). T. Whittaker, G. N. Watson, *A Course of Modern Analysis*（Whittaker–Watson 1927）：\(\Gamma\) 函数、反射与倍元公式、Stirling 公式。
\(- E\). Artin, *The Gamma Function*（Artin 1964）：Bohr–Mollerup 刻画。
- Tate 1967：阿基米德局部因子。
- Davenport 2000：\(\Gamma\) 函数在函数方程中的角色。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean`（`Complex.GammaIntegral`、`Complex.Gamma`、`Complex.Gamma_eq_integral`、`Complex.Gamma_add_one`、`Complex.Gamma_nat_eq_factorial`、`Complex.Gamma_neg_nat_eq_zero`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean`（`Complex.Gamma_mul_Gamma_one_sub`、`Complex.Gamma_ne_zero`、`Complex.Gamma_eq_zero_iff`、`Complex.Gamma_ne_zero_of_re_pos`、`Complex.differentiable_one_div_Gamma`、`Complex.Gamma_mul_Gamma_add_half`）；`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`（`Complex.Gammaℝ`、`Complex.Gammaℂ`、`Complex.Gammaℝ_ne_zero_of_re_pos`、`Complex.Gammaℝ_eq_zero_iff`、`Complex.Gammaℝ_one`、`Complex.Gammaℝ_residue_zero`）；`Mathlib/Analysis/SpecialFunctions/Gamma/BohrMollerup.lean`；`Mathlib/Analysis/SpecialFunctions/Gaussian/GaussianIntegral.lean`（`Complex.Gamma_one_half_eq`）；`Mathlib/NumberTheory/Harmonic/GammaDeriv.lean`（`Complex.hasDerivAt_Gamma_one`、`Complex.hasDerivAt_Gammaℝ_one`）。
- 主线论文（paper-adriazola-route）§2.2（Lemma 2.1，\(\Gamma\) 积分的尾部）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.rh_of_right`、`RHAudit.gamma_ne_zero`）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）。
