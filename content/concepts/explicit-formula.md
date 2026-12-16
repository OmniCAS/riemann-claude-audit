## 陈述

**2026 年 12 月补记。** 第 384 组还需要把零点产生的振荡转化成多个尺度同时可用的偏差。 [阅读数域专题](#/openai/proof)

**显式公式**（explicit formula）是把素数上的和精确地写成 \(\zeta\) 的零点上的和的恒等式。下面 \(\rho\) 遍历 \(\zeta\) 的非平凡零点，按重数计；\(\psi_0(x)=\tfrac12\bigl(\psi(x^+)+\psi(x^-)\bigr)\) 是在跳点处取左右极限平均值的 [[chebyshev-functions|Chebyshev 函数]]。

定理 1（Riemann–von Mangoldt）。对 \(x>1\)，
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr).
\]
零点和只条件收敛，必须按 \(|\operatorname{Im}\rho|<T\) 对称地截断再取极限。常数 \(\log2\pi\) 是 \(\zeta'(0)/\zeta(0)\)（[[log-derivative-l]]）；最后一项等于 \(\sum_{k\ge1}x^{-2k}/(2k)\)，也就是平凡零点 \(\rho=-2k\)（[[trivial-zeros]]）的项 \(-x^\rho/\rho\) 之和。所以定理 1 可以读成一句话：\(\psi_0(x)\) 等于 \(x\) 减去 \(\zeta\) 的全部零点上 \(x^\rho/\rho\) 的和，再减去 \(\zeta'(0)/\zeta(0)\)。

定理 2（截断形式）。对 \(x\ge2\) 与 \(T\ge2\)，
\[
\psi(x)=x-\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho+O\Bigl(\frac xT\log^2(xT)+\log x\Bigr),
\]
隐含常数是绝对的。

定理 3（平滑形式）。对 \(x\ge1\)，平滑 Chebyshev 函数 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\)（[[smoothed-prime-sums]]）满足
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
零点和绝对收敛。

对模 \(q>1\) 的本原特征 \(\chi\)，\(\psi(x,\chi)\)（[[twisted-chebyshev]]）有同样形状的公式，零点和遍历 \(L(s,\chi)\) 的非平凡零点。主项 \(x\) 不出现，因为 \(L(s,\chi)\) 在 \(s=1\) 没有极点；\(s=0\) 与平凡零点给出的项随 \(\chi\) 的奇偶性（[[character-parity]]）而变。对偶特征，\(s=0\) 是 \(L(s,\chi)\) 的零点，它与核 \(1/s\) 的极点合成二阶极点，多出一项 \(-\log x\)。同样的原因使 \(G_\chi\) 的公式中零点以外的部分是 \(O(\log x)\)，而不是常数加 \(O(x^{-2})\)。

## 证明

先证定理 3。斜坡和 \(S(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\) 是连续函数，它的 Mellin 变换 \(-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}\)（[[smoothed-prime-sums]]）在 \(\operatorname{Re}s=2\) 上是 \(O(|s|^{-2})\)，所以由 Mellin 反演（[[mellin-transform]]），对一切 \(x>0\)
\[
S(x)=\frac1{2\pi i}\int_{(2)}-\frac{\zeta'}{\zeta}(s)\frac{x^s}{s(s-1)}\,ds ,
\]
积分绝对收敛。把积分线移到 \(\operatorname{Re}s=-(2K+1)\)，\(K\) 是正整数（[[contour-shift-residues]]）。水平边取在一列高度 \(T_j\to\infty\) 上，每个 \(T_j\) 与所有零点的纵坐标至少相距 \(c_0/\log T_j\)（\(c_0>0\) 是常数）。由 [[hadamard-product]] 给出的部分分式与零点计数（[[zero-counting-riemann-von-mangoldt]]），在这些水平线段的 \(-1\le\sigma\le2\) 部分有 \(\zeta'/\zeta=O(\log^2T_j)\)；在 \(\sigma\le-1\) 处，离开平凡零点，函数方程（[[functional-equation-zeta]]）给出 \(\zeta'/\zeta(s)=O(\log(|s|+2))\)。核贡献因子 \(T_j^{-2}\)，所以水平线段上的积分趋于 0。在左边的竖线上 \(|x^s|=x^{-2K-1}\)，同样由函数方程，这一段积分是 \(O(x^{-2K-1}K^{-1}\log K)\)，对 \(x\ge1\) 在 \(K\to\infty\) 时趋于 0。于是 \(S(x)\) 等于全部留数之和：

1. 在 \(s=1\)，\(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\) 与 \(\frac{x^s}{s(s-1)}=x\bigl(\frac1{s-1}+\log x-1+O(s-1)\bigr)\) 相乘，二阶极点的留数是 \(x\log x-(1+\gamma)x\)；
2. 在 \(s=0\)，核 \(\frac1{s(s-1)}\) 的留数是 \(-1\)，得 \(\frac{\zeta'}{\zeta}(0)=\log2\pi\)；
3. 在 \(m\) 阶零点 \(\rho\)，得 \(-m\frac{x^\rho}{\rho(\rho-1)}=\frac{m\,x^\rho}{\rho(1-\rho)}\)；
4. 在平凡零点 \(-2k\)，得 \(-\frac{x^{-2k}}{2k(2k+1)}\)。

由于 \(|\rho(1-\rho)|\gg|\rho|^2\) 而 \(\sum_\rho|\rho|^{-2}<\infty\)，零点项的和绝对收敛，与矩形的取法无关。减去第一项就是定理 3。

定理 1 与定理 2 走同一条路，核换成 \(\frac1s\)。这时竖线积分不再绝对收敛，要用截断的 [[perron-formula]]：记 \(a=1+1/\log x\)，\(\psi(x)\) 与 \(\frac1{2\pi i}\int_{a-iT}^{a+iT}-\frac{\zeta'}{\zeta}(s)\frac{x^s}{s}\,ds\) 之差是 \(O\bigl(\frac xT\log^2(xT)+\log x\bigr)\)。移线时的留数与上面同理：在 \(s=1\) 得 \(x\)，在 \(s=0\) 得 \(-\log2\pi\)，在 \(\rho\) 得 \(-m\,x^\rho/\rho\)，在 \(-2k\) 得 \(x^{-2k}/(2k)\)；水平线段贡献 \(O\bigl(\frac xT\log^2T\bigr)\)。这给出定理 2。令 \(T\to\infty\) 得定理 1；在跳点处 Perron 积分收敛到左右极限的平均，所以左边是 \(\psi_0\)。

## 直观理解

显式公式是“素数一侧等于零点一侧”的精确等式。主项 \(x\) 来自 \(\zeta\) 在 \(s=1\) 的极点；每个零点 \(\rho=\beta+i\gamma_\rho\) 贡献一项 \(x^\beta e^{i\gamma_\rho\log x}/\rho\)，振幅是 \(x^\beta/|\rho|\)，作为 \(\log x\) 的函数以频率 \(\gamma_\rho\) 振荡。零点越靠右，误差越大；黎曼猜想说所有的振幅都是 \(\sqrt x/|\rho|\) 的量级。\(\psi\) 在素数幂处的跳跃由无穷多个这样的波叠加而成，所以零点和只能条件收敛，正如阶梯函数的 Fourier 级数。

平滑形式的好处在因子 \(\frac1{\rho(1-\rho)}\)：波的振幅按 \(\gamma_\rho^{-2}\) 衰减，和是连续函数。在黎曼猜想下 \(\rho(1-\rho)=|\rho|^2=\tfrac14+\gamma_\rho^2>0\)，而 \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\)（[[hadamard-product]]），所以
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}).
\]
更具体地，记 \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\)。一对共轭零点 \(\tfrac12\pm i\gamma_\rho\) 恰好贡献 \(2\sqrt x\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\)，没有相位，于是
\[
R(x)=\frac{G(x)-\log2\pi+T(x)}{\sqrt x}=\sum_{\gamma_\rho>0}\frac{2\cos(\gamma_\rho\log x)}{\tfrac14+\gamma_\rho^2}
\]
是 \(\log x\) 的一个几乎周期函数，频率就是零点的纵坐标。它在 \(x=1\) 处取到最大值 \(c=2+\gamma-\log4\pi\)。对任意有限个零点，由 Dirichlet 的联立逼近定理，总有任意大的 \(x\) 使这些余弦同时接近 1，所以 \(R(x)\) 无穷多次任意接近 \(c\)；但这个定理保证的 \(\log x\) 随要对齐的零点个数指数地增长。

## 例子

在 \(x=1\)，定理 3 是一个可以手算的恒等式。左边 \(G(1)=1+\gamma\)。右边用 \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\) 与 \(\sum_{k\ge1}\frac1{2k(2k+1)}=\sum_{k\ge1}\bigl(\frac1{2k}-\frac1{2k+1}\bigr)=1-\log2\)，得
\[
\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma ,
\]
因为 \(\log2\pi-\log4\pi+\log2=0\)。

在 \(x=10^6\)，第一个零点 \(\rho_1=\tfrac12+14.134725\,i\) 给出 \(\tfrac14+14.134725^2\approx200.04\)。它与共轭零点合起来贡献 \(2\sqrt x\cos(14.134725\log x)/200.04\)；\(\log10^6\approx13.8155\)，余弦约为 \(0.878\)，这一项约为 \(8.78\)。只用这一对零点，右边是 \(\log2\pi+8.78\approx10.61\)；用前 100 对零点得 \(11.045\)，前 1000 对得 \(11.036\)，而按定义直接累加得 \(G(10^6)\approx11.040\)。

定理 1 收敛得慢得多。取不在素数幂附近的 \(x=34.5\)（相邻的素数幂是 32 与 37），\(\psi(34.5)=\log\operatorname{lcm}(1,\dots,34)\approx32.604\)。定理 1 的右边只用前 10、100、1000 对零点（截断高度约为 50、237、1419），分别得 \(32.130\)、\(32.484\)、\(32.614\)：零点项只按 \(1/|\rho|\) 衰减。

![归一化的平滑 Chebyshev 函数与黎曼猜想下的界](figures/g-normalised.svg)

*图：\(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\) 在 \(10\le x\le10^7\) 上（对数横轴），虚线是黎曼猜想下的界 \(\pm(2+\gamma-\log4\pi)\)。在 \(2\le x\le10^7\) 上，最大值是 \(R(3100)\approx0.01867\)（界的 40%），最小值是 \(R(319439)\approx-0.02268\)（界的 49%）。计算见[计算一栏](#/computations?at=g-function-bound)。*

## 在本问题中的作用

显式公式是“零点控制素数”的精确形式。在定理 2 中取 \(T=\sqrt x\)：若黎曼猜想成立，则 \(\sum_{|\operatorname{Im}\rho|<T}|x^\rho/\rho|\ll\sqrt x\log^2T\)，于是 \(\psi(x)=x+O(\sqrt x\log^2x)\)；反过来，这样的误差界使 \(-\zeta'/\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上除 \(s=1\) 外没有极点。所以黎曼猜想等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]）。带显式常数的形式是 \(|\psi(x)-x|<\sqrt x\log^2x/(8\pi)\)（\(x\ge73.2\)，[[schoenfeld-bounds]]），它在 \(10^7\) 以内的数值检验见[计算一栏](#/computations?at=psi-bound)。无条件地，把[[zero-free-region-zeta]]代入定理 2 给出带误差项的 [[prime-number-theorem]]；对特征的公式给出 [[pnt-arithmetic-progressions]]，并把 [[grh-dirichlet]] 与 \(\psi(x,\chi)\) 的误差联系起来。下一节的 [[guinand-weil-explicit-formula]] 把检验函数推广到一整类。

证明路线中的 [[windowed-landau-criterion]] 不用显式公式，只用 \(G\) 的 Mellin 变换：它的极点在哪里，留数是什么（[[mellin-transform-chebyshev]]）。定理 3 说明了目标中指数 \(\tfrac12\) 的来历：在黎曼猜想下 \(G=O(\sqrt x)\)，在广义黎曼猜想下 \(G_\chi=O(\sqrt x)\)（[[chebyshev-normalisation-heuristic]]），所以窗口上的界 \(G_\Lambda(x)\le x^{1/2+\varepsilon}\) 与相应特征的广义黎曼猜想一样强（[[window-inequality]]）。选取辅助素数时（[宿主域与辅助素数](#/book/part-host)），\(\psi(u,\chi)\) 的截断显式公式是经典输入之一：若 \(L(s,\chi)\) 在方盒 \(\operatorname{Re}s>1-\delta\)、\(|\operatorname{Im}s|\le Q\) 内没有零点，截断高度 \(T\le Q\) 以下的每个零点项至多是 \(u^{1-\delta}/|\rho|\)，于是除去截断误差 \(\frac uT\log^2(qu)\)，\(\psi(u,\chi)\) 比 \(u\) 小一个幂次。在形式化中，\(\psi\) 与 \(\psi(x,\chi)\) 的截断显式公式是作为引自文献的陈述出现的（[形式化的文献](#/book/part-literature)）。

## 常见误区

两个公式的常数项符号相反：\(\psi\) 的公式里是 \(-\log2\pi\)，\(G\) 的公式里是 \(+\log2\pi\)，差别来自核 \(\frac1{s(s-1)}\) 在 \(s=0\) 的留数 \(-1\)。定理 1 中平凡零点的贡献 \(-\tfrac12\log(1-x^{-2})\) 是正的。定理 1 的零点和要成对地、对称地求和，重排可能改变它的值。最后，证明路线的组装中有一步带着“显式公式”的名字，它只是一行改写，不含显式公式的解析内容（[[fourier-dictionary]]）。

## 出处

- Riemann 1859（素数个数的显式公式）；von Mangoldt 1895（\(\psi\) 的显式公式的证明）。
- Davenport 2000：\(\psi\) 与 \(\psi(x,\chi)\) 的显式公式、截断形式及其证明。
- Ingham 1932；Montgomery–Vaughan 2007：平滑形式与 \(\sum_\rho1/(\rho(1-\rho))\) 的值。
- paper-adriazola-route §2.1，式 (2.3)–(2.5)；§2.6（\(G\) 的显式公式与 Figure 1）；§8.1 的 (C4)，Lemma 8.1。
- 数值：前 2000 个零点由 mpmath 计算，\(G\) 与 \(\psi\) 由筛法直接累加。
