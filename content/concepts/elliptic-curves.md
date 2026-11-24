## 内容

设 \(k\) 是域。\(k\) 上的**椭圆曲线**（elliptic curve）是亏格为 \(1\) 的光滑射影曲线 \(E\) 连同一个点 \(O\in E(k)\)。由 Riemann–Roch 定理（[[riemann-roch-curves]]），\(L(2O)\) 与 \(L(3O)\) 的维数分别是 \(2\) 与 \(3\)；取 \(x\in L(2O)\)、\(y\in L(3O)\) 的适当选择，\(E\) 同构于一条 Weierstrass 曲线。当 \(\operatorname{char}k\ne2,3\) 时可以写成
\[
y^2=4x^3-g_2x-g_3,\qquad \Delta=g_2^3-27g_3^2\neq0,
\]
\(O\) 是射影闭包中唯一的无穷远点。规定三点 \(P,Q,R\) 共线（计重数）当且仅当 \(P+Q+R=O\)，就得到 \(E(k)\) 上的交换群结构，\(O\) 是零元。**\(j\) 不变量** \(j(E)=1728\,g_2^3/\Delta\) 在 \(\bar k\) 上决定 \(E\) 的同构类。把 \(O\) 映到 \(O\) 的非常值态射称为**同源**（isogeny），它自动是群同态；同源连同零映射构成自同态环 \(\operatorname{End}(E)\)。在有限域 \(\mathbb F_q\) 上，Hasse 定理给出 \(|\#E(\mathbb F_q)-q-1|\le2\sqrt q\)（[[hasse-weil-bound]]）。

### 复数域上

设 \(\Lambda\subset\mathbb C\) 是格，\(G_{2k}(\Lambda)=\sum_{\omega\in\Lambda\setminus0}\omega^{-2k}\)（\(k\ge2\)）。Weierstrass 函数
\[
\wp(z)=\frac1{z^2}+\sum_{\omega\in\Lambda\setminus0}\Bigl(\frac1{(z-\omega)^2}-\frac1{\omega^2}\Bigr)
\]
是以 \(\Lambda\) 为周期的亚纯函数，只在格点处有二阶极点，并且满足
\[
\wp'(z)^2=4\wp(z)^3-g_2\wp(z)-g_3,\qquad g_2=60\,G_4(\Lambda),\quad g_3=140\,G_6(\Lambda).
\]

定理（单值化）。\(z\mapsto(\wp(z),\wp'(z))\) 给出复 Lie 群的同构 \(\mathbb C/\Lambda\cong E_\Lambda(\mathbb C)\)，其中 \(E_\Lambda\) 是以 \(g_2(\Lambda),g_3(\Lambda)\) 为系数的曲线。\(\mathbb C\) 上每条椭圆曲线都同构于某个 \(E_\Lambda\)，并且 \(E_\Lambda\cong E_{\Lambda'}\) 当且仅当 \(\Lambda'=\alpha\Lambda\)，\(\alpha\in\mathbb C^\times\)。

因此同构类与 \(\mathrm{SL}_2(\mathbb Z)\backslash\mathfrak H\) 一一对应（\(\Lambda\) 位似于 \(\mathbb Z+\mathbb Z\tau\)），\(j(\tau)\) 是上半平面 \(\mathfrak H\) 上的模函数（[[modular-forms]]）。同源 \(\mathbb C/\Lambda\to\mathbb C/\Lambda'\) 就是满足 \(\alpha\Lambda\subset\Lambda'\) 的乘法 \(z\mapsto\alpha z\)，所以 \(\operatorname{End}(E_\Lambda)=\{\alpha\in\mathbb C:\alpha\Lambda\subset\Lambda\}\)。它或者是 \(\mathbb Z\)，或者是某个虚二次域中的序；后一种情形称 \(E\) 有**复乘**（complex multiplication，[[complex-multiplication]]）。

### \(\sigma\) 函数与 theta 函数

Weierstrass \(\sigma\) 函数
\[
\sigma(z)=z\prod_{\omega\in\Lambda\setminus0}\Bigl(1-\frac z\omega\Bigr)\exp\Bigl(\frac z\omega+\frac{z^2}{2\omega^2}\Bigr)
\]
是整函数，在 \(\Lambda\) 的每一点有单零点，并且 \(\wp=-(\log\sigma)''\)。它不是周期函数：\(\sigma(z+\omega)=\pm e^{\eta(\omega)(z+\omega/2)}\sigma(z)\)，其中 \(\eta\colon\Lambda\to\mathbb C\) 是加法映射（拟周期）。设 \(A\) 是 \(\mathbb C/\Lambda\) 的面积，\(s_2=\lim_{s\to0^+}\sum_{\omega\ne0}\omega^{-2}|\omega|^{-2s}\)。**规范化的 \(\sigma\) 函数**
\[
\vartheta(z)=e^{-s_2z^2/2}\,\sigma(z)
\]
满足 \(\vartheta(z+\omega)=\pm\exp\bigl(\tfrac{\pi}{A}\,\bar\omega\,(z+\tfrac\omega2)\bigr)\vartheta(z)\)，于是 \(|\vartheta(z)|^2e^{-\pi|z|^2/A}\) 是 \(\Lambda\) 周期的。换句话说，\(\vartheta\) 是 \(\mathbb C/\Lambda\) 上以 \(O\) 为除子的线丛的一个全纯截面，写在原点附近的平凡化里，\(e^{-\pi|z|^2/A}\) 是这个线丛上的度量。这样的函数称为 theta 函数（[[theta-series]]）；它的增长是 Gauss 型的，\(|\vartheta(z)|\le Ce^{\pi|z|^2/(2A)}\)。

## 例子

取 \(E\colon y^2=4x^3-4x\)，它是 \(y^2=x^3-x\) 作替换 \(y\mapsto y/2\) 的结果。这里 \(g_2=4\)，\(g_3=0\)，\(\Delta=64\)，\(j=1728\)。

它的格是 \(\varpi\,\mathbb Z[i]\)，\(\varpi=\Gamma(\tfrac14)^2/(2\sqrt{2\pi})\approx2.622058\) 是双纽线常数。事实上乘以 \(i\) 保持 \(\mathbb Z[i]\)，而把 \(\omega^{-6}\) 变成 \(-\omega^{-6}\)，所以 \(G_6(\mathbb Z[i])=0\)；数值上 \(g_2(\mathbb Z[i])=60\,G_4(\mathbb Z[i])\approx189.0727\)，而 \(g_2\) 是 \(-4\) 次齐次的，\(g_2(\varpi\mathbb Z[i])=\varpi^{-4}\cdot189.0727=4\)。乘以 \(i\) 还给出自同构 \((x,y)\mapsto(-x,iy)\)，所以 \(\operatorname{End}(E)=\mathbb Z[i]\)：\(E\) 有复乘。

在奇素数 \(p\) 处约化，数 \(y^2=x^3-x\) 在 \(\mathbb F_p\) 上的点（含无穷远点）。\(p\equiv3\pmod4\) 时 \(\#E(\mathbb F_p)=p+1\)：\(p=3,7,11,19,23\) 给出 \(4,8,12,20,24\)。\(p\equiv1\pmod4\) 时写 \(p=a^2+b^2\)（\(a\) 奇），则 \(a_p=p+1-\#E(\mathbb F_p)=\pm2a\)：\(p=5,13,17,29\) 给出 \(\#E=8,8,16,40\)，\(a_p=-2,6,2,-10\)，都满足 \(|a_p|\le2\sqrt p\)。所以 \(a_p=0\) 恰好发生在 \(\mathbb Q(i)\) 中惰性的素数处。这是 Deuring 定理的一个特例：有复乘的曲线在复乘域中惰性的（好约化）素数处约化为超奇异曲线。

由于 \(\mathbb Z[i]\) 在乘以 \(i\) 下不变，\(s_2=0\)，\(\vartheta=\sigma\)，并且 \(\sigma(iz)=i\sigma(z)\)，所以 \(\sigma\) 的 Taylor 展开只含 \(z^{4m+1}\)。用 Weierstrass 关于 \(\sigma\) 系数的递推精确计算，这条曲线的 \(\sigma^{(n)}(0)\) 都是整数，\(n=1,5,9,13,17,21\) 时依次为 \(1,-2,-36,552,5136,5146848\)。

## 在本问题中的作用

这条路线中一次 theta 提升的核，是复乘椭圆曲线的某个幂上的一个 theta 函数在原点的展开。从以 \(\mathbb Q(\sqrt{-d})\) 的整数环为复乘的曲线 \(\mathcal C\) 出发，取它的规范化 \(\sigma\) 函数 \(\vartheta\)，对矩阵变量的各个分量作张量积，再对格的陪集取平均，并用有限 Heisenberg 群作扭（[[column-chain]]、[[iterated-theta-lifts]]）。矩阵元的可除性在 \(p\) 进一侧证明：在 \(\mathbb Q(\sqrt{-d})\) 中惰性的素数 \(p\) 处，\(\mathcal C\) 的约化是超奇异的，形式群的高为 \(2\)，复共轭在 \(p\) 进上变成 \(\mathbb Q_{p^2}\) 的 Frobenius（[[formal-groups-height]]、[[theta-kernel-integrality-inert]]）；上面 \(y^2=x^3-x\) 在 \(p\equiv3\pmod4\) 处的 \(a_p=0\) 是这一现象最简单的例子。大小一侧用到 \(\vartheta\) 的 Gauss 型增长与 \(\mathcal C\) 的周期，周期的平均对数由 Chowla–Selberg 公式给出（[[chowla-selberg-formula]]、[[cm-mean-period]]）。

单个 \(\sigma\) 函数的导数并不带来所需的可除性。对上面的曲线，\(\sigma^{(101)}(0)\) 中 \(3\) 的指数是 \(13\)，\(\sigma^{(241)}(0)\) 中是 \(28\)，而 \(a\) 阶导数对应的信用 \(ap/(p^2-1)=3a/8\) 在 \(a=101,241\) 时分别是 \(37.9\) 与 \(90.4\)（[[inert-prime-credit]]）。可除性来自提升核在形式群参数下的特殊形状，而不只是 Gauss 型的大小（[[invariant-derivation-cm-idea]]、[[valuation-estimate-inert]]）。

## 出处

- Silverman 2009（Weierstrass 方程、群律、Hasse 定理、\(\mathbb C/\Lambda\) 与 \(\wp\) 函数）；Silverman 1994（复乘）；Lang 1987（\(\sigma\) 函数与拟周期）；Deuring 1941（复乘曲线在惰性素数处超奇异）。
- Bannai–Kobayashi 2010（规范化的 theta 函数 \(e^{-s_2z^2/2}\sigma(z)\) 及其拟周期性）。
- paper-adriazola-route §4.5（核由规范化的 \(\sigma\) 函数与高为 \(2\) 的形式群构造，\(|\vartheta|^2e^{-\pi|z|^2/A}\) 的周期性）；paper-rubinstein-zeta Part II §6.5（双纽线曲线的 \(\sigma\) 导数是整数，只在 \(n\equiv1\pmod4\) 时非零，以及它们在 \(3\) 处的指数）。
- 数值：\(\sigma\) 的系数由 Weierstrass 递推精确计算；\(g_2(\mathbb Z[i])\) 由 \(E_4(i)\) 的 \(q\) 展开计算；\(\#E(\mathbb F_p)\) 逐点计数。
