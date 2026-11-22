## 定义

**完全 \(\zeta\) 函数**是
\[
\Lambda(s)=\Gamma_{\mathbb R}(s)\,\zeta(s)=\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)
\]
（[[gamma-function|\(\Gamma_{\mathbb{R}}\)]]）。它在 \(\mathbb C\) 上亚纯，只有两个单极点：\(s=1\) 处留数 \(1\)，\(s=0\) 处留数 \(-1\)；满足 \(\Lambda(1-s)=\Lambda(s)\)（[[functional-equation-zeta]]）。等价的整函数版本有两种：

- Mathlib 的 \(\Lambda_0(s)=\Lambda(s)+\dfrac1s+\dfrac1{1-s}\)，是整函数，且 \(\Lambda_0(1-s)=\Lambda_0(s)\)；
- Riemann 的 \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\)，是整函数，\(\xi(1-s)=\xi(s)\)，\(\xi(0)=\xi(1)=\tfrac12\)。

**零点。** \(\Gamma_{\mathbb R}\) 没有零点；它的极点 \(0,-2,-4,\dots\) 中，\(s=0\) 被 \(\zeta\) 的值 \(-\tfrac12\) 保留为 \(\Lambda\) 的极点，\(s=-2n\)（\(n\ge1\)）被 \(\zeta\) 的平凡零点抵消。在 \(\operatorname{Re}s>1\) 中 \(\Lambda\neq0\)（Euler 乘积），由对称在 \(\operatorname{Re}s<0\) 中也没有零点。所以 **\(\Lambda\)（等价地 \(\xi\)）的零点恰好是 \(\zeta\) 的非平凡零点**，并且重数相同。

**反过来求 \(\zeta\)。** \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) 对 \(s\neq0\) 成立。在 \(s=0\) 两者都有极点，比值的极限是 \((-1/s)/(2/s)=-\tfrac12\)。

**临界线上的实值性。** 由 \(\Lambda(\bar s)=\overline{\Lambda(s)}\) 与对称性，\(\Lambda(\tfrac12+it)=\Lambda(\tfrac12-it)=\overline{\Lambda(\tfrac12+it)}\)，所以 \(t\mapsto\Lambda(\tfrac12+it)\) 是实函数；临界线上的零点就是它的变号点（或偶数阶零点）。

## 直观理解

\(\zeta\) 的 Euler 乘积只包含有限素数；补上无穷素位的因子 \(\Gamma_{\mathbb R}\) 后，对象变得对称，"缺陷"集中到两个极点上，它们来自平凡特征（[[tate-thesis]]）。\(\zeta\) 的平凡零点只是"除以 \(\Gamma_{\mathbb R}\)"留下的痕迹，没有算术内容；真正的零点问题全部由 \(\Lambda\) 或 \(\xi\) 表达。

\(\xi\) 是一阶整函数，可以写成对零点的乘积（[[hadamard-product]]）；这就是"零点决定函数"的精确形式，也是显式公式的来源。

\(\theta\) 函数的表示 \(\Lambda(s)=\tfrac1{s(s-1)}+\int_1^\infty(x^{s/2}+x^{(1-s)/2})\,\omega(x)\,\tfrac{dx}x\)（[[riemann-zeta-function]]）同时说明了三件事：两个极点来自 \(\tfrac1{s(s-1)}\)；积分在 \(s\mapsto1-s\) 下不变；积分在任何竖直带中有界。由于 \(\Gamma_{\mathbb R}(\sigma+it)\) 按 \(e^{-\pi|t|/4}\) 衰减而 \(\zeta\) 只按多项式增长，\(\Lambda\) 在竖直方向迅速变小：零点的信息全在符号与相位里，不在大小里。

## 例子

**\(\xi(0)=\xi(1)=\tfrac12\)。** 在 \(s=1\) 附近 \(\Lambda(s)\sim\tfrac1{s-1}\)，于是 \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\to\tfrac12\)。在 \(s=0\) 附近 \(\Lambda(s)=\Lambda(1-s)\sim\tfrac1{(1-s)-1}=-\tfrac1s\)，于是 \(\xi(s)\to\tfrac12\cdot(-1)\cdot(-1)=\tfrac12\)。这也说明 \(s=0\) 处的留数是 \(-1\)。

**\(s=\tfrac12\) 的数值。** \(\pi^{-1/4}\approx0.751126\)，\(\Gamma(\tfrac14)\approx3.625610\)，\(\zeta(\tfrac12)\approx-1.460355\)，所以
\[
\Lambda(\tfrac12)\approx0.751126\times3.625610\times(-1.460355)\approx-3.97697,\qquad \xi(\tfrac12)=\tfrac12\cdot\tfrac12\cdot\bigl(-\tfrac12\bigr)\Lambda(\tfrac12)\approx0.497121 .
\]
\(\xi\) 在 \((0,1)\) 上为正（那里 \(\zeta<0\)、\(\Gamma_{\mathbb R}>0\)、\(s(s-1)<0\)），与数值一致。

**\((0,1)\) 上没有实零点。** 由 \(\theta\) 函数的表示，\(\Lambda(s)=\tfrac1{s(s-1)}+I(s)\)，\(I(s)=\int_1^\infty(x^{s/2}+x^{(1-s)/2})\,\omega(x)\,\tfrac{dx}x\)，\(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\)。对实数 \(0<s<1\)，\(\tfrac1{s(s-1)}\le-4\)，而 \(\omega(x)\le1.05\,e^{-\pi x}\) 使 \(I(s)\) 是很小的正数：数值上 \(I(\tfrac12)\approx0.0230\)，\(I(\tfrac14)\approx0.0230\)。所以 \(\Lambda(s)<0\)，从而 \(\zeta(s)<0\) 在整个 \((0,1)\) 上成立；在 \(s=\tfrac12\) 处 \(-4+0.0230=-3.9770\)，与上面的数值一致。这是主线论文 §2.1 所用\("\zeta\) 在 \((0,1)\) 上不为零"的一个证明。

**临界线上的符号。** 在 \(t=14\)，\(\Lambda(\tfrac12+14i)\approx-2.05\times10^{-6}\)，而 Hardy 函数 \(Z(14)\approx-0.106\)：两者同号，比值是正因子 \(\pi^{-1/4}|\Gamma(\tfrac14+7i)|\approx1.9\times10^{-5}\)。第一个零点 \(t\approx14.1347\) 就是 \(\Lambda(\tfrac12+it)\) 从负变正的地方（[[critical-strip-line]]）。

**Mathlib 的约定值。** Mathlib 定义 `completedRiemannZeta s = completedRiemannZeta₀ s - 1 / s - 1 / (1 - s)`，并约定 \(1/0=0\)。于是在极点处也有值：\(\Lambda(0)=\Lambda_0(0)-1\)，\(\Lambda(1)=\Lambda_0(1)-1\)。由 `completedRiemannZeta₀_zero`，\(\Lambda_0(0)=\tfrac{\gamma-\log4\pi}2+1\)，所以两者都等于 \(\tfrac{\gamma-\log4\pi}2\approx-0.9769\)，与 `riemannZeta 1` 的约定值相同（[[mathlib-junk-values]]）{{status:mathlib}}。

## 在本问题中的作用

- **第二条推导。** 归档的 `Claim.zeta` 处理 \(\operatorname{Re}s\le0\) 的零点：先排除 \(\Gamma_{\mathbb R}(s)=0\)（那会给出 \(s=0\) 或平凡零点），再由 `riemannZeta_def_of_ne_zero` 得 \(\Lambda(s)=\zeta(s)\Gamma_{\mathbb R}(s)=0\)，由 `completedRiemannZeta_one_sub` 得 \(\Lambda(1-s)=0\)，于是 \(\zeta(1-s)=0\)，而 \(\operatorname{Re}(1-s)\ge1\)，矛盾 {{status:code-review}}（[[rh-second-route]]）。条件 \(s\neq0\) 正是"\(\zeta=\Lambda/\Gamma_{\mathbb R}\) 的使用条件"：Mathlib 的 \(\Gamma_{\mathbb R}(0)\) 取约定值 0，除法给出 0 而不是 \(-\tfrac12\)，所以 \(\zeta\) 在 0 处的值是单独规定的。
- **Dirichlet 的类比。** 本原特征的完全 \(L\) 函数 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) 是整函数（\(\chi\neq1\)），末端推导用 \(L=\Lambda/\gamma_\chi\)（条件 \(s\neq0\) 或 \(\chi\neq1\)）把临界带中的零点转成完全 \(L\) 函数的零点（[[completed-dirichlet-l-function]]、[[critical-line-primitive]]）{{status:certified}}。
- **显式公式。** \(\xi\) 的乘积展开导出 \(\zeta'/\zeta\) 对零点的部分分式，从而有平滑 Chebyshev 函数 \(G\) 的显式公式（[[explicit-formula]]）。本书第一部的论证只用 Mellin 恒等式，不用显式公式；据 PDF 总稿，开发中也没有证明显式公式，本站没有核实这一点 {{status:unverified}}。

## 常见误区

- **记号冲突。** \(\Lambda(s)\) 是完全 \(\zeta\) 函数，\(\Lambda(n)\) 是 von Mangoldt 函数，第一部的 \(\Lambda\) 还指[[level|层级]]。由上下文区分。
- **在 \(s=0\) 处不能直接除。** \(\zeta(0)=\Lambda(0)/\Gamma_{\mathbb R}(0)\) 在数学上是两个极点之比，在 Mathlib 里是约定值之比（得 0）；正确的值 \(-\tfrac12\) 来自极限。
- **不同文献的归一化不同。** 有的书把 \(\xi\) 写成 \(t\) 的函数 \(\Xi(t)=\xi(\tfrac12+it)\)；Mathlib 的 \(\Lambda_0\) 与 \(\xi\) 也不同（前者减去主部，后者乘以 \(s(s-1)\)）。
- **\(\Lambda_0\) 的零点不是 \(\zeta\) 的零点。** \(\Lambda_0=\Lambda+\tfrac1s+\tfrac1{1-s}\) 加上了两项，零点随之改变；它在 Mathlib 中的用处是"整函数"，不是零点。研究零点要用 \(\Lambda\) 或 \(\xi\)，Hadamard 乘积用的是 \(\xi\)。
- **\(\Lambda\) 的零点与 \(\zeta\) 的零点重数相同。** 因为 \(\Gamma_{\mathbb R}\) 在临界带中全纯且不为零。

## 出处

- Titchmarsh 1986：\(\xi\) 函数、\(\theta\) 函数表示与临界线上的实值性。
- Davenport 2000：完全 \(\zeta\) 函数与 \(\xi(s)\)。
- \(\Lambda(\tfrac12+14i)\)、\(Z(14)\) 与 \(\xi(\tfrac12)\) 的数值：本站用 mpmath 计算（计算，不是证明）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`completedRiemannZeta`、`completedRiemannZeta₀`、`completedRiemannZeta_eq`、`differentiable_completedZeta₀`、`completedRiemannZeta_one_sub`、`completedRiemannZeta_residue_one`、`riemannZeta_def_of_ne_zero`、`completedZeta_eq_tsum_of_one_lt_re`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`completedRiemannZeta₀_zero`）。
- 本仓库 `paper/parts/01-analytic/05-chebyshev.tex`（显式公式只作说明，论证只用 Mellin 恒等式）；主线论文（paper-adriazola-route）§2.1。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.prim_reflect`）。
