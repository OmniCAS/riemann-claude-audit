## 陈述

设 [[dirichlet-series|Dirichlet 级数]] \(F(s)=\sum_{n\ge1}a_n n^{-s}\) 在 \(\operatorname{Re}s=c>0\) 上绝对收敛。对 \(x>0\)，用 \(\sum_{n\le x}'\) 表示在 \(x\) 为整数时只计末项的一半。Perron 公式给出
\[
\sum_{n\le x}'a_n=\lim_{T\to\infty}\frac{1}{2\pi i}
 \int_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds .
\]
这里上下截点同时趋向无穷。若 \(T>0\)，用截断积分代替极限，误差的绝对值至多为
\[
C\sum_{n\ne x}|a_n|\Bigl(\frac{x}{n}\Bigr)^c
\min\!\left(1,\frac{1}{T|\log(x/n)|}\right)
 +\frac{c}{\pi T}|a_x|,
\]
其中 \(C\) 是绝对常数，末项只在 \(x\) 为正整数时出现。离 \(x\) 很近的整数所对应的对数很小，正是截断积分中较难控制的项。

若 \(c>1\)，还可以用斜坡权重得到绝对收敛的积分
\[
\sum_{n\le x}a_n(x/n-1)
=\frac{1}{2\pi i}\int_{c-i\infty}^{c+i\infty}
 F(s)\frac{x^s}{s(s-1)}\,ds .
\]
斜坡在端点连续，权重为零，因而无需半权约定。

## 证明

把 \(F\) 展开后，每一项对应的积分核由 \(y=x/n\) 决定。写 \(v=\log y\)。在实轴上，函数 \(e^{-cv}\mathbf 1_{[0,\infty)}(v)\) 的 Fourier 变换是 \(1/(c+it)\)。对称截断的 Fourier 反演在连续点给出函数值，在跳点给出左右极限的平均值。乘回 \(y^c\)，就得到核 \(y^s/s\) 的竖线积分在 \(y<1\)、\(y=1\)、\(y>1\) 时分别等于 \(0\)、\(1/2\)、\(1\)。

为得到截断误差，若 \(T|v|\ge1\)，就在两段尾积分上对 \(e^{itv}\) 分部积分。边界项至多为 \(1/(T|v|)\)，而微分 \(1/(c+it)\) 所产生的积分也具有这一数量级。若 \(0<T|v|<1\)，则先把截断积分除以 \(y^c\)，再用 \(|e^{itv}-1|\le |tv|\) 与 \(v=0\) 时的积分比较，差的绝对值至多为 \(T|v|/\pi\)。在 \(v=0\) 时，积分正是 \(\pi^{-1}\arctan(T/c)\)，与 \(1/2\) 相差至多 \(c/(\pi T)\)。这些估计给出一个对所有 \(y\) 都适用的截断界。级数在积分线上绝对收敛，故可逐项积分。令 \(T\) 趋向无穷时，误差和由可求和的 \(|a_n|(x/n)^c\) 控制。

更具体地说，若 \(x/2\le n\le2x\)，则 \(|\log(x/n)|\) 介于 \(|x-n|/(2x)\) 与 \(2|x-n|/x\) 之间。这是对数函数的中值定理。因此，离端点约 \(x/T\) 以内的项，在上述误差和中一般只能按系数本身的大小估计。即使 \(T\) 已经很大，只要 \(x\) 更贴近某个整数，这一项仍可能显著。

对于 \(n<x/2\) 或 \(n>2x\)，则有 \(|\log(x/n)|\ge\log 2\)。这些项合起来至多贡献 \(Cx^c\sum_n|a_n|n^{-c}/(T\log 2)\)。因此，远处的项可直接利用绝对收敛统一控制，端点附近则要看整数的位置和系数的大小。

斜坡公式则从[[mellin-transform|斜坡权重的 Mellin 变换]]直接反演得到。单个斜坡延拓为零后，在端点仍然连续。其核沿竖线按 \(O(|t|^{-2})\) 衰减，因此可以在整条线上交换积分与求和。

## 例子

取 \(F=-\zeta'/\zeta\)，它的系数是 \(\Lambda(n)\)。在 \(x=4\) 时，阶跃公式中的积分极限是
\[
\Lambda(2)+\Lambda(3)+\tfrac12\Lambda(4)
=\tfrac32\log 2+\log 3\approx 2.1383 .
\]
右连续的[[chebyshev-functions|Chebyshev 函数]]在这里取 \(\psi(4)=2\log 2+\log 3\approx2.4849\)。若 \(3<x<4\)，两种计数都只有 \(2\) 与 \(3\) 的贡献，等于 \(\log 6\)。在同一个整数 \(x=4\) 使用斜坡公式，得到 \(\log 2+\tfrac13\log 3\approx1.0594\)。这一次 \(4\) 处的权重为零，较早的素数幂则按各自的斜坡权重计入。

若取 \(x=4\)、\(c=2\) 并仍使用上述 \(F\)，则在截断误差中，端点项单独贡献至多 \(2\log 2/(\pi T)\)。例如 \(T=100\) 时，这一项小于 \(0.0045\)。该估计只针对末项，较早和较晚的素数幂仍由误差和中的其余项控制。

## 在本问题中的作用

主线不用 Perron 公式。它只用正向的变换（[[mellin-transform]]）；从变换回到素数余项的那一步，即余项的素数定理（[[one-sided-bound]]，定理 4），用一个 Tauber 型定理读出变换的一个 Taylor 系数，而不沿竖线作反演积分。本页是推导 [[explicit-formula]] 的背景：Perron 公式把 \(\psi(x)\) 写成竖线积分，[[contour-shift-residues]] 再从中取出主项与零点项。

## 出处

- Titchmarsh 1986，*The Theory of the Riemann Zeta-Function*：截断公式。Montgomery–Vaughan 2007，*Multiplicative Number Theory I*：Dirichlet 级数的反演及误差。
- Lean，commit `72fead10`：`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean` 的文件头说明，那里的 Tauber 型定理用一个 Taylor 系数代替 Montgomery–Vaughan §6.2 中的围道积分。
