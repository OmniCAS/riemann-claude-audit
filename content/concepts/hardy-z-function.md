## 定义

对实数 \(t\)，令 \(\vartheta(t)\) 为 \(\pi^{-it/2}\Gamma(\tfrac14+\tfrac{it}2)\) 的辐角，取 \(\vartheta(0)=0\) 并随 \(t\) 连续变化；等价地，\(\vartheta(t)=\operatorname{Im}\log\Gamma(\tfrac14+\tfrac{it}2)-\tfrac t2\log\pi\)，其中 \(\log\Gamma\) 取在正实轴上为实数的分支。\(\vartheta\) 称为 **Riemann–Siegel theta 函数**。**Hardy 函数**（Hardy's function）是
\[
Z(t)=e^{i\vartheta(t)}\,\zeta(\tfrac12+it)\qquad(t\in\mathbb R).
\]

命题。(a) \(Z\) 是实值的偶函数，在 \(\mathbb R\) 上实解析，并且 \(|Z(t)|=|\zeta(\tfrac12+it)|\)。(b) \(Z\) 的零点恰好是临界线上零点 \(\tfrac12+i\gamma\) 的虚部 \(\gamma\)，重数相同；\(Z\) 在 \(\gamma\) 处变号当且仅当重数为奇数。(c) \(\vartheta\) 是奇函数，当 \(t\to\infty\) 时
\[
\vartheta(t)=\frac t2\log\frac t{2\pi}-\frac t2-\frac\pi8+\frac1{48t}+O(t^{-3}).
\]

## 证明

在 \(s=\tfrac12+it\) 处，\(\pi^{-s/2}\Gamma(s/2)=\pi^{-1/4}\,|\Gamma(\tfrac14+\tfrac{it}2)|\,e^{i\vartheta(t)}\)。代入 \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\)（[[completed-zeta]]），并用 \(s(s-1)=-(t^2+\tfrac14)\)，得到
\[
\xi(\tfrac12+it)=-\tfrac12\bigl(t^2+\tfrac14\bigr)\,\pi^{-1/4}\,\bigl|\Gamma(\tfrac14+\tfrac{it}2)\bigr|\,Z(t).
\]
\(Z\) 前面的因子是 \(t\) 的负的实解析函数，因为 \(|\Gamma(\tfrac14+\tfrac{it}2)|^2=\Gamma(\tfrac14+\tfrac{it}2)\Gamma(\tfrac14-\tfrac{it}2)\) 是正的实解析函数。由[[critical-strip-line]]，\(\xi(\tfrac12+it)=\xi(\tfrac12-it)=\overline{\xi(\tfrac12+it)}\) 是实数，所以 \(Z(t)\) 是实数，而且 \(Z\) 与 \(t\mapsto\xi(\tfrac12+it)\) 的零点及重数相同，这就是 (b)。由 \(\Gamma(\bar z)=\overline{\Gamma(z)}\)，\(\vartheta(-t)=-\vartheta(t)\)；又 \(\zeta(\tfrac12-it)=\overline{\zeta(\tfrac12+it)}\)，所以 \(Z(-t)=\overline{Z(t)}=Z(t)\)。(c) 是 \(\log\Gamma\) 的 Stirling 展开（[[gamma-function]]）在 \(z=\tfrac14+\tfrac{it}2\) 处的计算。

## 直观理解

\(\zeta(\tfrac12+it)\) 是复数，它在临界线上的零点是复平面上一条曲线经过原点的时刻，单看实部或虚部都看不出来。函数方程说明 \(\zeta(\tfrac12+it)\) 的辐角与 \(-\vartheta(t)\) 只差 \(\pi\) 的整数倍，乘以 \(e^{i\vartheta(t)}\) 正好把这一相位转掉，留下一个实函数。于是在线上找零点变成了找实函数的变号，这只需要在两点处确定符号，误差小于函数值即可。

计算 \(Z\) 的基本公式是 Riemann–Siegel 公式：令 \(a=\sqrt{t/2\pi}\)，\(N=\lfloor a\rfloor\)，\(p=a-N\)，则
\[
Z(t)=2\sum_{n\le N}\frac{\cos(\vartheta(t)-t\log n)}{\sqrt n}+(-1)^{N-1}a^{-1/2}\,\frac{\cos2\pi(p^2-p-\frac1{16})}{\cos2\pi p}+O(t^{-3/4}).
\]
主和只有约 \(\sqrt{t/2\pi}\) 项，这使高处的计算成为可能。主和的第一项是 \(2\cos\vartheta(t)\)，所以在满足 \(\vartheta(g_n)=n\pi\) 的 Gram 点 \(g_n\) 处，\((-1)^nZ(g_n)\) 往往为正（Gram 定律）；它不总是成立，第一次失效在 \(n=126\)。

## 例子

在 \(t=20\) 处，由 (c)，\(\vartheta(20)\approx10\log3.18310-10-0.392699+0.001042\approx1.18690\)（精确值 \(1.186895\)）。这时 \(a\approx1.78412\)，\(N=1\)，主和是 \(2\cos\vartheta(20)\approx0.7491\)；修正项中 \(p\approx0.78412\)，\(a^{-1/2}\approx0.74866\)，分式约为 \(0.53706\)，修正项约为 \(0.4021\)。两者之和 \(1.1512\)，而 \(Z(20)\approx1.1478\)，差在 \(O(t^{-3/4})\) 的量级内。

\(Z\) 的值给出临界线上零点的位置：
\[
Z(14)\approx-0.1056,\ Z(14.5)\approx0.2974;\quad Z(21)\approx0.0251,\ Z(21.5)\approx-0.5214;\quad Z(25)\approx-0.0149,\ Z(25.2)\approx0.2651 .
\]
所以 \((14,14.5)\)、\((21,21.5)\)、\((25,25.2)\) 中各有临界线上的零点。由[[zero-counting-riemann-von-mangoldt]]，\(N(30)=3\)，所以虚部不超过 \(30\) 的非平凡零点只有这三个，它们都在临界线上，都是单零点。这里的符号是浮点计算的结果；严格的验证要给出每个函数值的误差界。前几个 Gram 点处 \(Z(g_{-1})\approx-1.532\)、\(Z(g_0)\approx2.340\)、\(Z(g_1)\approx-1.457\)、\(Z(g_2)\approx2.845\)，其中 \(g_{-1}\approx9.667\)、\(g_0\approx17.846\)、\(g_1\approx23.170\)、\(g_2\approx27.670\)：符号交替，每个 Gram 区间里恰有一个零点。

![Hardy 函数在 0 到 60 上的图像](figures/hardy-z.svg)

*图：\(Z(t)\) 在 \(0\le t\le60\) 上的图像，橙点是前十个零点。虚部在 \((0,1000]\) 内的 649 个零点都由 \(Z\) 的变号数出，与带中零点的总数相符，见[计算一栏](#/computations?at=zeta-zeros-1000)。*

## 在本问题中的作用

Hardy 函数是研究临界线上零点的基本工具。数值验证[[riemann-hypothesis]]时，\(Z\) 的变号给出线上零点个数的下界，[[zero-counting-riemann-von-mangoldt]]给出带中零点的总数，两者相等就证明了这一高度以下的零点都在线上，并且都是单零点（[[numerical-verification-rh]]）。证明临界线上有无穷多个零点的经典论证也用它：一方面 \(\int_T^{2T}|Z(t)|\,dt\ge\bigl|\int_T^{2T}\zeta(\tfrac12+it)\,dt\bigr|=T+O(T^{1/2})\)，另一方面 \(e^{i\vartheta(t)}\) 的振荡使 \(\int_T^{2T}Z(t)\,dt=O(T^c)\)，其中 \(c<1\) 是一个常数；若 \(Z\) 在 \([T,2T]\) 上不变号，两者的绝对值应相等，所以 \(T\) 充分大时每个 \([T,2T]\) 中都有线上的零点。比较 \(Z\) 与 \(|Z|\) 的平滑平均可以得到更强的结果：线上的零点占全部零点的正比例（[[critical-line-zeros-proportion]]）。

这本书讲的证明不在临界线上找零点，而是排除 \(\operatorname{Re}s>\tfrac12\) 中的零点，再由函数方程得到临界线上的结论（[[endgame-reduction]]），所以不用 Hardy 函数。

## 出处

- Hardy（1914）：临界线上有无穷多个零点。Siegel（1932）发表了 Riemann 遗稿中的 Riemann–Siegel 公式。Gram（1903）：Gram 点与早期的零点计算。
- Titchmarsh 1986；Edwards 1974：\(Z(t)\)、\(\vartheta(t)\) 的渐近展开、Riemann–Siegel 公式与 Hardy 定理。
- \(Z\)、\(\vartheta\) 与 Gram 点的数值用 mpmath 计算。
