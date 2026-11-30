## 陈述

定理（不带窗口的判据）。设 \(\Lambda\) 是[[level|层级]]，\(0<\theta<1\)。若有 \(x_0\) 使 \(G_\Lambda(x)\le x^\theta\) 对一切 \(x\ge x_0\) 成立，则 \(\Lambda\) 中的每个特征 \(\xi\) 都满足：\(L(s,\xi)\neq0\) 对一切 \(\operatorname{Re}s>\theta\)（对平凡特征要求 \(s\neq1\)）。

这是[[windowed-landau-criterion]]的特例：集合 \(\{x:G_\Lambda(x)\le x^\theta\}\) 含有 \([x_0,\infty)\)，所以有任意指数的[[windows-of-exponent|窗口]]。它在路线中没有用处，因为路线的上界只在窗口上成立。下面的经典证明说明了为什么窗口情形需要另一种论证。

## 证明

引理 1（整函数的 Landau 引理）。设 \(P\) 是整函数，在 \(\operatorname{Re}s\ge1\) 上不为零；\(a,b\in\mathbb C\) 满足 \(P'(1)=(a+b)P(1)\)；\(H\colon[1,\infty)\to[0,\infty)\) 可测，\(\int_1^\infty H(x)x^{-\sigma-1}\,dx<\infty\)（\(\sigma>1\)）；\(0<\theta<1\)，\(C\) 是常数；并且对 \(\operatorname{Re}s>1\)
\[
\int_1^\infty H(x)x^{-s-1}\,dx=\Phi(s):=\frac{\frac{P'}P(s)-(a+bs)}{s(s-1)}+\frac C{s-\theta}.
\]
则 \(P\) 在 \(\operatorname{Re}s>\theta\) 上不为零。

证明。\(\Phi\) 在 \(s=1\) 全纯，因为分子在那里为零；在 \(\operatorname{Re}s>\theta\) 中，\(\Phi\) 的极点只在 \(P\) 的零点处，\(m\) 阶零点 \(\rho\) 处的留数是 \(m/(\rho(\rho-1))\neq0\)。由 [[landau-nonnegative-coefficients]]，因为 \(H\ge0\)：若 \(\Phi\) 在实半直线 \((\alpha,\infty)\) 的一个邻域上全纯，则积分在 \(\operatorname{Re}s>\alpha\) 上收敛并等于 \(\Phi\)。先证 \(P\) 在 \((\theta,1)\) 中没有实零点。否则设 \(\beta\) 是其中最大的一个（零点孤立，\([\beta,1]\) 中只有有限个）。\(\Phi\) 在 \((\beta,\infty)\) 的邻域上全纯，所以对实数 \(\sigma>\beta\)，\(\Phi(\sigma)=\int_1^\infty H(x)x^{-\sigma-1}\,dx\ge0\)。可是 \(\beta(\beta-1)<0\)，\(\Phi\) 在 \(\beta\) 的留数为负，\(\sigma\downarrow\beta\) 时 \(\Phi(\sigma)\to-\infty\)，矛盾。于是 \(\Phi\) 在 \((\theta,\infty)\) 的邻域上全纯，积分在 \(\operatorname{Re}s>\theta\) 上收敛，\(\Phi\) 在那里全纯，\(P\) 在那里没有零点。

引理 2（在取逆下封闭的多重集）。设 \(S\) 是非平凡本原特征的有限多重集，\(\xi\) 与 \(\bar\xi\) 在其中出现的次数相同；\(R\ge1\) 是整数；对 \(x\ge x_0\)，\(RG(x)+\sum_{\xi\in S}G_\xi(x)\le C_0x^\theta\)。则 \(\zeta\) 与每个 \(L(s,\xi)\)（\(\xi\in S\)）在 \(\operatorname{Re}s>\theta\) 上不为零（\(\zeta\) 要求 \(s\neq1\)）。

证明。令 \(P(s)=\bigl((s-1)\zeta(s)\bigr)^R\prod_{\xi\in S}L(s,\xi)\)，它是整函数，在 \(\operatorname{Re}s\ge1\) 上不为零。因为 \(S\) 在取逆下封闭，\(\sum_{\xi\in S}G_\xi=\sum_{\xi\in S}\widehat G_\xi\)（虚部成对抵消）。由 [[mellin-transform-chebyshev]] 直接计算，\(RG+\sum_{\xi\in S}\widehat G_\xi\) 的 Mellin 变换是 \(-\bigl(\frac{P'}P(s)-(a+bs)\bigr)/(s(s-1))\)，其中 \(a=-R\)，\(b=R(1+\gamma)+\sum_{\xi\in S}\frac{L'}L(1,\xi)\)，且 \(\frac{P'}P(1)=R\gamma+\sum_\xi\frac{L'}L(1,\xi)=a+b\)。各个 \(G_\xi\) 在 \([1,x_0]\) 上有界，所以可以增大 \(C_0\) 使 \(H(x)=C_0x^\theta-RG(x)-\sum_\xi G_\xi(x)\) 在整个 \([1,\infty)\) 上非负；它的变换是 \(\Phi\)（取 \(C=C_0\)）。由引理 1 得结论。

定理的证明。把 \(G_\Lambda\le x^\theta\) 乘以 \(3o+1\)：\((3o+1)G_\Lambda=(3o+1)G+\sum_{\xi\in K\setminus\{1\}}k(\xi)G_\xi\)，其中普通特征 \(k(\xi)=1\)，特殊特征 \(k(\xi)=3o+1\)。让每个 \(\xi\) 在多重集中出现 \(k(\xi)\) 次；\(K\) 在取逆下封闭，特殊特征是实的，所以这个多重集在取逆下封闭。用引理 2（\(R=3o+1\)，\(C_0=3o+1\)）即得。

这一论证在窗口上失效，因为 Landau 定理要求 \(H\ge0\) 在整条尾部 \([x_0,\infty)\) 上成立：证明中是对整条半直线上的积分用单调收敛。只在窗口上有界时，\(H\) 在窗口之间可以取负值，积分的收敛横坐标不再受控。

## 例子

取模 \(5\) 的四阶特征 \(\psi\) 的循环层级：\(K=\{1,\psi,\psi^2,\psi^3\}\)，\(o=4\)，没有特殊特征。乘以 \(13\) 得 \(13G_\Lambda=13G+G_\psi+G_{\psi^2}+G_{\psi^3}\)，即 \(R=13\)，\(S=\{\psi,\psi^2,\psi^3\}\)；\(\psi^3=\bar\psi\)，\(\psi^2\) 是实的，\(S\) 在取逆下封闭。引理中的整函数是 \(P(s)=((s-1)\zeta(s))^{13}L(s,\psi)L(s,\psi^2)L(s,\bar\psi)\)。若层级中有一个特殊的奇实特征，例如 \(K=\{1,\chi_{-4}\}\)、\(\chi_{-4}\) 特殊、\(o=2\)，则 \(7G_\Lambda=7G+7G_{\chi_{-4}}\)，多重集是 \(\chi_{-4}\) 重复 \(7\) 次。

## 在本问题中的作用

不带窗口的判据不在主路径上。经典的单侧判据在[证明路线](#/book/part-statement)之前就为人熟知；路线需要的是[[windowed-landau-criterion]]，因为它的上界只在窗口上成立。不带窗口的判据由带窗口的判据直接推出，所以它独立的证明对路线没有贡献；它的意义在于对照：它的证明用的是积分的单调性，而窗口情形改用单个高阶 Taylor 系数（[[windowed-landau-pole-data]]）。

## 出处

- Landau 1905；Montgomery–Vaughan 2007：非负函数的 Mellin 积分在收敛横坐标的实点处有奇点。
- paper-rubinstein-zeta §I.1（一切大 \(x\) 上的单侧判据，用 Landau 定理证明）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Landau.lean`（`landau_entire`、`landau_family`、`zero_free_of_Chebyshev_growth`）；`ExplicitFormulaErrorOfHostConditions.lean`（`Level.ChebyshevGrowthImpliesZeroFree`）；归档用这一经典论证另外证明了它，唯一的引用在 `TopWin.lean`（`level_of_tiedAll`、`zeroFreeOn_of_tiedAll`，要求数据族在一切大尺度上存在的变体），这一变体没有被使用；最终组装用的是同一文件中的 `zeroFreeOn_of_tiedWin_cyc`。
