## 陈述

固定模数的渐近式用到直线上的非零性。要对一批不同模数作估计，还须知道可以把积分路径从这条直线向左移动多远。存在绝对且可有效求出的常数 \(c>0\)，使得对每个模 \(q\ge3\) 的本原特征 \(\chi\)，区域
\[
\sigma\ge 1-\frac{c}{\log(q(|t|+2))},\qquad s=\sigma+it,
\]
中没有 \(L(s,\chi)\) 的零点。当 \(\chi\) 是实特征时，区域内可以有一个实单零点。该零点小于 \(1\)。常数可缩小，使区域包含于 \(\sigma>\tfrac12\)。对于非本原特征，可先使用导子替代模数。补上的有限个 Euler 因子在 \(\sigma>0\) 不为零。模 \(1\) 的情形由[[zero-free-region-zeta|泽塔函数的无零区域]]给出。

## 证明

经典证明从三项非负式出发。若 \(|z|=1\)，则
\[
3+4\operatorname{Re}z+\operatorname{Re}(z^2)
=2(1+\operatorname{Re}z)^2\ge0 .
\]
对每个 \(n\) 取 \(z=\chi(n)n^{-it}\)，乘以 \(\Lambda(n)n^{-\sigma}\) 再求和。若 \(\chi(n)=0\)，左边仍为正。对 \(\sigma>1\) 便得到
\[
0\le -3\frac{\zeta'}{\zeta}(\sigma)
-4\operatorname{Re}\frac{L'}{L}(\sigma+it,\chi)
-\operatorname{Re}\frac{L'}{L}(\sigma+2it,\chi^2).
\]
对数导数的零点展开中，在待排除的零点 \(\beta+it\) 处，第二项贡献 \(-4/(\sigma-\beta)\)。其余零点对上界的贡献非正，伽马因子、导子和局部因子给出 \(O(\log(q(|t|+2)))\)。第一项的极点贡献 \(3/(\sigma-1)\)。当 \(\chi^2\) 非主时，第三项没有极点。取 \(\sigma-1\) 为对数倒数的一个充分小的正倍数，再把 \(1-\beta\) 限制在比 \(\sigma-1\) 更小的尺度，负项的绝对值便超过正项之和。

当 \(\chi^2\) 为主时，还需计入第三项的极点。若 \(|t|\) 大于上述尺度的常数倍，极点贡献由 \(\operatorname{Re}(1/(\sigma-1+2it))\) 控制，仍能得到矛盾。在低处则在实轴上用 \(\zeta(s)L(s,\chi)\) 的负对数导数。它的系数非负，且只有一个极点。若靠近 \(1\) 的低处有两个零点，按重数计，它们的负贡献会压过这个极点。非实零点成共轭对，所以剩余的可能性只能是一个实单零点。这是窄区域内保留例外项的原因。

若只需要高度 \(|t|\le T\)，可把弯曲的区域缩成一条宽度为 \(c/\log(q(T+2))\) 的竖带。显式公式中高度不超过 \(T\) 的非例外零点遂有
\[
|x^\rho|\le x\exp\!\left(-\frac{c\log x}{\log(q(T+2))}\right).
\]
增加截断高度会减小来自积分截断的误差，却使这个指数衰减变弱。经典的素数定理误差项正来自这两个方向的比较。如果导子固定，取 \(\log T\) 约为 \(\sqrt{\log x}\)，两个指数就是同一尺度。

## 例子

取模 \(5\) 的四阶特征，使 \(\chi(2)=i\)。平方特征在 \(2\) 上取值 \(-1\)，所以第三项没有主特征极点。三项系数在第一项能够贡献的整数上可直接核对。例如取 \(t=0\)，在 \(n=2,4,16\) 处，\(z\) 依次为 \(i,-1,1\)，非负式分别等于 \(2,0,8\)。区域的尺度也可计算。在 \(t=0\) 处，宽度为 \(c/\log10\approx0.4343c\)。在 \(t=18\) 处为 \(c/\log100\approx0.2171c\)。高度升高后宽度减半，说明这一界随高度收缩。

比较多个特征时，可以分别用各自的导子计算宽度。提升到更大模数并不会使本原函数的零点向右移动。

## 在本问题中的作用

这个区域无条件地用一条随高度与导子变窄的带逼近零点集合的右边界，给出算术级数中素数定理的误差项；可能的实零点则受[[exceptional-zero-landau-page|跨模数的唯一性]]约束。代码用的是一个粗糙得多的区域，同一个三角不等式直接给出它：对模 \(N\) 的特征 \(\chi\) 与充分大的 \(l\)（\(N\le e^l\)），\(L(s,\chi)\)（去掉极点后）在 \(\operatorname{Re}s\ge1-l^{-25}\)、\(|s|\le e^l\) 中没有零点，对数导数在那里至多 \(2l^{25}\)；对实特征，\(1\) 附近的点由 \(L(1,\chi)\ne0\) 与连续性处理，所以 \(l\) 要多大取决于 \(\chi\)。这对固定的模数够用（[[one-sided-bound]] 的定理 4），对[[existence-of-data]]定理 3 中的模数 \(M_0^k\) 也够用，因为它们的实特征都来自同一个模数 \(M_0^2\)；代码用 Newman 的围道方法证明这条定理。本书对同一定理的证明则经由 [[siegel-walfisz|Siegel–Walfisz 定理]]，它用上面的经典区域与 [[siegel-theorem|Siegel 定理]]。

## 出处

Davenport 2000。Montgomery–Vaughan 2007。Iwaniec–Kowalski 2004。Lean，commit `72fead10`：`Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean` 中的 `New.norm_logDeriv_entireL_le` 与 `New.eventually_norm_logDeriv_entireL_le`，用到 `Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean` 的增长界 `New.norm_regularL_le_sq`；`Lib/Analytic/Primes.lean` 中的 `New.eventually_norm_logDeriv_entireL_le_near_one`（对模数 \(M_0^k\) 一致的形式）。
