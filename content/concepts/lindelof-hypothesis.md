## 陈述

**林德勒夫猜想**（Lindelöf hypothesis）断言，对每个 \(\varepsilon>0\)，存在常数 \(C_\varepsilon>0\)，使所有实数 \(t\) 都满足
\[
|\zeta(\tfrac12+it)|\le C_\varepsilon(1+|t|)^\varepsilon.
\]
常数允许依赖于 \(\varepsilon\)。等价地，可以把范围限定为 \(|t|\ge2\)，因为临界线上的任意紧区间内函数都有界。[[riemann-hypothesis]] 蕴含这个增长估计。

[[functional-equation-zeta|函数方程]]给出了一个无条件的起点。在 \(\operatorname{Re}s=1+\delta\) 上，绝对收敛的级数给出常数界。在 \(\operatorname{Re}s=-\delta\) 上，函数方程给出的增长幂次为 \(1/2+\delta\)。在这两条直线之间插值，临界线恰处在中点，所以得到对每个 \(\varepsilon>0\) 成立的凸性界 \(O_\varepsilon((1+|t|)^{1/4+\varepsilon})\)。

## 证明

假设黎曼猜想。对任意固定 \(0<\delta<1/2\)，在 \(\operatorname{Re}s>1/2\)、\(\operatorname{Im}s>1\) 内可以选取 \(\log\zeta(s)\) 的全纯分支，使它在右侧与绝对收敛的素数展开相接。在以 \(2+it\) 为中心的圆盘里，\(\operatorname{Re}\log\zeta=\log|\zeta|\) 由 \(\zeta\) 的多项式增长得到 \(O(\log |t|)\) 的上界。由解析函数的实部估计，在略小的同心圆盘内，\(|\log\zeta|\) 也有这个上界。圆盘半径可选到足以覆盖 \(\operatorname{Re}s=1/2+\delta/2\)，同时仍避开临界线。

另一方面，在 \(\operatorname{Re}s=2\) 上，\(\log\zeta\) 一致有界。对 \(\log\zeta\) 本身作条带插值，在 \(\operatorname{Re}s=1/2+\delta\) 上得到 \(O_\delta((\log |t|)^{1-\eta})\)，其中 \(\eta>0\) 只依赖于 \(\delta\)。插值可在高度从 \(t/2\) 到 \(3t/2\) 的矩形内进行，水平边对中点的调和测度随 \(t\) 指数衰减。取指数，便知在这条直线上 \(|\zeta|\ll_{\delta,\varepsilon}|t|^\varepsilon\)。

现在用函数方程得到左边界 \(\operatorname{Re}s=1/2-\delta\) 上的界 \(O_{\delta,\varepsilon}(|t|^{\delta+\varepsilon})\)。在这对边界之间对 \(\zeta\) 插值，临界线上的幂次至多为 \(\delta/2+\varepsilon\)。给定任何目标幂次，可先选足够小的 \(\delta\)，再选 \(\varepsilon\)。负高度由共轭对称性处理。这里要分清两次插值的对象。第一次是对数，目的是把对数增长降到低于一次方。第二次才是函数本身，用来跨越临界线。对数在临界线上的零点处无法延拓，因此第一步的竖直边界必须留在临界线的右侧。

对固定的正整数 \(k\)，增长猜想还等价于所有偶数阶矩满足相应的小幂次界，即对任意 \(k\ge1\) 与 \(\varepsilon>0\)，
\[
\int_T^{2T}|\zeta(\tfrac12+it)|^{2k}\,dt\ll_{k,\varepsilon}T^{1+\varepsilon}.
\]
从点态界到矩界只需把点态指数选为 \(\varepsilon/(2k)\)。反方向需要把矩界转成点态界。多项式增长与 Cauchy 积分估计给出 \(|\zeta'(\tfrac12+it)|\ll T^B\)，其中 \(B\) 是固定常数。若某个高度上的模超过 \(T^\eta\)，它就在长度与 \(T^{-B}\) 同阶的一段邻域内至少为 \(T^\eta/2\)。取 \(k\) 足够大，这段邻域对矩的贡献就违反上界。端点处取单侧的小区间即可。固定一个矩阶数只排除了有限范围内的高峰。要求所有阶数，才能排除任意正幂次的增长。

## 例子

取 \(\delta=1/8\)。增长估计若成立，则在 \(\operatorname{Re}s=5/8\) 上也有任意小的正幂次界。这由临界线与 \(\operatorname{Re}s=2\) 之间的插值得到，应用时可先乘以 \((s-1)/(s+1)\) 消去极点。函数方程带来的因子在 \(\operatorname{Re}s=3/8\) 上的模长渐近于 \((|t|/(2\pi))^{1/8}\)。例如取 \(t=2\pi\cdot 10^8\)，这个主尺度恰为 \(10\)。因此临界线上的任意小幂次界，移到左侧这条直线后，给出的是 \(1/8+\varepsilon\) 的幂次。

## 在本问题中的作用

函数值的增长界控制临界线上的矩，也可借这些矩研究右半带的 [[zero-density-estimates|零点密度]]。[证明路线](#/book/part-statement)的解析部分瞄准的是 [[endgame-reduction|右半平面无零点]]。如果从该陈述得到黎曼猜想，临界线上的增长界再由上述推导得出。

## 出处

- Titchmarsh 1986，《The Theory of the Riemann Zeta-Function》，临界带内的增长及黎曼猜想的推论。
- Ivić 1985，《The Riemann Zeta-Function》，凸性界与临界线上的矩。
