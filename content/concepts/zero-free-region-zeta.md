## 陈述

存在绝对常数 \(c>0\)，使 [[riemann-zeta-function|黎曼 zeta 函数]] 在区域
\[
|t|\ge3,\qquad
\sigma\ge1-\frac{c}{(\log |t|)^{2/3}(\log\log |t|)^{1/3}},
\qquad s=\sigma+it
\]
内没有零点。较早的结果把分母换成 \(\log |t|\)，也能排除右端的一片区域。两条结果都是无条件的。\(\operatorname{Re}s=1\) 上其余高度的非零性也已知，其中 \(s=1\) 是极点。这里所说的宽度是在某个固定高度上，从直线 \(\operatorname{Re}s=1\) 向左量出的距离。

## 证明

经典区域的起点是三角多项式 \(3+4\cos v+\cos(2v)=2(1+\cos v)^2\ge0\)。由 [[euler-product|素数乘积]] 的对数导数展开，对 \(\sigma>1\) 有
\[
0\le-\operatorname{Re}\left(
 3\frac{\zeta'}{\zeta}(\sigma)
 +4\frac{\zeta'}{\zeta}(\sigma+it)
 +\frac{\zeta'}{\zeta}(\sigma+2it)\right).
\]
事实上，每个素数幂的系数都是非负的，括号里取 \(v=t\log n\) 后便得到上面的多项式。

设 \(\beta+it\) 是零点，\(|t|\ge3\)。用 [[completed-zeta|完备函数]] 的乘积展开对数导数，在 \(\sigma+it\) 处保留所选零点对应的项 \(-1/(\sigma-\beta)\)。其余零点对负对数导数实部的贡献非正，可以舍去。在 \(\sigma+2it\) 处可舍去所有零点项。极点 \(s=1\) 的贡献加上伽马因子估计，给出
\[
\frac4{\sigma-\beta}\le\frac3{\sigma-1}+C\log |t|,
\qquad 1<\sigma\le2.
\]
取 \(\sigma-1=d/\log|t|\)，其中 \(d>0\) 足够小。若 \(1-\beta\le(\sigma-1)/10\)，左边减去第一项至少为 \(7/(11(\sigma-1))\)，与上式矛盾。对任意固定 \(t\ne0\)，若 \(\beta=1\)，也可在相应的对数导数不等式中令 \(\sigma\downarrow1\) 得到矛盾。

较宽的区域用到临界带内更精细的增长估计。对短指数和的估计给出 \(|\zeta(\sigma+it)|\ll |t|^{C(1-\sigma)^{3/2}}(\log|t|)^{2/3}\)，其中 \(1/2\le\sigma\le1\)，\(|t|\ge3\)。取局部展开的半径约为 \(r=(\log\log |t|/\log |t|)^{2/3}\)，则在这一步只需处理 \(O(\log\log |t|)\) 的对数增长。局部对数导数估计把余项控制在 \((\log\log |t|)/r\) 的量级，再用三角多项式给出的不等式排除右端的零点。这个量级就是较宽区域的分母。

要从无零点区域得到素数误差的估计，可先把显式公式截到 \(T\)。若高度不超过 \(T\) 的所有零点都有 \(\operatorname{Re}\rho\le1-\eta(T)\)，那么截断和的绝对值至多为 \(O(x^{1-\eta(T)}\log^2 T)\)。对有界高度的零点，可用边界上的非零性与紧性来补齐这个假设。截断误差则随 \(T\) 增大而减小。在较宽的区域里，令 \(\log T\) 与 \((\log x)^{3/5}(\log\log x)^{-1/5}\) 同阶，就使 \(\eta(T)\log x\) 与 \(\log T\) 同阶。这解释了相应无条件误差界中出现的指数尺度。

## 例子

在三角多项式里取 \(v=\pi\)，得 \(3-4+1=0\)。此处中间项能够为负，仍由另外两项补偿。这使负对数导数中所选零点的系数为 \(4\)，大于实轴极点的系数 \(3\)。若这两个系数相等，令 \(\sigma\) 从右趋于 \(1\) 时就不能用同样的比较排除 \(\beta=1\)。

在高度 \(t=10^{12}\)，两个分母分别约为 \(27.63\) 与 \(13.63\)。若只比较对数因子，所得宽度之比约为 \(2.03\)。实际区域还各有自己的常数，所以这项计算只比较两个公式的高度依赖。两种宽度都随高度趋于零。这里可以在一个有界的高度区间上用其中最小的宽度，得到一条竖直的无零点带。若让区间的高度无界增长，这个最小宽度就会降到零。

## 在本问题中的作用

把[[explicit-formula|显式公式]]中的零点和截断到有限高度时，无零点区域给出出现的零点的实部上界；素数定理的误差项就是这样得到的。主线用的是这里的方法，而不是关于\(\zeta\)的结论：同一个三角不等式用于固定模数的 Dirichlet 特征\(\chi\)，即用于\(L(\sigma,\mathbf 1)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\)，对充分大的\(l\)给出一个粗糙的区域：在\(\operatorname{Re}s\ge1-l^{-25}\)、\(|s|\le e^l\)中\(L(s,\chi)\)（去掉极点后）没有零点，并且对数导数至多\(2l^{25}\)（[[zero-free-region-dirichlet]]）。由它得到第二个截断\(x_1\)处素数余项的素数定理（[[one-sided-bound]]，定理 4）。这样的区域远不能排除固定半平面\(\operatorname{Re}s>\beta\)中的零点；那是[[one-sided-criterion]]用另一种办法做到的。

## 出处

- de la Vallée Poussin 1899；Davenport 2000：经典无零点区域与三角多项式论证。
- Korobov 1958 与 Vinogradov 1958：更宽的无零点区域。
- Ford 2002，《Zero-free regions for the Riemann zeta function》：由带内增长得到无零点区域的定量证明。
- Lean，commit `72fead10`：`Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean` 中的 `New.eventually_norm_logDeriv_entireL_le`（用三角不等式得到的粗糙区域）；它用于 `New/Reduction/Zeros/PrimeNumberTheorem.lean` 的 `New.eventually_abs_primeRemainder_le`。
