## 陈述

设 \(\psi(x)=\sum_{n\le x}\Lambda(n)\)，并沿用 [[chebyshev-functions|Chebyshev 函数]] \(\theta\) 和素数计数函数 \(\pi(x)\) 的记号。令 \(\operatorname{li}(x)\) 为 \(\int_0^x dt/\log t\) 的主值。[[riemann-hypothesis]] 与以下三种估计中的任意一种等价。

- \(\psi(x)=x+O(\sqrt x\log^2x)\)。
- 对每个 \(\varepsilon>0\)，有 \(\psi(x)=x+O_\varepsilon(x^{1/2+\varepsilon})\)。
- \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)。

这些估计均指 \(x\to\infty\)。

单侧估计也能限制零点。给定 \(0<a<1\)，若存在 \(C>0\)，使 \(\psi(x)-x\le Cx^a\) 对所有充分大的 \(x\) 成立，则 \(\zeta(s)\) 在 \(\operatorname{Re}s>a\) 中无零点。把上界换成下界 \(\psi(x)-x\ge -Cx^a\)，结论相同。

更一般地，令 \(\Theta\) 为非平凡零点实部的上确界。零点对称性给出 \(1/2\le\Theta\le1\)。有 \(\psi(x)-x=O(x^\Theta\log^2x)\)，而对任何实数 \(b<\Theta\)，误差都不可能为 \(O(x^b)\)。这两个结论合在一起，给出了误差能达到的幂次的下确界。即使没有实部等于 \(\Theta\) 的零点，结论也成立。

## 证明

在半整数 \(x\ge 5/2\) 处，取截断的 [[explicit-formula|显式公式]] 的高度与 \(x\) 同阶，得到
\[
\psi(x)-x=-\sum_{|\operatorname{Im}\rho|\le T}\frac{x^\rho}{\rho}+O(\log^2 x).
\]
零点按重数计。在黎曼猜想下，分子的模都是 \(\sqrt x\)。由 [[zero-counting-riemann-von-mangoldt|零点计数公式]]，高度在 \([k,k+1]\) 内的零点有 \(O(\log(k+2))\) 个。逐段相加给出 \(\sum_{|\operatorname{Im}\rho|\le T}|\rho|^{-1}=O(\log^2 T)\)。这便给出所需的误差界。任意实数 \(x\) 与 \(\lfloor x\rfloor+1/2\) 处的 \(\psi\) 值相同，主项之差至多为 \(1/2\)。吸收两个对数因子即得带 \(\varepsilon\) 的界。

反方向用素数和的 [[mellin-transform|Mellin 变换]]。在 \(\operatorname{Re}s>1\) 中，
\[
\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx
=-\frac{\zeta'(s)}{s\zeta(s)}-\frac1{s-1}.
\]
带 \(\varepsilon\) 的界使左边在 \(\operatorname{Re}s>1/2\) 中全纯。在每个紧集上，可以选一个足够小的 \(\varepsilon\)，使积分一致收敛。右边在每个非平凡零点 \(\rho\) 处的留数为 \(-m/\rho\)，其中 \(m\) 是重数。因此右半带没有零点，再用 [[functional-equation-zeta|函数方程]] 排除左半带的零点。

对素数幂分组有 \(\psi(x)-\theta(x)=O(\sqrt x\log^2x)\)，例如用 \(\theta(y)\le y\log y\) 对每个幂次估计。对 \(\theta\) 作分部求和，端点项为 \(\theta(x)/\log x\)，积分项为 \(\int_2^x\theta(t)/(t\log^2t)\,dt\)。代入主项 \(t\) 给出 \(\operatorname{li}(x)\) 加一个常数，代入误差给出 \(O(\sqrt x\log x)\)。反过来，对 \(\pi\) 作分部求和得到 \(\theta\)，端点误差乘以 \(\log x\)，积分误差为 \(O(\sqrt x\log x)\)，再加回素数幂即可。

为证明单侧判据，取 \(Cx^a-(\psi(x)-x)\) 或 \(Cx^a+(\psi(x)-x)\)，使它最终非负。截掉有限的起始区间只改变积分变换的一个整函数项。由 [[landau-nonnegative-coefficients|非负函数的收敛界定理]]，有限的收敛横坐标必是变换的实奇点。上式右边在 \(s=1\) 的极点相消，而 \(\zeta\) 在实区间 \((0,1)\) 内无零点。交错级数给出后一条结论。对 \(0<s<1\)，\((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\)，右边逐对相加为正，左边的系数非零。因此变换在实轴上大于 \(a\) 处没有奇点，收敛横坐标至多为 \(a\)，从而半平面内的零点也被排除。

在截断公式中用 \(x^\Theta\) 代替 \(\sqrt x\)，可得一般的上界。若误差为 \(O(x^b)\)，同一个积分恒等式则会把变换延拓到 \(\operatorname{Re}s>b\)，与该半平面内存在零点矛盾。这里用的是单个极点的留数。直接在公式中挑出一个振幅最大的振荡项，无法排除与其他项抵消。

## 例子

在 \(x=16\) 处，素数 \(2,3,5,7,11,13\) 分别贡献 \(4\log2,2\log3,\log5,\log7,\log11,\log13\)。于是 \(\psi(16)=\log720720\approx13.488\)，误差约为 \(-2.512\)。仅由素数幂中的高次幂贡献的部分为 \(3\log2+\log3=\log24\approx3.178\)，所以 \(\theta(16)-16\approx-5.690\)。两个素数和在小范围内已经可以相差一个相当于误差本身的量。

![Chebyshev 函数的误差与条件上界](figures/chebyshev-psi.svg)

*图示把素数幂给出的误差与下一节的显式界放在同一尺度上。见[计算一栏](#/computations?at=psi-bound)。*

## 在本问题中的作用

素数误差界同时提供了黎曼猜想的推论和反向判据。反向判据的关键是零点在积分变换中留下极点，因此无需从振荡和中逐个分辨零点；证明中关于单侧判据的一段说明，只要一侧的界，再加上对实零点的处理，就已经够了。

这正是这本书讲的证明的出发点，它是那段单侧论证的变形（[[one-sided-criterion]]）。素数和换成只计入 \(\mathbb Q(\sqrt{-d})\) 中不分裂的素数（即惰性的素数与 \(d\)）、并限于模 \(q_0\) 余 \(1\) 的类的斜坡和，误差项换成素数余项 \(R_{q_0}\)；要证的界是 \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\)，对应于这里的 \(x^{1/2+\varepsilon}\)，只是余项多除了一个 \(x\)。实零点的问题也不靠 \(\zeta\) 在 \((0,1)\) 上没有零点来解决：\(L(s,\psi)\) 的实零点的留数符号本来就对，扭 \(L(s,\psi\chi_d)\) 的零点则在给定的点之后靠选取 \(d\) 避开（[[choice-of-d]]）。

## 出处

- Titchmarsh 1986；Ingham 1932：素数误差与零点位置。
- Davenport 2000：截断显式公式与分部求和。
- Landau 1905：非负函数的积分变换在收敛横坐标处的奇点。Montgomery–Vaughan 2007，§15.1：单侧判据的经典形式。
- Liu，*The Rhythm of Primes*，§5（定理 5.6–5.7，第 20–21 页）。
