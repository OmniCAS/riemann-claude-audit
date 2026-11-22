## 定义

记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]）。设 \(\chi\) 是模 \(N\) 的 Dirichlet 特征，奇偶指标为 \(\mathfrak a\)（\(\chi(-1)=(-1)^{\mathfrak a}\)，[[character-parity]]）。**\(\Gamma\) 因子**是

\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)=\begin{cases}\pi^{-s/2}\,\Gamma(s/2),&\chi\ \text{偶},\\ \pi^{-(s+1)/2}\,\Gamma((s+1)/2),&\chi\ \text{奇}.\end{cases}
\]

**完全 \(L\) 函数**有两种常见的归一化：

\[
\Lambda(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi)=N^{(s+\mathfrak a)/2}\,\gamma_\chi(s)\,L(s,\chi)
\qquad(\text{经典})，
\]
\[
\Lambda_{\mathrm M}(s,\chi)=\gamma_\chi(s)\,L(s,\chi)\qquad(\text{Mathlib 的 }\texttt{completedLFunction}).
\]

二者只差整函数因子 \(N^{(s+\mathfrak a)/2}\)，零点相同。经典归一化下函数方程没有 \(N^{s-1/2}\) 这个因子（[[functional-equation-dirichlet]]）。模 1 时 \(\Lambda_{\mathrm M}\) 就是[[completed-zeta|完全 \(\zeta\) 函数]]。

**性质。**

1. **整性。** 对 \(\chi\neq\mathbf 1_N\)，\(\Lambda_{\mathrm M}(s,\chi)\) 是整函数：\(\gamma_\chi\) 的极点 \(s=-\mathfrak a,-\mathfrak a-2,\dots\) 被 \(L(s,\chi)\) 的平凡零点抵消。Mathlib 的 `differentiable_completedLFunction` 对一切非平凡特征（不必本原）陈述了这一点。\(\chi=\mathbf 1_N\) 时只在 \(s=1\) 有极点（\(N=1\) 时另在 \(s=0\)）。
\(2. **\Gamma\) 因子没有零点**，因为 \(\Gamma\) 没有零点。所以 \(\Lambda\) 的零点就是 \(L\) 的零点去掉平凡零点。
3. **右半平面。** \(\operatorname{Re}s>0\) 时 \((s+\mathfrak a)/2\) 的实部为正，不是 \(\Gamma\) 的极点，所以 \(\gamma_\chi(s)\) 有限且不为零；于是在 \(\operatorname{Re}s>0\) 上 \(L(s,\chi)=0\) 当且仅当 \(\Lambda(s,\chi)=0\)，阶数相同（[[gamma-factor-nonvanishing]]）。

Mathlib 中 `completedLFunction χ` 由 `ZMod.completedLFunction` 构造（偶、奇 Hurwitz \(\zeta\) 的完全形式的组合），`LFunction_eq_completed_div_gammaFactor` 说 \(s\neq0\) 或 \(N\neq1\) 时 \(L=\Lambda_{\mathrm M}/\gamma_\chi\)；写成除法是为了在 \(\Gamma\) 因子的极点处也成立。

## 直观理解

\(\Gamma_{\mathbb R}(s)=\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\tfrac{dx}{|x|}\) 是实数域上的“局部 \(\zeta\) 积分”，可以看成无穷素位的 Euler 因子：有限素位贡献 \((1-\chi(p)p^{-s})^{-1}\)，无穷素位贡献 \(\Gamma_{\mathbb R}(s+\mathfrak a)\)，\(N^{s/2}\) 来自导子。补上无穷处的因子之后，\(\Lambda\) 是 \(\theta\) 函数的 Mellin 变换，函数方程才成为干净的对称 \(s\leftrightarrow1-s\)。

## 例子

**\(\chi_{-3}\)（奇，\(N=3\)）。** 经典归一化 \(\Lambda(s,\chi_{-3})=(3/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)L(s,\chi_{-3})\)。

- \(s=1\)：\(L(1,\chi_{-3})=\tfrac{\pi}{3\sqrt3}\)，所以 \(\Lambda(1)=\tfrac3\pi\cdot\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{\sqrt3}\)。
- \(s=0\)：\(L(0,\chi_{-3})=-\tfrac13\bigl(1\cdot1+2\cdot(-1)\bigr)=\tfrac13\)，所以 \(\Lambda(0)=\bigl(\tfrac3\pi\bigr)^{1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac{\sqrt3}{\sqrt\pi}\cdot\sqrt\pi\cdot\tfrac13=\tfrac1{\sqrt3}\)。

\(\Lambda(0)=\Lambda(1)\)，正是根数 \(\varepsilon(\chi_{-3})=1\)、\(\bar\chi_{-3}=\chi_{-3}\) 时函数方程 \(\Lambda(s)=\Lambda(1-s)\) 的要求。Mathlib 的归一化下 \(\Lambda_{\mathrm M}(1)=\pi^{-1}\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{3\sqrt3}\)，\(\Lambda_{\mathrm M}(0)=\pi^{-1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac13\)，满足 Mathlib 的形式 \(\Lambda_{\mathrm M}(0)=3^{1/2}\,\varepsilon\,\Lambda_{\mathrm M}(1)\)。

**\((\cdot/5)\)（偶，\(N=5\)）。** \(\Lambda(s,\chi_5)=(5/\pi)^{s/2}\Gamma(s/2)L(s,\chi_5)\)。在 \(s=1\)：\(\Lambda(1)=(5/\pi)^{1/2}\Gamma(\tfrac12)L(1,\chi_5)=\sqrt5\,L(1,\chi_5)=2\log\tfrac{1+\sqrt5}2\approx0.962424\)（类数公式，[[quadratic-character-field]]）。在 \(s=0\)：\(\Gamma(s/2)\sim2/s\) 有极点，而 \(L(0,\chi_5)=0\)（[[character-parity]] 的例子），二者抵消，\(\Lambda(0)=2L'(0,\chi_5)\)。根数为 1，函数方程给出 \(\Lambda(0)=\Lambda(1)\)，即 \(L'(0,\chi_5)=\log\tfrac{1+\sqrt5}2\approx0.481212\)；用 mpmath 直接求导得到同一个值。这说明 \(\Gamma\) 因子的极点与平凡零点必须精确抵消，\(\Lambda\) 才是整函数。

**平凡零点。** 奇特征的 \(\Gamma((s+1)/2)\) 在 \(s=-1,-3,\dots\) 有极点，\(\Lambda\) 在那里有限，所以 \(L(-1,\chi_{-3})=L(-3,\chi_{-3})=\dots=0\)。

函数方程对模不超过 30 的全部本原特征的数值核对（用的是经典归一化）见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

- **末端推导的第一步。** 本站认证的 `RHAudit.prim_reflect` 先用 `LFunction_eq_completed_div_gammaFactor`（这里 \(s\neq0\)）把带内零点 \(L(\psi,s)=0\) 写成 \(\Lambda_{\mathrm M}(\psi,s)/\gamma_\psi(s)=0\)，再由 `RHAudit.gamma_ne_zero`（\(\operatorname{Re}s>0\) 时 \(\gamma_\psi(s)\neq0\)）得到 \(\Lambda_{\mathrm M}(\psi,s)=0\)，然后用函数方程反射，最后对 \(1-s\) 再用一次同一个等式回到 \(L\)（[[critical-line-primitive]]、[[endgame-reduction]]）{{status:certified}}。
- **为什么要排除 \(s=0\)。** 模 1 时 \(\Lambda_{\mathrm M}\) 在 \(s=0\) 有极点而 \(\zeta(0)=-\tfrac12\) 有限，等式 \(L=\Lambda/\gamma\) 在那里不成立；末端推导在带内工作，自动避开。
- **第一部的 Mellin 变换。** 平滑函数 \(G_\chi\) 的 Mellin 变换是 \(-\tfrac{L'}{L}(s,\chi)\cdot\tfrac1{s(s-1)}\) 加一项修正（[[smoothed-chebyshev-functions]]、[[mellin-transform]]）；它在 \(\operatorname{Re}s>0\) 中的极点恰在 \(L(s,\chi)\) 的零点，这里用到的正是第 3 条：右半平面里 \(\Gamma\) 因子不产生额外的极点或零点 {{status:paper}}。

## 常见误区

- **两种归一化不要混用。** 经典 \(\Lambda\) 的函数方程是 \(\Lambda(s,\chi)=\varepsilon(\chi)\Lambda(1-s,\bar\chi)\)，Mathlib 的 \(\Lambda_{\mathrm M}\) 多出因子 \(N^{s-1/2}\)；把一种归一化的函数方程用到另一种上，会差一个 \(N\) 的幂。
- **\(\Gamma\) 因子在左半平面不是无害的。** 在 \(\operatorname{Re}s\le0\) 上 \(\gamma_\chi\) 有极点，\(L=\Lambda/\gamma_\chi\) 在那里为零；所以完全 L 函数的零点只对应 L 函数的非平凡零点，第 3 条只对右半平面成立。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：\(\Gamma\) 因子、完全 \(L\) 函数与 \(\theta\) 函数。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`gammaFactor`、`completedLFunction`、`completedLFunction_modOne_eq`、`differentiable_completedLFunction`、`LFunction_eq_completed_div_gammaFactor`）。
- 主线论文（paper-adriazola-route）§2.1（(2.4)–(2.5) 中 \(G_\chi\) 的 Mellin 变换）。
- 归档：`src/Formalism/GammaFactorNonvanishing/CritLine.lean`。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.gamma_ne_zero`、`RHAudit.prim_reflect`）、`lean/comparator/endgame.json`。
