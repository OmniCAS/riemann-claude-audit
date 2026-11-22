# 带窗口的 Landau 定理

第二部的核心是一个 Landau 型定理：对平滑 Chebyshev 函数的正组合，只要在一列足够长的窗口上有**单侧**上界，就得到相应 L 函数的零点自由区域。重构说这一层是到窗口不等式为止完整、正确的归约，从代码逐条核对过 {{paper}}。

## 对象

回忆（[II.1](#ch:II.1)、[II.2](#ch:II.2)）：

$$G_\zeta(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .$$

对阶为 $o$ 的本原特征 ψ，循环层级给出

$$G_{\mathrm{cyc}\,\psi}=G_\zeta+\frac1{3o+1}\sum_{1\neq\xi\in\langle\psi\rangle_{\mathrm{prim}}}G_\xi .$$

在 GRH 下每一项都是 $O(x^{1/2})$；反方向就是本章的定理 {{paper}}。

## 定理

集合 $S\subseteq\mathbb R$ **含指数 λ 的窗口**，是指对每个 $y$ 都有 $Y\ge y$ 使 $[Y,Y^\lambda]\subseteq S$。

**带窗口的 Landau 定理.** 设 Λ 是层级，$\lambda>1$，$0<\theta<1$。若有任意大的 $Y$ 使 $G_\Lambda(x)\le x^\theta$ 对一切 $x\in[Y,Y^\lambda]$ 成立，则对每个 $\xi\in K$ 与 $\operatorname{Re}s>\theta$，$L(s,\xi)\neq0$ {{paper}}。

## 为什么单侧界就够

证明只用到三件事 {{paper}}：

1. 单侧假设 $G_\Lambda\le x^\theta$（通过 $\lvert g\rvert+g\le2g_+$）；
2. 各项的权为正；
3. 零点的阶非负：$L(s,\xi)$ 在实点 $\beta\in(0,1)$ 处的 $m\ge1$ 阶零点使 $-\tfrac{L'}{L}(s)/(s(s-1))$ 在 β 处有留数为正的极点 $m/(\beta(1-\beta))$。

Dirichlet 系数的正性没有被用到。思路是看 $G_\Lambda$ 的 Mellin 变换：由 $\int_1^\infty(\tfrac yn-1)_+y^{-s-1}dy=\tfrac{n^{-s}}{s(s-1)}$，它是 $-\tfrac{L'}{L}$ 的加权和除以 $s(s-1)$，在 $s=1$ 处没有极点。若 $\operatorname{Re}s>\theta$ 处有零点，变换在 θ 右边就有一个最近的奇点；窗口上的单侧界控制 Taylor 系数，再用 Cauchy 估计导出增长矛盾 {{paper}}。经典的 Landau 定理要求在所有大的 $x$ 上成立，并用单调收敛；那一步对窗口失效，所以这里换成 Taylor 系数与 Cauchy 估计 {{paper}}。

## 证明的结构

| 步骤 | 内容 |
|---|---|
| 逐点界 ⇒ 积分界 | 窗口上的 $G\le Cy^\theta$ 推出积分窗口假设，再改写成对数变量 $u=\log y$ |
| 极点数据 | Laplace 变换的极点数据；实留数为正 |
| 核心估计 | Taylor 系数、单侧窗口不等式、尾项、关键界 |
| 矛盾 | 极点位置、最近奇点、Cauchy 界与增长矛盾 |
| 组装 | 先对极点数据证明，再对特征族，最后对层级 |

以上每一步重构都给了完整证明 {{paper}}。

## 两点说明

- 开发中还陈述了一个“振荡形式”（零点 ⇒ 每个大窗口里都有 $G_\Lambda(y)>y^\theta$ 的点），但它从未被证明也从未被使用；实际用的是上面的逆否形式。这是无害的 {{paper}}。
- 不带窗口的旧判据也在开发中，用 Landau 的单调收敛论证，但不在主链上 {{paper}}。

窗口从哪里来、窗口上的不等式从哪里来，分别见第四、五部与第三部；归约本身见 [II.4](#ch:II.4)。
