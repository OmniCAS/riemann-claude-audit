## 陈述

记 \(\Theta=\sup\{\operatorname{Re}\rho:\zeta(\rho)=0,\ 0<\operatorname{Re}\rho<1\}\)，对特征 \(\chi\) 类似地记 \(\Theta_\chi\)。

命题。设 \(\chi\) 是本原非主特征，\(0<\theta<1\)。

(a) 对 \(x\ge1\) 有绝对收敛的展开
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},\qquad
\widehat G_\chi(x)=\sum_{\rho_\chi}\frac{x^{\rho_\chi}}{\rho_\chi(1-\rho_\chi)}+E_\chi(x),
\]
其中 \(\rho\)、\(\rho_\chi\) 分别遍历 \(\zeta\) 与 \(L(s,\chi)\) 的非平凡零点（按重数计），\(E_\chi\) 来自 \(s=0\) 与平凡零点：\(\chi\) 为奇时 \(E_\chi(x)=\frac{L'}{L}(0,\chi)-\sum_{k\ge1}\frac{x^{1-2k}}{(2k-1)2k}\) 有界，\(\chi\) 为偶时 \(E_\chi(x)=O(\log x)\)。于是 \(G(x)=O(x^{\Theta})\)，\(G_\chi(x)=O(x^{\Theta_\chi}+\log x)\)。

(b) 若 \(G(x)=O(x^\theta)\)，则 \(\zeta\) 在 \(\operatorname{Re}s>\theta\) 中没有零点；若 \(G_\chi(x)=O(x^\theta)\)，则 \(L(s,\chi)\) 在 \(\operatorname{Re}s>\theta\) 中没有零点。

(c) 因此 RH 等价于：对每个 \(\varepsilon>0\) 有 \(G(x)=O_\varepsilon(x^{1/2+\varepsilon})\)；\(L(s,\chi)\) 的广义黎曼猜想等价于：对每个 \(\varepsilon>0\) 有 \(G_\chi(x)=O_\varepsilon(x^{1/2+\varepsilon})\)。在 RH 下更精确地有
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}),\qquad 2+\gamma-\log4\pi\approx0.04619 .
\]

## 证明

(a) 对 \(\zeta\) 这是平滑形式的[[explicit-formula]]（那里的定理 3）：对 \(G\) 的 Mellin 变换 \(F\)（[[mellin-transform-chebyshev]]）作反演，把积分线左移，依次收取零点、\(s=0\) 与平凡零点处的留数。对 \(\chi\) 同样处理 \(\widehat G_\chi=S_\chi+\frac{L'}{L}(1,\chi)x\)，其中 \(S_\chi(x)=\frac1{2\pi i}\int_{(2)}-\frac{L'}{L}(s,\chi)\frac{x^s}{s(s-1)}\,ds\) 绝对收敛：\(s=1\) 处的留数 \(-\frac{L'}{L}(1,\chi)x\) 与线性项抵消；\(\chi\) 为奇时 \(L(0,\chi)\neq0\)，\(s=0\) 处的留数是 \(\frac{L'}{L}(0,\chi)\)，平凡零点 \(1-2k\) 处的留数是 \(-x^{1-2k}/((2k-1)2k)\)；\(\chi\) 为偶时 \(s=0\) 是 \(L\) 的零点，与核的极点合成二阶极点，留数含 \(\log x\)（[[character-parity]]）。零点和绝对收敛，因为 \(|\rho(1-\rho)|\gg|\rho|^2\) 而 \(\sum_\rho|\rho|^{-2}<\infty\)，于是 \(\bigl|\sum_\rho x^\rho/(\rho(1-\rho))\bigr|\le x^\Theta\sum_\rho|\rho(1-\rho)|^{-1}\)。

(b) 若 \(|G(x)|\le Cx^\theta\)，则 \(\int_1^\infty G(x)x^{-s-1}\,dx\) 在 \(\operatorname{Re}s>\theta\) 上绝对收敛，定义一个全纯函数（[[mellin-transform]]）；它在 \(\operatorname{Re}s>1\) 上等于 \(F\)，由恒等定理 \(F\) 延拓为 \(\operatorname{Re}s>\theta\) 上的全纯函数。可是 \(\zeta\) 的 \(m\) 阶零点 \(\rho\)（\(\operatorname{Re}\rho>\theta\)）是 \(F\) 的极点，留数 \(m/(\rho(1-\rho))\neq0\)，矛盾。对 \(G_\chi\)，变换是 \(\tfrac12(F_\chi+F_{\bar\chi})\)，在 \(\rho\) 处的留数是 \((m_\chi(\rho)+m_{\bar\chi}(\rho))/(2\rho(1-\rho))\)；两个阶数都非负，所以只要 \(m_\chi(\rho)>0\) 留数就不为零。

(c) 由 (a) 与 (b)。精确的界：在 RH 下 \(\rho(1-\rho)=|\rho|^2\)，所以零点和的绝对值至多 \(\sqrt x\sum_\rho|\rho|^{-2}\)，而 \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\)（[[hadamard-product]]）；平凡零点的和至多 \(x^{-2}/(6(1-x^{-2}))\)。

## 直观理解

把一对共轭零点 \(\rho=\beta\pm i\gamma_0\) 的两项合起来，得到 \(2\operatorname{Re}\bigl(x^\rho/(\rho(1-\rho))\bigr)\)：大小为 \(x^\beta\)、作为 \(\log x\) 的函数以频率 \(\gamma_0\) 振荡的实函数，正负都取。一个实零点 \(\beta\in(\tfrac12,1)\) 则贡献单一符号的项 \(x^\beta/(\beta(1-\beta))>0\)。所以单是一个上界就应当能排除偏离临界线的零点：实零点直接把 \(G\) 往上推，复零点通过振荡在某些 \(x\) 处往上推。这只是动机；[[windowed-landau-criterion]] 的证明不看单个零点的振荡，而看 Mellin 变换的极点，并且要求实极点处的留数为正。对 \(\zeta\) 本身，\((0,1)\) 中没有实零点；对 \(G\) 与 \(G_\chi\) 的正组合，实零点处的留数自动为正。

## 例子

\(G(10^6)\approx11.040\)，\(G(2\cdot10^6)\approx-12.268\)，而 \(\log2\pi\approx1.838\)，RH 给出的界是 \(0.04619\sqrt x\)，在 \(10^6\) 处约 \(46.2\)。记 \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\)，它是平凡零点的贡献取反号；归一化的量 \(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\) 正好是零点和除以 \(\sqrt x\)。在整个范围 \(2\le x\le10^7\) 上，\(R\) 的最大值是 \(R(3100)\approx0.01867\)，最小值是 \(R(319439)\approx-0.02268\)，都不到界的一半。

在 \(x=1\)，(a) 的两个公式都可以手算核对。对 \(\zeta\)：\(G(1)=1+\gamma\)，右边是 \(\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma\)。对 \(\chi_{-4}\)（奇特征）：\(\widehat G_{\chi_{-4}}(1)=\frac{L'}{L}(1,\chi_{-4})\approx0.245610\)，\(\frac{L'}{L}(0,\chi_{-4})\approx0.783189\)，\(\sum_{k\ge1}\frac1{(2k-1)2k}=\log2\)，所以
\[
\sum_{\rho_\chi}\frac1{\rho_\chi(1-\rho_\chi)}=0.245610-0.783189+\log2\approx0.155568 .
\]
用 \(L(s,\chi_{-4})\) 的高度 \(120\) 以下的 \(64\) 个零点（第一个是 \(\tfrac12+6.020949\,i\)）直接求和得 \(0.14144\)，加上按零点密度估计的尾部 \(0.01415\)，得 \(0.15559\)，相符。因此在 \(\chi_{-4}\) 的广义黎曼猜想下，\(|G_{\chi_{-4}}(x)-\frac{L'}{L}(0,\chi_{-4})|\le0.1556\sqrt x+O(x^{-1})\)。实际值 \(G_{\chi_{-4}}(10^6)-0.7832\approx-19.63\) 与 \(G_{\chi_{-4}}(2\cdot10^6)-0.7832\approx52.97\)，分别是界的 \(13\%\) 与 \(24\%\)。常数比 \(\zeta\) 的大，因为 \(L(s,\chi_{-4})\) 的第一个零点更低。

![归一化的平滑 Chebyshev 函数与黎曼猜想下的界](figures/g-normalised.svg)

*图：\(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\)，\(T(x)=\sum_{k\ge1}x^{-2k}/(2k(2k+1))\)，在 \(10\le x\le10^7\) 上（对数横轴），虚线是 RH 下的界 \(\pm(2+\gamma-\log4\pi)\)。计算见[计算一栏](#/computations?at=g-function-bound)。*

## 在本问题中的作用

[证明路线](#/book/part-statement)中指数 \(\tfrac12\) 的来历就在这里：\(G\) 与 \(G_\chi\) 的增长阶就是零点实部的上确界，所以 \(x^{1/2+\varepsilon}\) 量级的上界与 RH、GRH 同样强。路线要证明的是这种上界的单侧、只在窗口上成立的形式（[[window-inequality]]），并由 [[windowed-landau-criterion]] 推出半平面上没有零点；它比 (b) 难的地方只在于只有上界、只在一列窗口上。反过来，由 (a)，相应特征的 GRH 推出窗口不等式，而且是对一切大 \(x\)；与带窗口的判据合起来，窗口不等式与这些特征的 GRH 等价（[[window-inequality-strength]]）。

## 出处

- Ingham 1932；Montgomery–Vaughan 2007：平滑形式的显式公式与 \(\sum_\rho1/(\rho(1-\rho))\) 的值；Davenport 2000：\(L(s,\chi)\) 的平凡零点与 \(s=0\) 处的项。
- paper-adriazola-route §2.6 与 Figure 1（\((G(x)-\log2\pi)/\sqrt x\) 的数值图）。
- paper-rubinstein-zeta §I.1（显式公式作为动机，\(G\) 的数值核对）。
- paper-jaswal-zenodo §3.1（\(G_\chi\) 的余项是 \(O(\log x)\)）。
- 数值：\(G\) 由不超过 \(10^7\) 的素数幂累加；\(L(s,\chi_{-4})\) 的零点与 \(\frac{L'}{L}(0,\chi_{-4})\) 由 mpmath 计算。
