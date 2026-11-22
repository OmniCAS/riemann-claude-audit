## 陈述

把 \(\zeta\) 的非平凡零点写成 \(\rho=\tfrac12+i\gamma_\rho\)（RH 等价于每个 \(\gamma_\rho\) 都是实数）。

**Guinand–Weil 显式公式。** 设 \(h\) 是偶函数，在带 \(|\operatorname{Im}r|\le\tfrac12+\delta\) 中全纯，并且 \(h(r)\ll(1+|r|)^{-1-\delta}\)；令 \(g(u)=\tfrac1{2\pi}\int_{\mathbb R}h(r)e^{-iru}\,dr\)，即 \(h(r)=\int g(u)e^{iru}\,du\)。则
\[
\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int_{\mathbb R}h(r)\,\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\,g(\log n),
\]
零点按重数计。右边依次是：\(\zeta\) 在 \(s=1\) 的极点与 \(s=0\)（经由函数方程）的贡献、阿基米德项（来自 \(\pi^{-s/2}\Gamma(s/2)\)，[[gamma-function]]）、素数项。若 \(g\) 光滑且支撑紧，\(h\) 自动满足条件，这是 Weil 采用的检验函数类。

**证明的想法。** 把 \(\sum_\rho h(\gamma_\rho)\) 写成 \(\tfrac{\xi'}{\xi}\) 乘以 \(h\bigl(-i(s-\tfrac12)\bigr)\) 沿矩形边界的积分，\(\xi\) 是完全 \(\zeta\) 函数（[[completed-zeta]]）；用函数方程把左边线换到右边线，在右边线上展开 \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\)（[[log-derivative-l]]）并逐项积分，每个 \(n\) 给出 \(g(\pm\log n)\)，\(\Gamma\) 因子给出阿基米德项。条件“\(h\) 在 \(|\operatorname{Im}r|\le\tfrac12+\delta\) 中全纯”保证 \(h(\pm\tfrac i2)\) 有定义，这两点对应 \(s=1\) 与 \(s=0\)。与 [[explicit-formula]] 的区别只在检验函数：那里是 \((x/n-1)_+\) 这样的具体权重，这里是一整类函数，两边的地位完全对称。

## 直观理解

公式是零点一侧与素数一侧之间的“Fourier 对偶”：零点的纵坐标 \(\gamma_\rho\) 用 \(h\) 测，素数幂的对数 \(\log n\) 用 \(g=\check h\) 测。\(g\) 的支撑越窄，素数项越少：支撑在 \((-\log2,\log2)\) 内时素数项全部消失，零点之和只由极点与 \(\Gamma\) 因子决定。这种对称的写法让“正性”成为自然的问题：若 \(h\) 在实轴上非负，RH 下左边每一项都非负，于是右边的素数与阿基米德组合必须非负。这就是 [[weil-positivity-criterion|Weil 正性判据]]。

**它的另一个用途是数零点。** 取 \(h(r)=\phi\bigl((r-t)/\delta\bigr)+\phi\bigl((r+t)/\delta\bigr)\)，\(\phi\) 是集中在 0 附近的偶函数，左边是高度 \(t\) 附近宽约 \(\delta\) 的窗口里零点的加权个数（由对称性 \(\gamma\mapsto-\gamma\) 计了两次）。右边的阿基米德项与 \(-g(0)\log\pi\) 合起来给出主项 \(\tfrac{\delta}{\pi}\log\tfrac t{2\pi}\int\phi\)，即高度 \(t\) 附近每单位长度约有 \(\tfrac1{2\pi}\log\tfrac t{2\pi}\) 个零点，与零点计数（[[zero-counting-riemann-von-mangoldt]]）一致；素数项给出涨落。零点间距的统计（对关联与 \(n\) 级关联）就是这样从这个公式出发，并靠限制 \(g\) 的支撑来控制素数项。

## 例子

**三角形检验函数。** 取 \(k=\mathbf 1_{[-a,a]}\) 与 \(g=k*\tilde k\)（\(\tilde k(u)=\overline{k(-u)}\)），即三角形 \(g(u)=(2a-|u|)_+\)；则 \(h(r)=\bigl(\tfrac{2\sin ar}{r}\bigr)^2\ge0\)（\(r\) 实）。各项可以手算或简单数值积分：
- \(h(\tfrac i2)=h(-\tfrac i2)=\bigl(2\sinh\tfrac a2\bigr)^2/\tfrac14=16\sinh^2\tfrac a2\)，两者之和 \(16(\cosh a-1)\)；
- \(g(0)\log\pi=2a\log\pi\)；
- 素数项只含 \(\log n<2a\) 的 \(n\)。

| \(a\) | \(h(\pm\tfrac i2)\) 之和 | \(g(0)\log\pi\) | 阿基米德项 | 素数项 | 右边 | 左边（600 个零点加尾项估计） |
|---|---|---|---|---|---|---|
| \(\tfrac12\log2\) | \(12\sqrt2-16\approx0.9706\) | \(\log2\log\pi\approx0.7935\) | \(\approx-0.0500\) | \(0\) | \(\approx0.1271\) | \(\approx0.1268\) |
| \(\log2\) | \(4\) | \(\approx1.5869\) | \(\approx-1.2720\) | \(\approx1.0444\) | \(\approx0.0966\) | \(\approx0.0964\) |

第二行的素数项是 \(2\bigl(\tfrac{\log2}{\sqrt2}\log2+\tfrac{\log3}{\sqrt3}(2\log2-\log3)\bigr)\)，来自 \(n=2,3\)（\(n=4\) 在支撑的边界上，\(g(\log4)=0\)）。两边在千分之一以内相符，差距来自零点和的尾项估计。第一行没有任何素数参与，等式仍然成立。

## 在本问题中的作用

- **最终的路线不用它。** 第一部的判据只用 \(G\) 的 Mellin 变换与它在零点处的留数（[[mellin-transform-chebyshev]]、[[windowed-landau-criterion]]）{{status:paper}}。
- **公告的时间线。** 第 5 条在“改用 \(G\)”的同时写道 Guinand–Weil 公式“有正确的符号”，并提到用一个“方差”型检验函数让式子看起来像迹公式（[[timeline-final-grh]]）。一个自然的读法是 \(g=k*\tilde k\) 这样使 \(h=|\hat k|^2\) 的检验函数，正如上面的例子；公告没有解释，本站未核实 {{status:unverified}}。第 4、6 条的 \(W(\cdot)\ge0\) 见[[weil-positivity-criterion]]与[[stepanov-determinant-idea]]。

## 常见误区

- **规范化各不相同。** 有的书用 \(\hat f(s)\) 在零点 \(\rho\) 处取值（乘性变量），有的用 \(h(\gamma_\rho)\)（加性变量），Fourier 变换的 \(2\pi\) 放的位置也不同；常数项 \(-g(0)\log\pi\) 与素数项的因子 2 随之改变。上面的形式经过了数值核对。
- **\(\gamma_\rho\) 不一定是实数。** 公式本身是无条件的；只有在 RH 下 \(\gamma_\rho\) 才都是实数，\(h(\gamma_\rho)\ge0\) 才有意义。
- **不是新的信息。** 它与经典显式公式等价，只是对称地允许一整类检验函数；关于零点的任何结论仍要另找正性或大小的来源。

## 出处

- Guinand 1948（A summation formula in the theory of prime numbers）；Weil 1952（Sur les “formules explicites” de la théorie des nombres premiers）。
- Iwaniec–Kowalski 2004（*Analytic Number Theory*）：显式公式的一般形式。
- Rudnick–Sarnak 1996（Zeros of principal L-functions and random matrix theory）：上面采用的规范化。
- 公告（alpoge-remark）第 3–4 页，时间线第 4、5、6 条。
