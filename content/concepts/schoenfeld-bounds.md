## 陈述

**定理（Schoenfeld 1976，以 RH 为条件）。** 若 RH 成立，则
\[
|\psi(x)-x|<\frac1{8\pi}\sqrt x\log^2x\quad(x\ge73.2),\qquad
|\theta(x)-x|<\frac1{8\pi}\sqrt x\log^2x\quad(x\ge599),
\]
\[
|\pi(x)-\operatorname{li}(x)|<\frac1{8\pi}\sqrt x\log x\quad(x\ge2657).
\]
这里 \(\psi,\theta\) 是 Chebyshev 函数（[[chebyshev-functions]]），\(\operatorname{li}(x)=\int_0^x dt/\log t\)（主值）。

**反过来。** 三条中任何一条都推出 RH：它推出 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（第三条经分部求和），由[[rh-and-prime-error]]的 (2) 即得 RH。所以每一条都是 RH 的等价形式，而且是只用初等对象写成的、带显式常数的形式。

**证明的结构。** 用 RH、显式的零点计数与截断显式公式，把零点和按高度分段估计，得到对大 \(x\) 成立的不等式；阈值以下的有限范围直接计算。常数 \(1/(8\pi)\) 与阈值都是显式的，证明只用到 RH 作为假设：任何一个 RH 的证明都给出同样的常数。

## 直观理解

在 RH 下，显式公式中每个零点贡献 \(\sqrt x/|\rho|\) 量级的项，零点密度约为 \(\tfrac1{2\pi}\log\tfrac T{2\pi}\)，把它们加到高度 \(T\approx\sqrt x\) 一带就得到 \(\sqrt x\log^2x\) 的量级，\(1/(8\pi)\) 是这个计算中保留下来的常数。\(\theta\) 的阈值更大，是因为 \(\theta(x)-x\) 比 \(\psi(x)-x\) 多一个约 \(-\sqrt x\) 的偏移（素数平方的缺失），在 \(x\) 较小时这个偏移相对显著。

两个常数的来历相同。\(G\) 的常数 \(2+\gamma-\log4\pi\) 是 \(\sum_\rho1/|\rho|^2\) 的精确值，因为平滑后零点和绝对收敛；\(\psi\) 的零点和只条件收敛，只能截断到某个高度，常数 \(1/(8\pi)\) 来自 \(\sum_{|\operatorname{Im}\rho|\le T}1/|\rho|\approx\tfrac1{2\pi}\log^2T\) 的主项，代价是多出的 \(\log^2x\)。阈值存在的原因也清楚：\(x\) 小时 \(\sqrt x\log^2x/(8\pi)\) 只有几个单位，而 \(\psi\) 与 \(\theta\) 的单次跳跃就有 \(\log x\) 那么大。

## 例子

**\(x=100\)。** \(\psi(100)\approx94.045\)，\(|\psi(100)-100|\approx5.955\)；界为 \(\tfrac1{8\pi}\cdot10\cdot\log^2100\approx\tfrac{212.08}{25.133}\approx8.44\)。成立。

**\(x=10^4\)。** \(\pi(10^4)=1229\)，\(\operatorname{li}(10^4)\approx1246.14\)，差 \(-17.14\)；界为 \(\tfrac1{8\pi}\cdot100\cdot\log10^4\approx36.65\)。

**阈值的来源**（直接计算，不是证明）。在 \(x\le2\cdot10^4\) 上逐个检查 \(x\) 与每个整数区间的右端：
- \(\psi\) 的不等式最后一次不成立是在 \(x\) 刚小于 \(59\) 处，所以它从 \(59\) 起就成立，Schoenfeld 写的 \(73.2\) 是一个保守的阈值；
- \(\theta\) 的不等式最后一次不成立是在 \(x\) 刚小于 \(599\) 处；
- \(\pi\) 的不等式（\(x\le10^4\)）最后一次不成立是在 \(x\) 刚小于 \(2657\) 处。

后两个阈值是精确的，可以手算核对：\(\theta(598)\approx556.59\)，当 \(x\) 趋于 \(599\) 时 \(|\theta(x)-x|\to42.41\)，大于界 \(\tfrac1{8\pi}\sqrt{599}\log^2599\approx39.83\)；\(599\) 是素数，\(\theta\) 在那里跳 \(\log599\approx6.40\)，差降为 \(36.02\)，此后在算到的范围内不再超过界。同样 \(\pi(2656)=383\)，\(\operatorname{li}(2657)\approx399.60\)，差 \(16.60\) 大于界 \(16.17\)；\(2657\) 是素数，\(\pi\) 跳到 \(384\)，差降为 \(15.60\)。在 \(x=10^6\) 处 \(|\psi(x)-x|\approx413\)，界约为 \(7594\)：大 \(x\) 时实际误差远在界内。

## 在本问题中的作用

- **不在论证中。** 路线既不证明也不使用这些界；第一部证明的是 \(G_\Lambda\) 在窗口上的单侧上界所蕴含的零点区域（[[windowed-landau-criterion]]）{{status:paper}}。
- **作为陈述的检验。** 讨论中有人指出，RH 推出的显式常数不依赖于 RH 怎样被证明，可以直接取 Schoenfeld 的 \(1/(8\pi)\)；也有人建议把 \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\) 作为最终陈述的一个检验：它显然推出 RH，又是 RH 的熟知推论，而且陈述中不出现 \(\zeta\)。这是对陈述忠实性的一种独立检查（[[statement-faithfulness]]、[[mathlib-riemann-hypothesis]]）。本站没有在归档中查找这样的推导 {{status:unverified}}。
- **与数值计算的对照。** 对平滑函数 \(G\)，RH 给出的是 \(|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2})\)，常数约 \(0.0462\)，没有对数因子。计算一栏把它算到 \(10^7\)，最大值只有界的 \(49\%\)（[计算](#/computations?at=g-function-bound)）。

## 常见误区

- **这是条件结果。** Schoenfeld 的界以 RH 为前提；无条件地只知道 \(\psi(x)-x=O\bigl(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)\) 一类的界。
- **阈值不能去掉。** 对小的 \(x\) 不等式确实不成立（例如 \(\theta\) 在 \(599\) 之前、\(\pi\) 在 \(2657\) 之前），陈述必须带阈值；换成更宽松的常数（讨论中也提到去掉 \(1/(8\pi)\) 的形式）可以降低阈值，但不能完全去掉：\(x\) 刚小于 \(2\) 时 \(\psi(x)=0\)，\(|\psi(x)-x|\approx2\)，而 \(\sqrt x\log^2x\approx0.68\)。
- **与 \(G\) 的界不要混淆。** \(\psi\) 的界带 \(\log^2x\)，\(G\) 的界没有，因为平滑后零点和绝对收敛（[[smoothed-prime-sums]]）。

## 出处

- Schoenfeld 1976（L. Schoenfeld, Sharper bounds for the Chebyshev functions \(\theta(x)\) and \(\psi(x)\). II, Math. Comp. 30）：三条界与阈值。
- Ingham 1932（*The Distribution of Prime Numbers*）：RH 下误差项的推导。
- zulip-main：关于“RH 推出的常数不依赖证明”与以 Schoenfeld 界检验陈述的讨论。
