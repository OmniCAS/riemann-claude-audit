## 陈述

上一节的显式公式各用一个固定的权重。把权重换成一整类检验函数，并把零点一侧与素数一侧对称地写出来，就得到 Guinand–Weil 形式的显式公式。把 \(\zeta\) 的非平凡零点写成 \(\rho=\tfrac12+i\gamma_\rho\)；一般来说 \(\gamma_\rho\) 是复数，黎曼猜想等价于它们都是实数。

定理（Guinand–Weil 显式公式）。设 \(h\) 是偶函数，对某个 \(\delta>0\) 在带 \(|\operatorname{Im}r|\le\tfrac12+\delta\) 中全纯，并在带中满足 \(h(r)\ll(1+|r|)^{-1-\delta}\)。令 \(g(u)=\frac1{2\pi}\int_{\mathbb R}h(r)e^{-iru}\,dr\)，于是 \(h(r)=\int_{\mathbb R}g(u)e^{iru}\,du\)，\(g\) 也是偶函数。则
\[
\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int_{\mathbb R}h(r)\,\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\,g(\log n),
\]
零点按重数计，左边绝对收敛。右边依次是 \(\zeta\) 在 \(s=1\) 的极点与经函数方程对称过来的 \(s=0\) 的贡献、来自 \(\Gamma\) 因子 \(\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]）的阿基米德项，以及素数项。若 \(g\) 光滑、为偶函数且支撑紧，则 \(h\) 是整函数，并在每条水平带内迅速衰减，自动满足条件；这是最常用的一类检验函数。

## 证明

记 \(H(s)=h\bigl(-i(s-\tfrac12)\bigr)\)，于是 \(H(\tfrac12+ir)=h(r)\)，而 \(h\) 为偶函数意味着 \(H(1-s)=H(s)\)。设 \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) 是 [[completed-zeta]]，它是整函数，零点恰是非平凡零点，并且 \(\xi(1-s)=\xi(s)\)。取 \(0<\eta<\delta\)，沿竖边 \(\operatorname{Re}s=-\eta\)、\(\operatorname{Re}s=1+\eta\) 与避开零点的水平边 \(\operatorname{Im}s=\pm T_j\) 积分 \(\frac1{2\pi i}\frac{\xi'}{\xi}(s)H(s)\)。在水平边上 \(\xi'/\xi=O(\log^2T_j)\)，而 \(H\) 按 \(T_j^{-1-\delta}\) 衰减，所以水平边的积分趋于 0。由留数定理，再在左边的积分中代换 \(s\mapsto1-s\)，用 \(\frac{\xi'}{\xi}(1-s)=-\frac{\xi'}{\xi}(s)\) 与 \(H(1-s)=H(s)\)，得
\[
\sum_\rho h(\gamma_\rho)=\frac2{2\pi i}\int_{(1+\eta)}\frac{\xi'}{\xi}(s)H(s)\,ds,\qquad \frac{\xi'}{\xi}(s)=\frac1s+\frac1{s-1}-\frac12\log\pi+\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2\Bigr)+\frac{\zeta'}{\zeta}(s).
\]
四部分分别计算。在 \(\operatorname{Re}s=1+\eta\) 上把 \(\frac{\zeta'}{\zeta}\) 展开成 \(-\sum\Lambda(n)n^{-s}\)（[[log-derivative-l]]）并逐项积分；每一项 \(n^{-s}H(s)\) 在带中全纯，积分线可以移到 \(\operatorname{Re}s=\tfrac12\)，得 \(\frac1{2\pi}\int h(r)n^{-1/2-ir}\,dr=n^{-1/2}g(\log n)\)，合起来是素数项。其余三部分都把积分线移到 \(\operatorname{Re}s=\tfrac12\)。\(\Gamma\) 因子与 \(-\tfrac12\log\pi\) 在直线 \(\operatorname{Re}s=\tfrac12\) 上给出阿基米德项与 \(-g(0)\log\pi\)，因为 \(\frac1{2\pi}\int h=g(0)\)。移动 \(\frac1s+\frac1{s-1}\) 那一项时越过极点 \(s=1\)，得 \(2H(1)=2h(-\tfrac i2)=h(\tfrac i2)+h(-\tfrac i2)\)；剩下的直线积分中 \(\frac1{1/2+ir}+\frac1{-1/2+ir}\) 是 \(r\) 的奇函数，与偶函数 \(h\) 相乘后积分为 0。

## 直观理解

公式是零点一侧与素数一侧之间的 Fourier 对偶：零点的纵坐标 \(\gamma_\rho\) 用 \(h\) 来量，素数幂的对数 \(\log n\) 用 \(g\) 来量。\(g\) 的支撑越窄，进入公式的素数越少；支撑在 \((-\log2,\log2)\) 内时素数项全部消失，零点上的加权和只由极点项与 \(\Gamma\) 因子决定。对称的写法也让正性成为自然的问题：若 \(k\) 是实值的光滑紧支撑函数，\(g=k*\tilde k\)（\(\tilde k(u)=k(-u)\)）是偶函数，而 \(h=|\hat k|^2\) 在实轴上非负。黎曼猜想下左边每一项都非负，于是右边对所有这样的 \(g\) 非负；反过来这种正性也推出黎曼猜想，这就是 [[weil-positivity-criterion]]。

上一节的平滑形式也是这个公式的一个实例，只是落在函数类的边上。由那里的定理 3 与零点关于 \(\gamma\mapsto-\gamma\) 的对称性，
\[
G(x)-\log2\pi+T(x)=\sqrt x\sum_\rho h_x(\gamma_\rho),\qquad h_x(r)=\frac{\cos(r\log x)}{\tfrac14+r^2},
\]
其中 \(T(x)\) 是平凡零点的贡献。\(h_x\) 是偶函数，却在 \(r=\pm\tfrac i2\) 有极点，所以不在上面的函数类里。这两个极点对应 \(s=1\) 与 \(s=0\)，正是 \(G\) 的定义中减去的主项 \(x\log x-(1+\gamma)x\) 与常数 \(\log2\pi\) 的来源。

公式还用来研究零点的分布。取 \(h(r)=\phi\bigl((r-t)/\Delta\bigr)+\phi\bigl((r+t)/\Delta\bigr)\)，\(\phi\) 是集中在 0 附近、Fourier 变换支撑紧的偶函数，左边就是高度 \(t\) 附近宽约 \(\Delta\) 的窗口里零点的加权个数（由对称性计了两次）。右边的阿基米德项与 \(-g(0)\log\pi\) 合起来约为 \(\frac\Delta\pi\log\frac t{2\pi}\int\phi\)，即高度 \(t\) 附近每单位长度约有 \(\frac1{2\pi}\log\frac t{2\pi}\) 个零点，与 [[zero-counting-riemann-von-mangoldt]] 一致；素数项给出涨落。零点间距的统计（[[pair-correlation-random-matrices]]）就从这里出发，靠限制 \(g\) 的支撑来控制素数项。

## 例子

取 \(k=\mathbf 1_{[-a,a]}\)，则 \(g=k*\tilde k\) 是三角形 \(g(u)=(2a-|u|)_+\)，\(h(r)=\bigl(\frac{2\sin ar}{r}\bigr)^2\)。\(h\) 是整函数，在每条水平带内是 \(O(|r|^{-2})\)，满足定理的条件，并且在实轴上非负。各项都可以算出来：\(h(\pm\tfrac i2)=\bigl(4\sinh\tfrac a2\bigr)^2\)，两者之和是 \(32\sinh^2\tfrac a2=16(\cosh a-1)\)；\(-g(0)\log\pi=-2a\log\pi\)；素数项只含 \(\log n<2a\) 的 \(n\)；阿基米德项用数值积分。下表列出各项带符号的贡献，左边用前 2000 个零点的和加上尾项的估计 \(\frac2\pi\bigl(\log\frac T{2\pi}+1\bigr)/T\)（\(T\approx2515\)）。

| \(a\) | \(h(\tfrac i2)+h(-\tfrac i2)\) | \(-g(0)\log\pi\) | 阿基米德项 | 素数项 | 右边 | 左边 |
|---|---|---|---|---|---|---|
| \(\tfrac12\log2\) | \(12\sqrt2-16\approx0.9706\) | \(-0.7935\) | \(-0.0500\) | \(0\) | \(0.1271\) | \(0.1270\) |
| \(\log2\) | \(4\) | \(-1.5869\) | \(-1.2720\) | \(-1.0444\) | \(0.0966\) | \(0.0965\) |

第二行的素数项是 \(-2\bigl(\frac{\log2}{\sqrt2}\log2+\frac{\log3}{\sqrt3}\log\frac43\bigr)\)，来自 \(n=2,3\)；\(n=4\) 落在支撑的边界上，\(g(\log4)=0\)。两边相差约 \(10^{-4}\)，来自尾项估计的粗糙。第一行没有任何素数参与，等式照样成立。

## 在本问题中的作用

在黎曼猜想的理论里，Guinand–Weil 公式是讨论正性与零点统计的标准形式：Weil 正性判据把黎曼猜想写成一个二次型的正性，零点的对关联与随机矩阵的比较也从它出发。它也是与有限域情形类比的桥梁。对有限域上的曲线，同样形状的公式就是 Lefschetz 迹公式 \(\#C(\mathbb F_{q^n})=q^n+1-\sum_i\alpha_i^n\)（[[grothendieck-lefschetz-trace]]），相应的正性在那里是代数曲面上相交理论的一个定理，曲线上的黎曼猜想就是这样证明的（[[function-field-analogy]]）。

证明路线不用这个公式的一般形式。它只用一个检验函数，即 \(G\) 的斜坡权，而且只用 \(G\) 的 Mellin 变换的极点位置与留数（[[windowed-landau-criterion]]）；正性进入的地方是实零点处的留数为正，而不是 \(h\ge0\)。这条路线怎样从 Guinand–Weil 的写法转到斜坡权，见[[lambda-smoothing-idea]]。

## 常见误区

规范化各不相同：有的写法在零点 \(\rho\) 处取一个 Mellin 型变换的值（乘性变量），有的像这里取 \(h(\gamma_\rho)\)（加性变量），Fourier 变换中 \(2\pi\) 的位置也不同，常数项 \(-g(0)\log\pi\) 与素数项的因子 2 随之改变；例子中的数值可以用来核对这里的常数。定理要求 \(h\)（等价地 \(g\)）是偶函数；对一般的 \(h\)，因为零点集关于 \(\gamma\mapsto-\gamma\) 对称，先把 \(h\) 换成它的偶部 \(\tfrac12\bigl(h(r)+h(-r)\bigr)\) 再用公式。公式本身是无条件的，\(\gamma_\rho\) 不必是实数；只有在黎曼猜想下 \(h(\gamma_\rho)\ge0\) 才有意义。最后，它与经典的显式公式等价，只是允许一整类检验函数；关于零点的任何结论，仍要另找正性或大小的来源。

## 出处

- Guinand 1948（A summation formula in the theory of prime numbers）；Weil 1952（Sur les « formules explicites » de la théorie des nombres premiers）。
- Weil 1948：有限域上曲线的黎曼猜想。
- Iwaniec–Kowalski 2004：显式公式的一般形式。
- Rudnick–Sarnak 1996：这里采用的规范化。
- alpoge-remark 第 3–4 页，时间线第 4–6 条（与这条证明路线的联系）。
- 数值：零点用 mpmath 计算，阿基米德项用数值积分。
