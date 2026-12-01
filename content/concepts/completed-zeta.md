## 定义

**完全 zeta 函数**（completed zeta function）是
\[
\Lambda(s)=\Gamma_{\mathbb R}(s)\,\zeta(s)=\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s),
\]
其中 \(\Gamma_{\mathbb R}\) 见 [[gamma-function]]。由 [[functional-equation-zeta]]，\(\Lambda\) 在 \(\mathbb C\) 上亚纯，只有两个单极点：\(s=1\) 处留数为 1，\(s=0\) 处留数为 \(-1\)；并且 \(\Lambda(1-s)=\Lambda(s)\)，\(\Lambda(\bar s)=\overline{\Lambda(s)}\)。乘以 \(\tfrac12s(s-1)\) 去掉两个极点，得到 Riemann 的**\(\xi\) 函数**
\[
\xi(s)=\tfrac12s(s-1)\Lambda(s),
\]
它是整函数，满足 \(\xi(1-s)=\xi(s)\)，\(\xi(0)=\xi(1)=\tfrac12\)。

### 零点

\(\Lambda\) 的零点（等价地 \(\xi\) 的零点）恰好是 \(\zeta\) 的非平凡零点，重数相同，并且都在开带 \(0<\operatorname{Re}s<1\) 中。

证明分四个区域。在 \(\operatorname{Re}s>1\) 中，\(\Gamma_{\mathbb R}(s)\) 有限且不为零，\(\zeta(s)\neq0\)（[[euler-product]]），所以 \(\Lambda(s)\neq0\)。在直线 \(\operatorname{Re}s=1\) 上、\(s\neq1\) 处，\(\zeta(s)\neq0\)（[[zeta-nonvanishing-re-one]]），同样 \(\Lambda(s)\neq0\)。由 \(\Lambda(1-s)=\Lambda(s)\)，\(\Lambda\) 在 \(\operatorname{Re}s<0\) 与 \(\operatorname{Re}s=0\)、\(s\neq0\) 上也不为零。在 \(s=0,1\) 处 \(\Lambda\) 有极点，而 \(\xi(0)=\xi(1)=\tfrac12\neq0\)。所以 \(\xi\) 的零点全在 \(0<\operatorname{Re}s<1\) 中；在那里 \(\Gamma_{\mathbb R}\) 与 \(\tfrac12s(s-1)\) 都全纯且不为零，所以 \(\xi\)、\(\Lambda\) 与 \(\zeta\) 在每一点的零点阶相同。

反过来由 \(\Lambda\) 求 \(\zeta\)，应当写成亚纯函数的恒等式
\[
\zeta(s)=\Lambda(s)\cdot\frac1{\Gamma_{\mathbb R}(s)},
\]
其中 \(1/\Gamma_{\mathbb R}\) 是整函数，在 \(0,-2,-4,\dots\) 处有单零点。在这些点上不能逐点作除法。在 \(s=-2n\)（\(n\ge1\)）处，\(\Lambda\) 有限且不为零，\(\zeta\) 有单零点，即 [[trivial-zeros]]；在 \(s=0\) 处，\(\Lambda\) 的单极点抵消 \(1/\Gamma_{\mathbb R}\) 的单零点，\(\zeta(0)=\lim_{s\to0}(-1/s)/(2/s)=-\tfrac12\)。

去掉极点还有另一种办法：\(\Lambda(s)+\tfrac1s+\tfrac1{1-s}\) 也是整函数，并且在 \(s\mapsto1-s\) 下不变。但它的零点与 \(\zeta\) 的零点无关，研究零点要用 \(\Lambda\) 或 \(\xi\)。

## 直观理解

由 \(\theta\) 函数得到的表示
\[
\Lambda(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}x,\qquad \omega(x)=\sum_{n\ge1}e^{-\pi n^2x},
\]
说明了三件事：两个极点都来自 \(\tfrac1{s(s-1)}\)；积分项在 \(s\mapsto1-s\) 下不变；积分项在任何竖直带中有界。

\(\Gamma_{\mathbb R}(\sigma+it)\) 按 \(e^{-\pi|t|/4}\) 衰减，而 \(\zeta\) 在竖直带中只按多项式增长，所以 \(\Lambda\) 在竖直方向迅速变小。在临界线上，由 \(\Lambda(\bar s)=\overline{\Lambda(s)}\) 与对称性，
\[
\Lambda(\tfrac12+it)=\Lambda(\tfrac12-it)=\overline{\Lambda(\tfrac12+it)},
\]
所以 \(t\mapsto\Lambda(\tfrac12+it)\) 是实函数。它与 [[hardy-z-function]] \(Z(t)\) 只差一个正的因子：\(\Lambda(\tfrac12+it)=\pi^{-1/4}|\Gamma(\tfrac14+\tfrac{it}2)|\,Z(t)\)。实函数每次变号，临界线上就有一个奇数阶零点；在线上数零点的方法就是数这些变号。

## 例子

在 \(s=1\) 附近 \(\Lambda(s)=\tfrac1{s-1}+O(1)\)，于是 \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\to\tfrac12\)。在 \(s=0\) 附近 \(\Lambda(s)=\Lambda(1-s)=-\tfrac1s+O(1)\)，于是 \(\xi(s)\to\tfrac12\cdot(-1)\cdot(-1)=\tfrac12\)。这也说明 \(s=0\) 处的留数是 \(-1\)。

在 \(s=\tfrac12\)，\(\pi^{-1/4}\approx0.751126\)，\(\Gamma(\tfrac14)\approx3.625610\)，\(\zeta(\tfrac12)\approx-1.460355\)，所以
\[
\Lambda(\tfrac12)\approx-3.976966,\qquad \xi(\tfrac12)=\tfrac12\cdot\tfrac12\cdot\bigl(-\tfrac12\bigr)\Lambda(\tfrac12)\approx0.497121 .
\]

\(\Lambda\) 在 \((0,1)\) 上没有实零点，可以由上面的表示直接证明。对实数 \(0<s<1\) 与 \(x\ge1\)，\(x^{s/2}\) 与 \(x^{(1-s)/2}\) 都不超过 \(x^{1/2}\)；又 \(\omega(x)\le\sum_{n\ge1}e^{-\pi nx}\le e^{-\pi x}/(1-e^{-\pi})\)。所以积分项介于 0 与
\[
2\int_1^\infty x^{-1/2}\omega(x)\,dx\le\frac{2}{1-e^{-\pi}}\int_1^\infty e^{-\pi x}\,dx=\frac{2e^{-\pi}}{\pi(1-e^{-\pi})}\approx0.0288
\]
之间，而 \(\tfrac1{s(s-1)}\le-4\)。因此在整个 \((0,1)\) 上 \(\Lambda(s)\le-4+0.0288<0\)，从而 \(\zeta(s)<0\)。在 \(s=\tfrac12\) 处积分项的实际值约为 \(0.0230\)，与 \(-4+0.0230\approx-3.9770\) 一致。

在临界线上取 \(t=14\)：\(\Lambda(\tfrac12+14i)\approx-2.0514\times10^{-6}\)，\(Z(14)\approx-0.10563\)，两者同号，比值是 \(\pi^{-1/4}|\Gamma(\tfrac14+7i)|\approx1.942\times10^{-5}\)。第一个零点 \(t\approx14.1347\) 处 \(\Lambda(\tfrac12+it)\) 由负变正。\(\xi(s)=\xi(1-s)\) 的数值核对见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

黎曼猜想可以完全用 \(\xi\) 来陈述：\(\xi\) 的零点都在 \(\operatorname{Re}s=\tfrac12\) 上。令 \(\Xi(z)=\xi(\tfrac12+iz)\)，它是复变量 \(z\) 的偶整函数，在实轴上取实值；黎曼猜想等价于 \(\Xi\) 的零点全是实数。\(\xi\) 是一阶整函数，可以写成对零点的乘积（[[hadamard-product]]），由此得到 [[explicit-formula]]。

主线的最后一步用的就是 \(\Lambda\)（[[endgame-reduction]]）。若 \(\zeta(s)=0\) 而 \(s\) 不是 \(1,0,-2,-4,\dots\)，则 \(\Gamma_{\mathbb R}(s)\) 有限，于是 \(\Lambda(s)=0\)，\(\Lambda(1-s)=0\)，\(\zeta(1-s)=0\)。所以 \(s\) 与 \(1-s\) 都是零点，两者之中至少有一个实部 \(\ge\tfrac12\)，并且只在 \(\operatorname{Re}s=\tfrac12\) 时取等号；因此只要 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上除 \(s=1\) 外不为零，就有 \(\operatorname{Re}s=\tfrac12\)。点 \(s=0\) 要单独处理：那里 \(\Lambda\) 与 \(\Gamma_{\mathbb R}\) 都有极点，比值 \(\zeta(0)=-\tfrac12\) 不为零。对非主的本原特征，完全 \(L\) 函数是整函数（[[completed-dirichlet-l-function]]），同一推导把临界带中的零点从 \(\chi\) 反射到 \(\bar\chi\)。

## 常见误区

记号 \(\Lambda\) 有冲突：\(\Lambda(s)\) 是完全 zeta 函数，\(\Lambda(n)\) 是 von Mangoldt 函数，靠自变量区分。有的书把 \(\xi(\tfrac12+iz)\) 记作 \(\xi(z)\)，读文献时要核对。

## 出处

- Riemann 1859：\(\xi\) 函数与 \(\Xi\) 的形式。
- Titchmarsh 1986：\(\xi\) 函数、\(\theta\) 函数表示、临界线上的实值性。
- Davenport 2000：完全 zeta 函数与 \(\xi(s)\)。
- Edwards 1974：\(\xi\) 与 \(\Xi\) 的记号。
- Liu，*The Rhythm of Primes*，定理 9.8（第 38 页）。
- Lean，commit `72fead10`：`New.zeta_zeros_on_line`（`New/Main.lean`）；Mathlib 的 `completedRiemannZeta`、`completedRiemannZeta_one_sub`、`riemannZeta_def_of_ne_zero`。
- \(\Lambda(\tfrac12)\)、\(\Lambda(\tfrac12+14i)\)、\(Z(14)\) 与积分项的数值：mpmath 计算；\(\xi(s)=\xi(1-s)\) 的核对：计算一栏 functional-equations。
