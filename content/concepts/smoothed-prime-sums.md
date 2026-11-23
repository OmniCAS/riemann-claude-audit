## 内容

截断和 \(\psi(x)=\sum_{n\le x}\Lambda(n)\) 给每个 \(n\le x\) 权重 1，在 \(n=x\) 处突然降到 0。把这个突变换成光滑的权重，得到的和更容易用复分析处理。设 \(k\) 是 \([1,\infty)\) 上的函数（在 \((0,1)\) 上补为 0），称
\[
H_k(x)=\sum_{n\ge1}\Lambda(n)\,k\Bigl(\frac xn\Bigr)
\]
为以 \(k\) 为权的**光滑素数和**（smoothed sum over primes），称 \(K(s)=\int_1^\infty k(u)u^{-s-1}\,du\) 为它的**核**（kernel）。代换 \(x=nu\) 给出 \(\int_1^\infty k(x/n)x^{-s-1}\,dx=n^{-s}K(s)\)，再由 [[log-derivative-l]] 的命题 1，在两边都收敛的半平面上
\[
\int_1^\infty H_k(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,K(s).
\]
用 Mellin 反演（[[mellin-transform]]）写出 \(H_k(x)=\frac1{2\pi i}\int_{(c)}-\frac{\zeta'}{\zeta}(s)K(s)x^s\,ds\)，再把积分线左移，\(m\) 阶零点 \(\rho\) 留下的项是 \(-m\,K(\rho)x^\rho\)。常用的四种权重如下，\(\beta\in(0,1)\) 表示一个假想的实零点。

| 权重 \(k(u)\) | \(H_k(x)\) | 核 \(K(s)\) | 零点 \(\rho\) 的项 | 实零点 \(\beta\) 的项的符号 |
|---|---|---|---|---|
| \(1\)（截断） | \(\psi(x)\) | \(\dfrac1s\) | \(-\dfrac{x^\rho}{\rho}\) | 负 |
| \(\log u\)（Cesàro） | \(\displaystyle\int_1^x\psi(t)\frac{dt}t\) | \(\dfrac1{s^2}\) | \(-\dfrac{x^\rho}{\rho^2}\) | 负 |
| \(1-u^{-1}\)（Riesz） | \(\displaystyle\frac1x\int_1^x\psi(t)\,dt\) | \(\dfrac1{s(s+1)}\) | \(-\dfrac{x^\rho}{\rho(\rho+1)}\) | 负 |
| \(u-1\)（斜坡） | \(\displaystyle x\int_1^x\psi(t)\frac{dt}{t^2}\) | \(\dfrac1{s(s-1)}\) | \(\dfrac{x^\rho}{\rho(1-\rho)}\) | 正 |

核都是一行的计算，例如斜坡权 \(\int_1^\infty(u-1)u^{-s-1}\,du=\frac1{s-1}-\frac1s=\frac1{s(s-1)}\)（\(\operatorname{Re}s>1\)）。第二列由[[partial-summation]]得到，斜坡一行就是那里的实例 2。

四种权重在三个方面不同。第一是零点和的收敛。由零点计数（[[zero-counting-riemann-von-mangoldt]]），高度 \(T\) 以下约有 \(\frac T{2\pi}\log\frac T{2\pi}\) 个零点，所以 \(\sum_\rho1/|\rho|\) 发散而 \(\sum_\rho1/|\rho|^2\) 收敛：截断和的零点和只条件收敛，要按 \(|\operatorname{Im}\rho|<T\) 对称截断再取极限；后三种的核在竖线上衰减如 \(|s|^{-2}\)，零点和绝对收敛。第二是正则性：\(\psi\) 在素数幂处跳 \(\log p\)，后三种和都连续。斜坡和在相邻整数之间光滑，导数是 \(\sum_{n\le x}\Lambda(n)/n\)，由 [[mertens-estimates]] 等于 \(\log x+O(1)\)。第三是主项：核在 \(s=1\) 的行为决定 \(-\frac{\zeta'}{\zeta}(s)K(s)x^s\) 在 \(s=1\) 的留数。对斜坡权，核的极点与 \(\zeta'/\zeta\) 的极点合成二阶极点，留数是 \(x\log x-(1+\gamma)x\)；从斜坡和减去它，就得到平滑 Chebyshev 函数
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x .
\]
它连续，在整数之间满足 \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\)，于是有常数 \(B,K\) 使 \(|G(x)|\le Bx\) 与 \(|G(x)-G(y)|\le K|x-y|\) 对 \(x,y\ge1\) 成立。

## 直观理解

在 \(x\) 一侧平滑，等于在 \(s\) 一侧让核衰减得更快。截断用的是衰减最慢的核 \(1/s\)，代价是零点和只条件收敛、函数有跳跃；积分一次换来 \(|s|^{-2}\) 的衰减，零点和绝对收敛，函数 Lipschitz 连续。斜坡权与 Riesz 权同样光滑，区别只在核的第二个极点放在 \(s=1\) 还是 \(s=-1\)。放在 \(s=1\)，零点项就带上因子 \(\frac1{1-\rho}\)，实零点 \(\beta\in(0,1)\) 的项 \(x^\beta/\bigl(\beta(1-\beta)\bigr)\) 变为正。对 \(\zeta\) 这无关紧要，它在 \((0,1)\) 上没有实零点；对实特征的 \(L\) 函数以及它们的正组合，这正是单侧判据需要的：一个实零点会把斜坡和往上推，所以一个上界就能排除它，而在另外三种权重下需要的是下界。

为什么只积分一次？再积分一次，核衰减得更快，函数更光滑，但离 \(\psi\) 越远，从加权和的界回到逐点信息就越间接。一阶光滑已经给出判据要的三样东西：零点和绝对收敛、\(|G(x)|\le Bx\)、Lipschitz 界。Lipschitz 常数是 \(O(1)\)，所以 \(G\) 在相距不超过 \(\sqrt x\) 的两点上取值相差 \(O(\sqrt x)\)，逐点的上界 \(G(x)\le Cx^{1/2+\varepsilon}\) 因此可以换成 \(x\) 附近采样点上的加权平均的上界。另一种写法是在 \([x/2,x]\) 上取间距约 \(\sqrt x\) 的等距采样点，共约 \(\sqrt x\) 个：它们的平均与 \(G\) 的一个积分平均只差 \(O(\sqrt x)\)，而这个积分平均的 Mellin 变换与 \(G\) 的有相同的极点，留数只乘上一个在实轴上为正的因子（[[sampled-window-criterion]]）。

## 例子

\(x=10\) 时，素数幂 \(2,3,4,5,7,8,9\) 的斜坡权重 \(10/n-1\) 分别是 \(4,\tfrac73,\tfrac32,1,\tfrac37,\tfrac14,\tfrac19\)，所以
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=\frac{23}4\log2+\frac{22}9\log3+\log5+\frac37\log7\approx9.1145 ,
\]
\(G(10)=9.1145-10\log10+10(1+\gamma)\approx1.8608\)。对比截断和，\(\psi(10)-10\approx-2.168\)；而 \(G(10)\) 与它的显式公式中的常数项 \(\log2\pi\approx1.8379\) 只差 \(0.023\)。

在大的 \(x\) 处比较两种归一化的误差（筛出素数幂直接累加）：

| \(x\) | \((\psi(x)-x)/\sqrt x\) | \((G(x)-\log2\pi)/\sqrt x\) |
|---|---|---|
| \(10^2\) | \(-0.595\) | \(-0.0116\) |
| \(10^4\) | \(0.134\) | \(-0.0009\) |
| \(10^6\) | \(-0.413\) | \(0.0092\) |

在黎曼猜想下，第三列的绝对值不超过 \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\approx0.0462\)，再加上平凡零点贡献的 \(O(x^{-5/2})\)（[[explicit-formula]]）。第二列没有这样的常数界，因为 \(\sum_\rho|\rho|^{-1}\) 发散；事实上 \((\psi(x)-x)/\sqrt x\) 无界（[[chebyshev-functions]]）。\(G\) 的归一化误差在 \(x\le10^7\) 上的计算见[计算一栏](#/computations?at=g-function-bound)。

## 在本问题中的作用

在素数分布的理论中，平滑是推导显式公式与误差项的标准手段：它让零点和绝对收敛，把跳跃的问题与零点的问题分开。平滑不改变问题的强度。黎曼猜想等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]），也等价于 \(G(x)=O(x^{1/2+\varepsilon})\)：一个方向由 \(G\) 的显式公式，另一个方向是因为这个界使 \(G\) 的 Mellin 变换在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上绝对收敛，于是 \(-\zeta'/\zeta\) 在那里除 \(s=1\) 外没有极点。

证明路线选的是斜坡权。[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]] \(G\) 与 \(G_\chi\) 的 Mellin 变换是 \(-L'/L\) 除以 \(s(s-1)\) 再加上抵消 \(s=1\) 处极点的项，在零点处有显式的留数（[[mellin-transform-chebyshev]]）。[[windowed-landau-criterion]] 要求 \(|H(x)|\le Bx\) 与实极点处留数为正，斜坡权同时给出这两条（[[positive-residue-real-zeros]]）；此后的工作都是为了证明加权组合 \(G_\Lambda\)（[[weighted-g-lambda]]）在窗口上的上界（[[window-inequality]]）。这条路线怎样选定了这个权重，见[[lambda-smoothing-idea]]。

## 常见误区

\((x/n-1)_+\) 与 \((1-n/x)_+\) 不是同一个权重：两者差一个因子 \(x/n\)，核分别是 \(\frac1{s(s-1)}\) 与 \(\frac1{s(s+1)}\)，实零点的项符号相反。减去的主项也不是随意的：\(x\log x-(1+\gamma)x\) 恰好是 \(s=1\) 处的留数；对非主特征 \(\chi\)，线性项 \(\frac{L'}{L}(1,\chi)x\) 起同样的作用，抵消核在 \(s=1\) 的极点。最后，减去主项之后 \(G(x)\) 是一个误差项，不是计数：\(G(1)=1+\gamma\)，\(G(10)\approx1.86\)，在黎曼猜想下它在 \(\log2\pi\) 附近以 \(\sqrt x\) 的量级振荡，单个值要和 \(\sqrt x\) 比较才有意义。

## 出处

- Ingham 1932；Montgomery–Vaughan 2007：Cesàro 与 Riesz 平均、平滑的显式公式。
- paper-adriazola-route §2.1，式 (2.1)–(2.7)（\(G\)、\(G_\chi\)、核的计算、Mellin 变换与两个界）；§2.5，Proposition 2.8（约 \(\sqrt x\) 个采样点）；§2.6（数值图）。
- alpoge-remark 第 3–4 页，时间线第 5 条（同一个函数 \(G\)）。
- 表中数值由筛法直接累加得到。
