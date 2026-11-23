## 定义

对 \(\operatorname{Re}s>1\)，**黎曼 zeta 函数**（Riemann zeta function）是绝对收敛的 [[dirichlet-series]]
\[
\zeta(s)=\sum_{n\ge1}n^{-s}\qquad(\operatorname{Re}s>1).
\]
它在这个半平面上全纯。这一章的出发点是下面的定理：\(\zeta\) 延拓为 \(\mathbb C\) 上的亚纯函数，它在 \(\mathbb C\setminus\{1\}\) 上全纯，在 \(s=1\) 有单极点，留数为 1。

由 [[analytic-continuation]] 的唯一性，这样的延拓只有一个。在 \(\operatorname{Re}s\le1\)、\(s\neq1\) 处写 \(\zeta(s)\)，指的都是这个延拓的值；在 \(s=1\) 处 \(\zeta\) 没有值。

### 到 \(\operatorname{Re}s>0\) 的延拓

设 \(\operatorname{Re}s>1\)。由于 \(\lfloor x\rfloor\) 在 \(x=n\) 处跳跃 1，分部求和给出
\[
\zeta(s)=s\int_1^\infty\lfloor x\rfloor\,x^{-s-1}\,dx=\frac{s}{s-1}-s\int_1^\infty\{x\}\,x^{-s-1}\,dx ,
\]
其中 \(\{x\}=x-\lfloor x\rfloor\in[0,1)\)。右边的积分对 \(\operatorname{Re}s>0\) 绝对收敛，并且在那里全纯，所以右边给出 \(\zeta\) 到 \(\operatorname{Re}s>0\) 的延拓，除 \(s=1\) 外全纯。由 \(\tfrac{s}{s-1}=1+\tfrac1{s-1}\) 读出 \(s=1\) 处的单极点与留数 1，并得到
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad \gamma=1-\int_1^\infty\{x\}\,x^{-2}\,dx ,
\]
\(\gamma=0.5772\ldots\) 是 [[euler-mascheroni-constant]] 中的 Euler 常数。

### 到整个复平面的延拓

令 \(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\)。Poisson 求和给出 \(1+2\omega(1/x)=\sqrt x\,\bigl(1+2\omega(x)\bigr)\)，由此对 \(\operatorname{Re}s>1\) 有
\[
\pi^{-s/2}\Gamma(s/2)\,\zeta(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}{x}.
\]
由于 \(\omega(x)\le e^{-\pi x}/(1-e^{-\pi})\)（\(x\ge1\)），右边的积分是 \(s\) 的整函数，所以左边延拓为 \(\mathbb C\) 上只在 \(s=0,1\) 有单极点的亚纯函数，并且在 \(s\mapsto1-s\) 下不变。[[gamma-function]] \(\Gamma(s/2)\) 没有零点，\(1/\Gamma(s/2)\) 是整函数，在 \(s=0\) 有单零点；所以 \(\zeta(s)=\pi^{s/2}\cdot\tfrac1{\Gamma(s/2)}\cdot(\text{右边})\) 在 \(\mathbb C\) 上亚纯，\(s=0\) 处的极点被抵消，唯一的极点是 \(s=1\)。推导的细节在 [[functional-equation-zeta]]，左边的函数是 [[completed-zeta]]。

### 基本性质

在 \(\operatorname{Re}s>1\) 上 \(\zeta\) 有 [[euler-product]] \(\zeta(s)=\prod_p(1-p^{-s})^{-1}\)，所以那里 \(\zeta(s)\neq0\)，并且 \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}\)，\(\Lambda\) 是 [[von-mangoldt-function]]。上面积分表示的对称性就是函数方程
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}{2}\Bigr)\zeta(s),
\]
这是 \(\mathbb C\) 上亚纯函数的恒等式。系数是实数，所以 \(\zeta(\bar s)=\overline{\zeta(s)}\)。

\(\zeta\) 在 \(s=-2,-4,-6,\dots\) 处有单零点，称为 [[trivial-zeros]]。\(\zeta\) 在直线 \(\operatorname{Re}s=1\) 上不为零（[[zeta-nonvanishing-re-one]]），由函数方程，它在 \(\operatorname{Re}s\le0\) 上除平凡零点外也不为零。其余的零点称为**非平凡零点**，它们都在开带 \(0<\operatorname{Re}s<1\) 中，即 [[critical-strip-line]]。非平凡零点的集合在 \(s\mapsto\bar s\) 与 \(s\mapsto1-s\) 下不变，因而在两者的合成 \(s\mapsto1-\bar s\) 下也不变，即关于临界线 \(\operatorname{Re}s=\tfrac12\) 成镜像对称。[[riemann-hypothesis]] 断言它们全在这条直线上。

## 直观理解

零点为什么决定素数的分布，可以从 \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 看出。这个函数在 \(s=1\) 有留数为 \(+1\) 的极点，在 \(m\) 重零点 \(\rho\) 处有留数为 \(-m\) 的极点。用 Perron 公式把 \(\psi(x)=\sum_{n\le x}\Lambda(n)\) 写成 \(-\tfrac{\zeta'}{\zeta}(s)\tfrac{x^s}{s}\) 的积分，再把积分线左移，极点 \(s=1\) 给出主项 \(x\)，每个非平凡零点给出一项 \(-x^\rho/\rho\)，这就是 [[explicit-formula]]。一项 \(x^\rho\) 的大小是 \(x^{\operatorname{Re}\rho}\)。精确地说，若 \(\Theta\) 是非平凡零点实部的上确界，则对每个 \(\varepsilon>0\) 有 \(\psi(x)=x+O(x^{\Theta+\varepsilon})\)，而且指数 \(\Theta\) 不能再减小；所以黎曼猜想等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]）。

函数方程把复平面分成三块：\(\operatorname{Re}s>1\) 由级数与 Euler 乘积控制，\(\operatorname{Re}s<0\) 由反射控制，困难全在临界带里，而带的左右两半互为镜像。由此，“\(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上没有零点”已经等价于黎曼猜想。

## 例子

\(\zeta(2)=\pi^2/6\) 是 Basel 问题的答案。与 Euler 乘积合起来，\(\prod_p(1-p^{-2})=6/\pi^2\approx0.6079\)，这是两个整数互素的密度（见 [[euler-product]]）。

\(\zeta(0)=-\tfrac12\)。记 \(\Lambda(s)=\pi^{-s/2}\Gamma(s/2)\zeta(s)\)。在 \(s=0\) 附近，由对称性 \(\Lambda(s)=\Lambda(1-s)\)，主部来自 \(1-s\) 靠近 1 时的极点：\(\Lambda(s)=-\tfrac1s+O(1)\)；而 \(\pi^{-s/2}\Gamma(s/2)=\tfrac2s+O(1)\)。两者相除得 \(\zeta(0)=-\tfrac12\)。

\(\zeta(-1)=-\tfrac1{12}\)。在函数方程中取 \(s=2\)：
\[
\zeta(-1)=2(2\pi)^{-2}\,\Gamma(2)\cos(\pi)\,\zeta(2)=\frac{2}{4\pi^2}\cdot1\cdot(-1)\cdot\frac{\pi^2}{6}=-\frac1{12}.
\]
一般地，对 \(k\ge0\) 有 \(\zeta(-k)=(-1)^kB_{k+1}/(k+1)\)，这里的 [[bernoulli-numbers]] 取 \(B_1=-\tfrac12\) 的约定；等价地 \(\zeta(-k)=-B_{k+1}(1)/(k+1)\)，\(B_{k+1}(x)\) 是 Bernoulli 多项式（见 [[hurwitz-zeta]]）。取 \(s=3\)，则 \(\cos(3\pi/2)=0\)，得到平凡零点 \(\zeta(-2)=0\)。这些都是延拓的值，不是发散级数 \(1+2+3+\cdots\) 的“和”。

\(\zeta\) 在实区间 \((0,1)\) 上没有零点。对实数 \(0<s<1\)，交错级数 \((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) 的项单调递减，和在 \(1-2^{-s}\) 与 1 之间，是正数；而 \(1-2^{1-s}<0\)，所以 \(\zeta(s)<0\)。数值上 \(\zeta(\tfrac12)\approx-1.460355\)。

第一个非平凡零点约为 \(\tfrac12+14.134725\,i\)，接下来是 \(\tfrac12+21.022040\,i\) 与 \(\tfrac12+25.010858\,i\)。虚部在 \((0,T]\) 内的非平凡零点按重数计共有 \(\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+O(\log T)\) 个（[[zero-counting-riemann-von-mangoldt]]）；高度 1000 以下有 649 个，见[计算一栏](#/computations?at=zeta-zeros-1000)。

## 在本问题中的作用

黎曼猜想是关于这个函数的非平凡零点的命题，它的意义在于上面的显式公式：零点的实部控制素数计数的误差。后面各章讲的等价形式、已知的零点区域与临界线上的零点，都是关于 \(\zeta\) 的陈述。

2026 年那份声称的 Lean 证明，其第一条最终陈述就是关于这个 \(\zeta\) 的黎曼猜想（[[final-statement-rh]]）。[证明路线](#/book/part-statement)的末端推导把它归结为一条深部陈述：对每个 Dirichlet 特征 \(\chi\) 与 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\chi)\neq0\)，其中 \(\chi\) 为主特征时排除 \(s=1\)（[[deep-statement-every-character]]）。模 1 的唯一特征的 \(L\) 函数就是 \(\zeta\)，所以这条陈述包含“\(\zeta(s)\neq0\)，\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)”；再用函数方程把 \(\operatorname{Re}s<\tfrac12\) 的零点 \(\rho\) 反射为 \(1-\rho\)，就得到黎曼猜想（[[rh-from-right-half-plane]]）。这一步是经典的短推导；证明的全部困难都在深部陈述上，它的核验情况见[核验与代码](#/book/part-event)。

深部陈述的论证从 \(\zeta\) 的另一侧进入：平滑 Chebyshev 函数
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x
\]
的 Mellin 变换是 \(-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\)（[[smoothed-chebyshev-functions]]、[[mellin-transform-chebyshev]]）。由上面的 Laurent 展开，它在 \(s=1\) 处解析；在 \(\operatorname{Re}s>0\) 中，它的极点恰好是 \(\zeta\) 的零点 \(\rho\)，留数为 \(-m_\rho/(\rho(\rho-1))\)。在 \(s=0\) 处它还有一个留数为 \(\log2\pi\) 的极点，这是显式公式中常数项 \(\log2\pi\) 的来源。[[windowed-landau-criterion]] 正是从 \(G\) 的上界推出这些极点不存在。

## 常见误区

“零点”包括平凡零点。陈述黎曼猜想时必须把 \(-2,-4,\dots\) 排除，否则命题因 \(\zeta(-2)=0\) 而不成立；\(s=0\) 不必排除，因为 \(\zeta(0)=-\tfrac12\)。

临界带的边界直线 \(\operatorname{Re}s=0\) 与 \(\operatorname{Re}s=1\) 上没有零点，这是与素数定理同等深度的定理，不是定义的一部分。

## 出处

- Titchmarsh 1986（E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., revised by D. R. Heath-Brown）：两种延拓、函数方程、\(\operatorname{Re}s=1\) 上的非零性、零点的数值。
- Davenport 2000：\(\theta\) 函数与函数方程、显式公式、\(N(T)\) 的渐近式。
- Edwards 1974（H. M. Edwards, *Riemann's Zeta Function*）：Riemann 原文中的延拓与 \(\psi(x)\) 的公式。
- Washington 1997：\(\zeta(1-n)\) 与 Bernoulli 数。
- paper-adriazola-route §2.1：\(G\) 的定义 (2.1)、Mellin 变换 (2.3)–(2.4)、留数 (2.5) 与所用的经典事实；§2.6：显式公式。
- 零点的数值：计算一栏 zeta-zeros-1000（mpmath）。
